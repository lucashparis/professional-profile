import { handleClick } from "@/utils/redirectWhatsapp";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
    return (
        <button
            onClick={handleClick}
            className="cursor-pointer fixed bottom-4 right-4 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-colors duration-300 z-50"
            aria-label="Abrir WhatsApp"
        >
            <FaWhatsapp size={28} />
        </button>
    );
}
