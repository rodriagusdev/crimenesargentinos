"use client";

import { useCallback, useEffect, useState } from "react";
import type { IAnalyticsDashboard, StatsDays } from "@/models/IAnalytics";
import { getAnalyticsDashboard } from "@/services/analyticsService";

export type DashboardState =
  | { status: "loading"; days: StatsDays }
  | { status: "error"; days: StatsDays; message: string }
  | { status: "ready"; days: StatsDays; data: IAnalyticsDashboard };

// Estadísticas del panel para el período elegido; al cambiar el período se vuelven a pedir
export function useAnalyticsDashboard(days: StatsDays) {
  const [state, setState] = useState<DashboardState>({ status: "loading", days });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- cada período arranca cargando
    setState({ status: "loading", days });
    getAnalyticsDashboard(days)
      .then((data) => !cancelled && setState({ status: "ready", days, data }))
      .catch((error: unknown) => {
        if (!cancelled) setState({ status: "error", days, message: error instanceof Error ? error.message : String(error) });
      });
    return () => {
      cancelled = true;
    };
  }, [days, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { state, retry };
}
