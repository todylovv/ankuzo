type GamePlatform = "PC" | "PS5";

export type Game = {
  id: string;
  title: string;
  hours: number;
  image: string;
  platform: GamePlatform;
  hours2w?: number;
};

export type ArchiveStats = {
  pcCount: number;
};
