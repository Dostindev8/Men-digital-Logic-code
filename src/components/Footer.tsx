import {
  BUSINESS,
  DEMO_WHATSAPP_MESSAGE,
  PROVIDER,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "../config";
import { getDemoWhatsAppUrl } from "../lib/whatsapp";

export function Footer() {
  const waUrl = getDemoWhatsAppUrl(WHATSAPP_NUMBER, DEMO_WHATSAPP_MESSAGE);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-cream-200 pt-10 pb-24 sm:pb-10 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
        <a href="#inicio" aria-label="Buen Sabor — volver arriba">
          <img
            src="/assets/brand/logo-transparent.png"
            alt="Buen Sabor"
            width={64}
            height={64}
            loading="lazy"
            className="object-contain w-16 h-16"
          />
        </a>

        <p className="font-display text-navy-900 text-lg font-bold">{BUSINESS.name}</p>

        <nav aria-label="Redes sociales" className="flex flex-wrap justify-center gap-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp: ${WHATSAPP_DISPLAY}`}
            className="flex items-center gap-2 text-sm text-ink-muted hover:text-pine transition-colors min-h-11 px-2"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={PROVIDER.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram: ${PROVIDER.instagramHandle}`}
            className="flex items-center gap-2 text-sm text-ink-muted hover:text-berry transition-colors min-h-11 px-2"
          >
            {PROVIDER.instagramHandle}
          </a>
        </nav>

        <div className="border-t border-cream-200 pt-4 text-center w-full space-y-1">
          <p className="text-ink-faint text-xs">
            Demo creado por{" "}
            <a
              href={PROVIDER.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy-900 font-medium hover:underline"
            >
              {PROVIDER.name}
            </a>
          </p>
          <p className="text-ink-faint text-xs">
            <a
              href={PROVIDER.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              https://www.logicodespot.com/
            </a>
          </p>
          <p className="text-ink-faint/80 text-xs">
            © {year} {BUSINESS.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
