'use client';

import { forwardRef, type ImgHTMLAttributes } from 'react';
import { useNavSrc } from './DivisionNavImageContext';

/** Native img that resolves static `/images/...` via DivisionNavImageProvider. */
const NavResolvedImg = forwardRef<
  HTMLImageElement,
  ImgHTMLAttributes<HTMLImageElement> & { src: string }
>(function NavResolvedImg({ src, ...rest }, ref) {
  const resolved = useNavSrc(src);
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={resolved} {...rest} />;
});

export default NavResolvedImg;
