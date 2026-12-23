import type { ReactNode } from "react";

// Piezas compartidas de la página de estadísticas (estilo oscuro del panel)

// Paleta categórica validada sobre el fondo de las tarjetas (#0d1421): se usa siempre en este orden
export const SERIES = ["#338ced", "#e76624", "#00a888", "#d28e05", "#e24d8b", "#0aac23", "#9887ef"] as const;
export const BAR = SERIES[0];

// Porcentaje entero, o null si no hay base
export function pct(part: number, total: number): number | null {
  return total > 0 ? Math.round((part / total) * 100) : null;
}

export function formatPct(value: number | null, none: string): string {
  return value === null ? none : `${value}%`;
}

export function StatsCard({ title, hint, children, className = "" }: { title: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-white/[0.06] bg-[#0d1421] p-5 flex flex-col gap-4 ${className}`}>
      <header>
        <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
        {hint && <p className="mt-0.5 text-xs text-slate-400">{hint}</p>}
      </header>
      {children}
    </section>
  );
}

export function EmptyState({ text }: { text: string }) {
  return <p className="py-6 text-center text-sm text-slate-500">{text}</p>;
}

export interface HBarItem {
  key: string;
  label: string;
  value: number;
  detail?: string; // texto a la derecha (si no, el valor)
}

// Lista de barras horizontales de una sola serie: la etiqueta y el valor siempre visibles
export function HBarList({ items, max }: { items: HBarItem[]; max?: number }) {
  const top = max ?? Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item.key} className="flex flex-col gap-1">
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0 break-words text-slate-200">{item.label}</span>
            <span className="shrink-0 tabular-nums text-slate-400">{item.detail ?? item.value}</span>
          </div>
          <div className="h-2 rounded-full bg-white/[0.04]">
            <div
              className="h-full rounded-full"
              style={{ width: `${(item.value / top) * 100}%`, minWidth: item.value > 0 ? 4 : 0, backgroundColor: BAR }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
