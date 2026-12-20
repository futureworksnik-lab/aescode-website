export const cohort1 = {
  year: '2026',
  finalMonth: 'April 2026',
  finalDateTime: '2026-04',
  conference: 'Nexus 3.0',
  city: 'Pune',
  venue: 'Bharati Vidyapeeth Medical College',
  outcomes: 'Twenty finalist teams took five clinical challenges to the Nexus 3.0 review panel.',
  credit: 'Researchers from the Koita Centre for Digital Health at IIT Bombay mentored finalists.',
};

export const challenges = [
  { name: 'Diabetic foot care', summary: 'Map pressure points linked to diabetic foot ulcers.' },
  { name: 'Patient monitoring', summary: 'Explore early warnings from changes in vital signs.' },
  { name: 'Bone health', summary: 'Explore osteoporosis risk screening from routine X-rays.' },
  { name: 'Rehabilitation', summary: 'Use pose estimation to identify incorrect exercise form.' },
  { name: 'Stroke imaging', summary: 'Estimate infarct volume on non-contrast CT scans.' },
];

const photos = {
  '03': { id: '03', alt: 'A presenter speaks beside a projected slide', caption: 'Finalist presentation' },
  '05': { id: '05', alt: 'Presenters and a seated panel at the front of a lecture room', caption: 'Presenters and reviewers' },
  '06': { id: '06', alt: 'Wide view of the lecture room during a presentation', caption: 'The lecture room during presentations' },
  '07': { id: '07', alt: 'A team with a laptop speaks to the panel', caption: 'A team at the judging table' },
  '08': { id: '08', alt: 'Reviewers sit together at the front of the lecture room', caption: 'The review panel' },
  '09': { id: '09', alt: 'Participants speak with seated reviewers', caption: 'A discussion with the panel' },
  '10': { id: '10', alt: 'Three participants show a laptop to reviewers', caption: 'A project demonstration' },
};

export type CohortPhoto = (typeof photos)[keyof typeof photos];

export const teaserPhotos = [photos['06'], photos['10'], photos['03']];
export const openingPhotos = [photos['09'], photos['03']];
export const galleryPhotos = [photos['06'], photos['05'], photos['08'], photos['10'], photos['07']];
