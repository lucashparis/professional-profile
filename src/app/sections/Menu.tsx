"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu as MenuIcon, X } from "lucide-react";
import { handleClick } from "@/utils/redirectWhatsapp";
import { scrollToSection } from "@/utils/scrollToSection";

const MENU_HEIGHT = 40;

export default function Menu() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    const toggleMenu = () => setIsOpen((prev) => !prev);
    const closeMenu = () => setIsOpen(false);

    const menuItems = [
        { label: "Início", id: "home" },
        { label: "Serviços", id: "services" },
        { label: "Experiências", id: "experience" },
        { label: "Portfolio", id: "portfolio" },
        { label: "Feedback", id: "feedback" },
    ];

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


    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white shadow">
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
                                : "text-gray-700 hover:text-primary"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <Button className="cursor-pointer" onClick={handleClick}>
                        Contato
                    </Button>
                </nav>

                <div className="md:hidden">
                    <button onClick={toggleMenu} aria-label="Abrir Menu">
                        {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
                    </button>
                </div>
            </div>

            <div
                className={`md:hidden bg-white shadow-lg flex flex-col px-4 overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] py-6" : "max-h-0 py-0"
                    }`}
            >
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id, closeMenu)}
                        className={`transition-colors text-left py-2 ${activeSection === item.id
                            ? "text-primary"
                            : "text-gray-700 hover:text-primary"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
                <Button className="cursor-pointer mt-2">
                    Entrar em Contato
                </Button>
            </div>
        </header>
    );
}
