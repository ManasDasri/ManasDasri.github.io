'use client';

import { useEffect, useState } from 'react';
import { listenbrainz } from '@/lib/data';

// One line under the name: what's playing now, or the last track, from ListenBrainz.
// Its API is public and allows browser requests, so there's no server in between.
const API = 'https://api.listenbrainz.org/1/user/';
const POLL_MS = 60_000;

const ago = (uts) => {
  const mins = Math.round((Date.now() / 1000 - uts) / 60);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  if (mins < 60) return rtf.format(-mins, 'minute');
  if (mins < 60 * 24) return rtf.format(-Math.round(mins / 60), 'hour');
  return rtf.format(-Math.round(mins / 1440), 'day');
};

const first = (d) => d?.payload?.listens?.[0];

export default function NowPlaying() {
  const [track, setTrack] = useState(null);

  useEffect(() => {
    const user = listenbrainz.user && encodeURIComponent(listenbrainz.user);
    if (!user) return;
    let alive = true;
    const get = (path) => fetch(API + user + path).then((r) => (r.ok ? r.json() : null)).then(first).catch(() => null);
    const load = async () => {
      if (document.hidden) return;
      const now = await get('/playing-now');
      const l = now ?? (await get('/listens?count=1'));
      if (!alive) return;
      const m = l?.track_metadata;
      const map = m?.mbid_mapping;
      setTrack(
        m && {
          title: m.track_name,
          artist: m.artist_name,
          playing: !!now,
          playedAt: l.listened_at,
          url: `https://listenbrainz.org/user/${user}/`,
          art: map?.caa_release_mbid && map?.caa_id ? `https://coverartarchive.org/release/${map.caa_release_mbid}/${map.caa_id}-250.jpg` : null,
        }
      );
    };
    load();
    const t = setInterval(load, POLL_MS);
    const onShow = () => !document.hidden && load();
    document.addEventListener('visibilitychange', onShow);
    return () => {
      alive = false;
      clearInterval(t);
      document.removeEventListener('visibilitychange', onShow);
    };
  }, []);

  if (!track) return null;
  return (
    <a
      href={track.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pointer-events-auto group inline-flex items-center gap-2.5 mt-3 max-w-full font-mono text-xs text-mute no-underline"
    >
      {track.art && <img src={track.art} alt="" width={22} height={22} className="w-[22px] h-[22px] rounded-[3px] ring-1 ring-line object-cover shrink-0" />}
      {track.playing ? (
        <span className="eq" aria-label="playing now">
          <span />
          <span />
          <span />
        </span>
      ) : (
        <span aria-hidden="true">♪</span>
      )}
      <span className="truncate">
        <span className="text-text group-hover:text-signal transition-colors">{track.title}</span>
        {track.artist && <span> · {track.artist}</span>}
        {!track.playing && track.playedAt && <span> · {ago(+track.playedAt)}</span>}
      </span>
    </a>
  );
}
