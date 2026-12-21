const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export const hasWhatsapp = Boolean(phoneNumber);

export const handleClick = () => {
    if (!phoneNumber) return;
    window.open(`https://wa.me/${phoneNumber}`, "_blank", "noopener,noreferrer");
};
