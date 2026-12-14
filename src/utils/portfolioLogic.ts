import type { ProjectCategory, VideoProject } from '../data/portfolioData';

export interface InquiryFormData {
  name: string;
  projectType: string;
  details: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormData, string>>;
}

export interface StoredInquiry extends InquiryFormData {
  id: string;
  submittedAt: string;
}

export const INQUIRY_STORAGE_KEY = 'ram_ashish_portfolio_inquiries_v2';

export function filterProjects(
  projects: VideoProject[],
  category: ProjectCategory,
  toolFilter?: string | null
): VideoProject[] {
  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    const matchesTool =
      !toolFilter ||
      project.primaryTool.toLowerCase() === toolFilter.toLowerCase() ||
      project.softwareStack.some((tool) => tool.toLowerCase() === toolFilter.toLowerCase());
    return matchesCategory && matchesTool;
  });
}

export function getAdjacentProjectId(
  projects: VideoProject[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (projects.length === 0) return null;
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) return projects[0].id;
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (index + offset + projects.length) % projects.length;
  return projects[nextIndex].id;
}

export function validateInquiry(input: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedDetails = input.details.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (trimmedDetails.length < 10) {
    errors.details = 'Tell me a bit about your video (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppInquiryUrl(phoneDigits: string, input: InquiryFormData): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const message = [
    `Hi Ram Ashish, I'd like to start a video editing project.`,
    `Name: ${input.name.trim()}`,
    `Type: ${input.projectType.trim()}`,
    `Details: ${input.details.trim()}`,
  ].join('\n');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function loadSavedInquiries(storage: Pick<Storage, 'getItem'> | null): StoredInquiry[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(INQUIRY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredInquiry =>
        Boolean(item && typeof item.id === 'string' && typeof item.name === 'string')
    );
  } catch {
    return [];
  }
}

export function saveInquiryToStorage(
  storage: Pick<Storage, 'getItem' | 'setItem'> | null,
  inquiry: StoredInquiry
): StoredInquiry[] {
  const existing = loadSavedInquiries(storage);
  const updated = [inquiry, ...existing].slice(0, 10);
  if (storage) {
    try {
      storage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}
