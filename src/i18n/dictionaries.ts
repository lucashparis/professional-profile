import "server-only";
import pt from "../../locales/pt.json";
import en from "../../locales/en.json";
import type { Locale } from "./locales";

export type Dictionary = typeof pt;

// Fails type-checking when en.json and pt.json don't have the same keys.
type SameShape<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
type Assert<T extends true> = T;
export type EnglishMatchesPortuguese = Assert<SameShape<typeof en, typeof pt>>;

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
