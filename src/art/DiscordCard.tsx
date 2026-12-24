import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { DiscordProfile } from '../data/discordProfile';
import { discordAppearance } from '../data/discordAppearance';
import { safeExternalUrl } from '../data/artFacts';
import './discord-card.css';

const statusLabels = {
  online: 'В сети', idle: 'Не активен', dnd: 'Не беспокоить', offline: 'Не в сети', unknown: '',
};

const assets = `${import.meta.env.BASE_URL}art/discord/`;
const cdn = 'https://cdn.discordapp.com';
const knownMedia: Readonly<Record<string, string>> = {
  '/avatars/514852654552186880/bb8378990f84fc297b76327ca079be8a.webp': 'avatar.webp',
  '/banners/514852654552186880/a_425339cf552e3bfa72521e18d3d36910.gif': 'banner.webp',
  '/avatar-decoration-presets/a_6f272deccc1cdebfb82a032a80af5564.png': 'avatar-decoration-static.webp',
  '/assets/collectibles/nameplates/nameplate_bonanza/twilight_dusk/static.png': 'twilight-dusk.png',
  '/assets/collectibles/nameplates/nameplate_bonanza/twilight_dusk/asset.webm': 'twilight-dusk.webm',
};

const portraitBadges = [
  ['Server Boost', 'badge-server-boost.svg'],
  ['Nitro · Gold', 'badge-nitro-gold.svg'],
  ['Возраст аккаунта · 8 лет', 'badge-account-age.svg'],
  ['Подарки Discord · Icon', 'badge-gifting.png'],
  ['Разнообразие игр · Voyager', 'badge-game-variety.svg'],
  ['Игровое время · Serious', 'badge-game-time.svg'],
] as const;

let webmVideoSupport: boolean | null = null;
function supportsWebmVideo() {
  if (webmVideoSupport !== null) return webmVideoSupport;
  try {
    const probe = document.createElement('video');
    webmVideoSupport = Boolean(probe.canPlayType && probe.canPlayType('video/webm; codecs="vp9"'));
  } catch {
    webmVideoSupport = false;
  }
  return webmVideoSupport;
}

const publicBadges: Readonly<Record<string, readonly [string, string]>> = {
  HOUSE_BRAVERY: ['HypeSquad Bravery', 'badge-bravery.svg'],
  NITRO: ['Nitro', 'badge-nitro.svg'],
};

function DiscordBadges({ profile, fromPortrait }: { profile: DiscordProfile; fromPortrait: boolean }) {
  if (!fromPortrait && !profile.badges.length) return null;
  return <ul className="discord-badges" aria-label="Значки профиля Discord">
    {fromPortrait ? portraitBadges.map(([label, file]) =>
      <li key={file} title={label}><DiscordMedia src={assets + file} alt={label} width={22} height={22} /></li>
    ) : [...new Set(profile.badges)].map(flag => {
      const badge = Object.hasOwn(publicBadges, flag) ? publicBadges[flag] : undefined;
      if (!badge) return <li key={flag}>{flag.replaceAll('_', ' ')}</li>;
      const [label, file] = badge;
      return <li key={flag} title={label}><DiscordMedia src={assets + file} alt={label} width={22} height={22} /></li>;
    })}
  </ul>;
}

function mediaUrl(value: string) {
  const url = safeExternalUrl(value);
  if (!url) return '';
  const { origin, pathname } = new URL(url);
  const localFile = origin === cdn ? knownMedia[pathname] : undefined;
  return localFile ? assets + localFile : url;
}

function DiscordMedia({ src, alt = '', className, width, height }: {
  src: string; alt?: string; className?: string; width?: number; height?: number;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return <img src={src} alt={alt} className={className} width={width} height={height}
    loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

function Nameplate({ image, video, animated }: { image: string; video: string; animated: boolean }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  return <div className="discord-nameplate" aria-hidden="true">
    <DiscordMedia src={image} />
    {animated && video && !videoFailed && <video src={video} poster={image || undefined}
      className={playing ? 'is-playing' : undefined} autoPlay muted playsInline loop
      onPlaying={() => setPlaying(true)} onError={() => setVideoFailed(true)} />}
  </div>;
}

export function DiscordCard({ profile, copy }: { profile: DiscordProfile; copy: () => void }) {
  const card = useRef<HTMLElement>(null);
  const [mediaReady, setMediaReady] = useState(false);
  const [animated, setAnimated] = useState(false);
  const [webmSupport] = useState(() => supportsWebmVideo());
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const el = card.current;
    const root = el?.closest<HTMLElement>('.art-root');
    const scene = el?.closest<HTMLElement>('.scene');
    if (!el || !root || !scene) return;

    const life = new AbortController();
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const update = () => {
      const visible = inView && scene.getAttribute('aria-hidden') !== 'true';
      if (visible) setMediaReady(true);
      setAnimated(visible && !document.hidden && !reduceMotion.matches && root.dataset.quality !== 'off');
    };
    const intersection = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); });
    const observer = new MutationObserver(update);
    intersection.observe(el);
    observer.observe(scene, { attributes: true, attributeFilter: ['aria-hidden'] });
    root.addEventListener('ankuzo:quality-change', update, { signal: life.signal });
    document.addEventListener('visibilitychange', update, { signal: life.signal });
    reduceMotion.addEventListener('change', update, { signal: life.signal });
    return () => { life.abort(); intersection.disconnect(); observer.disconnect(); };
  }, []);

  const matchesOwner = profile.username === discordAppearance.username;
  const appearance = matchesOwner ? discordAppearance : undefined;
  const status = profile.customStatus || appearance?.status;
  const presence = profile.presence;
  const presenceLabel = statusLabels[presence];
  const capturedStatus = !profile.customStatus && appearance;
  const bio = profile.bio || appearance?.bio;
  const joined = new Date(profile.createdAt);
  const joinedLabel = Number.isNaN(joined.getTime()) ? '' : joined.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  const [nameColor, highlightColor] = profile.nameStyle.colors;
  const style = { '--discord-name-1': nameColor || '#e8a0b7', '--discord-name-2': highlightColor || '#fff5f7' } as CSSProperties;
  const avatar = mediaReady ? mediaUrl(profile.avatarUrl) : '';
  const staticBanner = mediaReady ? mediaUrl(profile.bannerUrl) : '';
  const staticDecoration = mediaReady ? mediaUrl(profile.decorationUrl) : '';
  const banner = animated && staticBanner === assets + 'banner.webp' ? assets + 'banner-motion.webp' : staticBanner;
  const decoration = animated && staticDecoration === assets + 'avatar-decoration-static.webp'
    ? assets + 'avatar-decoration.webp'
    : staticDecoration;
  const bannerVideo = webmSupport && !videoFailed && animated && staticBanner === assets + 'banner.webp';
  const decorationVideo = webmSupport && !videoFailed && animated && staticDecoration === assets + 'avatar-decoration-static.webp';
  const plateImage = mediaReady ? mediaUrl(profile.nameplate?.imageUrl ?? '') : '';
  const plateVideo = mediaReady ? mediaUrl(profile.nameplate?.videoUrl ?? '') : '';

  return <article className="discord-profile" aria-label="Мой профиль Discord" ref={card} style={style}>
    {matchesOwner && <div className="discord-frame" aria-hidden="true">
      {mediaReady && <DiscordMedia src={assets + 'mariposa-white.webp'} className="discord-frame-art" width={780} height={422} />}
    </div>}
    <div className="discord-profile-surface">
      <div className="discord-banner">
        {bannerVideo
          ? <video src={assets + 'banner-motion.webm'} poster={staticBanner || undefined} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" onError={() => setVideoFailed(true)} />
          : <DiscordMedia key={banner} src={banner} alt="Баннер профиля Discord" width={600} height={240} />}
      </div>
      <div className="discord-body">
        <div className="discord-profile-top">
          <div className="discord-avatar">
            <span aria-hidden="true">{profile.displayName.slice(0, 1)}</span>
            <DiscordMedia key={`avatar:${avatar}`} src={avatar} className="avatar-image" width={80} height={80} alt={`Аватар ${profile.username}`} />
            {decorationVideo
              ? <video className="avatar-decoration" src={assets + 'avatar-decoration.webm'} poster={staticDecoration || undefined} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" onError={() => setVideoFailed(true)} />
              : <DiscordMedia key={`decoration:${decoration}`} src={decoration} className="avatar-decoration" width={96} height={96} />}
            {presence !== 'unknown' && <span className={`discord-presence ${presence}`} role="img" title={presenceLabel} aria-label={presenceLabel} />}
          </div>
          {status && <p className="discord-custom-status">{status}
            {capturedStatus && <span className="discord-status-source">
              {presence === 'unknown' ? `${statusLabels[capturedStatus.presence]} · ` : ''}на скриншоте
            </span>}
          </p>}
        </div>
        <div className="discord-heading">
          {(plateImage || plateVideo) && <Nameplate key={plateImage + plateVideo} image={plateImage} video={plateVideo} animated={animated} />}
          <h3 data-font={mediaReady ? profile.nameStyle.fontId : undefined} data-effect={animated ? profile.nameStyle.effectId : undefined}
            className="discord-styled-name">{profile.displayName}</h3>
          <div className="discord-byline"><span>@{profile.username}</span>{appearance?.tagline && <em>{appearance.tagline}</em>}</div>
        </div>
        <DiscordBadges profile={profile} fromPortrait={matchesOwner} />
        {bio && <p className="discord-bio">{bio}</p>}
        <div className="discord-card-footer">
          {joinedLabel && <p className="discord-joined">В Discord с <time dateTime={profile.createdAt}>{joinedLabel}</time></p>}
          <button type="button" className="discord-copy" onClick={copy} aria-label={`Скопировать Discord ${profile.username}`}>
            <span className="discord-copy-icon" aria-hidden="true" />Скопировать ник
          </button>
        </div>
      </div>
    </div>
  </article>;
}
