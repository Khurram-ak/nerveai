import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';

const PILLARS = [
  ['Strategy', 'We start with your commercial goals and work back to the technology.'],
  ['Engineering', 'Full-stack software and AI delivered to production standards.'],
  ['Partnership', 'Long-term support as your AI capability grows.'],
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32" aria-labelledby="about-title">
      <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
        <SectionHeader id="about-title" eyebrow="About NerveAI" title="A UK technology company built for the AI era." />
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-slate-300">
          <p>NerveAI Ltd helps businesses adopt intelligent automation and AI-powered solutions that deliver real, measurable results. We combine deep software engineering experience with hands-on expertise in modern AI to design systems that fit the way companies actually operate.</p>
          <p className="text-muted">From autonomous agents that handle customer enquiries and sales follow-up, to orchestrated workflows that remove hours of administration every week, our work is focused on one thing: helping our clients do more, faster and with greater confidence.</p>
          <dl className="grid gap-6 pt-6 sm:grid-cols-3">
            {PILLARS.map(([t, d]) => (
              <div key={t} className="border-t border-white/[0.09] pt-4">
                <dt className="font-display font-semibold text-white">{t}</dt>
                <dd className="mt-1.5 text-sm text-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
