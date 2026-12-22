"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { HTML_LANG, LOCALE_PATH, type Locale } from "@/i18n/locales";
import { saveLanguage } from "@/i18n/preference";

interface LanguageSelectorProps {
    lang: Locale;
    /** Section in view, kept across the switch as a hash. */
    section: string;
}

const LANGUAGES: { code: Locale; flag: string }[] = [
    { code: "pt", flag: "/language/brazil.png" },
    { code: "en", flag: "/language/english.png" },
];

const hrefFor = (code: Locale, section: string) =>
    section && section !== "home" ? `${LOCALE_PATH[code]}#${section}` : LOCALE_PATH[code];

export default function LanguageSelector({ lang, section }: LanguageSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const listId = useId();
    const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

    useEffect(() => {
        if (!isOpen) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [isOpen]);

    return (
        <div className="relative" ref={rootRef}>
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-controls={listId}
                className="flex items-center border rounded p-1 w-full justify-between cursor-pointer"
            >
                <div className="flex items-center">
                    <Image src={current.flag} alt="" width={26} height={20} />
                    <span className="ml-2">{current.code.toUpperCase()}</span>
                </div>
                <span className="ml-2" aria-hidden="true">
                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                </span>
            </button>

            {isOpen && (
                <ul
                    id={listId}
                    className="absolute mt-1 right-0 w-full bg-background border rounded shadow-lg z-50"
                >
                    {LANGUAGES.map(({ code, flag }) => (
                        <li key={code}>
                            {/* A plain link: each language has its own root layout, so the switch is a full page load anyway. */}
                            <a
                                href={hrefFor(code, section)}
                                hrefLang={HTML_LANG[code]}
                                lang={HTML_LANG[code]}
                                aria-current={code === lang ? "true" : undefined}
                                className="flex items-center w-full px-2 py-1 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                                onClick={(e) => {
                                    // Save before the page unloads, so "/" doesn't send the visitor back to /en.
                                    saveLanguage(code);
                                    if (code === lang) {
                                        e.preventDefault();
                                        setIsOpen(false);
                                    }
                                }}
                            >
                                <Image src={flag} alt="" width={26} height={20} />
                                <span className="ml-2">{code.toUpperCase()}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
