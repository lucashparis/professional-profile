import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";

interface LanguageSelectorProps {
    language: string;
    changeLanguage: (lang: string) => void;
}

export default function LanguageSelector({ language, changeLanguage }: LanguageSelectorProps) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest(".language-dropdown")) {
                setIsOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <div className="relative language-dropdown">
            <button
                onClick={() => setIsOpen(prev => !prev)}
                className="flex items-center border rounded p-1 w-full justify-between cursor-pointer"
            >
                <div className="flex items-center">
                    <Image
                        src={language === "pt" ? "/language/brazil.png" : "/language/english.png"}
                        alt="Bandeira"
                        width={20}
                        height={20}
                    />
                    <span className="ml-2">{language.toUpperCase()}</span>
                </div>
                <span className="ml-2">
                    {isOpen ? <ChevronUp /> : <ChevronDown />}</span>

            </button>

            {isOpen && (
                <div className="absolute mt-1 right-0 w-full bg-background border rounded shadow-lg z-50">
                    <button
                        className="flex items-center w-full px-2 py-1 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                            changeLanguage("pt");
                            setIsOpen(false);
                        }}
                    >
                        <Image src="/language/brazil.png" alt="PT" width={20} height={20} />
                        <span className="ml-2">PT</span>
                    </button>
                    <button
                        className="flex items-center w-full px-2 py-1 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                            changeLanguage("en");
                            setIsOpen(false);
                        }}
                    >
                        <Image src="/language/english.png" alt="EN" width={20} height={20} />
                        <span className="ml-2">EN</span>
                    </button>
                </div>
            )}
        </div>
    );
}
