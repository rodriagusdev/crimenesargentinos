import Image from "next/image";
import { useAudioStore } from "@/stores/useAudioStore";

type AboutMemberCardProps = {
  image: string;
  name: string;
  /** Roles en el proyecto (ya traducidos) */
  roles: string[];
  /** Rótulos de la ficha (ya traducidos) */
  labels: { file: string; specialty: string };
  width: number;
  height: number;
  /** Posición en la lista: número de legajo, inclinación de la foto y color del alfiler */
  order: number;
};

const TILTS = ["rotate-[-1.5deg]", "rotate-[1deg]", "rotate-[-0.5deg]", "rotate-[1.5deg]", "rotate-[-1deg]"];

// Ficha de legajo de cada integrante con la estética del manual "¿Cómo se juega?": tarjeta de papel crema con el
// número de legajo en un chip, la ilustración como polaroid clavada con alfiler a un costado (sin recortar: varias
// traen el nombre arriba y personajes a los costados) y al otro el nombre y la especialidad como renglones del expediente
export default function AboutMemberCard({ image, name, roles, labels, width, height, order }: AboutMemberCardProps) {
  const playSfx = useAudioStore((state) => state.playSfx);
  const gold = order % 2 === 1;

  return (
    <figure
      onMouseEnter={() => {
        try {
          playSfx("opencasefile");
        } catch {}
      }}
      className="group relative flex flex-col gap-3 rounded border border-[#c4b395] bg-[#fdfbf5] p-3 text-[#2b2117] shadow-[0_2px_5px_rgba(40,30,20,0.06)] transition-colors hover:border-[#9e835c] sm:p-4"
    >
      {/* Encabezado como el de las fichas del manual: chip con el número y el rótulo */}
      <div className="flex items-center justify-between gap-2 border-b border-[#ded3be] pb-2">
        <span className="rounded border border-[#c5b597] bg-[#e8deca] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#4a3a28] sm:text-[11px]">
          {String(order + 1).padStart(2, "0")}
        </span>
        <span className="font-serif text-[11px] font-bold uppercase tracking-[0.2em] text-[#7d6850]">{labels.file}</span>
      </div>

      <div className="flex items-start gap-4 sm:gap-6">
        {/* Polaroid clavada con alfiler */}
        <div
          className={`relative mt-2 max-w-[46%] shrink-0 rounded-xs border border-[#d6c7b2] bg-[#faf8f5] p-2 pb-3 shadow-[0_10px_24px_rgba(40,30,20,0.18)] transition-transform duration-200 group-hover:rotate-0 group-hover:scale-[1.03] sm:max-w-72 ${
            TILTS[order % TILTS.length]
          }`}
        >
          <span
            className={`absolute -top-2 left-1/2 z-10 flex size-4 -translate-x-1/2 items-center justify-center rounded-full border shadow-sm ${
              gold
                ? "border-amber-100 bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                : "border-red-200 bg-red-600 shadow-[0_1px_3px_rgba(0,0,0,0.5)]"
            }`}
            aria-hidden
          >
            <span className="size-1 rounded-full bg-white/80" />
          </span>
          <div className="overflow-hidden rounded-xs border border-zinc-300">
            <Image
              src={image}
              alt={name}
              width={width}
              height={height}
              sizes="(max-width: 640px) 46vw, 288px"
              className="block h-auto max-h-[34svh] w-auto max-w-full contrast-[1.05] sm:max-h-[min(48svh,420px)]"
            />
          </div>
        </div>

        {/* Nombre y especialidad como renglones del legajo */}
        <figcaption className="flex min-w-0 flex-1 flex-col gap-3 pt-1">
          <h3 className="font-serif text-base font-black uppercase leading-tight tracking-wide text-[#342617] sm:text-xl">
            {name}
          </h3>
          <div className="rounded border-2 border-[#b59e75] bg-[#f7f1e1] px-2.5 py-2 shadow-sm sm:px-3.5 sm:py-3">
            <span className="block font-serif text-[10px] font-bold uppercase tracking-[0.18em] text-[#7d6850] sm:text-[11px]">
              {labels.specialty}
            </span>
            <ul className="mt-1 flex flex-col">
              {roles.map((role) => (
                <li
                  key={role}
                  className="flex gap-1.5 border-b border-dashed border-[#ded3be] py-1 font-serif text-xs leading-snug text-[#3d3124] last:border-b-0 sm:py-1.5 sm:text-[15px]"
                >
                  <span className="text-[#9e835c]" aria-hidden>
                    ▸
                  </span>
                  {role}
                </li>
              ))}
            </ul>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}
