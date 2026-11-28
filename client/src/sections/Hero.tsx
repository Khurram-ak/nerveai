import { motion } from 'framer-motion';
import Button from '../components/Button';
import AgentNetwork from '../components/AgentNetwork';

const fade = (d: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[68px]" aria-labelledby="hero-title">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" aria-hidden />
      <div className="container-site relative grid items-center gap-12 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28">
        <div>
          <motion.p {...fade(0)} className="eyebrow rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-soft opacity-60" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-soft" /></span>
            Agentic AI &amp; automation · UK
          </motion.p>
          <motion.h1 {...fade(0.08)} id="hero-title" className="mt-6 text-[2.75rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
            Your Business.<br /><span className="text-gradient">Reimagined with AI.</span>
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            We build intelligent AI agents and automation systems that transform how businesses operate, serve customers and grow.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#solutions" variant="ghost">Explore AI Solutions</Button>
            <Button href="#contact" arrow>Book a Free Consultation</Button>
          </motion.div>
          <motion.dl {...fade(0.32)} className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.07] pt-6">
            {[['24/7', 'Agents that never clock off'], ['Weeks', 'From idea to first agent live'], ['Your stack', 'Integrated, not replaced']].map(([v, l]) => (
              <div key={l}><dt className="sr-only">{l}</dt><dd className="font-display text-xl font-semibold text-white">{v}</dd><dd className="mt-1 text-xs leading-snug text-slate-500">{l}</dd></div>
            ))}
          </motion.dl>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }}>
          <AgentNetwork />
        </motion.div>
      </div>
    </section>
  );
}
