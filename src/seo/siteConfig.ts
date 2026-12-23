/** Single source of truth for the site identity used in metadata, JSON-LD, the sitemap and redirects. */
export const SITE_ORIGIN = 'https://upcharplus.com';
export const SITE_NAME = 'Upchar PLUS';
export const CLINIC_FULL_NAME = 'Upchar PLUS Polyclinic & Diagnostic Centre';
export const CLINIC_ID = `${SITE_ORIGIN}/#clinic`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export const DEFAULT_OG_IMAGE = {
  path: '/og/upchar-plus-polyclinic-nashik.jpg',
  width: 1200,
  height: 630,
  alt: 'Upchar PLUS Polyclinic & Diagnostic Centre, Mhasrul, Nashik',
} as const;

export const CLINIC_POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress:
    'Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul-Peth Link Road, Mhasrul',
  addressLocality: 'Nashik',
  addressRegion: 'Maharashtra',
  postalCode: '422003',
  addressCountry: 'IN',
} as const;

export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}
