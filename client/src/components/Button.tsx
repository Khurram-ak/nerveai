import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: 'primary' | 'ghost'; arrow?: boolean; children: ReactNode };

export default function Button({ variant = 'primary', arrow, className = '', children, ...rest }: Props) {
  const base = 'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition duration-300';
  const styles = variant === 'primary'
    ? 'bg-white text-ink-950 hover:bg-[#dfe6ff] shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-10px_rgba(79,124,255,0.6)]'
    : 'border border-white/15 text-white hover:border-white/30 hover:bg-white/[0.04]';
  return (
    <a className={`${base} ${styles} ${className}`} {...rest}>
      {children}
      {arrow && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />}
    </a>
  );
}
