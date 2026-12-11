'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
    if (error?.name !== 'ChunkLoadError') return;
    try {
      const last = Number(sessionStorage.getItem('chunk-reload'));
      if (Date.now() - last < 60000) return;
      sessionStorage.setItem('chunk-reload', Date.now());
    } catch {
      return;
    }
    location.reload();
  }, [error]);

  return (
    <main id="main" className="max-w-[47rem] mx-auto min-h-screen flex flex-col justify-center px-6 sm:px-9">
      <h1 className="text-[2rem] leading-tight">Something broke on this page.</h1>
      <p className="mt-2 text-[14px] text-mute">Reloading usually fixes it. If it doesn&rsquo;t, <a href="mailto:dasarimanas049@gmail.com" className="underline">tell me</a>.</p>
      <p className="flex gap-2.5 mt-6">
        <button type="button" className="btn btn-solid" onClick={() => location.reload()}>Reload</button>
        <button type="button" className="btn" onClick={reset}>Try again</button>
        <a href="/" className="btn">Home</a>
      </p>
    </main>
  );
}
