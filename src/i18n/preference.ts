import { isLocale, type Locale } from "./locales";

const STORAGE_KEY = "lang";

export function saveLanguage(lang: Locale) {
    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch {
        // Storage blocked (e.g. private mode): the choice just is not remembered.
    }
}

export function readSavedLanguage(): Locale | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return isLocale(saved) ? saved : null;
    } catch {
        return null;
    }
}
