"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu as MenuIcon, X } from "lucide-react";
import { WHATSAPP_URL } from "@/utils/whatsapp";
import { scrollToSection } from "@/utils/scrollToSection";
import LanguageSelector from "../components/LanguageSelector";
import { ModeToggle } from "@/components/ModeToggle";
import { MENU_HEIGHT } from "@/constants";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locales";

const SECTION_IDS = ["home", "services", "experience", "portfolio", "feedback"] as const;

interface MenuProps {
    lang: Locale;
    dict: Dictionary["menu"];
}

export default function Menu({ lang, dict }: MenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    const menuItems = SECTION_IDS.map((id) => ({ id, label: dict[id] }));

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                root: null,
                rootMargin: `-${MENU_HEIGHT + 10}px 0px -70% 0px`,
                threshold: 0,
            }
        );

        SECTION_IDS.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-background shadow">
            <div
                className="max-w-[1280px] px-4 mx-auto flex items-center justify-between"
                style={{ height: MENU_HEIGHT }}
            >
                <a
                    href="#home"
                    className="text-2xl sm:text-3xl font-semibold whitespace-nowrap cursor-pointer"
                    onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("home", closeMenu);
                    }}
                >
                    LUCAS PARIS
                </a>

                <nav className="hidden lg:flex space-x-6 font-semibold items-center">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`cursor-pointer transition-colors ${activeSection === item.id
                                ? "text-primary"
                                : "hover:text-primary"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}

                    <LanguageSelector lang={lang} section={activeSection} />
                    <ModeToggle label={dict.toggleTheme} />

                    {WHATSAPP_URL && (
                        <Button asChild className="cursor-pointer">
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                                {dict.contact}
                            </a>
                        </Button>
                    )}
                </nav>
                <div className="flex gap-2 lg:hidden">
                    <ModeToggle label={dict.toggleTheme} />
                    <button
                        type="button"
                        onClick={toggleMenu}
                        aria-label={isOpen ? dict.closeMenu : dict.openMenu}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        className="cursor-pointer"
                    >
                        {isOpen ? <X size={28} aria-hidden="true" /> : <MenuIcon size={28} aria-hidden="true" />}
                    </button>
                </div>
            </div>

            <div
                id="mobile-menu"
                // Collapsed with max-height only: keep its links out of the tab order while closed.
                inert={!isOpen}
                className={`lg:hidden bg-background shadow-lg flex flex-col px-4 overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] py-6" : "max-h-0 py-0"
                    }`}
            >
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id, closeMenu)}
                        className={`transition-colors text-left py-2 ${activeSection === item.id
                            ? "text-primary"
                            : "hover:text-primary"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
                <LanguageSelector lang={lang} section={activeSection} />

                {WHATSAPP_URL && (
                    <Button asChild className="cursor-pointer mt-2">
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                            {dict.contact}
                        </a>
                    </Button>
                )}
            </div>
        </header>
    );
}
