import Image from "next/image";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import { profile, about, interests, goals, education, skills, projects, experience, experienceNote } from "@/lib/data";

export default function Home() {
  const card = "rounded-2xl border border-white/10 bg-zinc-950 p-6";
  const emailReal = !profile.email.startsWith("[");
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-volt focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Nav initials={profile.initials} />
      <main>
        <Hero />
        <Section id="about" title="About me">
          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-8">
              <Reveal className="space-y-5 text-lg leading-relaxed">{about.map((t) => <p key={t}>{t}</p>)}</Reveal>
              <Reveal delay={120} className={`${card} space-y-5`}>
                <div><h3 className="font-semibold text-white">Interests</h3><ul className="mt-2 flex flex-wrap gap-2">{interests.map((i) => <li key={i} className="rounded-full border border-white/15 px-3 py-1 text-sm">{i}</li>)}</ul></div>
                <div><h3 className="font-semibold text-white">Goals</h3><p className="mt-2 text-sm leading-relaxed text-zinc-400">{goals}</p></div>
              </Reveal>
            </div>
            <Reveal delay={200} className="mx-auto w-full max-w-xs lg:max-w-none">
              <div className="relative">
                <div aria-hidden className="absolute -inset-3 rounded-[1.75rem] bg-volt/25 blur-2xl" />
                <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={900} height={900} priority className="relative aspect-square w-full rounded-3xl border border-volt/50 object-cover" />
              </div>
            </Reveal>
          </div>
        </Section>
        <Section id="education" title="Education">
          <div className="space-y-5 border-l border-volt/40 pl-6">
            {education.map((e) => (
              <Reveal key={e.school} className="relative">
                <span aria-hidden className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-volt shadow-[0_0_12px_#2f7bff]" />
                <h3 className="text-xl font-semibold text-white">{e.degree}</h3>
                <p className="text-volt-soft">{e.school}</p><p className="font-mono text-sm text-zinc-500">{e.period}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">{e.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Highlights">{e.highlights.map((h) => <li key={h} className="rounded-full border border-volt/30 bg-volt/10 px-3 py-1 text-sm text-volt-soft">{h}</li>)}</ul>
              </Reveal>))}
          </div>
        </Section>
        <Section id="skills" title="Skills">
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 70} className={card}>
                <h3 className="font-semibold text-white">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="rounded-lg border border-volt/30 bg-volt/10 px-3 py-1.5 font-mono text-sm text-volt-soft">{s}</li>)}
                  {g.items.length === 0 && [1, 2, 3].map((n) => <li key={n} className="rounded-lg border border-dashed border-white/20 px-3 py-1.5 font-mono text-sm text-zinc-500">Add skill</li>)}
                </ul>
              </Reveal>))}
          </div>
        </Section>
        <Section id="projects" title="Projects" intro="Selected work. Click through to the code on GitHub.">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map((p, i) => <Reveal key={p.title} delay={i * 90} className="flex"><div className="flex w-full flex-col [&>article]:flex-1"><ProjectCard p={p} /></div></Reveal>)}</div>
        </Section>
        <Section id="experience" title="Experience">
          {experience.length === 0 ? (
            <Reveal className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-zinc-300">{experienceNote}</Reveal>
          ) : (
            <div className="space-y-5">{experience.map((x) => (
              <Reveal key={x.title + x.org} className={card}>
                <h3 className="text-lg font-semibold text-white">{x.title}</h3><p className="text-volt-soft">{x.org}</p><p className="font-mono text-sm text-zinc-500">{x.period}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-400">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>))}</div>
          )}
        </Section>
        <Section id="contact" title="Contact" intro="Open to questions, collaboration, and opportunities.">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <Reveal className="space-y-4">
              <p>Email: {emailReal ? <a className="text-volt-soft underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a> : <span className="font-mono text-zinc-500">{profile.email}</span>}</p>
              <ul className="space-y-2">{profile.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="text-volt-soft underline underline-offset-4 hover:text-white">{l.label}</a></li>)}</ul>
            </Reveal>
            <Reveal delay={100}><ContactForm /></Reveal>
          </div>
        </Section>
      </main>
      <footer className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
