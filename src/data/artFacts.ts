import type { Game } from './games';

export function selectDeck(recent: Game[], mostPlayed: Game[]): (Game | null)[] {
  const pool = recent.length ? recent : mostPlayed;
  const unique = [...new Map(pool.map(game => [game.id, game])).values()].slice(0, 5);
  return Array.from({ length: 5 }, (_, i) => unique[i] ?? null);
}
export function filterArchive(games: Game[], query: string, platform: string): Game[] {
  const search = query.trim().normalize('NFKC').toLocaleLowerCase('ru');
  return games.filter(game => (platform === 'all' || game.platform === platform)
    && game.title.normalize('NFKC').toLocaleLowerCase('ru').includes(search));
}
export function safeExternalUrl(url: string, fallback = ''): string {
  try { const parsed = new URL(url); return parsed.protocol === 'https:' ? parsed.href : fallback; }
  catch { return fallback; }
}
export function safeImageUrl(url: string, fallback = ''): string {
  if (/^\/(?!\/)/.test(url)) return url;
  return safeExternalUrl(url, fallback);
}
export function formatMetric(value: number, available: boolean): string {
  return available && Number.isFinite(value) ? Math.round(value).toLocaleString('ru-RU') : '—';
}

export type ArchiveOrder = 'hours' | 'title';
const archiveTitles = new Intl.Collator('ru', { numeric: true, sensitivity: 'base' });
export function sortArchive(games: Game[], order: ArchiveOrder): Game[] {
  const playtime = (game: Game) => game.platform === 'PC' && Number.isFinite(game.hours) ? Math.max(0, game.hours) : -1;
  return [...games].sort((a, b) => (order === 'hours' ? playtime(b) - playtime(a) : 0) || archiveTitles.compare(a.title, b.title));
}
