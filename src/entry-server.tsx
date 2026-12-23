import { renderToString } from 'react-dom/server';
import App from './App';
import { loadPage } from './pageLoader';
import { renderHeadHtml } from './seo/head';
import { resolvePageLocation } from './utils/routing';

export { REDIRECTS } from './seo/redirects';
export { SITE_ORIGIN } from './seo/siteConfig';
export { getAllPagePaths, getIndexablePaths, getLastModified } from './seo/indexableRoutes';

export interface RenderedPage {
  route: string;
  headHtml: string;
  bodyHtml: string;
}

export async function renderPage(path: string): Promise<RenderedPage> {
  const location = resolvePageLocation(path);
  await loadPage(location.route);
  return {
    route: location.route,
    headHtml: renderHeadHtml(location),
    bodyHtml: renderToString(<App initialPath={path} />),
  };
}
