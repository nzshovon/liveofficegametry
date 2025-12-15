export interface Item {
  id: string;
  label: string;
  icon: string; // Key for the icon component
}

export interface Destination {
  id: string;
  name: string;
  blurb: string;
  pool: string[]; // IDs of items in the pool
  tone: {
    win: string;
    lose: string;
  };
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  timeMs: number;
  destId: string;
  timestamp: string; // ISO Date string
}

export interface GameSettings {
  secretCode: string;
  maxWrongPicks: number;
  itemsToPack: number; // 5 to 7
  isLbVisible: boolean;
  idleTimeoutEnabled: boolean;
  gameDuration: number;
}

export interface GameStats {
  lifetimeWins: number;
  totalGamesPlayed: number; // New requirement
}