import type { CmsNavContentCard, CmsNavGalleryImage } from '@/lib/strapi/types/division-nav';

export function mergeNavGalleryImages<T extends { src: string; alt?: string }>(
  staticImages: readonly T[],
  cmsImages: readonly CmsNavGalleryImage[] | undefined,
): T[] {
  if (!cmsImages?.length) return [...staticImages];
  return cmsImages.map((img, index) => ({
    ...(staticImages[index] ?? staticImages[0] ?? { src: img.src, alt: img.alt }),
    src: img.src,
    alt: img.alt || staticImages[index]?.alt || '',
  })) as T[];
}

export function mergeNavBrandTopics<
  T extends { slug: string; title: string; description: string; coverImage: string; href: string },
>(staticTopics: readonly T[], cmsCards: readonly CmsNavContentCard[] | undefined): T[] {
  if (!cmsCards?.length) return [...staticTopics];
  return cmsCards.map((card, index) => {
    const fallback = staticTopics[index] ?? staticTopics[0];
    return {
      ...(fallback ?? {
        slug: `item-${index + 1}`,
        title: card.title,
        description: card.description ?? '',
        coverImage: card.image ?? '',
        href: card.href ?? '/portfolio',
      }),
      title: card.title || fallback?.title || '',
      description: card.description || fallback?.description || '',
      coverImage: card.image || fallback?.coverImage || '',
      href: card.href || fallback?.href || '/portfolio',
    } as T;
  });
}

export function mergeNavWhatWeCreateItems<
  T extends { title: string; description: string; href: string; image: { src: string; alt: string } },
>(staticItems: readonly T[], cmsCards: readonly CmsNavContentCard[] | undefined): T[] {
  if (!cmsCards?.length) return [...staticItems];
  return cmsCards.map((card, index) => {
    const fallback = staticItems[index] ?? staticItems[0];
    return {
      ...(fallback ?? {
        title: card.title,
        description: card.description ?? '',
        href: card.href ?? '/portfolio',
        image: { src: card.image ?? '', alt: card.alt ?? card.title },
      }),
      title: card.title || fallback?.title || '',
      description: card.description || fallback?.description || '',
      href: card.href || fallback?.href || '/portfolio',
      image: {
        src: card.image || fallback?.image.src || '',
        alt: card.alt || fallback?.image.alt || card.title,
      },
    } as T;
  });
}
