import type { StrapiMedia } from '@/lib/strapi/client';

export type StrapiImageWithAlt = {
  id?: number;
  image?: StrapiMedia | null;
  alt?: string | null;
};

export type StrapiNavGalleryItem = {
  id?: number;
  image?: StrapiImageWithAlt | null;
};

export type StrapiNavContentCard = {
  id?: number;
  title?: string | null;
  description?: string | null;
  href?: string | null;
  image?: StrapiImageWithAlt | null;
};

export type StrapiNavRepeatableSection = {
  items?: Array<StrapiNavGalleryItem | StrapiNavContentCard> | null;
};

/** Nav page CMS payload — section attributes are page-specific image-slot components. */
export type StrapiDivisionNavPage = Record<string, unknown> & {
  id?: number;
  documentId?: string;
};

export type DivisionNavImageMap = Record<string, readonly string[]>;

export type CmsNavGalleryImage = {
  src: string;
  alt: string;
};

export type CmsNavContentCard = {
  title: string;
  description?: string;
  href?: string;
  image?: string;
  alt?: string;
};

export type DivisionNavRepeatableMap = Record<
  string,
  readonly CmsNavGalleryImage[] | readonly CmsNavContentCard[]
>;
