import { TEAM_MEMBERS } from '../config/teamData';
import { HEALTH_ARTICLES } from '../config/healthAwarenessData';
import {
  STATIC_ROUTE_PATHS,
  getHealthArticlePath,
  getRouteMetadata,
  getTeamMemberPath,
  resolvePageLocation,
} from '../utils/routing';
import { SERVICE_PAGES, getServicePagePath } from './servicePages';

/** Every real page of the site. The build prerenders each one. */
export function getAllPagePaths(): string[] {
  return [
    ...STATIC_ROUTE_PATHS,
    ...SERVICE_PAGES.map((page) => getServicePagePath(page.slug)),
    ...TEAM_MEMBERS.map((member) => getTeamMemberPath(member.slug)),
    ...HEALTH_ARTICLES.map((article) => getHealthArticlePath(article.slug)),
  ];
}

/** Pages that belong in the sitemap: noindex drafts and placeholder profiles are left out. */
export function getIndexablePaths(): string[] {
  return getAllPagePaths().filter((path) => !getRouteMetadata(resolvePageLocation(path)).noIndex);
}

/** Known last-modified date, only when the content records one. */
export function getLastModified(path: string): string | null {
  const { route, slug } = resolvePageLocation(path);
  if (route !== 'health-article') return null;
  const article = HEALTH_ARTICLES.find((item) => item.slug === slug);
  return article?.updatedAt ?? article?.publishedAt ?? null;
}
