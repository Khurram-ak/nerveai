import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { CheckCircle2, Loader2, Pause, Play, RotateCcw, Zap } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { AGENTS } from '../data/content';

const STEP_MS = 1500;

export default function AgentsInAction() {
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0); // number of completed steps
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-120px' });
  const agent = AGENTS[tab];
  const done = step >= agent.steps.length;

  useEffect(() => { setStep(0); }, [tab]);

  useEffect(() => {
    if (!playing || !inView) return;
    const t = setTimeout(() => {
      if (!done) setStep((s) => s + 1);
      else { setTab((v) => (v + 1) % AGENTS.length); }
    }, done ? 3200 : STEP_MS);
    return () => clearTimeout(t);
  }, [step, playing, inView, done]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + AGENTS.length) % AGENTS.length;
    setTab(n);
    document.getElementById(`agent-tab-${n}`)?.focus();
  };

  return (
    <section id="agents" className="relative border-y border-white/[0.06] bg-ink-900/50 py-24 sm:py-32" aria-labelledby="agents-title">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" aria-hidden />
      <div className="container-site">
        <SectionHeader id="agents-title" eyebrow="AI Agents in Action" title="See what an AI agent actually does."
          lead="An AI agent is a digital team member with a clear job. It receives a task, works through the steps using your tools, and hands back a result, asking a person whenever a decision needs one." />

        <Reveal className="mt-12" >
          <div ref={ref}>
            <div role="tablist" aria-label="Example AI agents" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
              {AGENTS.map((a, i) => (
                <button key={a.key} id={`agent-tab-${i}`} role="tab" type="button" aria-selected={tab === i} aria-controls="agent-panel"
                  tabIndex={tab === i ? 0 : -1} onKeyDown={(e) => onTabKey(e, i)} onClick={() => { setTab(i); setPlaying(true); }}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm transition ${tab === i ? 'text-ink-950' : 'text-slate-400 hover:text-white'}`}>
                  {tab === i && <motion.span layoutId="agent-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }} />}
                  <span className="relative">{a.name}</span>
                </button>
              ))}
            </div>

            <div id="agent-panel" role="tabpanel" aria-labelledby={`agent-tab-${tab}`} className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
              {/* Workflow */}
              <div className="card bg-ink-950/60 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">{agent.role}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{agent.name}</h3>
                  </div>
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause demo' : 'Play demo'} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 hover:text-white">{playing ? <Pause size={15} /> : <Play size={15} />}</button>
                    <button type="button" onClick={() => { setStep(0); setPlaying(true); }} aria-label="Restart demo" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 hover:text-white"><RotateCcw size={15} /></button>
                  </div>
                </div>
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-accent/25 bg-accent/[0.06] p-4">
                  <Zap size={16} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden />
                  <p className="text-sm text-slate-200"><span className="text-slate-500">Trigger · </span>{agent.trigger}</p>
                </div>
                <ol className="relative mt-6 space-y-1">
                  {agent.steps.map((s, i) => {
                    const state = i < step ? 'done' : i === step ? 'run' : 'wait';
                    return (
                      <li key={s.label} className="relative flex gap-4 pb-4 last:pb-0">
                        {i < agent.steps.length - 1 && <span className={`absolute left-[11px] top-7 h-[calc(100%-20px)] w-px transition-colors duration-500 ${i < step ? 'bg-accent-soft/60' : 'bg-white/10'}`} aria-hidden />}
                        <span className="relative mt-0.5 grid h-6 w-6 shrink-0 place-items-center">
                          {state === 'done' && <CheckCircle2 size={20} className="text-accent-soft" aria-hidden />}
                          {state === 'run' && <Loader2 size={18} className="animate-spin text-white" aria-hidden />}
                          {state === 'wait' && <span className="h-2 w-2 rounded-full bg-white/20" aria-hidden />}
                        </span>
                        <div className={`transition-opacity duration-500 ${state === 'wait' ? 'opacity-40' : 'opacity-100'}`}>
                          <p className="text-[15px] font-medium text-white">{s.label}<span className="sr-only"> — {state === 'done' ? 'complete' : state === 'run' ? 'in progress' : 'pending'}</span></p>
                          <AnimatePresence>
                            {state === 'done' && (
                              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-1 text-sm text-slate-400">{s.log}</motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Log + outcome */}
              <div className="flex flex-col gap-5">
                <div className="card flex-1 overflow-hidden bg-ink-950/80">
                  <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
                    <span className="font-mono text-[11px] text-slate-500">agent.log</span>
                    <span className={`font-mono text-[11px] ${done ? 'text-emerald-300' : 'text-accent-soft'}`}>{done ? '● completed' : '● running'}</span>
                  </div>
                  <div className="min-h-[240px] space-y-2 p-5 font-mono text-[12.5px] leading-relaxed" aria-live="polite">
                    <p className="text-slate-500">$ run {agent.key}-agent</p>
                    {agent.steps.slice(0, step).map((s, i) => (
                      <motion.p key={`${agent.key}-${i}`} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="text-slate-300">
                        <span className="text-emerald-400/80">✓</span> <span className="text-slate-500">[{String(i + 1).padStart(2, '0')}]</span> {s.log}
                      </motion.p>
                    ))}
                    {!done && <p className="text-slate-500"><span className="inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-accent-soft" /></p>}
                  </div>
                </div>
                <motion.div animate={{ opacity: done ? 1 : 0.45 }} className="card border-accent/20 bg-gradient-to-br from-accent/[0.12] to-accent-violet/[0.05] p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-soft">Outcome</p>
                  <p className="mt-2 text-lg font-medium text-white">{agent.outcome}</p>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
