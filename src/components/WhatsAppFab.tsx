import { DEMO_WHATSAPP_MESSAGE, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "../config";
import { getDemoWhatsAppUrl } from "../lib/whatsapp";

export function WhatsAppFab() {
  const url = getDemoWhatsAppUrl(WHATSAPP_NUMBER, DEMO_WHATSAPP_MESSAGE);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contactar por WhatsApp — ${WHATSAPP_DISPLAY}`}
      className="fixed bottom-6 right-5 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-gold transition-transform hover:scale-110 active:scale-95"
      style={{
        background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
      }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 22 22"
        fill="white"
        aria-hidden="true"
      >
        <path d="M11 0C4.925 0 0 4.925 0 11c0 1.95.51 3.78 1.4 5.37L0 22l5.78-1.37C7.35 21.51 9.14 22 11 22c6.075 0 11-4.925 11-11S17.075 0 11 0zm5.6 15.1c-.23.65-1.35 1.24-1.86 1.32-.48.07-1.07.1-1.73-.1-.4-.13-.9-.3-1.56-.58-2.74-1.18-4.52-3.95-4.65-4.14-.14-.18-1.1-1.46-1.1-2.78 0-1.33.7-1.98 1-2.26.27-.25.56-.3.75-.3h.57c.18 0 .43-.07.65.5l.84 2.03c.07.16.11.35.01.56-.1.21-.16.34-.32.52l-.46.5c-.15.16-.32.34-.14.66.18.32.8 1.33 1.72 2.14 1.18 1.06 2.17 1.38 2.49 1.54.32.14.5.11.68-.07l.5-.58c.21-.24.42-.19.7-.1l2.03.96c.3.14.47.21.54.32.07.14.07.76-.16 1.41z" />
      </svg>
    </a>
  );
}
