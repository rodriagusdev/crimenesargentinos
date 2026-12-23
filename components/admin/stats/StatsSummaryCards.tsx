import { useT } from "@/hooks/useT";
import type { IAnalyticsSummary } from "@/models/IAnalytics";
import { statsMessages } from "./StatsScreen.messages";
import { formatPct, pct } from "./statsUi";

function Tile({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-[#0d1421] p-4 flex flex-col gap-1">
      <span className="text-xs text-slate-400">{label}</span>
      <span className="text-2xl font-semibold tabular-nums text-slate-50">{value}</span>
      {detail && <span className="text-xs text-slate-500">{detail}</span>}
    </div>
  );
}

// Números principales del período
export default function StatsSummaryCards({ summary, locale }: { summary: IAnalyticsSummary; locale: string }) {
  const t = useT(statsMessages);
  const n = (value: number) => value.toLocaleString(locale);
  const none = t("none");

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Tile label={t("totalPlayers")} value={n(summary.totalPlayers)} detail={t("newPlayers", { n: n(summary.newPlayers) })} />
      <Tile label={t("active7")} value={n(summary.active7)} detail={t("activeHint")} />
      <Tile label={t("active30")} value={n(summary.active30)} detail={t("activeHint")} />
      <Tile
        label={t("games")}
        value={n(summary.gamesStarted)}
        detail={`${t("winRate", { pct: formatPct(pct(summary.gamesWon, summary.gamesFinished), none) })} ${t(summary.gamesFinished === 1 ? "winRateHintOne" : "winRateHint", { n: n(summary.gamesFinished) })}`}
      />
      <Tile label={t("visitors")} value={n(summary.uniqueVisitors)} />
      <Tile
        label={t("conversion")}
        value={formatPct(pct(summary.convertedVisitors, summary.newVisitors), none)}
        detail={t("conversionHint", { n: n(summary.convertedVisitors), total: n(summary.newVisitors) })}
      />
      <Tile label={t("stalled")} value={n(summary.stalledGames)} detail={t("stalledHint")} />
    </div>
  );
}
