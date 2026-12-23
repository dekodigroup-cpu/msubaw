"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/** Full-screen photo viewer. Tiles are plain links, so they still work without JavaScript. */
export default function Viewer({ children, label }: { children: React.ReactNode; label: string }) {
  const wrap = useRef<HTMLElement>(null), dlg = useRef<HTMLDialogElement>(null), touch = useRef<{ x: number; y: number } | null>(null);
  const [list, setList] = useState<string[]>([]);
  const [i, setI] = useState(-1);
  const [zoom, setZoom] = useState(false);
  const [note, setNote] = useState("");
  const open = i >= 0;
  const go = useCallback((n: number) => { setZoom(false); setNote(""); setI((v) => (v + n + list.length) % list.length); }, [list.length]);
  const close = useCallback(() => dlg.current?.close(), []);
  function click(e: React.MouseEvent) {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a.t");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const all = [...wrap.current!.querySelectorAll<HTMLAnchorElement>("a.t")];
    setList(all.map((n) => n.href)); setI(all.indexOf(a)); setZoom(false); setNote("");
    dlg.current!.showModal();
  }
  function closed() {
    if (document.fullscreenElement) document.exitFullscreen();
    const a = wrap.current?.querySelectorAll<HTMLAnchorElement>("a.t")[i];
    a?.focus({ preventScroll: true }); a?.scrollIntoView({ block: "nearest" });
    setI(-1);
  }
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", key);
    document.documentElement.classList.add("locked");
    for (const n of [1, -1]) new Image().src = list[(i + n + list.length) % list.length];
    return () => { removeEventListener("keydown", key); document.documentElement.classList.remove("locked"); };
  }, [open, i, list, go]);
  async function share() {
    try { if (navigator.share) await navigator.share({ url: list[i] }); else { await navigator.clipboard.writeText(list[i]); setNote("Link copied"); } } catch { /* dismissed */ }
  }
  const S = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true } as const;
  return (
    <section ref={wrap} className="gallery" aria-label={label} onClick={click}>
      {children}
      <dialog ref={dlg} className="viewer" aria-label={label} onClose={closed} onClick={(e) => e.stopPropagation()}>
        {open && <>
          <div className="stage" data-zoom={zoom || undefined}
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}
            onTouchStart={(e) => { touch.current = e.touches.length === 1 && !zoom ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
            onTouchEnd={(e) => { const s = touch.current; if (!s) return; const x = e.changedTouches[0].clientX - s.x, y = e.changedTouches[0].clientY - s.y; if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) go(x < 0 ? 1 : -1); else if (y > 110) close(); }}>
            <img key={i} src={list[i]} alt={`Photo ${i + 1} of ${list.length}`} onClick={() => setZoom(!zoom)} />
          </div>
          <div className="viewer-bar">
            <span aria-live="polite">{i + 1} / {list.length}{note && `  ${note}`}</span>
            <button type="button" aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)}><svg {...S}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21M7.5 10.5h6" />{!zoom && <path d="M10.5 7.5v6" />}</svg></button>
            <button type="button" className="fs" aria-label="Full screen" onClick={() => document.fullscreenElement ? document.exitFullscreen() : dlg.current?.requestFullscreen?.()}><svg {...S}><path d="M4 9V5h5M15 5h5v4M20 15v4h-5M9 19H4v-4" /></svg></button>
            <button type="button" aria-label="Share" onClick={share}><svg {...S} fill="currentColor" stroke="none"><path d="M13 5l8 7-8 7v-4.2c-5 0-8 1.4-10 4.2.7-5.5 4-9.2 10-9.8z" /></svg></button>
            <button type="button" aria-label="Close" onClick={close} autoFocus><svg {...S}><path d="M5 5l14 14M19 5L5 19" /></svg></button>
          </div>
          <button type="button" className="arrow prev" aria-label="Previous photo" onClick={() => go(-1)}><svg {...S}><path d="M20 12H5M11 6l-6 6 6 6" /></svg></button>
          <button type="button" className="arrow next" aria-label="Next photo" onClick={() => go(1)}><svg {...S}><path d="M4 12h15M13 6l6 6-6 6" /></svg></button>
        </>}
      </dialog>
    </section>
  );
}
