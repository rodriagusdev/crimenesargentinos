import { useT } from "@/hooks/useT";
import type { IOutcomeStats } from "@/models/IAnalytics";
import { statsMessages } from "./StatsScreen.messages";
import { EmptyState, formatPct, pct, StatsCard } from "./statsUi";

const lost = (c: IOutcomeStats) => c.lostTime + c.lostPi + c.lostArrest + c.lostNoWarrant;

// Una fila por caso jugado en el período: sirve para encontrar casos muy difíciles o confusos
export default function CaseBreakdownTable({ cases, locale }: { cases: IOutcomeStats[]; locale: string }) {
  const t = useT(statsMessages);
  const none = t("none");
  const share = (part: number, c: IOutcomeStats) => (
    <>
      {part.toLocaleString(locale)} <span className="text-slate-500">({formatPct(pct(part, c.games), none)})</span>
    </>
  );

  return (
    <StatsCard title={t("casesTitle")} hint={t("outcomesHint")}>
      {cases.length === 0 ? (
        <EmptyState text={t("noData")} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm tabular-nums">
            <thead className="text-left text-xs text-slate-500">
              <tr className="border-b border-white/[0.06]">
                <th className="py-2 pr-3 font-medium">{t("colCase")}</th>
                <th className="py-2 px-3 text-right font-medium">{t("colLevel")}</th>
                <th className="py-2 px-3 text-right font-medium">{t("colGames")}</th>
                <th className="py-2 px-3 text-right font-medium">{t("colWon")}</th>
                <th className="py-2 px-3 text-right font-medium">{t("colLost")}</th>
                <th className="py-2 px-3 text-right font-medium">{t("colAbandoned")}</th>
                <th className="py-2 px-3 text-right font-medium" title={t("colQuestionsHint")}>{t("colQuestions")}</th>
                <th className="py-2 px-3 text-right font-medium" title={t("colLocationsHint")}>{t("colLocations")}</th>
                <th className="py-2 pl-3 text-right font-medium" title={t("colMinutesHint")}>{t("colMinutes")}</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              {cases.map((c) => (
                <tr key={c.caseId} className="border-b border-white/[0.04] hover:bg-white/[0.02]">
                  <td className="py-2 pr-3 text-slate-100">
                    <span className="text-slate-500">#{c.caseId}</span> {c.title}
                  </td>
                  <td className="py-2 px-3 text-right">{c.level}</td>
                  <td className="py-2 px-3 text-right">{c.games.toLocaleString(locale)}</td>
                  <td className="py-2 px-3 text-right">{share(c.won, c)}</td>
                  <td className="py-2 px-3 text-right">{share(lost(c), c)}</td>
                  <td className="py-2 px-3 text-right">{share(c.abandoned, c)}</td>
                  <td className="py-2 px-3 text-right">{c.avgQuestions.toLocaleString(locale)}</td>
                  <td className="py-2 px-3 text-right">{c.avgLocations.toLocaleString(locale)}</td>
                  <td className="py-2 pl-3 text-right">
                    {c.medianMinutes === null ? none : t("minutes", { n: c.medianMinutes.toLocaleString(locale) })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-slate-500">
            {t("colQuestions")}: {t("colQuestionsHint")} · {t("colLocations")}: {t("colLocationsHint")} · {t("colMinutes")}: {t("colMinutesHint")}
          </p>
        </div>
      )}
    </StatsCard>
  );
}
