import en from './en.json';
import ru from './ru.json';
export type Language = 'en' | 'ru';
let language: Language = 'en';
try { if (localStorage.getItem('cutscene.language') === 'ru') language = 'ru'; } catch {}
export const getLanguage = () => language;
export function setLanguage(next: Language) {
  language = next;
  try { localStorage.setItem('cutscene.language', next); } catch {}
  if (typeof document !== 'undefined') document.documentElement.lang = next;
}
export function t(key: keyof typeof en): string { return (language === 'ru' ? ru : en)[key]; }
setLanguage(language);
