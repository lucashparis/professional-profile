import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "@/utils/whatsapp";

export default function WhatsAppButton({ label }: { label: string }) {
    // Without a configured number the button would lead nowhere.
    if (!WHATSAPP_URL) return null;

    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 right-4 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-colors duration-300 z-50"
            aria-label={label}
        >
            <FaWhatsapp size={28} aria-hidden="true" />
        </a>
    );
}
