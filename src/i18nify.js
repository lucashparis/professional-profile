import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from '../locales/en.json';
import ptTranslation from '../locales/pt.json';

const resources = {
    en: {
        translation: enTranslation,
    },
    pt: {
        translation: ptTranslation,
    },
};

const LANGUAGE_STORAGE_KEY = 'lang';
const HTML_LANG = { pt: 'pt-BR', en: 'en' };

i18n
    .use(initReactI18next)
    .init({
        resources,
        debug: false,
        lng: 'pt',
        fallbackLng: 'pt',
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: true,
        },
    });

if (typeof window !== 'undefined') {
    // Keep <html lang> in step with the visible language (screen readers, translators).
    i18n.on('languageChanged', (lng) => {
        document.documentElement.lang = HTML_LANG[lng] ?? lng;
    });
}

/** Switch language on user request and remember it for the next visit. */
export function selectLanguage(lng) {
    i18n.changeLanguage(lng);
    try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
    } catch {
        // Storage may be unavailable (private mode, blocked cookies): keep the session choice only.
    }
}

/**
 * Re-apply the language saved on a previous visit.
 * Call after hydration: the prerendered HTML is always in Portuguese.
 */
export function restoreLanguage() {
    let saved = null;
    try {
        saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
        return;
    }
    if (saved && saved !== i18n.language && saved in resources) {
        i18n.changeLanguage(saved);
    }
}

export default i18n;
