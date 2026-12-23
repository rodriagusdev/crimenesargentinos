"use client";

import { useState } from "react";
import { useT } from "@/hooks/useT";
import type { IOutcomeStats } from "@/models/IAnalytics";
import { statsMessages, type StatsMessageKey } from "./StatsScreen.messages";
import { EmptyState, pct, SERIES, StatsCard } from "./statsUi";

type Outcome = "won" | "lostTime" | "lostPi" | "lostArrest" | "lostNoWarrant" | "abandoned" | "inProgress";

// Orden fijo de la paleta: cada resultado conserva su color aunque falte en un nivel
export const OUTCOMES: { key: Outcome; label: StatsMessageKey; color: string }[] = [
  { key: "won", label: "won", color: SERIES[0] },
  { key: "lostTime", label: "lostTime", color: SERIES[1] },
  { key: "lostPi", label: "lostPi", color: SERIES[2] },
  { key: "lostArrest", label: "lostArrest", color: SERIES[3] },
  { key: "lostNoWarrant", label: "lostNoWarrant", color: SERIES[4] },
  { key: "abandoned", label: "abandoned", color: SERIES[5] },
  { key: "inProgress", label: "inProgress", color: SERIES[6] },
];

// Cómo terminan las partidas de cada nivel: barra 100% apilada por resultado
export default function LevelOutcomeChart({ levels, locale }: { levels: IOutcomeStats[]; locale: string }) {
  const t = useT(statsMessages);
  const [hover, setHover] = useState<{ level: number; outcome: Outcome } | null>(null);

  return (
    <StatsCard title={t("outcomesTitle")} hint={t("outcomesHint")}>
      {levels.length === 0 ? (
        <EmptyState text={t("noData")} />
      ) : (
        <>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-300">
            {OUTCOMES.map((o) => (
              <li key={o.key} className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm" style={{ backgroundColor: o.color }} />
                {t(o.label)}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3" onPointerLeave={() => setHover(null)}>
            {levels.map((level) => (
              <div key={level.level} className="flex flex-col gap-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-200">{t("level", { n: level.level })}</span>
                  <span className="tabular-nums text-slate-500">{t(level.games === 1 ? "gamesCountOne" : "gamesCount", { n: level.games.toLocaleString(locale) })}</span>
                </div>
                <div className="relative flex h-5 gap-[2px]">
                  {OUTCOMES.filter((o) => level[o.key] > 0).map((o) => {
                    const share = pct(level[o.key], level.games) ?? 0;
                    const active = hover?.level === level.level && hover.outcome === o.key;
                    return (
                      <div
                        key={o.key}
                        tabIndex={0}
                        aria-label={`${t(o.label)}: ${level[o.key]} (${share}%)`}
                        onPointerEnter={() => setHover({ level: level.level, outcome: o.key })}
                        onFocus={() => setHover({ level: level.level, outcome: o.key })}
                        onBlur={() => setHover(null)}
                        className="relative h-full first:rounded-l-[4px] last:rounded-r-[4px] outline-none"
                        style={{
                          flexGrow: level[o.key],
                          flexBasis: 0,
                          minWidth: 4,
                          backgroundColor: o.color,
                          filter: active ? "brightness(1.25)" : undefined,
                        }}
                      >
                        {active && (
                          <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#141c2b] px-2 py-1 text-xs shadow-lg">
                            <strong className="tabular-nums text-slate-100">{level[o.key]}</strong>
                            <span className="text-slate-400"> · {share}% · {t(o.label)}</span>
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </StatsCard>
  );
}
