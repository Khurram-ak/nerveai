import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Link2, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { INDUSTRIES, validate, type EnquiryForm, type FieldErrors } from '../lib/validation';
import { SITE, telHref } from '../lib/site';

const EMPTY: EnquiryForm = { fullName: '', businessName: '', email: '', phone: '', industry: '', automationGoal: '', additionalInfo: '', website: '' };
type Status = 'idle' | 'submitting' | 'success' | 'error';

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex justify-between text-sm font-medium text-slate-200">
        {label}{optional && <span className="font-normal text-slate-500">Optional</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-rose-300"><AlertCircle size={13} aria-hidden />{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState<EnquiryForm>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const set = (k: keyof EnquiryForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const a11y = (k: keyof EnquiryForm) => ({ id: k, name: k, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) {
      document.getElementById(Object.keys(v)[0])?.focus();
      return;
    }
    setStatus('submitting');
    setMessage('');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL ?? ''}/api/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus('success');
        setForm(EMPTY);
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus('error');
        setMessage(json.message || 'We couldn’t send your enquiry. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage(`We couldn’t reach our server. Please check your connection or email us at ${SITE.email}.`);
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute bottom-[-300px] left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-accent/15 blur-[150px]" aria-hidden />
      <div className="container-site relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow"><span className="h-px w-6 bg-accent-soft/60" aria-hidden />Free consultation</p>
          <h2 id="contact-title" className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">Let’s Build Your AI-Powered Business.</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-muted">Tell us about your business challenges. We’ll help identify where intelligent automation can make the biggest difference.</p>
          <ul className="mt-10 space-y-4 text-sm">
            {['A 30-minute call with an AI solutions specialist', 'Clear view of your top automation opportunities', 'No obligation, no jargon'].map((t) => (
              <li key={t} className="flex gap-3 text-slate-300"><CheckCircle2 size={18} className="shrink-0 text-accent-soft" aria-hidden />{t}</li>
            ))}
          </ul>
          <div className="mt-12 space-y-3 border-t border-white/[0.07] pt-8 text-sm">
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-slate-300 hover:text-white"><Mail size={16} className="text-slate-500" aria-hidden />{SITE.email}</a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-white"><Link2 size={16} className="text-slate-500" aria-hidden />NerveAI on LinkedIn</a>
            {SITE.phones.map((p) => (
              <a key={p} href={telHref(p)} className="flex items-center gap-3 text-slate-300 hover:text-white"><Phone size={16} className="text-slate-500" aria-hidden />{p}</a>
            ))}
            <p className="flex items-center gap-3 text-slate-300"><MapPin size={16} className="text-slate-500" aria-hidden />{SITE.address}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card relative bg-ink-900/80 p-6 shadow-[0_40px_120px_-50px_rgba(79,124,255,0.5)] backdrop-blur sm:p-9">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[480px] flex-col items-center justify-center text-center" role="status">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-400/10 text-emerald-300"><CheckCircle2 size={28} aria-hidden /></span>
                  <h3 className="mt-6 text-2xl font-semibold">Thank you, your enquiry is in.</h3>
                  <p className="mt-3 max-w-sm text-muted">A member of our team will be in touch within one working day to arrange your free consultation.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-sm text-accent-soft hover:text-white">Send another enquiry</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-5 sm:grid-cols-2" aria-label="Consultation enquiry">
                  <Field id="fullName" label="Full Name" error={errors.fullName}><input className="field" autoComplete="name" value={form.fullName} onChange={set('fullName')} {...a11y('fullName')} /></Field>
                  <Field id="businessName" label="Business Name" error={errors.businessName}><input className="field" autoComplete="organization" value={form.businessName} onChange={set('businessName')} {...a11y('businessName')} /></Field>
                  <Field id="email" label="Email Address" error={errors.email}><input className="field" type="email" autoComplete="email" value={form.email} onChange={set('email')} {...a11y('email')} /></Field>
                  <Field id="phone" label="Phone Number" optional error={errors.phone}><input className="field" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} {...a11y('phone')} /></Field>
                  <div className="sm:col-span-2">
                    <Field id="industry" label="Industry" error={errors.industry}>
                      <select className={`field appearance-none ${form.industry ? '' : 'text-slate-500'}`} value={form.industry} onChange={set('industry')} {...a11y('industry')}>
                        <option value="" disabled>Select your industry</option>
                        {INDUSTRIES.map((i) => <option key={i} value={i} className="text-white">{i}</option>)}
                      </select>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field id="automationGoal" label="What are you looking to automate?" error={errors.automationGoal}>
                      <textarea className="field min-h-[96px] resize-y" placeholder="e.g. answering customer enquiries, lead follow-up, invoice processing…" value={form.automationGoal} onChange={set('automationGoal')} {...a11y('automationGoal')} />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field id="additionalInfo" label="Additional Information" optional error={errors.additionalInfo}>
                      <textarea className="field min-h-[80px] resize-y" placeholder="Tools you use, team size, timelines…" value={form.additionalInfo} onChange={set('additionalInfo')} {...a11y('additionalInfo')} />
                    </Field>
                  </div>
                  {/* Honeypot */}
                  <div className="hidden" aria-hidden><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></div>

                  {status === 'error' && (
                    <div role="alert" className="flex gap-3 rounded-xl border border-rose-400/25 bg-rose-400/[0.06] p-4 text-sm text-rose-200 sm:col-span-2">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />{message}
                    </div>
                  )}
                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">We’ll only use your details to respond to your enquiry.</p>
                    <button type="submit" disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink-950 transition hover:bg-[#dfe6ff] disabled:cursor-wait disabled:opacity-70">
                      {status === 'submitting' ? <><Loader2 size={16} className="animate-spin" aria-hidden />Sending…</> : 'Book Your Free Consultation'}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
