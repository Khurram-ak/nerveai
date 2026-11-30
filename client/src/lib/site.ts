export const SITE = {
  email: 'hello@nerveai.co.uk',
  phones: ['07861 402051', '07391 875536'],
  address: '132 Chapel Lane, Hale Barns, WA11 0SS',
  linkedin: 'https://www.linkedin.com/company/nerveai',
  location: 'United Kingdom',
};

export const telHref = (p: string) => `tel:+44${p.replace(/\s/g, '').slice(1)}`;
