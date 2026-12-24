export type GameBadgeTone = "playing" | "favorite";
export type GamePlatform = "PC" | "PS5";

export type Game = {
  id: string;
  title: string;
  hours: number;
  rating?: number;
  image: string;
  platform: GamePlatform;
  hours2w?: number;
  lastPlayedLabel?: string;
  badge?: {
    label: string;
    tone: GameBadgeTone;
  };
};

export type ArchiveStats = {
  totalGames: number;
  totalHours: number;
  pcCount: number;
  ps5Count: number;
};
