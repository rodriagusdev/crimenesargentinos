import { useT } from "@/hooks/useT";
import type { ILevelReached } from "@/models/IAnalytics";
import { statsMessages } from "./StatsScreen.messages";
import { BAR, EmptyState, StatsCard } from "./statsUi";

// Cuántos jugadores ganaron al menos cada nivel: muestra en qué nivel se corta el avance
export default function LevelProgressChart({ levels, locale }: { levels: ILevelReached[]; locale: string }) {
  const t = useT(statsMessages);
  const max = Math.max(1, ...levels.map((l) => l.players));

  return (
    <StatsCard title={t("progressTitle")} hint={t("progressHint")}>
      {levels.length === 0 ? (
        <EmptyState text={t("noData")} />
      ) : (
        <div className="flex h-44 items-end gap-2 border-b border-white/[0.12] pt-5">
          {levels.map((l) => (
            <div
              key={l.level}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1"
              title={`${t("level", { n: l.level })}: ${t("players", { n: l.players })}`}
            >
              <span className="text-xs tabular-nums text-slate-300">{l.players.toLocaleString(locale)}</span>
              <div
                className="w-full max-w-12 rounded-t-[4px]"
                style={{ height: `${(l.players / max) * 100}%`, minHeight: l.players > 0 ? 2 : 0, backgroundColor: BAR }}
              />
            </div>
          ))}
        </div>
      )}
      {levels.length > 0 && (
        <div className="-mt-2 flex gap-2 text-[11px] text-slate-500">
          {levels.map((l) => (
            <span key={l.level} className="flex-1 text-center">
              {l.level}
            </span>
          ))}
        </div>
      )}
    </StatsCard>
  );
}
