import { handleClick, hasWhatsapp } from "@/utils/redirectWhatsapp";
import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function WhatsAppButton() {
    const { t } = useTranslation();

    // Without a configured number the button would do nothing.
    if (!hasWhatsapp) return null;

    return (
        <button
            type="button"
            onClick={handleClick}
            className="cursor-pointer fixed bottom-4 right-4 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-colors duration-300 z-50"
            aria-label={t("menu.whatsapp")}
        >
            <FaWhatsapp size={28} aria-hidden="true" />
        </button>
    );
}
