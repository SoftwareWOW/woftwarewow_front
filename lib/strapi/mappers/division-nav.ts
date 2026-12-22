import { getStrapiMediaUrl, isAllowedNextImageSrc } from '@/lib/strapi/client';
import {
  pageDefByPageId,
  type DivisionNavPageDef,
} from '@/lib/strapi/division-nav/division-nav-slots';
import type {
  CmsNavContentCard,
  CmsNavGalleryImage,
  DivisionNavImageMap,
  DivisionNavRepeatableMap,
  StrapiDivisionNavPage,
  StrapiImageWithAlt,
  StrapiNavContentCard,
  StrapiNavGalleryItem,
  StrapiNavRepeatableSection,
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
    if (section.contentMode !== 'imageSlots') continue;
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

function mapGalleryItems(section: StrapiNavRepeatableSection | null | undefined): CmsNavGalleryImage[] {
  const items = section?.items ?? [];
  const out: CmsNavGalleryImage[] = [];
  for (const raw of items as StrapiNavGalleryItem[]) {
    const src = resolveImageWithAlt(raw.image);
    if (!src) continue;
    out.push({ src, alt: raw.image?.alt?.trim() ?? '' });
  }
  return out;
}

function mapContentCards(section: StrapiNavRepeatableSection | null | undefined): CmsNavContentCard[] {
  const items = section?.items ?? [];
  const out: CmsNavContentCard[] = [];
  for (const raw of items as StrapiNavContentCard[]) {
    const title = raw.title?.trim() ?? '';
    const image = resolveImageWithAlt(raw.image);
    if (!title && !image) continue;
    out.push({
      title,
      description: raw.description?.trim() || undefined,
      href: raw.href?.trim() || undefined,
      image,
      alt: raw.image?.alt?.trim() || title,
    });
  }
  return out;
}

export function mapDivisionNavRepeatable(
  data: StrapiDivisionNavPage | null,
  pageId: string,
): DivisionNavRepeatableMap {
  const def = pageDefByPageId(pageId);
  const out: Record<string, CmsNavGalleryImage[] | CmsNavContentCard[]> = {};
  if (!def || !data) return out;

  for (const section of def.sections) {
    const raw = data[section.attributeName] as StrapiNavRepeatableSection | null;
    if (section.contentMode === 'repeatableImages') {
      const items = mapGalleryItems(raw);
      if (items.length) out[section.attributeName] = items;
    } else if (section.contentMode === 'repeatableCards') {
      const items = mapContentCards(raw);
      if (items.length) out[section.attributeName] = items;
    }
  }
  return out;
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
    if (section.contentMode !== 'imageSlots') continue;
    const component = data[section.attributeName] as Record<string, StrapiImageWithAlt | null> | null;
    if (!component) continue;
    for (const slot of section.slots) {
      const url = resolveImageWithAlt(component[slot.fieldName]);
      if (url) {
        out.set(slot.staticFallback, url);
        try {
          const decoded = decodeURIComponent(slot.staticFallback);
          if (decoded !== slot.staticFallback) out.set(decoded, url);
        } catch {
          /* ignore malformed encodings */
        }
      }
    }
  }
  return out;
}
