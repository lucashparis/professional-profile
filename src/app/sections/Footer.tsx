import type { Dictionary } from "@/i18n/dictionaries";
import CurrentYear from "../components/CurrentYear";

export default function Footer({ dict }: { dict: Dictionary["footer"] }) {
    return (
        <footer className="bg-background border-t py-6 text-center text-sm sm:text-base">
            © <CurrentYear /> Lucas Paris. {dict.rightsReserved}
        </footer>
    );
}
