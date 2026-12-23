"use client";

import { useRef, type ReactNode } from "react";

// Carrusel de legajos del equipo: una ficha por vez que se desliza de costado, flechas a los lados,
// pestañas con el nombre de pila (estilo de las del manual) y deslizar con el dedo en celular
type Props = {
  index: number;
  onSelect: (idx: number) => void;
  names: string[];
  labels: { prev: string; next: string; counter: string };
  children: ReactNode[];
};

const ARROW =
  "flex size-9 shrink-0 items-center justify-center rounded-full border border-[#8f744e] bg-[#eee4cf] font-serif text-lg font-bold text-[#342617] shadow-xs transition-all hover:bg-[#e0d2b7] disabled:pointer-events-none disabled:opacity-30 sm:size-10";

export default function AboutTeamCarousel({ index, onSelect, names, labels, children }: Props) {
  const touchX = useRef<number | null>(null);
  const total = children.length;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 sm:gap-4">
        <button type="button" onClick={() => onSelect(index - 1)} disabled={index === 0} aria-label={labels.prev} className={`${ARROW} hidden sm:flex`}>
          ‹
        </button>

        <div
          className="min-w-0 flex-1 overflow-hidden"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) onSelect(index + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
            {children.map((child, i) => (
              // Margen para que la foto inclinada y su alfiler no se corten
              <div key={i} className="w-full shrink-0 px-1 py-2 sm:px-2" inert={i !== index} aria-hidden={i !== index}>
                {child}
              </div>
            ))}
          </div>
        </div>

        <button type="button" onClick={() => onSelect(index + 1)} disabled={index === total - 1} aria-label={labels.next} className={`${ARROW} hidden sm:flex`}>
          ›
        </button>
      </div>

      {/* Pestañas con los nombres y contador */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex max-w-full items-center gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {names.map((name, i) => (
            <button
              key={name}
              type="button"
              onClick={() => onSelect(i)}
              className={`shrink-0 whitespace-nowrap rounded border px-2.5 py-1 font-serif text-[10px] tracking-wider transition-all sm:text-xs ${
                i === index
                  ? "border-[#382b1d] bg-[#382b1d] font-bold text-[#f8f2e4] shadow-xs"
                  : "border-[#cbbba2] bg-[#eee4cf] text-[#5a4835] hover:bg-[#dfd3bc]"
              }`}
            >
              <span className="mr-1 font-mono text-[9px] opacity-80">{String(i + 1).padStart(2, "0")}</span>
              {name}
            </button>
          ))}
        </div>
        <span className="font-serif text-[11px] italic text-[#66523c]">{labels.counter}</span>
      </div>
    </div>
  );
}
