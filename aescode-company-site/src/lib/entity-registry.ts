type Profile = {
  platform: string;
  status: 'active' | 'pending' | 'inactive';
  url?: string;
  verifiedOn?: string;
};

function profiles(linkedin: string, person = false): Profile[] {
  return [
    { platform: 'LinkedIn', status: 'active', url: linkedin, verifiedOn: '2026-12-20' },
    { platform: 'X', status: 'inactive' },
    ...['GitHub', 'Medium', 'Substack', 'Crunchbase', 'Wikidata',
      ...(person ? ['ORCID', 'Google Scholar', 'Personal website'] : [])]
      .map(platform => ({ platform, status: 'pending' as const })),
  ];
}

export const company = {
  name: 'AesCode',
  alternateName: 'AESCODE',
  logo: '/assets/brand/aescode-logo-horizontal.webp',
  profiles: profiles('https://www.linkedin.com/company/aescode/'),
};

export const founder = {
  name: 'Nikhil Gour',
  alternateName: 'Nick Gour',
  role: 'Solo Founder',
  path: '/nikhil-gour',
  portrait: '/assets/team/nikhil-gour.webp',
  bio: [
    'Nikhil Gour, also known as Nick Gour, is a robotics and automation engineer and the solo founder of AesCode. He leads the design of AesCode Core, starting with how hospitals can evaluate and monitor radiology AI.',
    'On 25 October 2026, he delivered the Clinical AI Decision Lab in Kerala in collaboration with the Medical Students’ Association of India.',
  ],
  profiles: profiles('https://www.linkedin.com/in/nikhil-gour-aescode/', true),
};

// A reviewer must check the public identity and destination before activation.
export function activeProfiles(entries: Profile[]) {
  return entries.filter((entry): entry is Profile & { url: string } => {
    if (entry.status !== 'active') return false;
    const url = new URL(entry.url ?? '');
    const date = entry.verifiedOn ?? '';
    if (url.protocol !== 'https:' || url.username || url.password ||
        /(^|\.)(localhost|example\.(com|org|net)|invalid|test)$/.test(url.hostname) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        new Date(date).toISOString().slice(0, 10) !== date || Date.parse(date) > Date.now()) {
      throw new Error('Unverified profile: ' + entry.platform);
    }
    return true;
  });
}

function identity(entries: Profile[]) {
  const sameAs = activeProfiles(entries).map(profile => profile.url);
  return sameAs.length ? { sameAs } : {};
}

export function pageGraph(url: URL, title: string, description: string) {
  const absolute = (path: string) => new URL(path, url).href;
  const ref = (path: string) => ({ '@id': absolute(path) });
  const publisher = ref('/#organization');
  const person = ref(founder.path + '#person');
  const website = ref('/#website');
  const profile = url.pathname === founder.path;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...publisher, '@type': 'Organization', name: company.name,
        alternateName: company.alternateName, url: absolute('/'), logo: absolute(company.logo),
        founder: person, ...identity(company.profiles) },
      { ...person, '@type': 'Person', name: founder.name, alternateName: founder.alternateName,
        url: absolute(founder.path), mainEntityOfPage: ref(founder.path), worksFor: publisher,
        jobTitle: founder.role, image: absolute(founder.portrait),
        ...(profile ? { description: founder.bio.join(' ') } : {}), ...identity(founder.profiles) },
      { ...website, '@type': 'WebSite', name: company.name, alternateName: company.alternateName,
        url: absolute('/'), publisher },
      { '@type': profile ? 'ProfilePage' : 'WebPage', '@id': url.href, url: url.href,
        name: title, description, inLanguage: 'en', isPartOf: website, publisher,
        ...(profile ? { mainEntity: person } : url.pathname === '/' ? { mainEntity: publisher } : {}) },
    ],
  };
}
