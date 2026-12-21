import { useMemo, useRef, useState } from 'react';
import type { Game } from '../data/games';
import { filterArchive, safeExternalUrl, sortArchive } from '../data/artFacts';
import type { ArchiveOrder } from '../data/artFacts';
import './archive.css';

type Props = { games: Game[]; loading: boolean; initialQuery: string; close: () => void };

function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>;
}

export function ArchiveCatalog({ games, loading, initialQuery, close }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [platform, setPlatform] = useState('all');
  const [order, setOrder] = useState<ArchiveOrder>('hours');
  const search = useRef<HTMLInputElement>(null);
  const library = useMemo(() => sortArchive(filterArchive(games, query, platform), order), [games, query, platform, order]);

  function reset() { setQuery(''); setPlatform('all'); search.current?.focus(); }

  return <>
    <div className="catalog-topbar">
      <p>22 / АРХИВ</p>
      <button className="catalog-close" aria-label="Закрыть" onClick={close}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
    </div>
    <div className="catalog-heading"><h2 id="panel-title">Весь архив<span>.</span></h2><span className="catalog-total"><span className="archive-sr-only">Всего игр: </span>{loading ? '—' : games.length}</span></div>
    <div className="catalog-tools">
      <div className="catalog-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
        <input ref={search} aria-label="Найти игру" type="search" placeholder="Найти игру" value={query} onChange={e => setQuery(e.target.value)} />
        {query && <button aria-label="Очистить поиск" onClick={() => { setQuery(''); search.current?.focus(); }}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg></button>}
      </div>
      <label className="catalog-sort"><span className="archive-sr-only">Сортировка</span><select value={order} onChange={e => setOrder(e.target.value as ArchiveOrder)}><option value="hours">По часам</option><option value="title">По названию</option></select><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></label>
      <div className="catalog-filters" role="group" aria-label="Платформа">
        <button aria-pressed={platform === 'all'} onClick={() => setPlatform('all')}>Все игры</button>
        <button aria-pressed={platform === 'PC'} aria-label="PC · Steam" onClick={() => setPlatform('PC')}><span className="filter-long">PC · Steam</span><span className="filter-short">PC</span></button>
        <button aria-pressed={platform === 'PS5'} aria-label="PlayStation" onClick={() => setPlatform('PS5')}><span className="filter-long">PlayStation</span><span className="filter-short">PS5</span></button>
      </div>
      <p className="catalog-summary" aria-live="polite" aria-atomic="true">{loading ? 'Загружаю библиотеку…' : `Найдено: ${library.length}`}</p>
    </div>
    <svg className="catalog-thread" viewBox="0 0 1200 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25C140-10 230 68 420 31S740-2 925 21s183 16 275 2" /></svg>
    {loading ? <p className="catalog-empty" role="status">Собираю твою коллекцию…</p> : library.length ? <div className="catalog-grid">
      {library.map(game => {
        const steam = game.platform === 'PC' && /^\d+$/.test(game.id);
        const content = <><div className="catalog-art"><span className="catalog-fallback" aria-hidden="true">{game.title.slice(0, 1)}</span>{game.image && <img src={safeExternalUrl(game.image)} alt="" loading="lazy" width="460" height="215" onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />}</div><div className="catalog-game-copy"><h3>{game.title}</h3><p>{game.platform} · {game.platform === 'PS5' ? 'В коллекции' : Number.isFinite(game.hours) ? `${Math.round(game.hours).toLocaleString('ru-RU')} ч` : 'Время неизвестно'}</p>{steam && <span className="catalog-game-arrow"><Arrow /></span>}</div></>;
        return <article className="catalog-game" key={`${game.platform}-${game.id}`}>{steam ? <a href={`https://store.steampowered.com/app/${game.id}/`} target="_blank" rel="noopener noreferrer" aria-label={`${game.title} — открыть в Steam`}>{content}</a> : <div>{content}</div>}</article>;
      })}
    </div> : <div className="catalog-empty"><h3>{games.length ? 'Ничего не нашлось.' : 'Коллекция пока недоступна.'}</h3><p>{games.length ? 'Попробуй другое название или выбери все платформы.' : 'Попробуй обновить страницу немного позже.'}</p>{games.length > 0 && <button className="outline" onClick={reset}>Сбросить поиск <Arrow /></button>}</div>}
  </>;
}
