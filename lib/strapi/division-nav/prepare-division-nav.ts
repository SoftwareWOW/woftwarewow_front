import type { Locale } from '@/i18n/config';
import { getDivisionNavPage } from '@/lib/strapi/fetchers/division-nav';
import {
  buildNavFallbackUrlMap,
  mapDivisionNavImages,
  mapDivisionNavRepeatable,
} from '@/lib/strapi/mappers/division-nav';
import type { DivisionNavImageMap } from '@/lib/strapi/types/division-nav';

export async function loadNavImageMap(
  pageId: string,
  locale: Locale,
): Promise<DivisionNavImageMap> {
  const page = await getDivisionNavPage(pageId, locale);
  return mapDivisionNavImages(page, pageId);
}

export async function loadNavFallbackUrlMap(
  pageId: string,
  locale: Locale,
): Promise<Map<string, string>> {
  const page = await getDivisionNavPage(pageId, locale);
  return buildNavFallbackUrlMap(page, pageId);
}

export async function loadNavImageBundle(pageId: string, locale: Locale) {
  const page = await getDivisionNavPage(pageId, locale);
  const fallbackMap = buildNavFallbackUrlMap(page, pageId);
  return {
    imageMap: mapDivisionNavImages(page, pageId),
    fallbackUrlMap: fallbackMap,
    fallbackUrls: Object.fromEntries(fallbackMap),
    repeatable: mapDivisionNavRepeatable(page, pageId),
  };
}

export async function loadNavPageContent(pageId: string, locale: Locale) {
  const page = await getDivisionNavPage(pageId, locale);
  return {
    fallbackUrlMap: buildNavFallbackUrlMap(page, pageId),
    repeatable: mapDivisionNavRepeatable(page, pageId),
  };
}
