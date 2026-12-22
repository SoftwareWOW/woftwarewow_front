/**
 * Deep-clone page CONTENT and replace static `/images/...` strings with CMS URLs
 * when present in fallbackUrlMap. Text and non-image fields are untouched.
 */

function isImagePathString(value: string): boolean {
  return value.startsWith('/images/') || value.startsWith('http://') || value.startsWith('https://');
}

function lookupMappedUrl(urlMap: Map<string, string>, value: string): string | undefined {
  const direct = urlMap.get(value);
  if (direct) return direct;
  try {
    const decoded = decodeURIComponent(value);
    if (decoded !== value) {
      const fromDecoded = urlMap.get(decoded);
      if (fromDecoded) return fromDecoded;
    }
  } catch {
    /* ignore malformed encodings */
  }
  return undefined;
}

function replaceInValue(value: unknown, urlMap: Map<string, string>): unknown {
  if (typeof value === 'string') {
    if (!isImagePathString(value)) return value;
    return lookupMappedUrl(urlMap, value) ?? value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => replaceInValue(item, urlMap));
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      out[key] = replaceInValue(child, urlMap);
    }
    return out;
  }
  return value;
}

export function applyNavPageImages<T>(content: T, urlMap: Map<string, string> | undefined): T {
  if (!urlMap?.size) return content;
  return replaceInValue(content, urlMap) as T;
}

/** Resolve a hard-coded component image path via the same fallback map. */
export function applyNavImageSrc(
  staticSrc: string,
  urlMap: Map<string, string> | undefined,
): string {
  if (!urlMap?.size) return staticSrc;
  return lookupMappedUrl(urlMap, staticSrc) ?? staticSrc;
}
