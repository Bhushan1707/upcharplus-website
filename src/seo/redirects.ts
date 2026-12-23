import { TEAM_MEMBERS } from '../config/teamData.ts';

/**
 * Old or alternative paths and the one canonical path they permanently move to.
 * Used by the generated .htaccess, the Node server and client-side navigation.
 */
const STATIC_REDIRECTS: Record<string, string> = {
  '/home': '/',
  '/index.html': '/',
  '/about': '/about-us',
  '/team': '/our-team',
  '/leadership': '/our-team',
  '/our-services': '/services',
  '/diagnostic-centre': '/diagnostics',
  '/our-facilities': '/facilities',
  '/health-packages': '/health-checkup-packages',
  '/health-checkup': '/health-checkup-packages',
  '/packages': '/health-checkup-packages',
  '/patient-guide': '/patient-information',
  '/health-articles': '/health-awareness',
  '/faq': '/faqs',
  '/frequently-asked-questions': '/faqs',
  '/contact': '/contact-us',
  // Diagnostic detail URLs used to show the general diagnostics page
  '/diagnostics/ultrasonography': '/services/ultrasonography',
  '/diagnostics/laboratory': '/services/pathology-lab',
  '/diagnostics/x-ray': '/services/x-ray',
  '/diagnostics/digital-x-ray': '/services/x-ray',
  '/diagnostics/ecg': '/services/ecg',
  '/diagnostics/2d-echocardiography': '/services/2d-echocardiography',
  '/diagnostics/pft': '/services/pulmonary-function-test',
  '/services/day-care': '/services/daycare',
};

function buildTeamRedirects(): Record<string, string> {
  const redirects: Record<string, string> = {};
  for (const member of TEAM_MEMBERS) {
    const target = `/our-team/${member.slug}`;
    redirects[`/team/${member.slug}`] = target;
    for (const alias of member.slugAliases ?? []) {
      redirects[`/team/${alias}`] = target;
      redirects[`/our-team/${alias}`] = target;
    }
  }
  return redirects;
}

export const REDIRECTS: Record<string, string> = { ...STATIC_REDIRECTS, ...buildTeamRedirects() };

export function cleanPathname(pathname: string): string {
  return pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
}

/** Returns the canonical spelling of a path, following a redirect when one exists. */
export function resolveCanonicalPathname(pathname: string): string {
  const cleaned = cleanPathname(pathname);
  return REDIRECTS[cleaned] ?? cleaned;
}
