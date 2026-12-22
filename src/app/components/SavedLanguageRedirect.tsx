"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LOCALE_PATH } from "@/i18n/locales";
import { readSavedLanguage } from "@/i18n/preference";

export default function SavedLanguageRedirect() {
    const router = useRouter();

    useEffect(() => {
        if (readSavedLanguage() === "en") {
            router.replace(`${LOCALE_PATH.en}${window.location.hash}`);
        }
    }, [router]);

    return null;
}
