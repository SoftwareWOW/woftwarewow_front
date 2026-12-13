import type { StrapiMedia } from '@/lib/strapi/client';

export type StrapiImageWithAlt = {
  id?: number;
  image?: StrapiMedia | null;
  alt?: string | null;
};

/** Nav page CMS payload — section attributes are page-specific image-slot components. */
export type StrapiDivisionNavPage = Record<string, unknown> & {
  id?: number;
  documentId?: string;
};

export type DivisionNavImageMap = Record<string, readonly string[]>;
