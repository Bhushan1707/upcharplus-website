import type { ProfileDetailContent, TeamMember } from '../config/teamData';

export interface ResolvedProfileViewModel {
  content: ProfileDetailContent | null;
  isSamplePreview: boolean;
  showPublicPendingNotice: boolean;
}

/**
 * Resolves which profile detail content may be rendered for a team member.
 *
 * Security & publication guarantee:
 * - Published profiles (`isPublished === true`) always render their approved `publishedContent`.
 * - Draft/unpublished profiles (`isPublished === false`) NEVER expose `sampleDraftContent`
 *   in public mode (`allowDraftSamplePreview === false`), returning `content: null` and
 *   `showPublicPendingNotice: true` so visitors see only the clean update-in-progress notice.
 */
export function resolveProfileViewModel(
  member: TeamMember,
  options: { allowDraftSamplePreview: boolean }
): ResolvedProfileViewModel {
  if (member.isPublished && member.publishedContent) {
    return {
      content: member.publishedContent,
      isSamplePreview: false,
      showPublicPendingNotice: false,
    };
  }

  if (options.allowDraftSamplePreview && member.sampleDraftContent) {
    return {
      content: member.sampleDraftContent,
      isSamplePreview: true,
      showPublicPendingNotice: false,
    };
  }

  return {
    content: null,
    isSamplePreview: false,
    showPublicPendingNotice: true,
  };
}

/**
 * Pure state machine for the Clinical Expertise accordions.
 * Keeps at most `maxOpen` (default 2) categories open at any time.
 */
export function toggleExpertiseAccordion(
  openIds: string[],
  targetId: string,
  maxOpen = 2
): string[] {
  if (openIds.includes(targetId)) {
    return openIds.filter((id) => id !== targetId);
  }
  const next = [...openIds, targetId];
  if (next.length > maxOpen) {
    return next.slice(next.length - maxOpen);
  }
  return next;
}

/**
 * Extracts crisp 1-2 character monogram initials for avatar placeholders,
 * ignoring honorific prefixes (Dr., Mr., Mrs., Ms.) and parenthetical surnames.
 */
export function getMemberInitials(name: string): string {
  const cleaned = name
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b(dr|mr|mrs|ms|prof)\.?\s+/gi, '')
    .trim();

  if (!cleaned) return 'UP';

  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/** Ties "&" and "–" to the word before them, so a wrapped line never starts with one. */
export function keepConnectors(text: string): string {
  return text.replace(/ ([&–])/g, '\u00a0$1');
}
