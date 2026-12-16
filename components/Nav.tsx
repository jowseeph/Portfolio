"use client";
import { useEffect, useState } from "react";
const links = ["about", "education", "skills", "projects", "experience", "contact"];
export default function Nav({ initials }: { initials: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((l) => { const el = document.getElementById(l); if (el) io.observe(el); });
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", esc); io.disconnect(); };
  }, []);
  const cls = (l: string) => `rounded-full px-3.5 py-1.5 text-sm capitalize transition-colors ${active === l ? "bg-volt/15 text-volt-soft" : "text-zinc-400 hover:text-white"}`;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? "border-b border-white/10 bg-black/80 backdrop-blur-xl" : ""}`}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-mono text-lg font-semibold text-white">{initials}<span className="text-volt">.</span></a>
        <ul className="hidden items-center gap-1 md:flex">{links.map((l) => <li key={l}><a href={`#${l}`} className={cls(l)} aria-current={active === l ? "true" : undefined}>{l}</a></li>)}</ul>
        <button className="rounded-lg border border-white/15 p-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </nav>
      {open && <ul id="mobile-menu" className="border-t border-white/10 px-5 pb-5 pt-2 md:hidden">{links.map((l) => <li key={l}><a href={`#${l}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-lg capitalize text-zinc-300 hover:bg-white/5">{l}</a></li>)}</ul>}
    </header>
  );
}
