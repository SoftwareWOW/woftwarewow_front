import type { DivisionNavImageMap } from '@/lib/strapi/types/division-nav';

export function resolveNavImage(
  map: DivisionNavImageMap | undefined,
  sectionKey: string,
  index: number,
  fallback: string,
): string {
  if (!map) return fallback;
  const urls = map[sectionKey];
  if (!urls?.length) return fallback;
  const resolved = urls[index];
  return resolved?.trim() ? resolved : fallback;
}

export function resolveNavImageList(
  map: DivisionNavImageMap | undefined,
  sectionKey: string,
  fallbacks: readonly string[],
): string[] {
  if (!map) return [...fallbacks];
  const urls = map[sectionKey];
  if (!urls?.length) return [...fallbacks];
  return fallbacks.map((fallback, index) => {
    const resolved = urls[index];
    return resolved?.trim() ? resolved : fallback;
  });
}
