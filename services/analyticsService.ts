import { API_URL } from "@/lib/api";
import { getTokenClaims, isAdmin, isTokenExpired } from "@/lib/auth";
import { readLocaleCookie } from "@/lib/i18n/localeStorage";
import { getVisitorId, markVisitSent } from "@/lib/visitStorage";
import type { IAnalyticsDashboard, StatsDays } from "@/models/IAnalytics";
import { adminGet } from "./adminService";

// Dominio de donde llegó, si es otro sitio
function externalReferrer(): string | undefined {
  try {
    const host = new URL(document.referrer).hostname;
    return host && host !== location.hostname ? host : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Cuenta una visita a la página. Cada ruta se cuenta una vez por pestaña, y no se cuentan el panel,
 * los administradores, los navegadores automatizados ni el modo desarrollo. Nunca rompe la página.
 */
export function trackVisit(path: string): void {
  if (!API_URL || process.env.NODE_ENV !== "production" || navigator.webdriver) return;
  if (path === "/admin" || path.startsWith("/admin/")) return;

  try {
    const claims = getTokenClaims();
    const loggedIn = !!claims && !isTokenExpired(claims);
    if (loggedIn && isAdmin(claims)) return;

    const mark = markVisitSent(path);
    if (!mark) return;

    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const token = localStorage.getItem("auth_token");
    if (loggedIn && token) headers.Authorization = `Bearer ${token}`;

    fetch(`${API_URL}/api/Analytics/visit`, {
      method: "POST",
      headers,
      keepalive: true,
      body: JSON.stringify({
        visitorId: getVisitorId(),
        path,
        referrer: mark.first ? externalReferrer() : undefined,
        device: matchMedia("(pointer: coarse)").matches || innerWidth < 768 ? "mobile" : "desktop",
        locale: readLocaleCookie(),
      }),
    }).catch(() => {
      // las estadísticas no son críticas
    });
  } catch {
    // sin acceso a storage: no se cuenta
  }
}

export function getAnalyticsDashboard(days: StatsDays): Promise<IAnalyticsDashboard> {
  return adminGet(`/api/Analytics/dashboard?days=${days}`);
}
