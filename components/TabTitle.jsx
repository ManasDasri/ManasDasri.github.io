'use client';

import { useEffect } from 'react';

// While the tab is in the background, its title becomes a slideshow of what I do; coming back
// puts the page's own title back.
const TITLES = ['Manas Dasari', 'Open source contributor', 'Developer', 'ML experiments', 'Come back soon'];

export default function TabTitle() {
  useEffect(() => {
    let id, own;
    const onChange = () => {
      clearInterval(id);
      if (!document.hidden) { if (own) document.title = own; own = null; return; }
      own = document.title;
      let i = 0;
      document.title = TITLES[0];
      id = setInterval(() => (document.title = TITLES[(i = (i + 1) % TITLES.length)]), 2000);
    };
    document.addEventListener('visibilitychange', onChange);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onChange); if (own) document.title = own; };
  }, []);
  return null;
}
