export type Prediction = "A" | "B" | "DRAW";

export interface Team {
  id: string;
  name: string;
  /** ISO-ish country code used for the flag emoji + label */
  code: string;
  /** unicode flag emoji used as a lightweight, non-copyrighted badge */
  flag: string;
  featuredPlayer: string;
  /** local asset path, e.g. /assets/players/france.png */
  playerImage: string;
  /** tailwind gradient classes used to theme the team */
  accent: string;
}

export interface Match {
  id: string;
  teamA: Team;
  teamB: Team;
  kickoff: string; // ISO date string
  group: string;
  stage: string;
  venue: string;
  /** real result, set by admin. null until played */
  result?: {
    scoreA: number;
    scoreB: number;
  } | null;
}

export interface UserPrediction {
  matchId: string;
  pick: Prediction;
  /** optional exact scoreline guess */
  scoreA?: number;
  scoreB?: number;
  createdAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  user: string;
  avatar: string;
  points: number;
  correct: number;
  exact: number;
  played: number;
  streak: number;
}
