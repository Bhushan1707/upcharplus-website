import { getTeamMemberBySlug, type TeamMember } from '../config/teamData';
import { DEFAULT_OG_IMAGE } from '../seo/siteConfig';
import { getServicePage, getServicePagePath } from '../seo/servicePages';
import { cleanPathname, resolveCanonicalPathname } from '../seo/redirects';
import { getArticleBySlug, isArticleIndexable } from './healthAwarenessUtils';

export type AppRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'service'
  | 'diagnostics'
  | 'facilities'
  | 'packages'
  | 'patient-info'
  | 'health-awareness'
  | 'health-article'
  | 'faqs'
  | 'contact'
  | 'location'
  | 'team'
  | 'team-member'
  | 'not-found';

export interface RouteMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string | null;
  ogType?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
}

/** Everything the app needs to know about the page behind a URL. */
export interface PageLocation {
  route: AppRoute;
  /** Canonical pathname; for unknown URLs, the cleaned requested pathname. */
  path: string;
  /** Slug of the service, team member or article, when the route has one. */
  slug: string | null;
}

export const HOME_ROUTE_PATH = '/';
export const ABOUT_ROUTE_PATH = '/about-us';
export const SERVICES_ROUTE_PATH = '/services';
export const DIAGNOSTICS_ROUTE_PATH = '/diagnostics';
export const FACILITIES_ROUTE_PATH = '/facilities';
export const PACKAGES_ROUTE_PATH = '/health-checkup-packages';
export const PATIENT_INFO_ROUTE_PATH = '/patient-information';
export const HEALTH_AWARENESS_ROUTE_PATH = '/health-awareness';
export const FAQS_ROUTE_PATH = '/faqs';
export const CONTACT_ROUTE_PATH = '/contact-us';
export const LOCATION_ROUTE_PATH = '/locations/clinic-in-mhasrul-nashik';
export const TEAM_ROUTE_PATH = '/our-team';

const STATIC_ROUTES: Record<string, AppRoute> = {
  [HOME_ROUTE_PATH]: 'home',
  [ABOUT_ROUTE_PATH]: 'about',
  [SERVICES_ROUTE_PATH]: 'services',
  [DIAGNOSTICS_ROUTE_PATH]: 'diagnostics',
  [FACILITIES_ROUTE_PATH]: 'facilities',
  [PACKAGES_ROUTE_PATH]: 'packages',
  [PATIENT_INFO_ROUTE_PATH]: 'patient-info',
  [HEALTH_AWARENESS_ROUTE_PATH]: 'health-awareness',
  [FAQS_ROUTE_PATH]: 'faqs',
  [CONTACT_ROUTE_PATH]: 'contact',
  [LOCATION_ROUTE_PATH]: 'location',
  [TEAM_ROUTE_PATH]: 'team',
};

export const STATIC_ROUTE_PATHS = Object.keys(STATIC_ROUTES);

export function getTeamMemberPath(slug: string): string {
  return `${TEAM_ROUTE_PATH}/${slug}`;
}

export function getHealthArticlePath(slug: string): string {
  return `${HEALTH_AWARENESS_ROUTE_PATH}/${slug}`;
}

export function resolveTeamMemberSlugFromPath(pathname: string): string | null {
  const match = cleanPathname(pathname).match(/^\/(?:our-team|team)\/([a-z0-9-]+)$/);
  return match ? (getTeamMemberBySlug(match[1])?.slug ?? null) : null;
}

export function resolveHealthArticleSlugFromPath(pathname: string): string | null {
  const match = cleanPathname(pathname).match(/^\/health-awareness\/([a-z0-9-]+)$/);
  return match ? (getArticleBySlug(match[1])?.slug ?? null) : null;
}

export function resolveServiceSlugFromPath(pathname: string): string | null {
  const match = resolveCanonicalPathname(pathname).match(/^\/services\/([a-z0-9-]+)$/);
  return match ? (getServicePage(match[1])?.slug ?? null) : null;
}

/** Resolves any pathname, including old aliases, to its page. Unknown paths are 'not-found'. */
export function resolvePageLocation(pathname: string): PageLocation {
  const path = resolveCanonicalPathname(pathname);

  const staticRoute = STATIC_ROUTES[path];
  if (staticRoute) return { route: staticRoute, path, slug: null };

  const serviceSlug = resolveServiceSlugFromPath(path);
  if (serviceSlug) return { route: 'service', path, slug: serviceSlug };

  const memberSlug = resolveTeamMemberSlugFromPath(path);
  if (memberSlug) return { route: 'team-member', path: getTeamMemberPath(memberSlug), slug: memberSlug };

  const articleSlug = resolveHealthArticleSlugFromPath(path);
  if (articleSlug) return { route: 'health-article', path, slug: articleSlug };

  return { route: 'not-found', path, slug: null };
}

export function resolveAppRoute(pathname: string): AppRoute {
  return resolvePageLocation(pathname).route;
}

/** Doctors and published profiles are indexable; placeholder staff profiles are not. */
export function isTeamMemberIndexable(member: TeamMember): boolean {
  return member.isPublished || member.directoryCategory === 'our-doctors';
}

function getTeamMemberMetadata(member: TeamMember): RouteMetadata {
  const isPhysician = member.slug === 'vinit-malgave';
  const credentials = member.qualification ? `, ${member.qualification}` : '';
  return {
    title: isPhysician
      ? `${member.displayName}, MD Medicine | Physician in Nashik`
      : `${member.displayName} | Upchar PLUS, Nashik`,
    description: isPhysician
      ? `${member.fullName}${credentials}: consultant physician and founder of Upchar PLUS, Mhasrul, Nashik. Qualifications and clinical focus.`
      : `${member.fullName}${credentials} is ${member.designation} at Upchar PLUS polyclinic in Mhasrul, Nashik.`,
    canonicalPath: getTeamMemberPath(member.slug),
    ogImage: member.profileImage,
    ogType: 'profile',
    noIndex: !isTeamMemberIndexable(member),
  };
}

const STATIC_METADATA: Partial<Record<AppRoute, Omit<RouteMetadata, 'canonicalPath'>>> = {
  home: {
    title: 'Clinic & Polyclinic in Nashik | Upchar PLUS',
    description:
      'Upchar PLUS is a polyclinic and diagnostic centre in Mhasrul, Nashik for physician consultation, USG, X-ray, pathology, ECG, 2D Echo, PFT and preventive care.',
  },
  about: {
    title: 'About Upchar PLUS | Polyclinic in Mhasrul, Nashik',
    description:
      'Learn about Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik: our vision, mission, values and patient-centred approach to consultation and diagnostics.',
  },
  services: {
    title: 'Medical & Diagnostic Services in Nashik | Upchar PLUS',
    description:
      'Explore services at Upchar PLUS, Mhasrul, Nashik: general medicine, USG, laboratory investigations, X-ray, ECG, 2D Echo and PFT, subject to availability.',
  },
  diagnostics: {
    title: 'Diagnostic Centre in Nashik | Upchar PLUS, Mhasrul',
    description:
      'Diagnostic centre in Mhasrul, Nashik covering USG, laboratory investigations, X-ray, ECG, 2D Echo and PFT, subject to availability and applicable approvals.',
  },
  facilities: {
    title: 'Clinic Facilities in Mhasrul, Nashik | Upchar PLUS',
    description:
      'See the facilities at Upchar PLUS, Mhasrul, Nashik: consultation rooms, diagnostic facilities, laboratory services and patient care amenities.',
  },
  packages: {
    title: 'Health Check-up Packages in Nashik | Upchar PLUS',
    description:
      'Preventive health check-up packages at Upchar PLUS, Mhasrul, Nashik: basic, comprehensive, diabetes, cardiac risk, senior citizen and women’s health.',
  },
  'patient-info': {
    title: 'Patient Information & Visit Guide | Upchar PLUS, Nashik',
    description:
      'Plan your visit to Upchar PLUS, Mhasrul, Nashik: appointment steps, investigation preparation, what to bring, and how reports and follow-up work.',
  },
  'health-awareness': {
    title: 'Health Awareness & Medical Articles | Upchar PLUS',
    description:
      'Simple health awareness information from Upchar PLUS, Mhasrul, Nashik on preventive healthcare, common health conditions and everyday wellness.',
  },
  faqs: {
    title: 'FAQs: Appointments, Tests & Visits | Upchar PLUS Nashik',
    description:
      'Answers to common questions about consultations, diagnostic tests, health check-up packages, appointments, reports and visits at Upchar PLUS, Mhasrul, Nashik.',
  },
  contact: {
    title: 'Contact & Appointments | Upchar PLUS, Mhasrul, Nashik',
    description:
      'Contact Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik for appointments, test enquiries, health check-up packages and directions.',
  },
  location: {
    title: 'Clinic in Mhasrul, Nashik | Address & Directions',
    description:
      'Visit Upchar PLUS at Shri Sai Krupa Residency, Mhasrul-Peth Link Road, Nashik 422003. Get directions, services at this location and appointment details.',
  },
  team: {
    title: 'Doctors & Leadership Team | Upchar PLUS, Nashik',
    description:
      'Meet the doctors and leadership team of Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, with their qualifications and responsibilities.',
  },
};

export function getRouteMetadata({ route, path, slug }: PageLocation): RouteMetadata {
  if (route === 'service') {
    const page = getServicePage(slug);
    if (page) {
      return {
        title: page.title,
        description: page.description,
        canonicalPath: getServicePagePath(page.slug),
      };
    }
  }

  if (route === 'team-member' && slug) {
    const member = getTeamMemberBySlug(slug);
    if (member) return getTeamMemberMetadata(member);
  }

  if (route === 'health-article' && slug) {
    const article = getArticleBySlug(slug);
    if (article) {
      return {
        title: `${article.translations.en.title} | Upchar PLUS`,
        description: article.translations.en.summary,
        canonicalPath: getHealthArticlePath(article.slug),
        ogImage: article.featuredImage,
        ogType: 'article',
        noIndex: !isArticleIndexable(article),
      };
    }
  }

  const staticMetadata = STATIC_METADATA[route];
  if (staticMetadata) return { ...staticMetadata, canonicalPath: path };

  return {
    title: 'Page Not Found | Upchar PLUS',
    description: 'This page does not exist. Find services, doctors and contact details for Upchar PLUS, Nashik.',
    canonicalPath: path,
    noIndex: true,
  };
}

export function getOgImagePath(meta: RouteMetadata): string {
  return meta.ogImage || DEFAULT_OG_IMAGE.path;
}
