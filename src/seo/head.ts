import { getOgImagePath, getRouteMetadata, type PageLocation } from '../utils/routing';
import { DEFAULT_OG_IMAGE, SITE_NAME, toAbsoluteUrl } from './siteConfig';
import { buildPageJsonLd } from './structuredData';

const JSON_LD_ID = 'upchar-jsonld';

interface HeadModel {
  title: string;
  metas: Array<{ attribute: 'name' | 'property'; key: string; content: string }>;
  canonical: string | null;
  jsonLd: string | null;
}

/** The complete per-page head. The prerenderer and the browser both render from this model. */
function buildHeadModel(location: PageLocation): HeadModel {
  const meta = getRouteMetadata(location);
  const isMissing = location.route === 'not-found';
  const url = toAbsoluteUrl(meta.canonicalPath);
  const image = toAbsoluteUrl(getOgImagePath(meta));
  const usesDefaultImage = !meta.ogImage;
  const name = (key: string, content: string) => ({ attribute: 'name' as const, key, content });
  const property = (key: string, content: string) => ({ attribute: 'property' as const, key, content });
  const jsonLd = buildPageJsonLd(location);

  return {
    title: meta.title,
    canonical: isMissing ? null : url,
    // "<" is escaped so no value can close the script element
    jsonLd: jsonLd ? JSON.stringify(jsonLd).replace(/</g, '\\u003c') : null,
    metas: [
      name('description', meta.description),
      name('robots', meta.noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
      property('og:type', meta.ogType ?? 'website'),
      property('og:site_name', SITE_NAME),
      property('og:locale', 'en_IN'),
      property('og:title', meta.title),
      property('og:description', meta.description),
      ...(isMissing ? [] : [property('og:url', url)]),
      property('og:image', image),
      ...(usesDefaultImage
        ? [
            property('og:image:width', String(DEFAULT_OG_IMAGE.width)),
            property('og:image:height', String(DEFAULT_OG_IMAGE.height)),
            property('og:image:alt', DEFAULT_OG_IMAGE.alt),
          ]
        : []),
      name('twitter:card', usesDefaultImage ? 'summary_large_image' : 'summary'),
      name('twitter:title', meta.title),
      name('twitter:description', meta.description),
      name('twitter:image', image),
    ],
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function renderHeadHtml(location: PageLocation): string {
  const head = buildHeadModel(location);
  return [
    `<title>${escapeHtml(head.title)}</title>`,
    ...head.metas.map(
      (meta) => `<meta ${meta.attribute}="${meta.key}" content="${escapeHtml(meta.content)}" data-seo />`
    ),
    ...(head.canonical ? [`<link rel="canonical" href="${escapeHtml(head.canonical)}" data-seo />`] : []),
    ...(head.jsonLd
      ? [`<script type="application/ld+json" id="${JSON_LD_ID}" data-seo>${head.jsonLd}</script>`]
      : []),
  ].join('\n    ');
}

/** Updates the document head after client-side navigation. */
export function applyHead(location: PageLocation): void {
  if (typeof document === 'undefined') return;
  const head = buildHeadModel(location);
  document.title = head.title;

  document.head.querySelectorAll('[data-seo]').forEach((element) => element.remove());

  for (const meta of head.metas) {
    const element = document.createElement('meta');
    element.setAttribute(meta.attribute, meta.key);
    element.content = meta.content;
    element.dataset.seo = '';
    document.head.appendChild(element);
  }
  if (head.canonical) {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = head.canonical;
    link.dataset.seo = '';
    document.head.appendChild(link);
  }
  if (head.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = JSON_LD_ID;
    script.dataset.seo = '';
    script.textContent = head.jsonLd;
    document.head.appendChild(script);
  }
}
