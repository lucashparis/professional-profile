import { isLocale, type Locale } from "./locales";

// Same key as the previous client-side i18n, so returning visitors keep their choice.
const STORAGE_KEY = "lang";

/** Remember the language the visitor picked. */
export function saveLanguage(lang: Locale) {
    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch {
        // Storage may be unavailable (private mode, blocked cookies): the switch still works for this visit.
    }
}

/** Language picked on a previous visit, if any. */
export function readSavedLanguage(): Locale | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return isLocale(saved) ? saved : null;
    } catch {
        return null;
    }
}
