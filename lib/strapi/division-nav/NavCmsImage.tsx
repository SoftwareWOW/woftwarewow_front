'use client';

import Image, { type ImageProps } from 'next/image';
import { useNavSrc } from './DivisionNavImageContext';

/**
 * Drop-in Next/Image wrapper that swaps static `/images/...` src for CMS URLs when present.
 */
export default function NavCmsImage({ src, ...rest }: ImageProps) {
  const staticSrc = typeof src === 'string' ? src : '';
  const resolvedFromCms = useNavSrc(staticSrc);
  const resolved = typeof src === 'string' ? resolvedFromCms : src;
  return <Image src={resolved} {...rest} />;
}
