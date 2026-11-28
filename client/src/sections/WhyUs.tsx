import Reveal from '../components/Reveal';
import { WHY } from '../data/content';

export default function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden border-y border-white/[0.06] bg-ink-900/50 py-24 sm:py-32" aria-labelledby="why-title">
      <div className="pointer-events-none absolute right-[-200px] top-[-100px] h-[500px] w-[500px] rounded-full bg-accent-violet/10 blur-[120px]" aria-hidden />
      <div className="container-site relative">
        <Reveal className="max-w-3xl">
          <p className="eyebrow"><span className="h-px w-6 bg-accent-soft/60" aria-hidden />Why NerveAI</p>
          <h2 id="why-title" className="mt-5 text-3xl font-semibold leading-[1.15] sm:text-[2.6rem]">
            We don’t just introduce AI into your business.{' '}
            <span className="text-slate-500">We build systems that make your business work smarter.</span>
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.06} className="border-t border-white/[0.09] pt-6">
              <span className="font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{w.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
