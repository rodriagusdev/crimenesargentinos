import { useT } from "@/hooks/useT";
import type { IAnalyticsFunnel } from "@/models/IAnalytics";
import { statsMessages, type StatsMessageKey } from "./StatsScreen.messages";
import { EmptyState, formatPct, HBarList, pct, StatsCard } from "./statsUi";

const STEPS: { key: keyof IAnalyticsFunnel; label: StatsMessageKey }[] = [
  { key: "registered", label: "funnelRegistered" },
  { key: "startedGame", label: "funnelStarted" },
  { key: "askedQuestion", label: "funnelAsked" },
  { key: "issuedWarrant", label: "funnelWarrant" },
  { key: "wonCase", label: "funnelWon" },
];

// Hasta qué paso llegaron los que se registraron en el período
export default function FunnelChart({ funnel, locale }: { funnel: IAnalyticsFunnel; locale: string }) {
  const t = useT(statsMessages);
  const base = funnel.registered;

  return (
    <StatsCard title={t("funnelTitle")} hint={t("funnelHint")}>
      {base === 0 ? (
        <EmptyState text={t("noData")} />
      ) : (
        <HBarList
          max={base}
          items={STEPS.map(({ key, label }) => ({
            key,
            label: t(label),
            value: funnel[key],
            detail:
              key === "registered"
                ? funnel[key].toLocaleString(locale)
                : `${funnel[key].toLocaleString(locale)} · ${t("ofRegistered", { pct: formatPct(pct(funnel[key], base), t("none")) })}`,
          }))}
        />
      )}
    </StatsCard>
  );
}
