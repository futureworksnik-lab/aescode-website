import { company, founder } from './entity-registry';
export const verificationHref = '#how-verification-works';
export const brandWordmark = company.logo;
export const allowSiteIndexing = import.meta.env.AES_ALLOW_INDEXING === 'true'
  && (!import.meta.env.VERCEL_ENV || import.meta.env.VERCEL_ENV === 'production');

export const localLinks = [
  { label: 'Product', href: '/product' },
  { label: 'For Hospitals', href: '/for-hospitals' },
  { label: 'For Investors', href: '/for-investors' },
  { label: 'Contact', href: '/contact' },
];

export const ethicsPath = '/ai-ethics/';
export const faqPath = '/faq/';
export const teamPath = founder.path;
export const supportLinks = [
  { label: 'AI Ethics', href: ethicsPath },
  { label: 'FAQ', href: faqPath },
  { label: 'Founder', href: teamPath },
];

export const hackathonPath = '/hackathon';
export const cohort1Path = '/cohort1/';
export const labsPath = '/labs';
export const otherProperties = [
  { label: 'Labs', href: labsPath },
  { label: 'Hackathon', href: hackathonPath },
];

export function publicMailbox(value: string | undefined) {
  const mailbox = value?.trim();
  return mailbox && /^[^\s@?,%&#]+@[^\s@?,%&#]+\.[^\s@?,%&#]+$/.test(mailbox) ? mailbox : undefined;
}

const mailboxes = {
  hospital: import.meta.env.AES_HOSPITAL_EMAIL,
  investor: import.meta.env.AES_INVESTOR_EMAIL,
};

export function enquiry(audience: keyof typeof mailboxes, availableLabel: string) {
  const mailbox = publicMailbox(mailboxes[audience]);
  const prefix = audience === 'hospital' ? 'Hospital' : 'Investor';
  const subject = encodeURIComponent(`${prefix} enquiry`);
  return {
    href: `/contact#${audience}`,
    label: mailbox ? availableLabel : `${prefix} enquiry information`,
    mailto: mailbox ? `mailto:${mailbox}?subject=${subject}` : undefined,
  };
}
