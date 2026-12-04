'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { DOCS } from '@/lib/docs';
import Popcon from './Popcon';

// The site's document viewer. A link with data-doc="id" (lib/docs.js) opens it in place of a
// new tab, as a print job: a printer's slot sits at the top of a dotted desk and the pages
// feed out of it, an ink roller running down each as it prints, then rest a little askew and
// tilt toward the pointer. Closing feeds them back in. Pages are drawn with pdf.js (loaded
// only on first open) with the PDF's own links kept clickable on top. A floating bar has the
// page count, zoom, download, a new-tab link and close; Esc closes, + and - zoom. Cmd- or
// middle-click on the link still opens a new tab, and without JavaScript the link is a plain
// link to the file. The open document is in the address (#doc=id), so it can be shared.

let pdfjs;
const loadPdfjs = async () => {
  if (pdfjs) return pdfjs;
  pdfjs = await import('pdfjs-dist/legacy/build/pdf.min.mjs');
  // served as a plain file (copied from node_modules by the prebuild script): the bundler's
  // minifier can't parse pdf.js's worker
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  return pdfjs;
};

function Sheet({ pdf, n, i, scale, sizeHint, onVisible, onPrinted }) {
  const ref = useRef(null);
  const canvasRef = useRef(null);
  const [links, setLinks] = useState([]);
  const [size, setSize] = useState(null);

  useEffect(() => {
    let task, alive = true;
    (async () => {
      const page = await pdf.getPage(n);
      const vp = page.getViewport({ scale });
      const dpr = Math.min(2, devicePixelRatio || 1);
      const c = canvasRef.current;
      if (!alive || !c) return;
      c.width = Math.floor(vp.width * dpr);
      c.height = Math.floor(vp.height * dpr);
      setSize({ w: vp.width, h: vp.height });
      task = page.render({ canvasContext: c.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null });
      await task.promise;
      if (!alive) return;
      onPrinted(n, c);
      // the PDF's links, as real links over the sheet
      const notes = await page.getAnnotations();
      setLinks(
        notes
          .filter((a) => a.subtype === 'Link' && /^(https?:|mailto:)/i.test(a.url ?? ''))
          .map((a) => {
            const [x1, y1, x2, y2] = vp.convertToViewportRectangle(a.rect);
            return { url: a.url, x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
          })
      );
    })().catch(() => {});
    return () => {
      alive = false;
      task?.cancel();
    };
  }, [pdf, n, scale]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && onVisible(n), { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [n, onVisible]);

  return (
    <div
      ref={ref}
      className="doc-sheet"
      style={{ width: size?.w ?? sizeHint.w * scale, height: size?.h ?? sizeHint.h * scale, '--n': i }}
      aria-label={`Page ${n}`}
    >
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      {links.map((l, i) => (
        <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className="doc-link" style={{ left: l.x, top: l.y, width: l.w, height: l.h }} aria-label={l.url.replace(/^mailto:/, '')} />
      ))}
    </div>
  );
}

// pdf.js and the document, fetched once and kept, so a second open (or a hover first) is instant
const loading = {};
const loadDoc = (id) =>
  (loading[id] ??= loadPdfjs()
    .then((lib) => lib.getDocument(DOCS[id].file).promise)
    .then(async (p) => ({ pdf: p, size: (await p.getPage(1)).getViewport({ scale: 1 }) })));

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const FEED = 1150; // ms for a page to print out of the slot
const UNFEED = 600;

const announce = (state, from) => window.dispatchEvent(new CustomEvent('doc-state', { detail: { state, from } }));

export default function DocViewer() {
  const dialog = useRef(null);
  const stack = useRef(null);
  const fromRef = useRef(null);
  const canvases = useRef(new Map()); // page number → its rendered canvas
  const phaseRef = useRef('closed');
  const [doc, setDoc] = useState(null); // { id, ...DOCS[id] }
  const [pdf, setPdf] = useState(null);
  const [first, setFirst] = useState(null); // page 1's size at scale 1
  const [error, setError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(1);
  const [page, setPage] = useState(1);
  const [phase, setPhaseState] = useState('closed'); // opening, open, closing
  const setPhase = (v) => {
    phaseRef.current = v;
    setPhaseState(v);
  };

  const open = useCallback(async (id, from) => {
    const d = DOCS[id];
    if (!d) return;
    fromRef.current = from ?? null;
    setDoc({ id, ...d });
    setPdf(null);
    setError(false);
    setZoom(1);
    setPage(1);
    canvases.current.clear();
    setPhase('opening');
    dialog.current?.showModal();
    announce('opening', fromRef.current);
    if (location.hash !== `#doc=${id}`) history.replaceState(null, '', `#doc=${id}`);
    try {
      const { pdf: p, size } = await loadDoc(id);
      setFit(Math.min(1.5, (Math.min(innerWidth, 900) - 48) / size.width));
      setFirst({ w: size.width, h: size.height });
      setPdf(p);
    } catch {
      setError(true);
    }
  }, []);

  // the first page is drawn (still hidden): print it out of the slot, then it's open
  const onPrinted = useCallback(async (n, canvas) => {
    canvases.current.set(n, canvas);
    if (n !== 1 || phaseRef.current !== 'opening') return;
    if (!reduced()) {
      setPhase('feeding');
      await wait(FEED);
    }
    if (phaseRef.current === 'opening' || phaseRef.current === 'feeding') setPhase('open');
  }, []);

  const finish = useCallback(() => {
    dialog.current?.close();
    setPhase('closed');
    announce('closed', fromRef.current);
  }, []);

  // feed the pages back into the slot, then close
  const close = useCallback(async () => {
    if (phaseRef.current === 'closing') return;
    if (reduced() || phaseRef.current !== 'open') return finish();
    setPhase('closing');
    await wait(UNFEED);
    finish();
  }, [finish]);

  // the sheet under the pointer leans toward it, with a glare where the light would catch
  const tilt = (e) => {
    const sheet = e.target.closest?.('.doc-sheet');
    document.querySelectorAll('.doc-sheet.is-tilted').forEach((el) => el !== sheet && el.classList.remove('is-tilted'));
    if (!sheet || reduced()) return;
    const r = sheet.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    sheet.classList.add('is-tilted');
    sheet.style.setProperty('--ry', `${(x - 0.5) * 3}deg`);
    sheet.style.setProperty('--rx', `${(0.5 - y) * 2}deg`);
    sheet.style.setProperty('--gx', `${x * 100}%`);
    sheet.style.setProperty('--gy', `${y * 100}%`);
  };

  useEffect(() => {
    // any link marked data-doc opens here, unless it's a modified or middle click; hovering
    // one fetches the document ahead
    const onClick = (e) => {
      const a = e.target.closest?.('a[data-doc]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(a.dataset.doc, a);
    };
    const warm = (e) => {
      const a = e.target.closest?.('a[data-doc]');
      if (a && DOCS[a.dataset.doc]) loadDoc(a.dataset.doc).catch(() => {});
    };
    const onOpen = (e) => open(e.detail.id, e.detail.from);
    document.addEventListener('click', onClick);
    document.addEventListener('pointerover', warm);
    document.addEventListener('focusin', warm);
    window.addEventListener('open-doc', onOpen);
    const m = location.hash.match(/^#doc=(\w+)/);
    if (m) open(m[1]);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('pointerover', warm);
      document.removeEventListener('focusin', warm);
      window.removeEventListener('open-doc', onOpen);
    };
  }, [open]);

  useEffect(() => {
    const d = dialog.current;
    const onClose = () => {
      setDoc(null);
      setPdf(null);
      if (location.hash.startsWith('#doc=')) history.replaceState(null, '', location.pathname + location.search);
    };
    // Esc: float back rather than vanish
    const onCancel = (e) => {
      e.preventDefault();
      close();
    };
    const onKey = (e) => {
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(2.5, z + 0.25));
      if (e.key === '-') setZoom((z) => Math.max(0.5, z - 0.25));
    };
    d.addEventListener('close', onClose);
    d.addEventListener('cancel', onCancel);
    d.addEventListener('keydown', onKey);
    return () => {
      d.removeEventListener('close', onClose);
      d.removeEventListener('cancel', onCancel);
      d.removeEventListener('keydown', onKey);
    };
  }, [close]);

  const scale = fit * zoom;
  const btn = 'w-8 h-8 grid place-items-center rounded-md text-mute hover:text-signal hover:bg-raised transition-colors no-underline';

  return (
    <dialog
      ref={dialog}
      aria-label={doc ? `${doc.title}, in a document viewer` : 'Document viewer'}
      className={`doc-viewer${phase === 'closing' ? ' closing' : ''}`}
      // a click on the backdrop (the dialog itself, outside the pages) closes it
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      {doc && (
        <>
          <div className="doc-bar">
            <span className="font-mono text-xs text-text truncate">
              {doc.title}
              <span className="text-mute">{pdf ? ` · page ${page} of ${pdf.numPages}` : error ? '' : ' · printing…'}</span>
            </span>
            <span className="flex items-center gap-0.5">
              <button type="button" className={btn} onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))} aria-label="Zoom out"><Popcon name="zoomOut" /></button>
              <button type="button" className={`${btn} !w-auto px-2 font-mono text-[11px]`} onClick={() => setZoom(1)} aria-label="Fit to width">
                {Math.round(zoom * 100)}%
              </button>
              <button type="button" className={btn} onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))} aria-label="Zoom in"><Popcon name="zoomIn" /></button>
              <span className="w-px h-5 bg-line mx-1" aria-hidden="true" />
              <a href={doc.file} download={doc.download} className={btn} aria-label="Download"><Popcon name="download" /></a>
              <a href={doc.file} target="_blank" rel="noopener noreferrer" className={btn} aria-label="Open in a new tab"><Popcon name="arrowUpRight" /></a>
              <button type="button" className={btn} onClick={close} aria-label="Close"><Popcon name="x" /></button>
            </span>
          </div>
          <div className="doc-pages" onClick={(e) => e.target === e.currentTarget && close()} onPointerMove={tilt}>
            <div className={`doc-slot ${phase}`} aria-hidden="true">
              <span className="doc-slot-led" />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase">
                {phase === 'open' ? doc.title : phase === 'closing' ? 'feeding back in' : error ? 'paper jam' : `printing ${doc.title}…`}
              </span>
            </div>
            {error && (
              <p className="font-mono text-sm text-mute text-center mt-24">
                Couldn&rsquo;t show it here.{' '}
                <a href={doc.file} target="_blank" rel="noopener noreferrer" className="text-signal">
                  Open the PDF ↗
                </a>
              </p>
            )}
            {pdf && first && (
              <div ref={stack} className={`doc-stack ${phase}`} onClick={(e) => e.target === e.currentTarget && close()}>
                {Array.from({ length: pdf.numPages }, (_, i) => (
                  <Sheet key={i} pdf={pdf} n={i + 1} i={i} scale={scale} sizeHint={first} onVisible={setPage} onPrinted={onPrinted} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
