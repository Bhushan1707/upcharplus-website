import {
  NAVIGATION_ITEMS,
  type NavChildItem,
  type NavMenuItem,
} from '../config/navigationConfig';
import type { AppRoute } from './routing';

export interface ActiveNavigationState {
  activeParentId: string;
  activeChildId: string | null;
}

/**
 * Returns visible top-level navigation items ordered by `displayOrder`,
 * with each item's visible children also sorted by `displayOrder`.
 */
export function getVisibleNavigationItems(
  items: NavMenuItem[] = NAVIGATION_ITEMS
): NavMenuItem[] {
  return [...items]
    .filter((item) => item.isVisible)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((item) =>
      item.children
        ? {
            ...item,
            children: [...item.children]
              .filter((child) => child.isVisible)
              .sort((a, b) => a.displayOrder - b.displayOrder),
          }
        : item
    );
}

/**
 * Matches a normalized pathname against exact routes or prefix wildcards (`/*`).
 */
export function matchesRoutePattern(pathname: string, patterns?: string[]): boolean {
  if (!patterns || patterns.length === 0) return false;
  const cleaned = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';

  for (const rawPattern of patterns) {
    const pattern = rawPattern.trim().toLowerCase();
    if (pattern.endsWith('/*')) {
      const prefix = pattern.slice(0, -1); // keep trailing slash, e.g. '/our-team/'
      if (cleaned.startsWith(prefix)) return true;
    } else {
      const normalizedPattern = pattern.replace(/\/+$/, '') || '/';
      if (cleaned === normalizedPattern) return true;
    }
  }
  return false;
}

function doesChildMatch(
  child: NavChildItem,
  pathname: string,
  route: AppRoute,
  activeSection: string
): boolean {
  if (route !== 'home') {
    if (child.activeRoutes?.includes(route)) return true;
    if (matchesRoutePattern(pathname, child.activeRoutePatterns)) return true;
    return false;
  }

  // On the homepage, match only via active homepage scroll-spy section
  return Boolean(child.activeHomeSections?.includes(activeSection));
}

function doesParentMatch(
  item: NavMenuItem,
  pathname: string,
  route: AppRoute,
  activeSection: string
): boolean {
  if (route !== 'home') {
    if (item.activeRoutes?.includes(route)) return true;
    if (matchesRoutePattern(pathname, item.activeRoutePatterns)) return true;
    return false;
  }

  return Boolean(item.activeHomeSections?.includes(activeSection));
}

/**
 * Resolves both the active top-level navigation item and active child item
 * for any route, nested detail page, or homepage scroll-spy section.
 */
export function getActiveNavigationState(
  params: {
    pathname: string;
    route: AppRoute;
    activeSection?: string;
  },
  items: NavMenuItem[] = NAVIGATION_ITEMS
): ActiveNavigationState {
  const { pathname, route, activeSection = 'home' } = params;
  const visible = getVisibleNavigationItems(items);

  // First check child items so nested routes accurately highlight both parent & child
  for (const item of visible) {
    if (item.children && item.children.length > 0) {
      const matchedChild = item.children.find((child) =>
        doesChildMatch(child, pathname, route, activeSection)
      );
      if (matchedChild) {
        return {
          activeParentId: item.id,
          activeChildId: matchedChild.id,
        };
      }
    }
  }

  // Then check top-level items directly
  for (const item of visible) {
    if (doesParentMatch(item, pathname, route, activeSection)) {
      return {
        activeParentId: item.id,
        activeChildId: null,
      };
    }
  }

  return {
    activeParentId: 'home',
    activeChildId: null,
  };
}

/**
 * Determines which parent accordion group should automatically expand
 * when opening the mobile navigation drawer.
 */
export function getDefaultExpandedMobileGroup(
  params: {
    pathname: string;
    route: AppRoute;
    activeSection?: string;
  },
  items: NavMenuItem[] = NAVIGATION_ITEMS
): string | null {
  const { activeParentId } = getActiveNavigationState(params, items);
  const parent = getVisibleNavigationItems(items).find((item) => item.id === activeParentId);
  return parent && parent.children && parent.children.length > 0 ? parent.id : null;
}
