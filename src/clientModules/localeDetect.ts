const KEY = 'scrapmf-docs-locale';
const BASE = '/ScrapMF-Docs/';

type LocationLike = {pathname: string; search: string; hash: string};

export function onRouteDidUpdate({location}: {location: LocationLike}): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
  try {
    if (window.localStorage.getItem(KEY)) return;

    const langs = navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en'];
    const wantsEs = langs.some((lang) => lang.toLowerCase().startsWith('es'));
    window.localStorage.setItem(KEY, wantsEs ? 'es' : 'en');

    const path = location.pathname;
    const isEs = path === `${BASE}es` || path.startsWith(`${BASE}es/`);
    if (!wantsEs || isEs) return;

    const rest = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, '');
    window.location.replace(`${BASE}es/${rest}${location.search}${location.hash}`);
  } catch {
    // Ignore storage/navigation errors (privacy mode, blocked storage, etc.).
  }
}
