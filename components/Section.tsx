import Reveal from "./Reveal";
export default function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal>
        <h2 id={`${id}-h`} className="flex items-center gap-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}<span aria-hidden className="h-px flex-1 bg-gradient-to-r from-volt/60 to-transparent" />
        </h2>
        {intro && <p className="mt-4 max-w-xl text-zinc-400">{intro}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
