import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { TECH } from '../data/content';

export default function TechStack() {
  return (
    <section id="technology" className="py-24 sm:py-32" aria-labelledby="tech-title">
      <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeader id="tech-title" eyebrow="Technology" title="Modern, proven technology."
          lead="We choose the right model and tooling for each job and integrate with the systems you already run, so you are never locked into a single vendor." />
        <Reveal>
          <dl className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {TECH.map((g) => (
              <div key={g.group} className="grid gap-3 py-5 sm:grid-cols-[160px_1fr] sm:items-center">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">{g.group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-sm text-slate-200 transition hover:border-white/25">{t}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
