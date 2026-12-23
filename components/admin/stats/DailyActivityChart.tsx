"use client";

import { useState } from "react";
import { useT } from "@/hooks/useT";
import type { IDailyActivity } from "@/models/IAnalytics";
import { statsMessages, type StatsMessageKey } from "./StatsScreen.messages";
import { BAR, StatsCard } from "./statsUi";

type Measure = "active" | "newPlayers" | "visitors";

// Tres gráficos chicos con el mismo eje de días (cada medida con su propia escala, sin doble eje)
const MEASURES: { key: Measure; label: StatsMessageKey }[] = [
  { key: "active", label: "dailyActive" },
  { key: "newPlayers", label: "dailyNew" },
  { key: "visitors", label: "dailyVisitors" },
];

function dayLabel(day: string, locale: string) {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(locale, { day: "numeric", month: "short" });
}

export default function DailyActivityChart({ daily, locale }: { daily: IDailyActivity[]; locale: string }) {
  const t = useT(statsMessages);
  const [hover, setHover] = useState<number | null>(null);
  const hovered = hover === null ? null : daily[hover];

  return (
    <StatsCard title={t("dailyTitle")}>
      <div className="relative flex flex-col gap-5" onPointerLeave={() => setHover(null)}>
        {MEASURES.map(({ key, label }) => {
          const max = Math.max(1, ...daily.map((d) => d[key]));
          return (
            <div key={key} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-slate-300">{t(label)}</span>
                <span className="tabular-nums text-slate-500">{t("max", { n: max.toLocaleString(locale) })}</span>
              </div>
              <div className="flex h-16 items-end gap-[2px] border-b border-white/[0.12]">
                {daily.map((d, i) => (
                  <div
                    key={d.day}
                    tabIndex={0}
                    aria-label={`${dayLabel(d.day, locale)}: ${d[key]}`}
                    onPointerEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    className="flex h-full flex-1 items-end outline-none"
                  >
                    <div
                      className="w-full rounded-t-[4px] transition-opacity"
                      style={{
                        height: `${(d[key] / max) * 100}%`,
                        minHeight: d[key] > 0 ? 2 : 0,
                        backgroundColor: BAR,
                        opacity: hover === null || hover === i ? 1 : 0.45,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div className="flex justify-between text-[11px] text-slate-500">
          <span>{daily[0] && dayLabel(daily[0].day, locale)}</span>
          <span>{daily.at(-1) && dayLabel(daily.at(-1)!.day, locale)}</span>
        </div>

        {/* Un solo cartel con las tres medidas del día señalado */}
        {hovered && hover !== null && (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-lg border border-white/10 bg-[#141c2b] px-3 py-2 text-xs shadow-lg"
            style={{ left: `${Math.min(88, Math.max(12, ((hover + 0.5) / daily.length) * 100))}%` }}
          >
            <p className="mb-1 text-slate-400">{dayLabel(hovered.day, locale)}</p>
            {MEASURES.map(({ key, label }) => (
              <p key={key} className="flex justify-between gap-4">
                <span className="text-slate-400">{t(label)}</span>
                <strong className="tabular-nums text-slate-100">{hovered[key].toLocaleString(locale)}</strong>
              </p>
            ))}
          </div>
        )}
      </div>

      <details className="text-xs text-slate-400">
        <summary className="cursor-pointer select-none hover:text-slate-200">{t("showTable")}</summary>
        <div className="mt-2 max-h-64 overflow-y-auto">
          <table className="w-full tabular-nums">
            <thead className="text-left text-slate-500">
              <tr>
                <th className="py-1 font-medium">{t("day")}</th>
                {MEASURES.map(({ key, label }) => (
                  <th key={key} className="py-1 text-right font-medium">{t(label)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-slate-300">
              {daily.map((d) => (
                <tr key={d.day} className="border-t border-white/[0.04]">
                  <td className="py-1">{dayLabel(d.day, locale)}</td>
                  {MEASURES.map(({ key }) => (
                    <td key={key} className="py-1 text-right">{d[key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </StatsCard>
  );
}
