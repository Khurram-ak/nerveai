import Logo from '../components/Logo';
import { SITE, telHref } from '../lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12">
      <div className="container-site flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-slate-500">AI agents, intelligent automation and custom software for UK businesses.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
          <a href="#solutions" className="hover:text-white">AI Solutions</a>
          <a href="#agents" className="hover:text-white">Agents in Action</a>
          <a href="#industries" className="hover:text-white">Industries</a>
          <a href="#approach" className="hover:text-white">Approach</a>
          <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
          {SITE.phones.map((p) => <a key={p} href={telHref(p)} className="hover:text-white">{p}</a>)}
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
        </nav>
      </div>
      <div className="container-site mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-600 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} NerveAI Ltd. All rights reserved.</p>
        <p>Registered in England &amp; Wales · {SITE.location}</p>
      </div>
    </footer>
  );
}
