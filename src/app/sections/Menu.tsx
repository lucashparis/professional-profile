import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu as MenuIcon, X } from "lucide-react";
import { handleClick } from "@/utils/redirectWhatsapp";
import { scrollToSection } from "@/utils/scrollToSection";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../components/LanguageSelector";
import { ModeToggle } from "@/components/ModeToggle";

const MENU_HEIGHT = 40;

export default function Menu() {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [language, setLanguage] = useState(i18n.language || 'pt');

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);
    const [isOpenLang, setIsOpenLang] = useState(false);

    const menuItems = [
        { label: t('menu.home'), id: "home" },
        { label: t('menu.services'), id: "services" },
        { label: t('menu.experience'), id: "experience" },
        { label: t('menu.portfolio'), id: "portfolio" },
        { label: t('menu.feedback'), id: "feedback" },
    ];

    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
        setLanguage(lang);
    };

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
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest(".language-dropdown")) {
                setIsOpenLang(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-background-secondary shadow">
            <div className="max-w-[1280px] h-[80px] px-4 mx-auto flex items-center justify-between">
                <h1
                    className="text-3xl font-semibold cursor-pointer"
                    onClick={() => scrollToSection("home", closeMenu)}
                >
                    LUCAS PARIS
                </h1>

                <nav className="hidden md:flex space-x-6 font-semibold items-center">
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

                    <Button className="cursor-pointer" onClick={handleClick}>
                        {t('menu.contact')}
                    </Button>
                </nav>

                <div className="md:hidden">
                    <button onClick={toggleMenu} aria-label="Abrir Menu">
                        {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
                    </button>
                </div>
                <ModeToggle />
            </div>

            <div
                className={`md:hidden bg-background shadow-lg flex flex-col px-4 overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] py-6" : "max-h-0 py-0"
                    }`}
            >
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id, closeMenu)}
                        className={`transition-colors text-left py-2 ${activeSection === item.id
                            ? "text-primary"
                            : "over:text-primary"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}

                <LanguageSelector language={language} changeLanguage={changeLanguage} />

                <Button className="cursor-pointer mt-2">
                    {t('menu.contact')}
                </Button>
            </div>
        </header>
    );
}
