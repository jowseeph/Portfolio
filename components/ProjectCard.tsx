"use client";
import type { Project } from "@/lib/data";
import { profile } from "@/lib/data";
export default function ProjectCard({ p }: { p: Project }) {
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <article onPointerMove={spot} className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-volt/60">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(320px circle at var(--x,50%) var(--y,0), rgba(47,123,255,.18), transparent 70%)" }} />
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-gradient-to-br from-volt-deep/40 via-black to-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          : <div className="grid h-full place-items-center px-6 text-center font-mono text-sm text-zinc-500">Screenshot placeholder<br />add to public/projects</div>}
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
    </article>
  );
}
