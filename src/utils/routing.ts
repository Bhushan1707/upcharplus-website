import { buildPersonJsonLd, getTeamMemberBySlug } from '../config/teamData';
import {
  buildArticleJsonLd,
  buildHealthAwarenessBreadcrumbJsonLd,
  getArticleBySlug,
  isArticleIndexable,
} from './healthAwarenessUtils';

export type AppRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'diagnostics'
  | 'facilities'
  | 'packages'
  | 'patient-info'
  | 'health-awareness'
  | 'health-article'
  | 'faqs'
  | 'contact'
  | 'team'
  | 'team-member';

export interface RouteMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string | null;
  noIndex?: boolean;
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
export const TEAM_ROUTE_PATH = '/our-team';

export function getTeamMemberPath(slug: string): string {
  return `${TEAM_ROUTE_PATH}/${slug}`;
}

export function getHealthArticlePath(slug: string): string {
  return `${HEALTH_AWARENESS_ROUTE_PATH}/${slug}`;
}

const SERVICE_DETAIL_ROUTE_TO_ID: Record<string, string> = {
  '/services/general-medicine': 'general-medicine',
  '/services/pharmacy': 'pharmacy',
  '/services/day-care': 'day-care',
};

const DIAGNOSTIC_DETAIL_ROUTE_TO_ANCHOR: Record<string, string> = {
  '/diagnostics/ultrasonography': 'ultrasonography',
  '/diagnostics/laboratory': 'laboratory',
  '/diagnostics/x-ray': 'x-ray',
  '/diagnostics/digital-x-ray': 'x-ray',
  '/diagnostics/ecg': 'ecg',
  '/diagnostics/2d-echocardiography': 'echocardiography',
  '/diagnostics/pft': 'pft',
};

export function resolveTeamMemberSlugFromPath(pathname: string): string | null {
  const cleaned = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
  const match = cleaned.match(/^\/(?:our-team|team)\/([a-z0-9-]+)$/);
  if (!match) return null;
  const candidate = match[1];
  const member = getTeamMemberBySlug(candidate);
  return member ? member.slug : null;
}

export function resolveHealthArticleSlugFromPath(pathname: string): string | null {
  const cleaned = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
  const match = cleaned.match(/^\/health-awareness\/([a-z0-9-]+)$/);
  if (!match) return null;
  const candidate = match[1];
  const article = getArticleBySlug(candidate);
  return article ? article.slug : null;
}

export function resolveDiagnosticAnchorFromPath(pathname: string): string | null {
  const cleaned = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
  return DIAGNOSTIC_DETAIL_ROUTE_TO_ANCHOR[cleaned] ?? null;
}

export function resolveAppRoute(pathname: string): AppRoute {
  const cleaned = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
  if (cleaned === '/about-us' || cleaned === '/about') {
    return 'about';
  }
  if (cleaned === '/our-team' || cleaned === '/team' || cleaned === '/leadership') {
    return 'team';
  }
  if (cleaned.startsWith('/our-team/') || cleaned.startsWith('/team/')) {
    return resolveTeamMemberSlugFromPath(cleaned) ? 'team-member' : 'team';
  }
  if (
    cleaned === '/diagnostics' ||
    cleaned === '/diagnostic-centre' ||
    cleaned.startsWith('/diagnostics/')
  ) {
    return 'diagnostics';
  }
  if (cleaned === '/facilities' || cleaned === '/our-facilities') {
    return 'facilities';
  }
  if (
    cleaned === '/health-checkup-packages' ||
    cleaned === '/health-packages' ||
    cleaned === '/health-checkup' ||
    cleaned === '/packages'
  ) {
    return 'packages';
  }
  if (
    cleaned === '/patient-information' ||
    cleaned === '/patient-guide'
  ) {
    return 'patient-info';
  }
  if (
    cleaned === '/health-awareness' ||
    cleaned === '/health-articles'
  ) {
    return 'health-awareness';
  }
  if (cleaned.startsWith('/health-awareness/')) {
    return resolveHealthArticleSlugFromPath(cleaned) ? 'health-article' : 'health-awareness';
  }
  if (
    cleaned === '/faqs' ||
    cleaned === '/faq' ||
    cleaned === '/frequently-asked-questions'
  ) {
    return 'faqs';
  }
  if (cleaned === '/contact-us' || cleaned === '/contact') {
    return 'contact';
  }
  if (
    cleaned === '/services' ||
    cleaned === '/our-services' ||
    cleaned.startsWith('/services/')
  ) {
    return 'services';
  }
  return 'home';
}

export function resolveServiceIdFromPath(pathname: string): string | null {
  const cleaned = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
  return SERVICE_DETAIL_ROUTE_TO_ID[cleaned] ?? null;
}

export function getCanonicalPath(
  route: AppRoute,
  teamMemberSlug?: string | null,
  healthArticleSlug?: string | null
): string {
  if (route === 'about') return ABOUT_ROUTE_PATH;
  if (route === 'services') return SERVICES_ROUTE_PATH;
  if (route === 'diagnostics') return DIAGNOSTICS_ROUTE_PATH;
  if (route === 'facilities') return FACILITIES_ROUTE_PATH;
  if (route === 'packages') return PACKAGES_ROUTE_PATH;
  if (route === 'patient-info') return PATIENT_INFO_ROUTE_PATH;
  if (route === 'health-awareness') return HEALTH_AWARENESS_ROUTE_PATH;
  if (route === 'health-article' && healthArticleSlug) {
    return getHealthArticlePath(healthArticleSlug);
  }
  if (route === 'faqs') return FAQS_ROUTE_PATH;
  if (route === 'contact') return CONTACT_ROUTE_PATH;
  if (route === 'team') return TEAM_ROUTE_PATH;
  if (route === 'team-member' && teamMemberSlug) {
    return getTeamMemberPath(teamMemberSlug);
  }
  return HOME_ROUTE_PATH;
}

export function getRouteMetadata(
  route: AppRoute,
  teamMemberSlug?: string | null,
  healthArticleSlug?: string | null
): RouteMetadata {
  if (route === 'about') {
    return {
      title: 'About Us | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik',
      description:
        'Learn about Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, our vision, mission, patient-centred healthcare philosophy and commitment to medical consultation and diagnostic support.',
      canonicalPath: ABOUT_ROUTE_PATH,
    };
  }

  if (route === 'services') {
    return {
      title: 'Our Medical & Diagnostic Services | Upchar PLUS, Nashik',
      description:
        'Explore medical consultation and diagnostic services at Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, including USG, laboratory investigations, X-ray, ECG, 2D Echo and PFT, subject to service availability and applicable approvals.',
      canonicalPath: SERVICES_ROUTE_PATH,
    };
  }

  if (route === 'diagnostics') {
    return {
      title: 'Diagnostic Centre in Nashik | Upchar PLUS Polyclinic & Diagnostic Centre',
      description:
        'Explore diagnostic services at Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, including USG, laboratory investigations, X-ray, ECG, 2D Echo and PFT, subject to service availability and applicable approvals.',
      canonicalPath: DIAGNOSTICS_ROUTE_PATH,
    };
  }

  if (route === 'facilities') {
    return {
      title: 'Our Facilities | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik',
      description:
        'Explore the healthcare facilities at Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, including consultation rooms, diagnostic facilities, laboratory services and patient care amenities.',
      canonicalPath: FACILITIES_ROUTE_PATH,
    };
  }

  if (route === 'packages') {
    return {
      title: 'Health Check-up Packages | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik',
      description:
        'Explore preventive health check-up packages at Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, including Basic, Comprehensive, Diabetes, Cardiac Risk Assessment, Senior Citizen and Women’s Health check-up categories.',
      canonicalPath: PACKAGES_ROUTE_PATH,
    };
  }

  if (route === 'patient-info') {
    return {
      title: 'Patient Information & Visit Guide | Upchar PLUS, Nashik',
      description:
        'Find helpful patient information from Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, including appointment guidance, investigation preparation, visit checklists and follow-up information.',
      canonicalPath: PATIENT_INFO_ROUTE_PATH,
    };
  }

  if (route === 'health-awareness') {
    return {
      title: 'Health Awareness & Medical Articles | Upchar PLUS, Nashik',
      description:
        'Read simple, practical and reliable health awareness information from Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, covering preventive healthcare, common health conditions and everyday wellness.',
      canonicalPath: HEALTH_AWARENESS_ROUTE_PATH,
    };
  }

  if (route === 'health-article' && healthArticleSlug) {
    const article = getArticleBySlug(healthArticleSlug);
    if (article) {
      return {
        title: `${article.translations.en.title} | Health Awareness | Upchar PLUS`,
        description: article.translations.en.summary,
        canonicalPath: getHealthArticlePath(article.slug),
        ogImage: article.featuredImage,
        noIndex: !isArticleIndexable(article),
      };
    }
  }

  if (route === 'faqs') {
    return {
      title: 'Frequently Asked Questions (FAQs) | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik',
      description:
        'Find answers to common questions about medical consultations, diagnostic facilities, health check-up packages, appointments, reports and visits at Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik.',
      canonicalPath: FAQS_ROUTE_PATH,
    };
  }

  if (route === 'contact') {
    return {
      title: 'Contact Us | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik',
      description:
        'Contact Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik for appointments, enquiries, diagnostic services, health check-up packages and clinic directions.',
      canonicalPath: CONTACT_ROUTE_PATH,
    };
  }

  if (route === 'team') {
    return {
      title: 'Leadership & Management | Upchar PLUS Polyclinic & Diagnostic Centre',
      description:
        'Meet the leadership and management team of Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, supporting medical, administrative, operational and digital healthcare services.',
      canonicalPath: TEAM_ROUTE_PATH,
    };
  }

  if (route === 'team-member' && teamMemberSlug) {
    const member = getTeamMemberBySlug(teamMemberSlug);
    if (member) {
      return {
        title: `${member.displayName} | ${member.designation} | Upchar PLUS`,
        description:
          member.isPublished && member.shortBio
            ? member.shortBio
            : `${member.displayName}, ${member.designation} at Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik.`,
        canonicalPath: getTeamMemberPath(member.slug),
        ogImage: member.profileImage,
      };
    }
  }

  return {
    title: 'Upchar PLUS | Polyclinic & Diagnostic Center in Mhasrul, Nashik',
    description:
      'Upchar PLUS Polyclinic & Diagnostic Center in Mhasrul, Nashik offers medical consultations, diagnostic services and preventive healthcare.',
    canonicalPath: HOME_ROUTE_PATH,
  };
}

const PERSON_JSONLD_ID = 'upchar-person-jsonld';
const HEALTH_JSONLD_ID = 'upchar-health-awareness-jsonld';
const ROBOTS_META_ID = 'upchar-robots-meta';

export function applyRouteMetadata(
  route: AppRoute,
  teamMemberSlug?: string | null,
  healthArticleSlug?: string | null
): void {
  if (typeof document === 'undefined') return;
  const meta = getRouteMetadata(route, teamMemberSlug, healthArticleSlug);
  document.title = meta.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[property="og:title"]', meta.title);
  setMetaContent('meta[property="og:description"]', meta.description);
  setMetaContent('meta[name="twitter:title"]', meta.title);
  setMetaContent('meta[name="twitter:description"]', meta.description);

  const existingRobots = document.getElementById(ROBOTS_META_ID);
  if (meta.noIndex) {
    const robotsEl = (existingRobots as HTMLMetaElement | null) ?? document.createElement('meta');
    robotsEl.id = ROBOTS_META_ID;
    robotsEl.name = 'robots';
    robotsEl.content = 'noindex, nofollow';
    if (!existingRobots) {
      document.head.appendChild(robotsEl);
    }
  } else if (existingRobots) {
    existingRobots.remove();
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  if (origin) {
    canonical.href = `${origin}${meta.canonicalPath}`;
  }

  // Manage verified Person JSON-LD structured data strictly for individual profile routes
  const existingPersonJsonLd = document.getElementById(PERSON_JSONLD_ID);
  if (route === 'team-member' && teamMemberSlug) {
    const member = getTeamMemberBySlug(teamMemberSlug);
    if (member) {
      const script = existingPersonJsonLd ?? document.createElement('script');
      script.id = PERSON_JSONLD_ID;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(
        buildPersonJsonLd(member, origin || 'https://upcharplus.com')
      );
      if (!existingPersonJsonLd) {
        document.head.appendChild(script);
      }
    }
  } else if (existingPersonJsonLd) {
    existingPersonJsonLd.remove();
  }

  // Manage BreadcrumbList + published-only Article JSON-LD for Health Awareness routes
  const existingHealthJsonLd = document.getElementById(HEALTH_JSONLD_ID);
  if (route === 'health-awareness' || route === 'health-article') {
    const article =
      route === 'health-article' && healthArticleSlug
        ? getArticleBySlug(healthArticleSlug)
        : null;
    const breadcrumbLd = buildHealthAwarenessBreadcrumbJsonLd(
      origin || 'https://upcharplus.com',
      article
    );
    const articleLd = article
      ? buildArticleJsonLd(article, origin || 'https://upcharplus.com')
      : null;
    const payload = articleLd ? [breadcrumbLd, articleLd] : breadcrumbLd;
    const script = existingHealthJsonLd ?? document.createElement('script');
    script.id = HEALTH_JSONLD_ID;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(payload);
    if (!existingHealthJsonLd) {
      document.head.appendChild(script);
    }
  } else if (existingHealthJsonLd) {
    existingHealthJsonLd.remove();
  }
}
