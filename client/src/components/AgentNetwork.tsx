import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Coordinates in a 480x440 viewBox
const HUB = { x: 240, y: 220 };
const AGENTS = [
  { id: 'sales', label: 'Sales Agent', x: 92, y: 92, c: '#7c9cff' },
  { id: 'support', label: 'Support Agent', x: 388, y: 92, c: '#8b5cf6' },
  { id: 'ops', label: 'Operations Agent', x: 92, y: 348, c: '#5eead4' },
  { id: 'ecom', label: 'E-commerce Agent', x: 388, y: 348, c: '#f0abfc' },
];
const TOOLS = [
  { label: 'CRM', x: 240, y: 30, a: 'sales' },
  { label: 'Inbox', x: 462, y: 220, a: 'support' },
  { label: 'Sheets', x: 18, y: 220, a: 'ops' },
  { label: 'Store', x: 240, y: 410, a: 'ecom' },
];
const EVENTS = [
  { a: 'Sales Agent', t: 'Qualified lead → CRM updated', c: '#7c9cff' },
  { a: 'Support Agent', t: 'Resolved order enquiry in 38s', c: '#8b5cf6' },
  { a: 'Operations Agent', t: '37 invoices reconciled', c: '#5eead4' },
  { a: 'E-commerce Agent', t: 'Weekly sales report generated', c: '#f0abfc' },
  { a: 'Orchestrator', t: 'Hand-off: Support → Sales (upsell)', c: '#ffffff' },
];

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return `M${x1},${y1} Q${mx + (y1 - y2) * 0.15},${my + (x2 - x1) * 0.15} ${x2},${y2}`;
};

export default function AgentNetwork() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % EVENTS.length), 2600);
    return () => clearInterval(t);
  }, []);
  const ev = EVENTS[i];

  return (
    <div className="relative mx-auto w-full max-w-[540px]" role="img" aria-label="Diagram: an orchestrator coordinating sales, support, operations and e-commerce AI agents that connect to business tools such as CRM, inbox, spreadsheets and online store.">
      <div className="card relative overflow-hidden p-3 shadow-[0_30px_120px_-40px_rgba(79,124,255,0.45)]">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-2 pb-3">
          <div className="flex gap-1.5">{[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-white/10" />)}</div>
          <span className="font-mono text-[10.5px] text-slate-500">nerveai-orchestrator · live</span>
          <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-emerald-300/80"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />4 agents</span>
        </div>
        <svg viewBox="0 0 480 440" className="h-auto w-full" aria-hidden>
          <defs>
            <radialGradient id="hubGlow"><stop offset="0" stopColor="#4f7cff" stopOpacity=".45" /><stop offset="1" stopColor="#4f7cff" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx={HUB.x} cy={HUB.y} r="110" fill="url(#hubGlow)" />
          <circle cx={HUB.x} cy={HUB.y} r="150" fill="none" stroke="rgba(255,255,255,0.05)" />
          <circle cx={HUB.x} cy={HUB.y} r="80" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 6" />

          {TOOLS.map((t) => {
            const a = AGENTS.find((g) => g.id === t.a)!;
            return <path key={t.label} d={`M${a.x},${a.y} L${t.x},${t.y}`} stroke="rgba(255,255,255,0.12)" strokeWidth="1" className="flow-line" fill="none" />;
          })}
          {AGENTS.map((a, k) => {
            const d = curve(HUB.x, HUB.y, a.x, a.y);
            return (
              <g key={a.id}>
                <path d={d} stroke={a.c} strokeOpacity=".35" strokeWidth="1.2" fill="none" />
                <circle r="3" fill={a.c}>
                  <animateMotion dur={`${2.4 + k * 0.5}s`} repeatCount="indefinite" path={d} keyPoints={k % 2 ? '0;1' : '1;0'} keyTimes="0;1" calcMode="linear" />
                </circle>
              </g>
            );
          })}

          {TOOLS.map((t) => (
            <g key={t.label}>
              <rect x={t.x - 26} y={t.y - 12} width="52" height="24" rx="7" fill="#0b1020" stroke="rgba(255,255,255,0.12)" />
              <text x={t.x} y={t.y + 4} textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#94a3b8">{t.label}</text>
            </g>
          ))}

          {AGENTS.map((a) => {
            const active = ev.a === a.label;
            return (
              <g key={a.id}>
                <motion.circle cx={a.x} cy={a.y} r="30" fill="none" stroke={a.c} animate={{ strokeOpacity: active ? 0.7 : 0.15, r: active ? 34 : 30 }} transition={{ duration: 0.6 }} />
                <circle cx={a.x} cy={a.y} r="24" fill="#0b1020" stroke={a.c} strokeOpacity=".6" />
                <circle cx={a.x} cy={a.y} r="6" fill={a.c} />
                <text x={a.x} y={a.y + 46} textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fill="#cbd5e1">{a.label}</text>
              </g>
            );
          })}

          <g>
            <rect x={HUB.x - 54} y={HUB.y - 30} width="108" height="60" rx="16" fill="#10162a" stroke="rgba(124,156,255,0.55)" />
            <text x={HUB.x} y={HUB.y - 4} textAnchor="middle" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif" fill="#fff">Orchestrator</text>
            <text x={HUB.x} y={HUB.y + 13} textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#7c9cff">routing · memory</text>
          </g>
        </svg>
        <div className="mx-1 mb-1 flex h-12 items-center gap-3 overflow-hidden rounded-xl border border-white/[0.06] bg-ink-950/70 px-3.5" aria-live="off">
          <span className="font-mono text-[10.5px] text-slate-600">event</span>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="flex min-w-0 items-center gap-2 text-[13px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ev.c }} />
              <span className="shrink-0 text-white">{ev.a}</span>
              <span className="truncate text-slate-400">{ev.t}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
