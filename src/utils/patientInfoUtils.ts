import type {
  InvestigationCategory,
  InvestigationPreparationItem,
} from '../config/patientInformationData';
import { buildWhatsappHref, normalizeDialableNumber } from '../config/contactConfig';

export function getVisibleInvestigations(
  items: InvestigationPreparationItem[]
): InvestigationPreparationItem[] {
  return items
    .filter((item) => item.isVisible)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getInvestigationById(
  items: InvestigationPreparationItem[],
  id: string
): InvestigationPreparationItem | undefined {
  const visible = getVisibleInvestigations(items);
  return visible.find((item) => item.id === id) ?? visible[0];
}

export function getCategoryPreparationLines(
  category: InvestigationCategory,
  unapprovedFallback: string
): string[] {
  if (category.isClinicallyApproved && category.preparationInstructions.length > 0) {
    return category.preparationInstructions;
  }
  return [unapprovedFallback];
}

export function toggleChecklistItem(checkedIds: string[], id: string): string[] {
  if (checkedIds.includes(id)) {
    return checkedIds.filter((item) => item !== id);
  }
  return [...checkedIds, id];
}

export interface ChecklistProgress {
  checkedCount: number;
  totalCount: number;
  percentage: number;
  label: string;
}

export function getChecklistProgress(
  checkedIds: string[],
  validIds: string[],
  template: string
): ChecklistProgress {
  const validSet = new Set(validIds);
  const checkedCount = checkedIds.filter((id) => validSet.has(id)).length;
  const totalCount = validIds.length;
  const percentage = totalCount === 0 ? 0 : Math.round((checkedCount / totalCount) * 100);
  const label = template
    .replace('{checked}', String(checkedCount))
    .replace('{total}', String(totalCount));

  return {
    checkedCount,
    totalCount,
    percentage,
    label,
  };
}

export interface PrintableInvestigationSummary {
  clinicName: string;
  clinicSubtitle: string;
  investigationTitle: string;
  description: string;
  instructions: string[];
  selectedCategoryTitle?: string;
  selectedCategoryGuidance?: string[];
  importantNote: string;
  footerNote: string;
}

export function buildPrintableInvestigationSummary(options: {
  clinicName: string;
  clinicSubtitle: string;
  investigation: InvestigationPreparationItem;
  selectedCategory?: InvestigationCategory | null;
  unapprovedFallback: string;
  footerNote: string;
}): PrintableInvestigationSummary {
  const {
    clinicName,
    clinicSubtitle,
    investigation,
    selectedCategory,
    unapprovedFallback,
    footerNote,
  } = options;

  return {
    clinicName,
    clinicSubtitle,
    investigationTitle: investigation.title,
    description: investigation.description,
    instructions: investigation.instructions.slice(),
    ...(selectedCategory
      ? {
          selectedCategoryTitle: selectedCategory.title,
          selectedCategoryGuidance: getCategoryPreparationLines(
            selectedCategory,
            unapprovedFallback
          ),
        }
      : {}),
    importantNote: investigation.importantNote,
    footerNote,
  };
}

export interface ContactActionState {
  phoneHref: string | null;
  whatsappHref: string | null;
  hasPhone: boolean;
  hasWhatsapp: boolean;
}

export function resolvePatientContactActions(config: {
  phone: string | null;
  whatsapp: string | null;
}): ContactActionState {
  const dialable = normalizeDialableNumber(config.phone);
  const whatsappHref = buildWhatsappHref(config.whatsapp);
  return {
    phoneHref: dialable ? `tel:${dialable}` : null,
    whatsappHref,
    hasPhone: Boolean(dialable),
    hasWhatsapp: Boolean(whatsappHref),
  };
}
