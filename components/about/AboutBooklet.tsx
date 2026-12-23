"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { useAudioStore } from "@/stores/useAudioStore";

// Cuadernillo con la misma estética que el manual de /reglas, apoyado sobre el fondo oscuro de la página: lomo con
// ganchos, doble marco, encabezado con datos del archivo, pestañas por folio, cuerpo de alto fijo y pie con folio y sello
type Props = {
  labels: {
    title: string;
    subtitle: string;
    spine: string;
    pageOf: string;
    prev: string;
    next: string;
    finish: string;
    sealTop: string;
    sealBottom: string;
  };
  /** Fila de datos del encabezado (autoridad, sección, etc.) */
  meta: ReactNode;
  tabs: { id: string; number: string; label: string }[];
  page: number;
  onSelectPage: (idx: number) => void;
  returnTo: string;
  children: ReactNode;
};

const SEAL_RING = "size-full rounded-full border border-dashed border-[#695138] flex flex-col items-center justify-center p-0.5";

export default function AboutBooklet({ labels, meta, tabs, page, onSelectPage, returnTo, children }: Props) {
  const playSfx = useAudioStore((state) => state.playSfx);
  const bodyRef = useRef<HTMLDivElement>(null);
  const last = page === tabs.length - 1;
  const click = () => {
    try {
      playSfx("click");
    } catch {}
  };

  // Al cambiar de folio la página arranca arriba
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [page]);

  return (
      <section className="relative mx-auto flex h-[min(92svh,880px)] min-h-[600px] w-full max-w-5xl select-none overflow-hidden rounded-sm border-2 border-[#4a3928] bg-[#f6efe1] font-sans shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(30,20,10,0.6)]">
        {/* Lomo del cuadernillo con los ganchos */}
        <div className="relative hidden w-11 shrink-0 flex-col items-center justify-between border-r-2 border-[#bfae92] bg-[#e8deca] py-6 shadow-[inset_-4px_0_10px_rgba(0,0,0,0.12)] sm:flex">
          <div className="my-4 h-6 w-1.5 rounded-sm border border-zinc-700/80 bg-gradient-to-r from-zinc-500 via-zinc-200 to-zinc-600 shadow-sm" />
          <div className="rotate-180 font-mono text-[9px] uppercase tracking-widest text-[#78664f] opacity-60 [writing-mode:vertical-rl]">
            {labels.spine}
          </div>
          <div className="my-4 h-6 w-1.5 rounded-sm border border-zinc-700/80 bg-gradient-to-r from-zinc-500 via-zinc-200 to-zinc-600 shadow-sm" />
        </div>

        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#f7f0e2] p-1.5 sm:p-5 md:p-6">
          <div className="relative flex min-h-0 flex-1 flex-col justify-between rounded-sm border-2 border-[#9e835c] bg-[#faf5ea] px-3 py-2.5 shadow-inner sm:p-5 md:p-6">
            <header className="shrink-0 border-b border-[#cbbca3] pb-2 sm:pb-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-serif text-lg font-black uppercase leading-tight tracking-wide text-[#342617] [text-shadow:_0_1px_1px_rgba(255,255,255,0.8)] sm:text-2xl md:text-3xl">
                    {labels.title}
                  </h2>
                  <div className="my-0.5 h-0.5 w-28 bg-[#9e835c] sm:w-36" />
                  <div className="font-serif text-[10px] font-bold uppercase tracking-widest text-[#665038] sm:text-[11px]">
                    {labels.subtitle}
                  </div>
                </div>
              </div>

              <div className="mt-2.5 hidden items-center justify-between gap-3 border-t border-[#dfd4c1] pt-1.5 font-serif text-xs text-[#544330] sm:flex">
                {meta}
              </div>

              {/* Pestañas de los folios */}
              <div className="-mx-1 mt-2 flex items-center gap-1.5 overflow-x-auto overflow-y-hidden px-1 pb-1 [scrollbar-width:none] sm:mt-2.5 [&::-webkit-scrollbar]:hidden">
                {tabs.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectPage(idx)}
                    className={`shrink-0 whitespace-nowrap rounded border px-2.5 py-1.5 font-serif text-[10px] tracking-wider transition-all sm:px-3 sm:py-1 sm:text-xs ${
                      page === idx
                        ? "border-[#382b1d] bg-[#382b1d] font-bold text-[#f8f2e4] shadow-xs"
                        : "border-[#cbbba2] bg-[#eee4cf] text-[#5a4835] hover:bg-[#dfd3bc]"
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[9px] opacity-80">{tab.number}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </header>

            <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-1 py-3 [scrollbar-width:none] sm:px-3 sm:py-4 [&::-webkit-scrollbar]:hidden">
              {children}
            </div>

            <footer className="relative flex shrink-0 items-center justify-between gap-2 border-t border-[#cbbca3] pt-2.5 sm:gap-3 sm:pt-3">
              <div className="hidden items-center gap-2.5 sm:flex">
                <div className="flex size-9 items-center justify-center rounded border-2 border-[#8f744e] bg-[#ede0c7] font-serif text-sm font-black text-[#382b1d] shadow-inner">
                  {page + 1}
                </div>
                <div className="font-serif text-xs text-[#66523c]">{labels.pageOf}</div>
              </div>

              <div className="flex flex-1 items-center gap-2 sm:flex-none sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    click();
                    onSelectPage(page - 1);
                  }}
                  disabled={page === 0}
                  className="flex-1 rounded border border-[#8f744e] bg-[#eee4cf] px-3 py-2.5 font-serif text-xs font-bold text-[#342617] shadow-xs transition-all hover:bg-[#e0d2b7] disabled:pointer-events-none disabled:opacity-30 sm:flex-none sm:px-3.5 sm:py-1.5"
                >
                  {labels.prev}
                </button>
                {last ? (
                  <Link
                    href={returnTo}
                    onClick={click}
                    className="flex-1 rounded border border-[#443323] bg-[#3a2d1f] px-3 py-2.5 text-center font-serif text-xs font-bold text-[#f9f3e6] shadow-xs transition-all hover:bg-[#291f14] sm:flex-none sm:px-5 sm:py-1.5"
                  >
                    {labels.finish}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      click();
                      onSelectPage(page + 1);
                    }}
                    className="flex-1 rounded border border-[#443323] bg-[#3a2d1f] px-3 py-2.5 font-serif text-xs font-bold text-[#f9f3e6] shadow-xs transition-all hover:bg-[#291f14] sm:flex-none sm:px-5 sm:py-1.5"
                  >
                    {labels.next}
                  </button>
                )}
              </div>

              {/* Sello de goma */}
              <div className="hidden size-14 shrink-0 rotate-[-4deg] flex-col items-center justify-center rounded-full border-2 border-[#695138] bg-[#e7d8be] p-0.5 text-center shadow-sm sm:flex">
                <div className={SEAL_RING}>
                  <span className="font-serif text-[7px] font-bold uppercase tracking-widest text-[#5c442c]">{labels.sealTop}</span>
                  <span className="text-[10px] font-black leading-tight tracking-wider text-[#342414]">PFA</span>
                  <span className="font-serif text-[7px] font-semibold uppercase text-[#5c442c]">{labels.sealBottom}</span>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </section>
  );
}
