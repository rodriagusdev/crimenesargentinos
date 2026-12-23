import { useT } from "@/hooks/useT";
import type { IRetentionStats } from "@/models/IAnalytics";
import { statsMessages } from "./StatsScreen.messages";
import { EmptyState, formatPct, pct, StatsCard } from "./statsUi";

function Figure({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-slate-400">{label}</span>
      <span className="text-2xl font-semibold tabular-nums text-slate-50">{value}</span>
      <span className="text-xs text-slate-500">{detail}</span>
    </div>
  );
}

// Volver "después de N días" solo se mide en quienes empezaron hace al menos N días
export default function RetentionCard({ retention }: { retention: IRetentionStats }) {
  const t = useT(statsMessages);
  const none = t("none");
  const rate = (returned: number, eligible: number) => ({
    value: formatPct(pct(returned, eligible), none),
    detail: eligible === 0 ? t("notYet") : t("returnedOf", { n: returned, total: eligible }),
  });

  return (
    <StatsCard title={t("retentionTitle")} hint={t("retentionHint")}>
      {retention.newPlayers === 0 ? (
        <EmptyState text={t("noData")} />
      ) : (
        <div className="grid grid-cols-2 gap-5">
          <Figure label={t("returned1")} {...rate(retention.returnedDay1, retention.eligibleDay1)} />
          <Figure label={t("returned7")} {...rate(retention.returnedDay7, retention.eligibleDay7)} />
          <Figure
            label={t("oneDay")}
            value={formatPct(pct(retention.oneDayPlayers, retention.newPlayers), none)}
            detail={t("returnedOf", { n: retention.oneDayPlayers, total: retention.newPlayers })}
          />
          <Figure
            label={t("returning")}
            value={formatPct(pct(retention.returningPlayers, retention.newPlayers), none)}
            detail={t("returnedOf", { n: retention.returningPlayers, total: retention.newPlayers })}
          />
        </div>
      )}
    </StatsCard>
  );
}
