export default function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="NerveAI — home">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#10162a" stroke="rgba(255,255,255,0.1)" />
        <path d="M10 11 16 22 22 11Z" fill="none" stroke="#7c9cff" strokeOpacity=".55" strokeWidth="1.4" />
        <circle cx="10" cy="11" r="2.6" fill="#7c9cff" /><circle cx="22" cy="11" r="2.6" fill="#8b5cf6" /><circle cx="16" cy="22" r="3" fill="#4f7cff" />
      </svg>
      <span className="font-display text-[15px] font-semibold tracking-tight text-white">Nerve<span className="text-slate-400">AI</span></span>
    </a>
  );
}
