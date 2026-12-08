import type { Locale } from '@/i18n/config';
import type { DivisionId } from '@/i18n/division-paths';
import { matchesCaseStudySlug, resolveCaseStudySlug } from '@/lib/case-study/slug';
import {
  divisionCaseStudyCategory,
  divisionLandingCaseStudySlugs,
  divisionProjectsCollection,
} from '@/lib/strapi/case-study-division';
import { fetchCollection } from '@/lib/strapi/client';
import type { StrapiCaseStudyProject } from '@/lib/strapi/types/case-study';

const IMAGE_WITH_ALT_POPULATE = { populate: { image: true } };

export const CASE_STUDY_POPULATE = {
  thumbnail: true,
  clientImage: IMAGE_WITH_ALT_POPULATE,
  challengeBeforeImage: IMAGE_WITH_ALT_POPULATE,
  challengeAfterImage: IMAGE_WITH_ALT_POPULATE,
  businessGoalsImage: IMAGE_WITH_ALT_POPULATE,
  highlightImages: { populate: { image: true } },
  targetAudience: true,
  testimonial: true,
  successMetrics: true,
  seo: true,
};

export const CASE_STUDY_LIST_POPULATE = {
  thumbnail: true,
};

const SUPERAGENCY_PROJECTS_COLLECTION = 'wowsuperagencyprojects';

function projectKey(project: StrapiCaseStudyProject): string {
  return (
    resolveCaseStudySlug(project) ||
    project.documentId ||
    project.slug?.trim() ||
    project.title
  );
}

function mergeProjectsByKey(
  primary: StrapiCaseStudyProject[],
  secondary: StrapiCaseStudyProject[],
): StrapiCaseStudyProject[] {
  const map = new Map<string, StrapiCaseStudyProject>();
  for (const project of [...primary, ...secondary]) {
    const key = projectKey(project);
    if (!key || map.has(key)) continue;
    map.set(key, project);
  }
  return Array.from(map.values());
}

function projectMatchesAnySlug(
  project: StrapiCaseStudyProject,
  slugs: readonly string[],
): boolean {
  return slugs.some((slug) => matchesCaseStudySlug(project, slug));
}

function projectMatchesCategory(
  project: StrapiCaseStudyProject,
  category: string,
): boolean {
  const target = category.trim().toLowerCase();
  if (!target || !project.categories?.length) return false;
  return project.categories.some(
    (value) => typeof value === 'string' && value.trim().toLowerCase() === target,
  );
}

async function getSuperagencyCaseStudyProjects(
  locale: Locale,
  populate: Record<string, unknown>,
): Promise<StrapiCaseStudyProject[]> {
  return fetchCollection<StrapiCaseStudyProject>(SUPERAGENCY_PROJECTS_COLLECTION, {
    locale,
    populate,
    sort: 'order:asc',
    logErrors: false,
  });
}

async function getDivisionCollectionProjects(
  divisionId: DivisionId,
  locale: Locale,
  populate: Record<string, unknown>,
): Promise<StrapiCaseStudyProject[]> {
  return fetchCollection<StrapiCaseStudyProject>(divisionProjectsCollection(divisionId), {
    locale,
    populate,
    sort: 'order:asc',
    logErrors: false,
  });
}

/** Same projects the division landing portfolio already points at (via case-study slugs). */
async function getLandingMatchedProjects(
  divisionId: DivisionId,
  locale: Locale,
  populate: Record<string, unknown>,
): Promise<StrapiCaseStudyProject[]> {
  const slugs = divisionLandingCaseStudySlugs(divisionId);
  const category = divisionCaseStudyCategory(divisionId);
  if (!slugs.length && !category) return [];

  const all = await getSuperagencyCaseStudyProjects(locale, populate);

  if (slugs.length) {
    // Preserve landing portfolio order.
    const matched: StrapiCaseStudyProject[] = [];
    for (const slug of slugs) {
      const project = all.find((item) => matchesCaseStudySlug(item, slug));
      if (project) matched.push(project);
    }
    return matched;
  }

  return all.filter((project) => projectMatchesCategory(project, category!));
}

export async function getCaseStudyProjects(
  locale: Locale,
  divisionId?: DivisionId,
): Promise<StrapiCaseStudyProject[]> {
  if (!divisionId) {
    return getSuperagencyCaseStudyProjects(locale, CASE_STUDY_LIST_POPULATE);
  }

  const [divisionProjects, landingProjects] = await Promise.all([
    getDivisionCollectionProjects(divisionId, locale, CASE_STUDY_LIST_POPULATE),
    getLandingMatchedProjects(divisionId, locale, CASE_STUDY_LIST_POPULATE),
  ]);

  // Prefer dedicated division CMS entries, then the landing-matched Superagency projects.
  return mergeProjectsByKey(divisionProjects, landingProjects);
}

export async function getCaseStudyBySlug(
  slug: string,
  locale: Locale,
  divisionId?: DivisionId,
): Promise<StrapiCaseStudyProject | null> {
  const normalizedSlug = slug.trim();

  if (!divisionId) {
    const direct = await fetchCollection<StrapiCaseStudyProject>(SUPERAGENCY_PROJECTS_COLLECTION, {
      locale,
      populate: CASE_STUDY_POPULATE,
      filters: { slug: { $eq: normalizedSlug } },
    });

    if (direct[0]) return direct[0];

    const all = await getSuperagencyCaseStudyProjects(locale, CASE_STUDY_POPULATE);
    return all.find((project) => matchesCaseStudySlug(project, normalizedSlug)) ?? null;
  }

  const [divisionProjects, landingProjects] = await Promise.all([
    getDivisionCollectionProjects(divisionId, locale, CASE_STUDY_POPULATE),
    getLandingMatchedProjects(divisionId, locale, CASE_STUDY_POPULATE),
  ]);

  const scoped = mergeProjectsByKey(divisionProjects, landingProjects);
  return scoped.find((project) => matchesCaseStudySlug(project, normalizedSlug)) ?? null;
}

export async function getCaseStudySlugs(
  locale: Locale,
  divisionId?: DivisionId,
): Promise<string[]> {
  const projects = await getCaseStudyProjects(locale, divisionId);

  return projects
    .map((project) => resolveCaseStudySlug(project))
    .filter((slug): slug is string => Boolean(slug));
}
