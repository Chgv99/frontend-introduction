import { Dictionary } from '@/types/Dictionary'

const dictionaries = {
  es: () => import('./dictionaries/es.json').then((module) => (module.default ?? module) as Dictionary),
  en: () => import('./dictionaries/en.json').then((module) => (module.default ?? module) as Dictionary),
}

export type BaseLocale = keyof typeof dictionaries

export function normalizeLocale(locale: string): BaseLocale | null {
  const base = locale.split('-')[0].toLowerCase()
  return base in dictionaries ? (base as BaseLocale) : null
}

export const hasLocale = (locale: string): boolean =>
  normalizeLocale(locale) !== null

export async function getDictionary(locale: string): Promise<Dictionary> {
  const normalized = normalizeLocale(locale)
  if (!normalized) throw new Error(`Unsupported locale: ${locale}`)
  return dictionaries[normalized]()
}