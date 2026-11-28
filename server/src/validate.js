// Shared validation rules — mirrored on the client in client/src/lib/validation.ts
export const INDUSTRIES = [
  'E-commerce & Retail', 'Real Estate & Property Management', 'Hospitality & Hotels',
  'Construction & Trades', 'Marketing & Sales', 'Professional Services', 'Startups & SMEs', 'Other',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;
const str = (v) => (typeof v === 'string' ? v.trim() : '');

export function validateEnquiry(body = {}) {
  const data = {
    fullName: str(body.fullName),
    businessName: str(body.businessName),
    email: str(body.email).toLowerCase(),
    phone: str(body.phone),
    industry: str(body.industry),
    automationGoal: str(body.automationGoal),
    additionalInfo: str(body.additionalInfo),
  };
  const errors = {};
  if (data.fullName.length < 2) errors.fullName = 'Please enter your full name.';
  if (data.businessName.length < 2) errors.businessName = 'Please enter your business name.';
  if (!EMAIL_RE.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!INDUSTRIES.includes(data.industry)) errors.industry = 'Please select your industry.';
  if (data.automationGoal.length < 10) errors.automationGoal = 'Tell us a little more (at least 10 characters).';
  if (data.automationGoal.length > 2000) errors.automationGoal = 'Please keep this under 2000 characters.';
  if (data.additionalInfo.length > 4000) errors.additionalInfo = 'Please keep this under 4000 characters.';
  return { data, errors, valid: Object.keys(errors).length === 0 };
}
