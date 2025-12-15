import { GameStats, LeaderboardEntry } from "../types";

const LB_KEY = 'packngo_global_lb_v1';
const STATS_KEY = 'packngo_global_stats_v1';

// In a real app, these would fetch() from an API Endpoint.
// For this recreation, we simulate async API calls to localStorage.

export const LeaderboardService = {
  getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
    // Simulate network latency
    await new Promise(r => setTimeout(r, 600));
    const data = localStorage.getItem(LB_KEY);
    return data ? JSON.parse(data) : [];
  },

  submitScore: async (entry: LeaderboardEntry): Promise<void> => {
    await new Promise(r => setTimeout(r, 400));
    const current = await LeaderboardService.getLeaderboard();
    const updated = [...current, entry].sort((a, b) => a.timeMs - b.timeMs).slice(0, 100);
    localStorage.setItem(LB_KEY, JSON.stringify(updated));
  },

  getStats: (): GameStats => {
    const data = localStorage.getItem(STATS_KEY);
    return data ? JSON.parse(data) : { lifetimeWins: 0, totalGamesPlayed: 0 };
  },

  incrementStats: (won: boolean) => {
    const stats = LeaderboardService.getStats();
    stats.totalGamesPlayed += 1;
    if (won) stats.lifetimeWins += 1;
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  },

  resetStats: () => {
    localStorage.removeItem(STATS_KEY);
  },

  resetAll: async () => {
    localStorage.removeItem(LB_KEY);
    localStorage.removeItem(STATS_KEY);
    await new Promise(r => setTimeout(r, 500));
  }
};