import Image from "next/image";
import styles from "@/components/historias/trailer/vhs.module.css";

type Portrait = { image: string; width: number; height: number };

const TILTS = ["rotate-[-3deg]", "rotate-[2deg]", "rotate-[-1.5deg]", "rotate-[3deg]", "rotate-[-2deg]"];

function Column({ portraits, side }: { portraits: Portrait[]; side: "left" | "right" }) {
  // La lista va dos veces para que el desplazamiento no tenga salto
  const loop = [...portraits, ...portraits];
  return (
    <div
      className={`fixed top-0 bottom-0 w-52 overflow-hidden opacity-55 [mask-image:linear-gradient(180deg,transparent,#000_18%,#000_82%,transparent)] ${
        side === "left" ? "left-[calc(50%-48rem)]" : "right-[calc(50%-48rem)]"
      }`}
    >
      <div className={`flex flex-col px-3 ${side === "left" ? styles.driftUp : styles.driftDown}`}>
        {loop.map((p, i) => (
          <div
            key={i}
            className={`mb-6 shrink-0 rounded-xs border border-[#d6c7b2] bg-[#faf8f5] p-2 pb-4 shadow-[0_10px_24px_rgba(0,0,0,0.6)] ${TILTS[i % TILTS.length]}`}
          >
            <Image src={p.image} alt="" width={p.width} height={p.height} sizes="184px" className="block h-auto w-full saturate-90" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Costados de "Acerca de" (solo en pantallas anchas, donde sobra lugar; el contenido mide 64rem): dos columnas con las
// ilustraciones de los investigadores como polaroids que se desplazan lento, atenuadas y fundidas arriba y abajo,
// igual que las escenas a los costados de los tráilers
export default function AboutSideDecor({ portraits }: { portraits: Portrait[] }) {
  return (
    <div className="pointer-events-none hidden min-[1600px]:block" aria-hidden>
      <Column portraits={portraits} side="left" />
      <Column portraits={[...portraits].reverse()} side="right" />
    </div>
  );
}
