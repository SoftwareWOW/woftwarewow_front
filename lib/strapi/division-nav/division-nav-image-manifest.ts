import { pageDefByPageId } from './division-nav-slots';

export function navPageApiPath(pageId: string): string | null {
  const def = pageDefByPageId(pageId);
  return def?.apiName ?? null;
}

export function navPageIdFromRoute(routeSegment: string, path: string): string {
  return `${routeSegment}.${path.replace(/\//g, '.')}`;
}
