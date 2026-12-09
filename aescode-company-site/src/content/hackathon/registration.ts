import { publicMailbox } from '../../lib/site-links';

const env = import.meta.env;

function httpsUrl(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password && !url.port) return url;
  } catch {
    return undefined;
  }
}

const form = httpsUrl(env.AES_HACKATHON_FORM_URL);
const googleForm = form && (
  (form.hostname === 'forms.gle' && /^\/[A-Za-z0-9_-]+\/?$/.test(form.pathname))
  || (form.hostname === 'docs.google.com' && /^\/forms\/d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(form.pathname))
) ? form : undefined;

export const partnerEmail = publicMailbox(env.AES_HACKATHON_PARTNER_EMAIL);
export const organizerEmail = publicMailbox(env.AES_HACKATHON_ORGANIZER_EMAIL);

const details = {
  eligibility: env.AES_HACKATHON_ELIGIBILITY?.trim(),
  teamSize: env.AES_HACKATHON_TEAM_SIZE?.trim(),
  deliverables: env.AES_HACKATHON_DELIVERABLES?.trim(),
  deadline: env.AES_HACKATHON_DEADLINE?.trim(),
  rules: httpsUrl(env.AES_HACKATHON_RULES_URL),
};

const requestedState = env.AES_HACKATHON_REGISTRATION_STATE;
const openForm = requestedState === 'open' && organizerEmail && Object.values(details).every(Boolean)
  ? googleForm
  : undefined;
const inactiveState = requestedState === 'closed' ? 'closed'
  : requestedState === 'paused' || requestedState === 'open' ? 'paused'
  : 'announcement';
const inactiveCopy = {
  announcement: 'Applications have yet to open. Check this page for eligibility, deadlines and the application form.',
  closed: 'Applications are closed.',
  paused: 'Applications are temporarily paused. Check this page for updates.',
};

export const registration = openForm ? {
  state: 'open',
  description: 'Register your interest in taking part. Enter your details in the event registration form.',
  form: openForm.href,
  details,
} as const : {
  state: inactiveState,
  description: inactiveCopy[inactiveState],
} as const;
