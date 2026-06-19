import type { LeaderboardEntry, Match, Team } from "./types";

export const teams: Record<string, Team> = {
  france: {
    id: "france",
    name: "France",
    code: "FRA",
    flag: "🇫🇷",
    featuredPlayer: "Kylian Mbappé",
    playerImage: "/assets/players/france.svg",
    accent: "from-blue-500/30 to-indigo-500/10",
  },
  argentina: {
    id: "argentina",
    name: "Argentina",
    code: "ARG",
    flag: "🇦🇷",
    featuredPlayer: "Lionel Messi",
    playerImage: "/assets/players/argentina.svg",
    accent: "from-sky-400/30 to-cyan-500/10",
  },
  brazil: {
    id: "brazil",
    name: "Brazil",
    code: "BRA",
    flag: "🇧🇷",
    featuredPlayer: "Vinícius Júnior",
    playerImage: "/assets/players/brazil.svg",
    accent: "from-yellow-400/30 to-emerald-500/10",
  },
  portugal: {
    id: "portugal",
    name: "Portugal",
    code: "POR",
    flag: "🇵🇹",
    featuredPlayer: "Cristiano Ronaldo",
    playerImage: "/assets/players/portugal.svg",
    accent: "from-red-500/30 to-rose-500/10",
  },
  england: {
    id: "england",
    name: "England",
    code: "ENG",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    featuredPlayer: "Jude Bellingham",
    playerImage: "/assets/players/england.svg",
    accent: "from-slate-300/30 to-blue-500/10",
  },
  spain: {
    id: "spain",
    name: "Spain",
    code: "ESP",
    flag: "🇪🇸",
    featuredPlayer: "Lamine Yamal",
    playerImage: "/assets/players/spain.svg",
    accent: "from-red-500/30 to-amber-400/10",
  },
};

export const matches: Match[] = [
  {
    id: "m1",
    teamA: teams.france,
    teamB: teams.argentina,
    kickoff: "2026-06-21T19:00:00Z",
    group: "Group A",
    stage: "Quarter Final",
    venue: "Lusail Stadium",
    result: null,
  },
  {
    id: "m2",
    teamA: teams.brazil,
    teamB: teams.portugal,
    kickoff: "2026-06-22T16:00:00Z",
    group: "Group B",
    stage: "Quarter Final",
    venue: "Maracanã",
    result: null,
  },
  {
    id: "m3",
    teamA: teams.england,
    teamB: teams.spain,
    kickoff: "2026-06-23T19:00:00Z",
    group: "Group C",
    stage: "Quarter Final",
    venue: "Wembley",
    result: null,
  },
  {
    id: "m4",
    teamA: teams.argentina,
    teamB: teams.brazil,
    kickoff: "2026-06-18T18:00:00Z",
    group: "Group A",
    stage: "Group Stage",
    venue: "Estádio Nacional",
    result: { scoreA: 2, scoreB: 1 },
  },
  {
    id: "m5",
    teamA: teams.spain,
    teamB: teams.france,
    kickoff: "2026-06-17T18:00:00Z",
    group: "Group C",
    stage: "Group Stage",
    venue: "Santiago Bernabéu",
    result: { scoreA: 1, scoreB: 1 },
  },
  {
    id: "m6",
    teamA: teams.portugal,
    teamB: teams.england,
    kickoff: "2026-06-24T19:00:00Z",
    group: "Group B",
    stage: "Quarter Final",
    venue: "Estádio da Luz",
    result: null,
  },
];

export function getMatch(id: string): Match | undefined {
  return matches.find((m) => m.id === id);
}

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, user: "Pitch Perfect", avatar: "🦅", points: 248, correct: 31, exact: 12, played: 38, streak: 7 },
  { rank: 2, user: "GoalMachine", avatar: "⚡", points: 232, correct: 29, exact: 10, played: 38, streak: 4 },
  { rank: 3, user: "TikiTaka", avatar: "🎯", points: 221, correct: 28, exact: 9, played: 37, streak: 5 },
  { rank: 4, user: "NetBuster", avatar: "🔥", points: 205, correct: 26, exact: 8, played: 38, streak: 2 },
  { rank: 5, user: "CleanSheet", avatar: "🧤", points: 198, correct: 25, exact: 7, played: 36, streak: 3 },
  { rank: 6, user: "DerbyKing", avatar: "👑", points: 184, correct: 24, exact: 6, played: 38, streak: 1 },
  { rank: 7, user: "ExtraTime", avatar: "⏱️", points: 173, correct: 22, exact: 6, played: 35, streak: 0 },
  { rank: 8, user: "You", avatar: "🟢", points: 166, correct: 21, exact: 5, played: 34, streak: 3 },
];

export interface HistoryItem {
  matchId: string;
  teams: string;
  pick: string;
  predictedScore: string;
  actualScore: string;
  status: "win" | "loss" | "exact" | "pending";
  points: number;
  date: string;
}

export const userHistory: HistoryItem[] = [
  { matchId: "m4", teams: "Argentina vs Brazil", pick: "Argentina", predictedScore: "2 - 1", actualScore: "2 - 1", status: "exact", points: 10, date: "Jun 18, 2026" },
  { matchId: "m5", teams: "Spain vs France", pick: "Draw", predictedScore: "1 - 1", actualScore: "1 - 1", status: "exact", points: 10, date: "Jun 17, 2026" },
  { matchId: "m1", teams: "France vs Argentina", pick: "France", predictedScore: "3 - 2", actualScore: "—", status: "pending", points: 0, date: "Jun 21, 2026" },
  { matchId: "m2", teams: "Brazil vs Portugal", pick: "Brazil", predictedScore: "2 - 0", actualScore: "—", status: "pending", points: 0, date: "Jun 22, 2026" },
];
