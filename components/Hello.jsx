'use client';

import { useEffect, useState } from 'react';

const HELLOS = [
  ['en', 'hello'], ['fr', 'bonjour'], ['te', 'నమస్కారం'], ['ja', 'こんにちは'], ['es', 'hola'], ['hi', 'नमस्ते'],
  ['zh', '你好'], ['it', 'ciao'], ['kn', 'ನಮಸ್ಕಾರ'], ['ko', '안녕하세요'], ['ta', 'வணக்கம்'], ['pt', 'olá'],
];

export default function Hello() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const next = setInterval(() => setI((n) => (n + 1) % HELLOS.length), 2200);
    return () => clearInterval(next);
  }, []);
  const [lang, word] = HELLOS[i];
  return (
    <>
      <span className="sr-only">Say hello!</span>
      <span aria-hidden="true">Say <span key={lang} lang={lang} className={i ? 'hi-word' : undefined}>{word}!</span></span>
    </>
  );
}
