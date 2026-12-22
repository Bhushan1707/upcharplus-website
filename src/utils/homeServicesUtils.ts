import {
  HOME_SERVICES_LIST,
  type HomeServiceItem,
} from '../config/homeServicesData';

export function getOrderedHomeServices(
  services: HomeServiceItem[] = HOME_SERVICES_LIST
): HomeServiceItem[] {
  return [...services].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getDefaultHomeService(
  services: HomeServiceItem[] = HOME_SERVICES_LIST
): HomeServiceItem {
  const ordered = getOrderedHomeServices(services);
  return ordered.find((service) => service.id === 'general-medicine') ?? ordered[0];
}

export function getHomeServiceById(
  id: string,
  services: HomeServiceItem[] = HOME_SERVICES_LIST
): HomeServiceItem | null {
  const normalized = id.trim().toLowerCase();
  if (!normalized) return null;
  return (
    services.find(
      (service) =>
        service.id.toLowerCase() === normalized ||
        service.slug.toLowerCase() === normalized
    ) ?? null
  );
}

const QUICK_VALUE_TO_HOME_SERVICE_ID: Record<string, string> = {
  'general medicine': 'general-medicine',
  'ultrasonography (usg)': 'ultrasonography',
  'pathology & lab tests': 'laboratory-services',
  'laboratory services': 'laboratory-services',
  'digital x-ray': 'digital-xray',
  'ecg & 2d echo': 'ecg',
  'ecg (electrocardiography)': 'ecg',
  '2d echocardiography': '2d-echo',
  'pft (lung test)': 'pft',
  'pulmonary function test (pft)': 'pft',
  pharmacy: 'pharmacy',
  'day-care facilities': 'daycare-facilities',
};

export function resolveServiceIdFromQuickValue(
  serviceValue: string,
  services: HomeServiceItem[] = HOME_SERVICES_LIST
): string | null {
  const normalized = serviceValue.trim().toLowerCase();
  if (!normalized) return null;
  const mappedId = QUICK_VALUE_TO_HOME_SERVICE_ID[normalized];
  if (mappedId && services.some((service) => service.id === mappedId)) {
    return mappedId;
  }
  const directMatch = services.find(
    (service) =>
      service.appointmentServiceId.toLowerCase() === normalized ||
      service.name.toLowerCase() === normalized
  );
  return directMatch ? directMatch.id : null;
}

export function getAdjacentServiceId(
  currentId: string,
  direction: 'next' | 'prev' | 'first' | 'last',
  services: HomeServiceItem[] = HOME_SERVICES_LIST
): string {
  const ordered = getOrderedHomeServices(services);
  if (ordered.length === 0) return currentId;
  if (direction === 'first') return ordered[0].id;
  if (direction === 'last') return ordered[ordered.length - 1].id;

  const currentIndex = ordered.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) return ordered[0].id;

  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (currentIndex + delta + ordered.length) % ordered.length;
  return ordered[nextIndex].id;
}

/**
 * Splits a service title into balanced visual lines for masked line-by-line heading reveals.
 */
export function splitServiceTitleLines(title: string): string[] {
  const trimmed = title.trim();
  if (!trimmed) return [];
  if (trimmed.length <= 24) return [trimmed];

  const ampIndex = trimmed.indexOf(' & ');
  if (ampIndex !== -1) {
    return [trimmed.slice(0, ampIndex + 2).trim(), trimmed.slice(ampIndex + 3).trim()];
  }

  const words = trimmed.split(/\s+/);
  if (words.length <= 2) return [trimmed];

  const midpoint = Math.ceil(trimmed.length / 2);
  let bestSplit = 1;
  let bestDiff = Infinity;
  let runningLen = 0;

  for (let i = 0; i < words.length - 1; i += 1) {
    runningLen += words[i].length + (i > 0 ? 1 : 0);
    const diff = Math.abs(runningLen - midpoint);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestSplit = i + 1;
    }
  }

  return [words.slice(0, bestSplit).join(' '), words.slice(bestSplit).join(' ')];
}
