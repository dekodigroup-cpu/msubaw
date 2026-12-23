"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";
import Socials from "./Socials";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const drawer = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
      if (e.key !== "Tab") return;
      const f = [button.current!, ...drawer.current!.querySelectorAll<HTMLElement>("a")].filter((n) => n.offsetParent !== null || n === button.current);
      const i = f.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    };
    document.addEventListener("keydown", key);
    document.documentElement.classList.add("locked");
    return () => { document.removeEventListener("keydown", key); document.documentElement.classList.remove("locked"); };
  }, [open]);
  return (
    <header>
      <div className="top-desktop"><Socials size={18} className="socials" /></div>
      <div className="top-bar">
        <Link href="/" className="top-logo"><img src="/media/site/logo-shadow.webp" alt="MSU Black Alumni Weekend, home" width={800} height={533} /></Link>
        <Socials size={18} className="socials" />
      </div>
      <button ref={button} type="button" className={`burger${open ? " is-open" : ""}`} aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <div className={`scrim${open ? " is-open" : ""}`} onClick={() => setOpen(false)} />
      <div id="menu" ref={drawer} className={`drawer${open ? " is-open" : ""}`} inert={!open}>
        <Link href="/" className="drawer-logo" onClick={() => setOpen(false)}><img src="/media/site/logo-shadow.webp" alt="MSU Black Alumni Weekend, home" width={800} height={533} /></Link>
        <nav aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                {n.href.startsWith("/")
                  ? <Link href={n.href} aria-current={path === n.href ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</Link>
                  : <a href={n.href}>{n.label}</a>}
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/#stay-connected" className="btn drawer-contact" onClick={() => setOpen(false)}>CONTACT ME</Link>
      </div>
    </header>
  );
}
