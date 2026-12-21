import type { ReactNode } from "react";
import { useT } from "@/hooks/useT";
import type { IAnalyticsDashboard, INamedCount } from "@/models/IAnalytics";
import { statsMessages, type StatsMessageKey } from "./StatsScreen.messages";
import { EmptyState, HBarList, StatsCard } from "./statsUi";

// Las rutas de partida llegan agrupadas (/level/*/*): se muestran como "Partida"
function pageLabel(path: string, game: string) {
  return path.startsWith("/level") ? `${game} (${path})` : path;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xs font-medium uppercase tracking-wider text-slate-500">{title}</h3>
      {children}
    </div>
  );
}

export default function VisitsBreakdown({ visits, locale }: { visits: IAnalyticsDashboard["visits"]; locale: string }) {
  const t = useT(statsMessages);
  const named = (rows: INamedCount[], label: (name: string) => string) =>
    rows.map((r) => ({ key: r.name, label: label(r.name), value: r.visitors, detail: t(r.visitors === 1 ? "visitorsCountOne" : "visitorsCount", { n: r.visitors.toLocaleString(locale) }) }));
  const deviceLabels: Record<string, StatsMessageKey> = { mobile: "mobile", desktop: "desktop" };

  return (
    <StatsCard title={t("visitsTitle")} hint={t("visitsHint")}>
      {visits.pages.length === 0 ? (
        <EmptyState text={t("noData")} />
      ) : (
        <div className="grid gap-8 lg:grid-cols-2">
          <Block title={t("pages")}>
            <HBarList
              items={visits.pages.map((p) => ({
                key: p.path,
                label: pageLabel(p.path, t("pageGame")),
                value: p.visitors,
                detail: `${t(p.visitors === 1 ? "visitorsCountOne" : "visitorsCount", { n: p.visitors.toLocaleString(locale) })} · ${t(p.views === 1 ? "viewsOne" : "views", { n: p.views.toLocaleString(locale) })}`,
              }))}
            />
          </Block>
          <div className="flex flex-col gap-8">
            <Block title={t("referrers")}>
              <HBarList items={named(visits.referrers, (name) => name || t("direct"))} />
            </Block>
            <Block title={t("devices")}>
              <HBarList items={named(visits.devices, (name) => (deviceLabels[name] ? t(deviceLabels[name]) : name))} />
            </Block>
            <Block title={t("locales")}>
              <HBarList items={named(visits.locales, (name) => name.toUpperCase())} />
            </Block>
          </div>
        </div>
      )}
    </StatsCard>
  );
}
