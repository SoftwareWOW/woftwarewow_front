import { getStrapiMediaUrl, isAllowedNextImageSrc } from '@/lib/strapi/client';
import {
  pageDefByPageId,
  type DivisionNavPageDef,
} from '@/lib/strapi/division-nav/division-nav-slots';
import type {
  DivisionNavImageMap,
  StrapiDivisionNavPage,
  StrapiImageWithAlt,
} from '@/lib/strapi/types/division-nav';

function resolveImageWithAlt(item: StrapiImageWithAlt | null | undefined): string | undefined {
  if (!item) return undefined;
  const fromMedia = getStrapiMediaUrl(item.image ?? undefined);
  if (fromMedia && isAllowedNextImageSrc(fromMedia)) return fromMedia;
  return undefined;
}

function mapFromPageDef(
  data: StrapiDivisionNavPage | null,
  def: DivisionNavPageDef,
): DivisionNavImageMap {
  const map: Record<string, string[]> = {};
  if (!data) return map;

  for (const section of def.sections) {
    const component = data[section.attributeName] as Record<string, StrapiImageWithAlt | null> | null;
    if (!component) continue;

    const urls: string[] = [];
    let hasAny = false;
    for (const slot of section.slots) {
      const url = resolveImageWithAlt(component[slot.fieldName]);
      if (url) {
        urls[slot.index] = url;
        hasAny = true;
      }
    }
    if (hasAny) {
      map[section.sectionKey] = urls;
    }
  }

  return map;
}

export function mapDivisionNavImages(
  data: StrapiDivisionNavPage | null,
  pageId: string,
): DivisionNavImageMap {
  const def = pageDefByPageId(pageId);
  if (!def) return {};
  return mapFromPageDef(data, def);
}

/** fallback static path → CMS URL (only where CMS has a value) */
export function buildNavFallbackUrlMap(
  data: StrapiDivisionNavPage | null,
  pageId: string,
): Map<string, string> {
  const def = pageDefByPageId(pageId);
  const out = new Map<string, string>();
  if (!def || !data) return out;

  for (const section of def.sections) {
    const component = data[section.attributeName] as Record<string, StrapiImageWithAlt | null> | null;
    if (!component) continue;
    for (const slot of section.slots) {
      const url = resolveImageWithAlt(component[slot.fieldName]);
      if (url) out.set(slot.staticFallback, url);
    }
  }
  return out;
}
