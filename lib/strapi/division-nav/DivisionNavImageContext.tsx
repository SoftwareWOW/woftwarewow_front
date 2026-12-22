'use client';

import type { DivisionNavImageMap } from '@/lib/strapi/types/division-nav';
import { createContext, useContext, type ReactNode } from 'react';
import { resolveNavImage } from './resolve-nav-image';

type NavImageContextValue = {
  imageMap?: DivisionNavImageMap;
  /** static `/images/...` path → CMS URL */
  fallbackUrls?: Record<string, string>;
};

const DivisionNavImageContext = createContext<NavImageContextValue | undefined>(undefined);

export function DivisionNavImageProvider({
  imageMap,
  fallbackUrls,
  children,
}: {
  imageMap?: DivisionNavImageMap;
  fallbackUrls?: Record<string, string>;
  children: ReactNode;
}) {
  return (
    <DivisionNavImageContext.Provider value={{ imageMap, fallbackUrls }}>
      {children}
    </DivisionNavImageContext.Provider>
  );
}

export function useDivisionNavImages(): DivisionNavImageMap | undefined {
  return useContext(DivisionNavImageContext)?.imageMap;
}

export function useNavImage(sectionKey: string, index: number, fallback: string): string {
  const map = useDivisionNavImages();
  return resolveNavImage(map, sectionKey, index, fallback);
}

/** Resolve a hard-coded static path via CMS fallback map (images only). */
export function useNavSrc(staticSrc: string): string {
  const urls = useContext(DivisionNavImageContext)?.fallbackUrls;
  if (!urls) return staticSrc;
  if (urls[staticSrc]) return urls[staticSrc];
  try {
    const decoded = decodeURIComponent(staticSrc);
    if (decoded !== staticSrc && urls[decoded]) return urls[decoded];
  } catch {
    /* ignore malformed encodings */
  }
  return staticSrc;
}
