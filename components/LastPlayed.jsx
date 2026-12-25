'use client';

import { useEffect, useState } from 'react';
import Glass from './Glass';
import { lastfm } from '@/lib/data';

export default function LastPlayed() {
  const [track, setTrack] = useState(null);
  useEffect(() => {
    const ask = () => {
      if (document.hidden) return;
      fetch(`https://lastfm-last-played.biancarosa.com.br/${lastfm}/latest-song`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => d?.track?.name && setTrack(d.track))
        .catch(() => {});
    };
    ask();
    const again = setInterval(ask, 30000);
    document.addEventListener('visibilitychange', ask);
    return () => {
      clearInterval(again);
      document.removeEventListener('visibilitychange', ask);
    };
  }, []);
  const live = String(track?.['@attr']?.nowplaying) === 'true';
  useEffect(() => {
    dispatchEvent(new CustomEvent('music', { detail: live }));
  }, [live]);
  if (!track) return null;
  return (
    <p className="last-played">
      {live ? <span className="eq" aria-hidden="true"><i /><i /><i /><i /><i /></span> : <Glass name="music" size={19} />} {live ? 'Now playing' : 'Last played'} <span aria-hidden="true">—</span>{' '}
      <a href={track.url} target="_blank" rel="noopener noreferrer">{track.name.replace(/\s*[([](with|feat|ft)\b.*?[)\]]/i, '')}</a> · {track.artist['#text']}
    </p>
  );
}
