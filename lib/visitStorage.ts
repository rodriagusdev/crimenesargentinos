// Almacenamiento del contador de visitas (services/analyticsService.ts)

const VISITOR_KEY = "visitor_id";
const SENT_KEY = "visits_sent";

// Id al azar de este navegador: no identifica a la persona, solo permite contar visitantes únicos
export function getVisitorId(): string {
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

/**
 * Marca la ruta como contada en esta pestaña. Devuelve null si ya se había contado; si no,
 * si es la primera página de la pestaña (la única que lleva el sitio de origen).
 */
export function markVisitSent(path: string): { first: boolean } | null {
  const sent: string[] = JSON.parse(sessionStorage.getItem(SENT_KEY) ?? "[]");
  if (sent.includes(path)) return null;
  sessionStorage.setItem(SENT_KEY, JSON.stringify([...sent, path]));
  return { first: sent.length === 0 };
}
