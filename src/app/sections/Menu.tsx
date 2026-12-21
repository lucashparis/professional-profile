import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu as MenuIcon, X } from "lucide-react";
import { handleClick } from "@/utils/redirectWhatsapp";
import { scrollToSection } from "@/utils/scrollToSection";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../components/LanguageSelector";
import { ModeToggle } from "@/components/ModeToggle";
import { MENU_HEIGHT } from "@/constants";
import { selectLanguage } from "@/i18nify";

export default function Menu() {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    // useTranslation re-renders on languageChanged, so read the language from i18n directly.
    const language = i18n.resolvedLanguage ?? i18n.language ?? "pt";

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    const menuItems = [
        { label: t('menu.home'), id: "home" },
        { label: t('menu.services'), id: "services" },
        { label: t('menu.experience'), id: "experience" },
        { label: t('menu.portfolio'), id: "portfolio" },
        { label: t('menu.feedback'), id: "feedback" },
    ];

    const changeLanguage = (lang: string) => selectLanguage(lang);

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

        menuItems.forEach((item) => {
            const section = document.getElementById(item.id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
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

                    <LanguageSelector language={language} changeLanguage={changeLanguage} />
                    <ModeToggle />

                    <Button className="cursor-pointer" onClick={handleClick}>
                        {t('menu.contact')}
                    </Button>
                </nav>
                <div className="flex gap-2 lg:hidden">
                    <ModeToggle />
                    <button
                        type="button"
                        onClick={toggleMenu}
                        aria-label={isOpen ? t('menu.closeMenu') : t('menu.openMenu')}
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
                <LanguageSelector language={language} changeLanguage={changeLanguage} />

                <Button
                    className="cursor-pointer mt-2"
                    onClick={() => {
                        handleClick();
                        closeMenu();
                    }}
                >
                    {t('menu.contact')}
                </Button>
            </div>
        </header>
    );
}
