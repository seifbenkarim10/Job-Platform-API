export interface NormalizedJob {
  title: string;
  description: string;
  companyName: string;
  companyWebsite?: string;
  companyLogo?: string;
  location?: string;
  isRemote?: boolean;
  type?: string;
  experienceLevel?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  applyUrl?: string;
  externalId: string;
  sourceName: string;
  postedAt?: Date;
  skills?: string[];
}

/** Lowercase, strip accents and punctuation, collapse whitespace. */
function normalizeText(value?: string): string {
  return (value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Identifies the same job posted on several boards: same title, same company
 * and same location once formatting differences are removed. Used to skip a
 * listing that another source has already stored.
 */
export function jobFingerprint(
  job: Pick<NormalizedJob, 'title' | 'companyName' | 'location'>,
): string {
  return [job.title, job.companyName, job.location].map(normalizeText).join('|');
}
