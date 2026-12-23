import { useT } from "@/hooks/useT";
import type { IStuckLocation } from "@/models/IAnalytics";
import { statsMessages } from "./StatsScreen.messages";
import { EmptyState, HBarList, StatsCard } from "./statsUi";

// Locaciones donde más partidas terminan perdidas o abandonadas
export default function StuckPointsList({ locations }: { locations: IStuckLocation[] }) {
  const t = useT(statsMessages);

  return (
    <StatsCard title={t("stuckTitle")} hint={t("outcomesHint")}>
      {locations.length === 0 ? (
        <EmptyState text={t("noData")} />
      ) : (
        <HBarList
          items={locations.map((l, i) => {
            const place = l.location ?? t("stuckNoTravel");
            const parts = [l.lost > 0 && t(l.lost === 1 ? "stuckLostOne" : "stuckLost", { n: l.lost }), l.abandoned > 0 && t(l.abandoned === 1 ? "stuckAbandonedOne" : "stuckAbandoned", { n: l.abandoned })];
            return {
              key: `${l.location ?? ""}-${l.province ?? ""}-${i}`,
              label: l.province ? `${place} · ${l.province}` : place,
              value: l.lost + l.abandoned,
              detail: parts.filter(Boolean).join(" · "),
            };
          })}
        />
      )}
    </StatsCard>
  );
}
