import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { STEPS } from '../data/content';

export default function Approach() {
  return (
    <section id="approach" className="relative border-y border-white/[0.06] bg-ink-900/50 py-24 sm:py-32" aria-labelledby="approach-title">
      <div className="container-site">
        <SectionHeader id="approach-title" eyebrow="Our Approach" title={<>Practical outcomes.<br className="hidden sm:block" /> Not AI for the sake of AI.</>}
          lead="A proven four-step process that takes you from first conversation to a system delivering measurable value and keeps improving it." />
        <div className="relative mt-16">
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-[19px] hidden h-px origin-left bg-gradient-to-r from-accent-soft/70 via-accent-violet/50 to-white/10 lg:block" aria-hidden />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={0.15 * i}>
                <li className="relative">
                  <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-ink-900 font-mono text-xs text-accent-soft">{s.n}</span>
                  <h3 className="mt-6 text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
