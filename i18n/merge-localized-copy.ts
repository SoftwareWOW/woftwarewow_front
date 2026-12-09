type PlainObject = Record<string, unknown>

function isPlainObject(value: unknown): value is PlainObject {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

/**
 * Deep-merge localized dictionary text onto static landing content.
 * Keeps images/hrefs/icons from `base`; overlays strings/arrays from `localized`.
 */
export function mergeLocalizedCopy<T>(base: T, localized?: unknown): T {
  if (localized == null) return base

  if (Array.isArray(base)) {
    if (!Array.isArray(localized)) return base
    return base.map((item, index) => mergeLocalizedCopy(item, localized[index])) as T
  }

  if (isPlainObject(base)) {
    if (!isPlainObject(localized)) return base
    const result: PlainObject = { ...base }
    for (const [key, value] of Object.entries(localized)) {
      if (!(key in base)) {
        result[key] = value
        continue
      }
      result[key] = mergeLocalizedCopy((base as PlainObject)[key], value)
    }
    return result as T
  }

  return localized as T
}
