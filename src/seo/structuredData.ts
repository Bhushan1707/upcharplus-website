import { contactConfig, normalizeDialableNumber } from '../config/contactConfig';
import { getTeamMemberBySlug, type TeamMember } from '../config/teamData';
import { buildArticleJsonLd, getArticleBySlug } from '../utils/healthAwarenessUtils';
import { getRouteMetadata, getTeamMemberPath, type PageLocation } from '../utils/routing';
import { SERVICE_PAGES, getServicePage, getServicePagePath } from './servicePages';
import {
  CLINIC_FULL_NAME,
  CLINIC_ID,
  CLINIC_POSTAL_ADDRESS,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORIGIN,
  WEBSITE_ID,
  toAbsoluteUrl,
} from './siteConfig';

type JsonLdNode = Record<string, unknown>;

/**
 * The clinic entity. Phone and social profiles appear only once they are configured.
 * Opening hours, coordinates, payment methods and ratings are left out on purpose until
 * the clinic confirms them: see SEO_DEPLOYMENT_CHECKLIST.md.
 */
export function buildClinicJsonLd(): JsonLdNode {
  const telephone = normalizeDialableNumber(contactConfig.phone);
  const { facebook, instagram, youtube } = contactConfig.socialLinks;
  const sameAs = [facebook, instagram, youtube].filter(Boolean);

  return {
    '@type': 'MedicalClinic',
    '@id': CLINIC_ID,
    name: SITE_NAME,
    alternateName: [CLINIC_FULL_NAME, contactConfig.marathiName],
    url: `${SITE_ORIGIN}/`,
    logo: toAbsoluteUrl('/apple-touch-icon.png'),
    image: toAbsoluteUrl(DEFAULT_OG_IMAGE.path),
    description: `${CLINIC_FULL_NAME} in Mhasrul, Nashik provides medical consultation, diagnostic support and preventive healthcare.`,
    address: CLINIC_POSTAL_ADDRESS,
    hasMap: contactConfig.mapsUrl,
    areaServed: { '@type': 'City', name: 'Nashik' },
    medicalSpecialty: 'https://schema.org/PrimaryCare',
    ...(contactConfig.email ? { email: contactConfig.email } : {}),
    ...(telephone ? { telephone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

function buildWebSiteJsonLd(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_ORIGIN}/`,
    name: SITE_NAME,
    alternateName: CLINIC_FULL_NAME,
    publisher: { '@id': CLINIC_ID },
  };
}

/** Only facts recorded for the member are emitted. Unverified hospital posts are never included. */
export function buildMemberJsonLd(member: TeamMember): JsonLdNode {
  const url = toAbsoluteUrl(getTeamMemberPath(member.slug));
  const isPhysician = /\bMD\b/.test(member.qualification ?? '');
  return {
    '@type': isPhysician ? ['Person', 'Physician'] : 'Person',
    '@id': `${url}#person`,
    name: member.fullName,
    url,
    jobTitle: member.designation,
    worksFor: { '@id': CLINIC_ID },
    ...(member.profileImage ? { image: toAbsoluteUrl(member.profileImage) } : {}),
    ...(member.isPublished && member.shortBio ? { description: member.shortBio } : {}),
    ...(member.qualification
      ? {
          hasCredential: member.qualification.split(/,\s*/).map((name) => ({
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'degree',
            name,
          })),
        }
      : {}),
    ...(isPhysician && member.department === 'General Medicine'
      ? { medicalSpecialty: 'https://schema.org/PrimaryCare' }
      : {}),
  };
}

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export function getBreadcrumbTrail(location: PageLocation): BreadcrumbEntry[] {
  const { route, path, slug } = location;
  const home = { name: 'Home', path: '/' };
  if (route === 'home' || route === 'not-found') return [];

  if (route === 'service') {
    return [
      home,
      { name: 'Services', path: '/services' },
      { name: getServicePage(slug)?.names.en ?? '', path },
    ];
  }
  if (route === 'team-member') {
    return [
      home,
      { name: 'Our Team', path: '/our-team' },
      { name: getTeamMemberBySlug(slug ?? '')?.displayName ?? '', path },
    ];
  }
  if (route === 'health-article') {
    return [
      home,
      { name: 'Health Awareness', path: '/health-awareness' },
      { name: getArticleBySlug(slug ?? '')?.translations.en.title ?? '', path },
    ];
  }

  const names: Partial<Record<PageLocation['route'], string>> = {
    about: 'About Us',
    services: 'Services',
    diagnostics: 'Diagnostic Centre',
    facilities: 'Facilities',
    packages: 'Health Check-up Packages',
    'patient-info': 'Patient Information',
    'health-awareness': 'Health Awareness',
    faqs: 'FAQs',
    contact: 'Contact Us',
    location: 'Clinic in Mhasrul, Nashik',
    team: 'Our Team',
  };
  return [home, { name: names[route] ?? '', path }];
}

export function buildPageJsonLd(location: PageLocation): JsonLdNode | null {
  if (location.route === 'not-found') return null;

  const meta = getRouteMetadata(location);
  const url = toAbsoluteUrl(meta.canonicalPath);
  const trail = getBreadcrumbTrail(location);
  const clinic = buildClinicJsonLd();
  if (location.route === 'home' || location.route === 'location') {
    clinic.availableService = SERVICE_PAGES.filter((page) => page.isAvailable).map((page) => ({
      '@type': 'Service',
      name: page.names.en,
      url: toAbsoluteUrl(getServicePagePath(page.slug)),
    }));
  }

  const graph: JsonLdNode[] = [
    clinic,
    buildWebSiteJsonLd(),
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': CLINIC_ID },
      ...(trail.length > 0 ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    },
  ];

  if (trail.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: entry.name,
        item: toAbsoluteUrl(entry.path),
      })),
    });
  }

  if (location.route === 'service') {
    const page = getServicePage(location.slug);
    if (page?.isAvailable) {
      graph.push({
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.names.en,
        serviceType: page.names.en,
        description: page.description,
        url,
        provider: { '@id': CLINIC_ID },
        areaServed: { '@type': 'City', name: 'Nashik' },
      });
    }
  }

  if (location.route === 'team-member') {
    const member = getTeamMemberBySlug(location.slug ?? '');
    if (member) graph.push(buildMemberJsonLd(member));
  }

  if (location.route === 'health-article') {
    const article = getArticleBySlug(location.slug ?? '');
    const articleLd = article ? buildArticleJsonLd(article, SITE_ORIGIN) : null;
    if (articleLd) graph.push({ ...articleLd, publisher: { '@id': CLINIC_ID } });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
