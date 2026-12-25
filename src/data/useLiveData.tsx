import { buildPsnSnapshot, type PsnProfile } from '../art/psnFacts.js';
import { toDiscordProfile, type DiscordProfile } from './discordProfile';
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { recentSteamGames, seasonPeaks, isCurrentSnapshot } from "./snapshotFacts";
import { steamHeader, type GameArt } from "./gameArt";
import { loadJsonCached } from "./liveSnapshots";
import {
  type ArchiveStats,
  type Game,
} from "./games";
import { steamFallback, type SteamCard } from "./links";

/* oxlint-disable react/only-export-components -- Hook and provider intentionally share a private context. */

type SteamGame = {
  appId?: number;
  name?: string;
  hours?: number;
  hours2w?: number;
};

type SteamProfile = {
  nickname?: string;
  profileUrl?: string;
  steamId?: string;
  games?: SteamGame[];
};

type SteamSnapshot = {
  updatedAt?: string;
  status?: string;
  stats?: { totalHours?: number };
  profiles?: SteamProfile[];
  top?: SteamGame[];
  art?: Record<string, GameArt>;
};

type FaceitSeason = {
  id?: number;
  label?: string;
  maxElo?: number;
};

type FaceitSnapshot = {
  updatedAt?: string;
  status?: string;
  nickname?: string;
  profileUrl?: string;
  avatarUrl?: string;
  elo?: number;
  level?: number;
  gameLabel?: string;
  lifetime?: {
    matches?: number;
    winRate?: number;
    kd?: number;
    adr?: number;
    hs?: number;
  };
  seasons?: FaceitSeason[];
};

type DiscordSnapshot = Partial<DiscordProfile> & {
  updatedAt?: string;
  status?: string;
  username?: string;
  displayName?: string;
};

type PsnEntry = {
  title?: string;
  platform?: string;
  trophyProgress?: number | null;
  trophyMatched?: boolean;
  iconUrl?: string;
};

type PsnSnapshot = {
  psnId?: string;
  updatedAt?: string;
  status?: string;
  library?: PsnEntry[];
  trophies?: { total?: number };
};

type FaceitLive = {
  avatarUrl: string;
  nickname: string;
  profileUrl: string;
  elo: number;
  level: number;
  matches: number;
  winRate: number;
  kd: number;
  adr: number;
  hs: number;
  gameLabel: string;
  seasonPeaks: { label: string; elo: number }[];
};

type PlayerStats = {
  psnId: string;
  libraryGames: number;
  totalHours: number;
  achievements: number;
  psGames: number;
  faceit: FaceitLive;
};

type YandexMusicSnapshot = {
  updatedAt?: string;
  status?: string;
  playing?: boolean;
  title?: string;
  artist?: string;
};

type NowPlaying = {
  playing: boolean;
  title: string;
  artist: string;
};

type DataSourceStatus = {
  hasData?: boolean;
  id: "steam" | "faceit" | "psn" | "discord" | "yandex";
  label: string;
  updatedAt?: string;
  state: "fresh" | "stale" | "unavailable" | "unknown";
};

type LiveData = {
  psnProfile: PsnProfile;
  discordProfile: DiscordProfile;
  loading: boolean;
  mostPlayed: Game[];
  recentlyPlayed: Game[];
  archiveGames: Game[];
  archiveStats: ArchiveStats;
  steam: SteamCard;
  playerStats: PlayerStats;
  nowPlaying: NowPlaying;
  sources: DataSourceStatus[];
};

const LiveDataContext = createContext<LiveData | null>(null);

const fallbackFaceit: FaceitLive = {
  avatarUrl: "",
  nickname: "nuBac", profileUrl: "https://www.faceit.com/ru/players/nuBac",
  elo: 0, level: 0, matches: 0, winRate: 0, kd: 0, adr: 0, hs: 0,
  gameLabel: "CS2", seasonPeaks: [],
};

const fallbackPlayerStats: PlayerStats = {
  psnId: "ankkui",
  libraryGames: 0, totalHours: 0, achievements: 0, psGames: 0, faceit: fallbackFaceit,
};

const fallbackNowPlaying: NowPlaying = {
  playing: false,
  title: "Ничего не играет",
  artist: "Яндекс Музыка",
};

const fallbackLive: LiveData = {
  psnProfile: buildPsnSnapshot(null),
  discordProfile: toDiscordProfile(null),
  loading: true,
  mostPlayed: [],
  recentlyPlayed: [],
  archiveGames: [],
  archiveStats: { pcCount: 0 },
  steam: steamFallback,
  playerStats: fallbackPlayerStats,
  nowPlaying: fallbackNowPlaying,
  sources: [
    { id: "steam", label: "Steam", state: "unknown" },
    { id: "faceit", label: "FACEIT", state: "unknown" },
    { id: "psn", label: "PlayStation", state: "unknown" },
    { id: "discord", label: "Discord", state: "unknown" },
    { id: "yandex", label: "Яндекс Музыка", state: "unknown" },
  ],
};

function sourceState(status?: string, updatedAt?: string): DataSourceStatus["state"] {
  if (status === "unavailable" || status === "error") return "unavailable";
  if (!updatedAt) return "unknown";
  const updated = Date.parse(updatedAt);
  if (!Number.isFinite(updated)) return "unknown";
  const staleAfter = 7 * 24 * 60 * 60 * 1000;
  return Date.now() - updated > staleAfter ? "stale" : "fresh";
}

function toNowPlaying(yandex: YandexMusicSnapshot | null): NowPlaying {
  const title = yandex?.title?.trim() ?? "";
  if (!title) return fallbackNowPlaying;
  return {
    playing: Boolean(yandex?.playing) && isCurrentSnapshot(yandex?.updatedAt),
    title,
    artist: yandex?.artist?.trim() || "Яндекс Музыка",
  };
}

function normalizeTitle(title: string) {
  return title
    .toLowerCase()
    .replace(/[™®©:]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const LOCAL_GAME_ART: Readonly<Record<string, string>> = {
  "730": "art/games/730.webp",
  "1172470": "art/games/1172470.webp",
  "1341290": "art/games/1341290.webp",
  "1422450": "art/games/1422450.webp",
  "1818450": "art/games/1818450.webp",
  "1850570": "art/games/1850570.webp",
  "323190": "art/games/323190.webp",
  "4940750": "art/games/4940750.webp",
};

function cardImage(game: SteamGame, art?: Record<string, GameArt>) {
  const local = game.appId ? LOCAL_GAME_ART[String(game.appId)] : undefined;
  if (local) return `${import.meta.env.BASE_URL}${local}`;
  if (game.appId) {
    const stored = art?.[String(game.appId)];
    return stored?.header || steamHeader(game.appId);
  }
  return "";
}

function toCard(game: SteamGame, art?: Record<string, GameArt>): Game {
  const title = game.name ?? "Unknown";
  const id = String(game.appId ?? title);
  return {
    id,
    title,
    hours: Math.round(game.hours ?? game.hours2w ?? 0),
    hours2w: game.hours2w,
    image: cardImage(game, art),
    platform: "PC",
  };
}

function collectSteamGames(steam: SteamSnapshot): SteamGame[] {
  const map = new Map<string, SteamGame>();

  for (const profile of steam.profiles ?? []) {
    for (const game of profile.games ?? []) {
      if (!game.name) continue;
      const key = String(game.appId ?? game.name);
      const prev = map.get(key);
      if (!prev) {
        map.set(key, { ...game });
        continue;
      }
      map.set(key, {
        ...prev,
        hours: (prev.hours ?? 0) + (game.hours ?? 0),
        hours2w: (prev.hours2w ?? 0) + (game.hours2w ?? 0),
      });
    }
  }

  for (const game of steam.top ?? []) {
    if (!game.name) continue;
    const key = String(game.appId ?? game.name);
    const prev = map.get(key);
    if (!prev) {
      map.set(key, { ...game });
      continue;
    }
    map.set(key, {
      ...prev,
      hours: Math.max(prev.hours ?? 0, game.hours ?? 0),
      hours2w: Math.max(prev.hours2w ?? 0, game.hours2w ?? 0),
    });
  }

  return [...map.values()];
}

function uniquePsn(library: PsnEntry[]): PsnEntry[] {
  const prefer = (platform?: string) => (platform === "PS5" ? 2 : platform === "PS4" ? 1 : 0);
  const byName = new Map<string, PsnEntry>();

  for (const item of library) {
    if (!item.title) continue;
    const key = normalizeTitle(item.title);
    const prev = byName.get(key);
    if (!prev || prefer(item.platform) > prefer(prev.platform)) {
      byName.set(key, item);
    }
  }

  return [...byName.values()].filter((item) => {
    if (item.platform !== "PS5") return false;
    return Boolean(item.trophyMatched) || (item.trophyProgress ?? 0) > 0;
  });
}

export function useLiveData(): LiveData {
  const ctx = useContext(LiveDataContext);
  if (!ctx) {
    throw new Error("useLiveData must be used within LiveDataProvider");
  }
  return ctx;
}

export function LiveDataProvider({ children }: { children: ReactNode }) {
  const [live, setLive] = useState<LiveData>(fallbackLive);

  useEffect(() => {
    let cancelled = false;

    const applySnapshots = (
      steam: SteamSnapshot | null,
      faceit: FaceitSnapshot | null,
      discord: DiscordSnapshot | null,
      psn: PsnSnapshot | null,
      yandex: YandexMusicSnapshot | null,
      loading: boolean,
    ) => {
        const profiles = steam?.profiles ?? [];
        const art = steam?.art;
        const recents = recentSteamGames(profiles.flatMap((profile) => profile.games ?? []));

        const steamGames = steam ? collectSteamGames(steam) : [];
        const pcGames = steamGames
          .sort((a, b) => (b.hours ?? 0) - (a.hours ?? 0))
          .map((game) => toCard(game, art));

        const ps5Games = uniquePsn(psn?.library ?? [])
          .map((item) => ({
            id: `ps5-${normalizeTitle(item.title ?? "")}`,
            title: item.title ?? "Unknown",
            hours: 0,
            image: item.iconUrl ?? "",
            platform: "PS5" as const,
          }));

        const archiveGames = [...pcGames, ...ps5Games];
        const mostPlayed = pcGames.filter((game) => game.hours > 0).slice(0, 5);
        const recentlyPlayed = recents.map((game) => toCard(game, art));

        const totalHours = Math.round(
          steam?.stats?.totalHours ?? pcGames.reduce((sum, game) => sum + game.hours, 0),
        );
        const archiveStats: ArchiveStats = { pcCount: pcGames.length };

        const steamProfile = profiles[0];
        const steamUrl =
          steamProfile?.profileUrl ||
          (steamProfile?.steamId ? `https://steamcommunity.com/profiles/${steamProfile.steamId}/` : steamFallback.href);
        const steamCard: SteamCard = {
          subtitle: steamProfile?.nickname || steamFallback.subtitle,
          href: steamUrl,
        };
        const faceitUrl = faceit?.profileUrl || "#faceit";

        const faceitLive: FaceitLive = {
          avatarUrl: faceit?.avatarUrl || "",
          nickname: faceit?.nickname || fallbackFaceit.nickname,
          profileUrl: faceitUrl.startsWith("http") ? faceitUrl : fallbackFaceit.profileUrl,
          elo: faceit?.elo ?? fallbackFaceit.elo,
          level: faceit?.level ?? fallbackFaceit.level,
          matches: faceit?.lifetime?.matches ?? fallbackFaceit.matches,
          winRate: faceit?.lifetime?.winRate ?? fallbackFaceit.winRate,
          kd: faceit?.lifetime?.kd ?? fallbackFaceit.kd,
          adr: faceit?.lifetime?.adr ?? fallbackFaceit.adr,
          hs: faceit?.lifetime?.hs ?? fallbackFaceit.hs,
          gameLabel: faceit?.gameLabel || fallbackFaceit.gameLabel,
          seasonPeaks: seasonPeaks(faceit?.seasons),
        };

        const playerStats: PlayerStats = {
          psnId: psn?.psnId || fallbackPlayerStats.psnId,
          libraryGames: archiveGames.length,
          totalHours,
          achievements: psn?.trophies?.total ?? fallbackPlayerStats.achievements,
          psGames: psn ? ps5Games.length : fallbackPlayerStats.psGames,
          faceit: faceitLive,
        };

        setLive({
          psnProfile: buildPsnSnapshot(psn),
          discordProfile: toDiscordProfile(discord),
          loading,
          mostPlayed,
          recentlyPlayed,
          archiveGames,
          archiveStats,
          steam: steamCard,
          playerStats,
          nowPlaying: toNowPlaying(yandex),
          sources: [
            { id: "steam", label: "Steam", updatedAt: steam?.updatedAt, hasData: Boolean(steam), state: sourceState(steam ? steam.status : loading ? undefined : "unavailable", steam?.updatedAt) },
            { id: "faceit", label: "FACEIT", updatedAt: faceit?.updatedAt, hasData: Boolean(faceit), state: sourceState(faceit ? faceit.status : loading ? undefined : "unavailable", faceit?.updatedAt) },
            { id: "psn", label: "PlayStation", updatedAt: psn?.updatedAt, hasData: Boolean(psn), state: sourceState(psn ? psn.status : loading ? undefined : "unavailable", psn?.updatedAt) },
            { id: "discord", label: "Discord", updatedAt: discord?.updatedAt, hasData: Boolean(discord), state: sourceState(discord ? discord.status : loading ? undefined : "unavailable", discord?.updatedAt) },
            { id: "yandex", label: "Яндекс Музыка", updatedAt: yandex?.updatedAt, hasData: Boolean(yandex?.title?.trim()), state: sourceState(yandex ? yandex.status : loading ? undefined : "unavailable", yandex?.updatedAt) },
          ],
        });
    };

    const idle = (callback: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(() => callback(), { timeout: 1200 });
      else window.setTimeout(callback, 120);
    };

    (async () => {
      try {
        const [steam, yandex] = await Promise.all([
          loadJsonCached<SteamSnapshot>("steam.json"),
          loadJsonCached<YandexMusicSnapshot>("yandex-music.json"),
        ]);
        if (cancelled) return;
        applySnapshots(steam, null, null, null, yandex, true);
        await new Promise<void>((resolve) => idle(resolve));
        if (cancelled) return;
        const [faceit, discord, psn] = await Promise.all([
          loadJsonCached<FaceitSnapshot>("faceit.json"),
          loadJsonCached<DiscordSnapshot>("discord.json"),
          loadJsonCached<PsnSnapshot>("psn.json"),
        ]);
        if (cancelled) return;
        applySnapshots(steam, faceit, discord, psn, yandex, false);
      } catch {
        if (cancelled) return;
        setLive({ ...fallbackLive, loading: false, sources: fallbackLive.sources.map((source) => ({ ...source, state: "unavailable" })) });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return <LiveDataContext.Provider value={live}>{children}</LiveDataContext.Provider>;
}
