import en from './en.json';
import bn from './bn.json';
import it from './it.json';

export const languages = { en: 'English', bn: 'বাংলা', it: 'Italiano' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const dictionaries = { en, bn, it };

export function getLangs(): Lang[] {
  return Object.keys(languages) as Lang[];
}

/** Get a translation by dotted key, e.g. t('en', 'nav.home'). Falls back to English. */
export function t(lang: Lang, key: string): string {
  const read = (dict: any) => key.split('.').reduce((o, k) => o?.[k], dict);
  return read(dictionaries[lang]) ?? read(dictionaries[defaultLang]) ?? key;
}

/** Get any value (array/object) by dotted key, e.g. ta<{title:string}[]>('en', 'home.services.items'). */
export function ta<T = any>(lang: Lang, key: string): T {
  const read = (dict: any) => key.split('.').reduce((o, k) => o?.[k], dict);
  return (read(dictionaries[lang]) ?? read(dictionaries[defaultLang])) as T;
}

/** Prefix a root path (e.g. '/en/') with the site base path (needed on GitHub Pages project sites). */
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
