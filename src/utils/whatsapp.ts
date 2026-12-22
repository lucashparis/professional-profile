const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

/** wa.me link for the contact buttons, or null when no number is configured. */
export const WHATSAPP_URL = phoneNumber ? `https://wa.me/${phoneNumber}` : null;
