import { DEMO_WHATSAPP_MESSAGE, PROVIDER, WHATSAPP_NUMBER } from "../config";
import { getDemoWhatsAppUrl } from "../lib/whatsapp";

interface ContactCTAProps {
  onOpenDemo: () => void;
}

export function ContactCTA({ onOpenDemo }: ContactCTAProps) {
  const waUrl = getDemoWhatsAppUrl(WHATSAPP_NUMBER, DEMO_WHATSAPP_MESSAGE);

  return (
    <section
      aria-labelledby="cta-heading"
      className="py-16 px-4 bg-gradient-to-b from-transparent to-navy-900/40"
    >
      <div className="max-w-2xl mx-auto text-center space-y-6">
        {/* Bokeh accent */}
        <div className="relative">
          <div className="bokeh bokeh-gold absolute w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />

          <span className="relative text-5xl" aria-hidden="true">🍴</span>
        </div>

        <div className="space-y-3 relative">
          <p className="font-script text-gold-400 text-xl">¿Tienes un restaurante?</p>
          <h2
            id="cta-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-cream-50 leading-tight"
          >
            Quiero este menú para mi restaurante
          </h2>
          <p className="text-cream-50/60 text-base max-w-md mx-auto leading-relaxed">
            Ofrece a tus clientes una experiencia digital moderna. Menú navegable,
            pedidos por WhatsApp y diseño personalizado para tu marca.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            type="button"
            onClick={onOpenDemo}
            className="btn-gold w-full sm:w-auto px-8 text-base"
          >
            💬 Hablar con Logic Code Spot
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 w-full sm:w-auto justify-center min-h-12 px-6 border border-cream-50/20 rounded-[var(--radius-btn)] text-cream-50/70 hover:bg-ink-700 hover:text-cream-50 transition-colors text-sm font-medium"
          >
            Ver en Instagram
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
            </svg>
          </a>
        </div>

        <p className="text-cream-50/30 text-xs">
          <a
            href={PROVIDER.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream-50/60 transition-colors"
          >
            {PROVIDER.instagramHandle}
          </a>
          {" "}· {PROVIDER.name}
        </p>
      </div>
    </section>
  );
}
