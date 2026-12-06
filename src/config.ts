export const BUSINESS = {
  name: "Buen Sabor Restaurante",
  shortName: "Buen Sabor",
  locale: "es-DO",
  currency: "DOP",
} as const;

const viteEnv =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env
    : ({} as ImportMetaEnv);

/** WhatsApp business number — single source of truth (digits only). */
export const WHATSAPP_NUMBER =
  (viteEnv.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, "") ||
  "18494737963";

export const WHATSAPP_DISPLAY = "+1 849-473-7963";

export const SITE_URL = (
  (viteEnv.VITE_SITE_URL as string | undefined) ||
  (typeof window !== "undefined" ? window.location.origin : "https://men-digital-logic-code.vercel.app")
).replace(/\/$/, "");

export const DEMO_MODE = true;
export const DEMO_WHATSAPP_MESSAGE =
  "¡Gracias por usar el demo de Buen Sabor Restaurante! Este modelo está en oferta. ¿En qué podemos ayudarte?";

export const TAX_RATE = 0.18;
export const SERVICE_RATE = 0.1;
export const PRICES_INCLUDE_TAX = false;

export const CHRISTMAS = {
  date: "2026-12-25T00:00:00-04:00",
  hideAfter: "2027-01-07T00:00:00-04:00",
} as const;

export const PROVIDER = {
  name: "Logic Code Spot",
  website: "https://www.logicodespot.com/",
  instagram: "https://www.instagram.com/logicodespot/",
  instagramHandle: "@logicodespot",
} as const;

export const MAX_NOTE_LENGTH = 140;
export const MAX_NAME_LENGTH = 80;
export const MAX_CART_QTY = 99;
export const INTRO_MS = 4500;
export const INTRO_MIN_MS = 1200;
export const INTRO_MAX_MS = 4000;
export const SEARCH_DEBOUNCE_MS = 150;

export const BRAND_LOGO = "/assets/brand/logo-transparent.png";
export const BRAND_LOGO_FALLBACK = "/assets/brand/logo-buen-sabor.webp";
export const DISH_PLACEHOLDER = "/assets/brand/dish-placeholder.webp";
