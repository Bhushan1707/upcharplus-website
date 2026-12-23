import {
  NAVIGATION_ITEMS,
  type NavMenuItem,
} from '../config/navigationConfig';
import type { AppRoute } from './routing';

export interface ActiveNavigationState {
  activeParentId: string | null;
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

/**
 * Resolves the current navigation item from the page route.
 */
export function getActiveNavigationState(
  { pathname, route }: { pathname: string; route: AppRoute },
  items: NavMenuItem[] = NAVIGATION_ITEMS
): ActiveNavigationState {
  if (route === 'home') {
    return { activeParentId: 'home', activeChildId: null };
  }

  const visible = getVisibleNavigationItems(items);

  // First check child items so nested routes accurately highlight both parent & child
  for (const item of visible) {
    const matchedChild = item.children?.find(
      (child) => child.activeRoutes?.includes(route) || matchesRoutePattern(pathname, child.activeRoutePatterns)
    );
    if (matchedChild) {
      return {
        activeParentId: item.id,
        activeChildId: matchedChild.id,
      };
    }
  }

  const parent = visible.find(
    (item) => item.activeRoutes?.includes(route) || matchesRoutePattern(pathname, item.activeRoutePatterns)
  );
  return {
    activeParentId: parent?.id ?? null,
    activeChildId: null,
  };
}

/**
 * Determines which parent accordion group should automatically expand
 * when opening the mobile navigation drawer.
 */
export function getDefaultExpandedMobileGroup(
  params: { pathname: string; route: AppRoute },
  items: NavMenuItem[] = NAVIGATION_ITEMS
): string | null {
  const { activeParentId } = getActiveNavigationState(params, items);
  const parent = getVisibleNavigationItems(items).find((item) => item.id === activeParentId);
  return parent && parent.children && parent.children.length > 0 ? parent.id : null;
}
