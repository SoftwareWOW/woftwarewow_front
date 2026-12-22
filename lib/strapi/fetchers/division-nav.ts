import type { Locale } from '@/i18n/config';
import { fetchSingleType } from '@/lib/strapi/client';
import { navPageApiPath } from '@/lib/strapi/division-nav/division-nav-image-manifest';
import {
  pageDefByPageId,
  type DivisionNavPageDef,
  type DivisionNavSectionDef,
} from '@/lib/strapi/division-nav/division-nav-slots';
import type { StrapiDivisionNavPage } from '@/lib/strapi/types/division-nav';
import { unstable_noStore as noStore } from 'next/cache';
import { cache } from 'react';

function imagePopulate() {
  return { populate: { image: true } };
}

function sectionPopulate(section: DivisionNavSectionDef): Record<string, unknown> {
  if (section.contentMode === 'repeatableImages' || section.contentMode === 'repeatableCards') {
    return {
      populate: {
        items: {
          populate: { image: imagePopulate() },
        },
      },
    };
  }
  const fieldPopulate: Record<string, unknown> = {};
  for (const slot of section.slots) {
    fieldPopulate[slot.fieldName] = imagePopulate();
  }
  return { populate: fieldPopulate };
}

function buildPopulateForDef(def: DivisionNavPageDef): Record<string, unknown> {
  const populate: Record<string, unknown> = {};
  for (const section of def.sections) {
    populate[section.attributeName] = sectionPopulate(section);
  }
  return populate;
}

export const getDivisionNavPage = cache(
  async (pageId: string, locale: Locale): Promise<StrapiDivisionNavPage | null> => {
    noStore();
    const def = pageDefByPageId(pageId);
    const apiPath = navPageApiPath(pageId);
    if (!def || !apiPath) return null;
    return fetchSingleType<StrapiDivisionNavPage>(apiPath, {
      locale,
      populate: buildPopulateForDef(def),
    });
  },
);
