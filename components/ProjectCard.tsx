"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/lib/data";
import { profile } from "@/lib/data";

export default function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState<number | null>(null);
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  useEffect(() => {
    if (open === null) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", esc);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = prev; };
  }, [open]);
  const imgs = p.images ?? (p.image ? [{ src: p.image, alt: `${p.title} screenshot` }] : []);
  return (
    <article onPointerMove={spot} className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-volt/60">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(320px circle at var(--x,50%) var(--y,0), rgba(47,123,255,.18), transparent 70%)" }} />
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-gradient-to-br from-volt-deep/40 via-black to-black">
        {imgs.length === 0 ? <div className="grid h-full place-items-center px-6 text-center font-mono text-sm text-zinc-500">Screenshot placeholder<br />add to public/projects</div> : (
          <div className={`grid h-full gap-px ${imgs.length > 1 ? "grid-cols-2" : ""}`}>
            {imgs.map((im, i) => (
              <button key={im.src} type="button" onClick={() => setOpen(i)} aria-label={`View larger: ${im.alt}`} className="relative overflow-hidden focus-visible:z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.src} alt={im.alt} loading="lazy" className="h-full w-full object-cover object-bottom transition duration-500 group-hover:scale-105" />
              </button>))}
          </div>)}
      </div>
      <div className="relative flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-white">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {(p.tech.length ? p.tech : ["[Add tech]"]).map((t) => <li key={t} className="rounded-full border border-volt/30 bg-volt/10 px-3 py-1 font-mono text-xs text-volt-soft">{t}</li>)}
        </ul>
        <div className="mt-5 flex gap-4 text-sm font-medium">
          <a href={p.repo || profile.github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-volt-soft">{p.repo ? "Source code" : "My GitHub"}</a>
          {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-white hover:text-volt-soft">Live demo</a>}
        </div>
      </div>
      {open !== null && createPortal(
        <div role="dialog" aria-modal="true" aria-label={imgs[open].alt} onClick={() => setOpen(null)} className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 backdrop-blur-sm">
          <button type="button" autoFocus aria-label="Close image" onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/60 p-2 text-white hover:border-volt">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgs[open].src} alt={imgs[open].alt} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] max-w-full rounded-xl border border-volt/40 object-contain" />
        </div>, document.body)}
    </article>
  );
}
