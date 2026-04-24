import { MENU_HEIGHT } from "@/constants";

export const scrollToSection = (id: string, closeMenu?: () => void) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y = el.getBoundingClientRect().top + window.scrollY - MENU_HEIGHT;

    window.scrollTo({
        top: y,
        behavior: "smooth",
    });

    closeMenu?.();
};
