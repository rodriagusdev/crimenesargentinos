// Estadísticas del panel de administración tal como las devuelve /api/Analytics/dashboard.
// Solo cuentan jugadores: los administradores quedan afuera

export type StatsDays = 7 | 30 | 90;

export interface IAnalyticsSummary {
  totalPlayers: number;
  newPlayers: number;
  active7: number; // jugaron en los últimos 7 días (fijo, no depende del período)
  active30: number;
  activeInPeriod: number;
  gamesStarted: number;
  gamesFinished: number; // ganadas o perdidas
  gamesWon: number;
  uniqueVisitors: number;
  newVisitors: number; // primera visita dentro del período
  convertedVisitors: number; // de esos, los que después se registraron
  stalledGames: number; // en curso y sin actividad hace más de 3 días
}

export interface IDailyActivity {
  day: string; // yyyy-MM-dd (hora de Argentina)
  active: number;
  newPlayers: number;
  visitors: number;
}

export interface IAnalyticsFunnel {
  registered: number;
  startedGame: number;
  askedQuestion: number;
  issuedWarrant: number;
  wonCase: number;
}

export interface IRetentionStats {
  newPlayers: number;
  eligibleDay1: number;
  returnedDay1: number;
  eligibleDay7: number;
  returnedDay7: number;
  oneDayPlayers: number;
  returningPlayers: number;
}

export interface IOutcomeStats {
  caseId: number | null; // null en las filas por nivel
  title: string | null;
  level: number;
  games: number;
  won: number;
  lostTime: number;
  lostPi: number;
  lostArrest: number;
  lostNoWarrant: number;
  abandoned: number;
  inProgress: number;
  avgQuestions: number;
  avgLocations: number;
  medianMinutes: number | null;
}

export interface IStuckLocation {
  location: string | null; // null: terminó sin haber viajado
  province: string | null;
  lost: number;
  abandoned: number;
}

export interface ILevelReached {
  level: number;
  players: number;
}

export interface IPageCount {
  path: string;
  views: number;
  visitors: number;
}

export interface INamedCount {
  name: string;
  visitors: number;
}

export interface IAnalyticsDashboard {
  days: StatsDays;
  generatedAt: string;
  summary: IAnalyticsSummary;
  daily: IDailyActivity[];
  funnel: IAnalyticsFunnel;
  retention: IRetentionStats;
  levels: IOutcomeStats[];
  cases: IOutcomeStats[];
  stuckLocations: IStuckLocation[];
  levelsReached: ILevelReached[];
  visits: {
    pages: IPageCount[];
    referrers: INamedCount[];
    devices: INamedCount[];
    locales: INamedCount[];
  };
}
