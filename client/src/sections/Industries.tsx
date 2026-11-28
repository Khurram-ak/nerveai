import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import { INDUSTRY_LIST } from '../data/content';

export default function Industries() {
  return (
    <section id="industries" className="py-24 sm:py-32" aria-labelledby="industries-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader id="industries-title" eyebrow="Industries We Serve" title="Built for the way your sector works."
            lead="Every industry has its own repetitive work. Here is where we typically start." />
          <Reveal><Button href="#contact" variant="ghost" arrow>Talk about your industry</Button></Reveal>
        </div>
        <div className="mt-14 grid overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRY_LIST.map(({ icon: Icon, name, useCase }, i) => (
            <Reveal key={name} delay={(i % 4) * 0.05}
              className="group relative -mb-px -mr-px border-b border-r border-white/[0.07] p-7 transition-colors duration-500 hover:bg-white/[0.025]">
              <Icon size={22} strokeWidth={1.5} className="text-slate-500 transition-colors duration-500 group-hover:text-accent-soft" aria-hidden />
              <h3 className="mt-6 text-[17px] font-semibold">{name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{useCase}</p>
            </Reveal>
          ))}
          <Reveal className="relative -mb-px -mr-px flex flex-col justify-between border-b border-r border-white/[0.07] bg-gradient-to-br from-accent/[0.14] to-transparent p-7">
            <p className="font-display text-lg font-semibold text-white">Don’t see your sector?</p>
            <p className="mt-3 text-sm text-slate-300">If your team repeats it, we can likely automate it.</p>
            <a href="#contact" className="mt-6 text-sm font-medium text-accent-soft hover:text-white">Start a conversation →</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
