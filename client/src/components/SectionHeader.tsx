import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = { eyebrow: string; title: ReactNode; lead?: ReactNode; center?: boolean; id?: string };

export default function SectionHeader({ eyebrow, title, lead, center, id }: Props) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow"><span className="h-px w-6 bg-accent-soft/60" aria-hidden />{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold leading-[1.1] sm:text-[2.6rem]">{title}</h2>
      {lead && <p className="mt-5 text-[17px] leading-relaxed text-muted">{lead}</p>}
    </Reveal>
  );
}
