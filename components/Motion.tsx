"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Reveals `.rv` elements once as they enter the screen. Content is only hidden
 *  while the `js` class (set before first paint) is present. */
export default function Motion() {
  const path = usePathname();
  const [far, setFar] = useState(false);
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".rv:not(.in)");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((list) => {
      for (const e of list) if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    const on = () => setFar(scrollY > innerHeight);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <button type="button" className={`to-top${far ? " is-on" : ""}`} tabIndex={far ? 0 : -1} aria-label="Back to top"
      onClick={() => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 9l5-5 5 5" /></svg>
    </button>
  );
}
