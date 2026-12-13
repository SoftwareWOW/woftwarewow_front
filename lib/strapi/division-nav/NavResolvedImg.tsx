'use client';

import type { ImgHTMLAttributes } from 'react';
import { useNavSrc } from './DivisionNavImageContext';

/** Native img that resolves static `/images/...` via DivisionNavImageProvider. */
export default function NavResolvedImg({
  src,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const resolved = useNavSrc(src);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={resolved} {...rest} />;
}
