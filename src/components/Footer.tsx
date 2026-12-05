import { BUSINESS, DEMO_WHATSAPP_MESSAGE, PROVIDER, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "../config";
import { getDemoWhatsAppUrl } from "../lib/whatsapp";

export function Footer() {
  const waUrl = getDemoWhatsAppUrl(WHATSAPP_NUMBER, DEMO_WHATSAPP_MESSAGE);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-900/80 border-t border-ink-700/50 pt-10 pb-8 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        {/* Logo */}
        <a href="#contenido" aria-label="Buen Sabor — volver arriba">
          <img
            src="/assets/brand/logo-buen-sabor.webp"
            alt="Buen Sabor"
            width={56}
            height={56}
            loading="lazy"
            className="object-contain rounded-full border border-gold-700/40"
          />
        </a>

        <p className="font-display text-cream-50 text-lg font-bold">{BUSINESS.name}</p>

        {/* Links */}
        <nav aria-label="Redes sociales" className="flex gap-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp: ${WHATSAPP_DISPLAY}`}
            className="flex items-center gap-2 text-sm text-cream-50/60 hover:text-green-400 transition-colors min-h-11 px-2"
          >
            <svg width="18" height="18" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true">
              <path d="M11 0C4.925 0 0 4.925 0 11c0 1.95.51 3.78 1.4 5.37L0 22l5.78-1.37C7.35 21.51 9.14 22 11 22c6.075 0 11-4.925 11-11S17.075 0 11 0zm5.6 15.1c-.23.65-1.35 1.24-1.86 1.32-.48.07-1.07.1-1.73-.1-.4-.13-.9-.3-1.56-.58-2.74-1.18-4.52-3.95-4.65-4.14-.14-.18-1.1-1.46-1.1-2.78 0-1.33.7-1.98 1-2.26.27-.25.56-.3.75-.3h.57c.18 0 .43-.07.65.5l.84 2.03c.07.16.11.35.01.56-.1.21-.16.34-.32.52l-.46.5c-.15.16-.32.34-.14.66.18.32.8 1.33 1.72 2.14 1.18 1.06 2.17 1.38 2.49 1.54.32.14.5.11.68-.07l.5-.58c.21-.24.42-.19.7-.1l2.03.96c.3.14.47.21.54.32.07.14.07.76-.16 1.41z"/>
            </svg>
            {WHATSAPP_DISPLAY}
          </a>

          <a
            href={PROVIDER.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram: ${PROVIDER.instagramHandle}`}
            className="flex items-center gap-2 text-sm text-cream-50/60 hover:text-pink-400 transition-colors min-h-11 px-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
            {PROVIDER.instagramHandle}
          </a>
        </nav>

        {/* Provider credit */}
        <div className="border-t border-ink-700/40 pt-4 text-center w-full space-y-1">
          <p className="text-cream-50/30 text-xs">
            Demo creado por{" "}
            <a
              href={PROVIDER.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:underline"
            >
              {PROVIDER.name}
            </a>
          </p>
          <p className="text-cream-50/20 text-xs">
            © {year} {BUSINESS.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
