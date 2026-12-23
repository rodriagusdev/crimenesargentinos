"use client";

import { useState } from "react";
import { useAnalyticsDashboard } from "@/hooks/useAnalyticsDashboard";
import { useT } from "@/hooks/useT";
import type { StatsDays } from "@/models/IAnalytics";
import { useLocale } from "@/stores/useLocaleStore";
import CaseBreakdownTable from "./CaseBreakdownTable";
import DailyActivityChart from "./DailyActivityChart";
import FunnelChart from "./FunnelChart";
import LevelOutcomeChart from "./LevelOutcomeChart";
import LevelProgressChart from "./LevelProgressChart";
import RetentionCard from "./RetentionCard";
import { statsMessages } from "./StatsScreen.messages";
import StatsSummaryCards from "./StatsSummaryCards";
import StuckPointsList from "./StuckPointsList";
import VisitsBreakdown from "./VisitsBreakdown";

const PERIODS: StatsDays[] = [7, 30, 90];

// Estadísticas del panel: popularidad (jugadores, visitas, retención) y usabilidad (embudo, resultados, dónde se traban)
export default function StatsScreen() {
  const t = useT(statsMessages);
  const locale = useLocale() === "en" ? "en-US" : "es-AR";
  const [days, setDays] = useState<StatsDays>(30);
  const { state, retry } = useAnalyticsDashboard(days);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">{t("title")}</h1>
          <p className="mt-1 text-sm text-slate-400">{t("subtitle")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {state.status === "ready" && (
            <span className="whitespace-nowrap text-xs text-slate-500">
              {t("updated", { time: new Date(state.data.generatedAt).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) })}
            </span>
          )}
          <div role="radiogroup" aria-label={t("period")} className="flex rounded-lg border border-white/[0.08] bg-[#0d1421] p-1">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={days === p}
                onClick={() => setDays(p)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors ${
                  days === p ? "bg-[#E1C380]/15 font-medium text-[#E1C380]" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {t("days", { n: p })}
              </button>
            ))}
          </div>
        </div>
      </header>

      {state.status === "loading" && <p className="py-16 text-center text-sm text-slate-500">{t("loading")}</p>}

      {state.status === "error" && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-red-500/20 bg-red-950/20 px-5 py-4 text-sm text-red-200">
          <span>{state.message}</span>
          <button type="button" onClick={retry} className="rounded-md border border-red-400/30 px-3 py-1.5 hover:bg-red-500/10">
            {t("retry")}
          </button>
        </div>
      )}

      {state.status === "ready" && (
        <>
          <StatsSummaryCards summary={state.data.summary} locale={locale} />
          <DailyActivityChart daily={state.data.daily} locale={locale} />
          <div className="grid gap-6 lg:grid-cols-2">
            <FunnelChart funnel={state.data.funnel} locale={locale} />
            <RetentionCard retention={state.data.retention} />
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <LevelOutcomeChart levels={state.data.levels} locale={locale} />
            <LevelProgressChart levels={state.data.levelsReached} locale={locale} />
          </div>
          <CaseBreakdownTable cases={state.data.cases} locale={locale} />
          <StuckPointsList locations={state.data.stuckLocations} />
          <VisitsBreakdown visits={state.data.visits} locale={locale} />
        </>
      )}
    </div>
  );
}
