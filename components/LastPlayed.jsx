'use client';

import { useEffect, useState } from 'react';
import Glass from './Glass';
import { lastfm } from '@/lib/data';

export default function LastPlayed() {
  const [track, setTrack] = useState(null);
  useEffect(() => {
    if (!lastfm.user) return;
    const q = new URLSearchParams({ method: 'user.getrecenttracks', user: lastfm.user, api_key: lastfm.key, format: 'json', limit: 1 });
    fetch(`https://ws.audioscrobbler.com/2.0/?${q}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setTrack([d?.recenttracks?.track].flat()[0] ?? null))
      .catch(() => {});
  }, []);
  if (!track) return null;
  return (
    <p className="last-played">
      <Glass name="music" size={19} /> {track['@attr']?.nowplaying ? 'Now playing' : 'Last played'} <span aria-hidden="true">—</span>{' '}
      <a href={track.url} target="_blank" rel="noopener noreferrer">{track.name}</a> · {track.artist['#text']}
    </p>
  );
}
