export const SITE = {
  email: 'hello@nerveai.co.uk',
  phones: ['07861 402051'],
  linkedin: 'https://www.linkedin.com/company/nerveai',
  location: 'United Kingdom',
};

export const telHref = (p: string) => `tel:+44${p.replace(/\s/g, '').slice(1)}`;
