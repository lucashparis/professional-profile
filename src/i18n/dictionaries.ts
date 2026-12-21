import "server-only";
import pt from "../../locales/pt.json";
import en from "../../locales/en.json";
import type { Locale } from "./locales";

/** Shape of a dictionary, taken from the Portuguese file. */
export type Dictionary = typeof pt;

// en.json must have exactly the same shape as pt.json: a key missing on either side fails type-checking.
type SameShape<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
type Assert<T extends true> = T;
export type EnglishMatchesPortuguese = Assert<SameShape<typeof en, typeof pt>>;

const dictionaries: Record<Locale, Dictionary> = { pt, en };

/** Texts of one language. Server-only: client islands receive just the slice they render. */
export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
