"use client";
import { useRef } from "react";
import { profile } from "@/lib/data";
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--x", `${e.clientX - r.left}px`); ref.current!.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <section id="home" ref={ref} onPointerMove={move} className="relative flex min-h-[100svh] items-center overflow-hidden pt-16" style={{ ["--x" as string]: "70%", ["--y" as string]: "30%" }}>
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(420px circle at var(--x) var(--y), rgba(47,123,255,.16), transparent 70%)" }} />
      <div aria-hidden className="orb absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-volt/20 blur-[110px]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="hero-in">
          <p className="font-mono text-sm text-volt-soft">{profile.course}</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Joseph Benedict <span className="whitespace-nowrap">T. Cescar</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-volt px-6 py-3 font-medium text-white shadow-[0_0_32px_-4px_rgba(47,123,255,.8)] transition hover:bg-volt-soft hover:text-black">View my projects</a>
            <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-volt hover:text-volt-soft">Contact me</a>
          </div>
        </div>
        <div aria-hidden className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-full lg:max-w-sm">
          {[100, 74, 48].map((s, i) => <div key={s} className="ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt/50" style={{ width: `${s}%`, height: `${s}%`, animationDelay: `${i * 0.8}s` }} />)}
          <div className="sweep absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg, rgba(47,123,255,.45), transparent 22%)" }} />
          <div className="absolute inset-[34%] grid place-items-center rounded-full border border-volt/60 bg-black font-mono text-3xl font-semibold text-white shadow-[0_0_60px_rgba(47,123,255,.55)]">{profile.initials}</div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-zinc-500 hover:text-volt-soft sm:block">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </section>
  );
}
