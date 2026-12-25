'use client';

import { useEffect, useState } from 'react';
import Glass from './Glass';
import { lastfm } from '@/lib/data';

export default function LastPlayed() {
  const [track, setTrack] = useState(null);
  useEffect(() => {
    fetch(`https://lastfm-last-played.biancarosa.com.br/${lastfm}/latest-song`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setTrack(d?.track?.name ? d.track : null))
      .catch(() => {});
  }, []);
  if (!track) return null;
  return (
    <p className="last-played">
      <Glass name="music" size={19} /> {track['@attr']?.nowplaying ? 'Now playing' : 'Last played'} <span aria-hidden="true">—</span>{' '}
      <a href={track.url} target="_blank" rel="noopener noreferrer">{track.name.replace(/\s*[([](with|feat|ft)\b.*?[)\]]/i, '')}</a> · {track.artist['#text']}
    </p>
  );
}
