import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { SOLUTIONS, type Solution } from '../data/content';

function Card({ s, i }: { s: Solution; i: number }) {
  const [open, setOpen] = useState(false);
  const Icon = s.icon;
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const id = `sol-${i}`;
  return (
    <Reveal delay={(i % 3) * 0.06} className="h-full">
      <article
        onMouseMove={onMove}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900/60 p-7 transition duration-500 hover:border-white/[0.14]"
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
          style={{ background: 'radial-gradient(420px circle at var(--mx) var(--my), rgba(79,124,255,0.10), transparent 45%)' }} aria-hidden />
        <div className="relative flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-transparent text-accent-soft">
            <Icon size={20} strokeWidth={1.6} aria-hidden />
          </span>
          <span className="font-mono text-[11px] text-slate-600">0{i + 1}</span>
        </div>
        <h3 className="relative mt-6 text-xl font-semibold">{s.title}</h3>
        <p className="relative mt-3 text-[15px] leading-relaxed text-muted">{s.desc}</p>
        <ul className="relative mt-5 space-y-2.5">
          {s.benefits.map((b) => (
            <li key={b} className="flex gap-2.5 text-sm text-slate-300"><Check size={16} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden />{b}</li>
          ))}
        </ul>
        <AnimatePresence initial={false}>
          {open && (
            <motion.p id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="relative overflow-hidden text-sm leading-relaxed text-slate-400">
              <span className="block border-t border-white/[0.07] pt-4 mt-5">{s.detail}</span>
            </motion.p>
          )}
        </AnimatePresence>
        <div className="relative mt-auto flex items-center gap-4 pt-7">
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={id}
            className="inline-flex items-center gap-2 text-sm font-medium text-white">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15 transition group-hover:border-accent-soft/60">
              <Plus size={13} className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden />
            </span>
            {open ? 'Show less' : 'Learn more'}
          </button>
          {open && <a href="#contact" className="text-sm text-accent-soft hover:text-white">Discuss this →</a>}
        </div>
      </article>
    </Reveal>
  );
}

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-24 sm:py-32" aria-labelledby="solutions-title">
      <div className="container-site">
        <SectionHeader id="solutions-title" eyebrow="AI Solutions" title={<>AI that does the work,<br className="hidden sm:block" /> not just the talking.</>}
          lead="Six ways we put intelligent agents and automation to work inside your business, each designed around measurable outcomes." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s, i) => <Card key={s.title} s={s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
