// Mirrors server/src/validate.js — keep both in sync.
export const INDUSTRIES = [
  'E-commerce & Retail', 'Real Estate & Property Management', 'Hospitality & Hotels',
  'Construction & Trades', 'Marketing & Sales', 'Professional Services', 'Startups & SMEs', 'Other',
] as const;

export type EnquiryForm = {
  fullName: string; businessName: string; email: string; phone: string;
  industry: string; automationGoal: string; additionalInfo: string; website: string;
};
export type FieldErrors = Partial<Record<keyof EnquiryForm, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;

export function validate(f: EnquiryForm): FieldErrors {
  const e: FieldErrors = {};
  if (f.fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
  if (f.businessName.trim().length < 2) e.businessName = 'Please enter your business name.';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!INDUSTRIES.includes(f.industry as (typeof INDUSTRIES)[number])) e.industry = 'Please select your industry.';
  if (f.automationGoal.trim().length < 10) e.automationGoal = 'Tell us a little more (at least 10 characters).';
  if (f.automationGoal.length > 2000) e.automationGoal = 'Please keep this under 2000 characters.';
  if (f.additionalInfo.length > 4000) e.additionalInfo = 'Please keep this under 4000 characters.';
  return e;
}
