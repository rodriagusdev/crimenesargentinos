"use client";

import { useEffect } from "react";
import { useAppPathname } from "@/hooks/useAppPathname";
import { trackVisit } from "@/services/analyticsService";

// Cuenta las visitas anónimas para las estadísticas del panel (ver services/analyticsService.ts)
export default function VisitTracker() {
  const pathname = useAppPathname();

  useEffect(() => {
    trackVisit(pathname);
  }, [pathname]);

  return null;
}
