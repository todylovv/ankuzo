import { useDeferredValue, useMemo, useState } from 'react';
import { useLiveData } from '../data/useLiveData';
import { filterPsnGames, type PsnGame } from './psnFacts.js';
import { GameCover, SnapshotNote, TrophySummary } from './PlayStation';
import './playstation.css';

function CatalogGame({game,expanded,toggle,preferred}:{game:PsnGame;expanded:boolean;toggle:()=>void;preferred:string}){
  const [chosen,setChosen]=useState('');
  const version=game.versions.find(v=>v.platform===chosen)??game.versions.find(v=>v.platform===preferred)??game.versions[0];
  const detailId=`ps-detail-${game.id}`;
  return <article className={`ps-catalog-game${expanded?' expanded':''}`}>
    <button className="ps-game-toggle" aria-expanded={expanded} aria-controls={detailId} onClick={toggle}>
      <GameCover game={game} version={version}/><span className="ps-game-title">{game.title}<span className="ps-chevron" aria-hidden="true">⌄</span></span>
    </button>
    <div className="ps-game-detail" id={detailId} hidden={!expanded}>
      <div className="ps-version-picker" aria-label={`Версия ${game.title}`}>{game.versions.map(v=><button key={v.platform} aria-pressed={version.platform===v.platform} onClick={()=>setChosen(v.platform)}>{v.platform}</button>)}</div>
      {version.progress===null?<p>Прогресс трофеев пока неизвестен.</p>:<><div className="ps-progress-caption"><span>Прогресс трофеев</span><strong>{version.progress}%</strong></div><div className="ps-progress-rail" role="progressbar" aria-label={`Трофеи ${game.title}, ${version.platform}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={version.progress}><i style={{width:`${version.progress}%`}}/></div></>}
      <p className="ps-detail-note">Детальные трофеи пока не загружены.</p>
    </div>
  </article>;
}

export function PlayStationCatalog({initialGame}:{initialGame:string}){
  const {psnProfile,loading}=useLiveData();
  const [query,setQuery]=useState('');
  const [platform,setPlatform]=useState('all');
  const [expanded,setExpanded]=useState(initialGame);
  const deferredQuery=useDeferredValue(query);
  const games=useMemo(()=>{
    const filtered=filterPsnGames(psnProfile.games,deferredQuery,platform);
    return initialGame?[...filtered].sort((a,b)=>Number(b.id===initialGame)-Number(a.id===initialGame)):filtered;
  },[psnProfile.games,deferredQuery,platform,initialGame]);
  return <div className="ps-catalog">
    <TrophySummary profile={psnProfile}/><SnapshotNote profile={psnProfile}/>
    <div className="ps-catalog-controls"><label className="ps-search"><span>Найти игру</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Название игры"/></label><fieldset><legend>Платформа</legend>{[['all','Все'],['PS5','PS5'],['PS4','PS4']].map(([value,label])=><button type="button" key={value} aria-pressed={platform===value} onClick={()=>setPlatform(value)}>{label}</button>)}</fieldset></div>
    <p className="ps-results" role="status">{loading?'Загружаю библиотеку…':`Игр: ${games.length} · версии PS4 и PS5 объединены`}</p>
    {games.length?<div className="ps-catalog-grid">{games.map(game=><CatalogGame key={`${game.id}-${platform}`} game={game} preferred={platform} expanded={expanded===game.id} toggle={()=>setExpanded(expanded===game.id?'':game.id)}/>)}</div>:!loading&&<div className="ps-empty"><span aria-hidden="true">♠</span><h3>{psnProfile.games.length?'Игра не найдена':'Библиотека пока недоступна'}</h3><p>{psnProfile.games.length?'Попробуй другое название или выбери все платформы.':'Сохранённые данные появятся после успешной синхронизации PSN.'}</p>{psnProfile.games.length>0&&<button className="outline" onClick={()=>{setQuery('');setPlatform('all')}}>Сбросить поиск <span>↗</span></button>}</div>}
  </div>;
}
