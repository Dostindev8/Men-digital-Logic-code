import { useEffect, useState } from "react";

import {
  DEMO_WHATSAPP_MESSAGE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "../config";
import { getDemoWhatsAppUrl } from "../lib/whatsapp";
import { Dialog } from "./Dialog";

interface ChatDemoSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

type Phase = "typing" | "message";

function TypingIndicator() {
  return (
    <div className="flex gap-1 items-center px-3 py-2 bg-ink-700 rounded-2xl rounded-bl-sm w-16">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-2 h-2 bg-cream-50/60 rounded-full"
          style={{
            animation: `typing-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function ChatDemoContent() {
  const [phase, setPhase] = useState<Phase>("typing");
  const waUrl = getDemoWhatsAppUrl(WHATSAPP_NUMBER, DEMO_WHATSAPP_MESSAGE);

  useEffect(() => {
    const timer = setTimeout(() => setPhase("message"), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-5 pb-8 space-y-5">
      <div className="flex items-center gap-3 pb-3 border-b border-ink-700">
        <div className="w-10 h-10 rounded-full bg-pine/30 flex items-center justify-center text-xl">
          🍽️
        </div>
        <div>
          <p className="text-cream-50 font-semibold text-sm">Buen Sabor</p>
          <p className="text-cream-50/40 text-xs">{WHATSAPP_DISPLAY}</p>
        </div>
      </div>

      <div
        className="bg-navy-900/60 rounded-[var(--radius-card)] p-4 min-h-24 space-y-3"
        aria-live="polite"
        aria-label="Respuesta del restaurante"
      >
        {phase === "typing" ? (
          <div className="flex items-start gap-2">
            <TypingIndicator />
          </div>
        ) : (
          <div className="flex items-start gap-2">
            <div className="bg-ink-700 rounded-2xl rounded-bl-sm px-4 py-3 max-w-xs">
              <p className="text-cream-50 text-sm leading-relaxed">
                {DEMO_WHATSAPP_MESSAGE}
              </p>
              <p className="text-cream-50/30 text-[10px] text-right mt-1">
                Ahora ✓✓
              </p>
            </div>
          </div>
        )}
      </div>

      <p className="text-cream-50/40 text-xs text-center px-2">
        Este es un demo. En la versión real, tu pedido se enviaría automáticamente.
      </p>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full min-h-12 rounded-[var(--radius-btn)] font-bold text-base"
        style={{
          background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
          color: "#fff",
          textDecoration: "none",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true">
          <path d="M11 0C4.925 0 0 4.925 0 11c0 1.95.51 3.78 1.4 5.37L0 22l5.78-1.37C7.35 21.51 9.14 22 11 22c6.075 0 11-4.925 11-11S17.075 0 11 0zm5.6 15.1c-.23.65-1.35 1.24-1.86 1.32-.48.07-1.07.1-1.73-.1-.4-.13-.9-.3-1.56-.58-2.74-1.18-4.52-3.95-4.65-4.14-.14-.18-1.1-1.46-1.1-2.78 0-1.33.7-1.98 1-2.26.27-.25.56-.3.75-.3h.57c.18 0 .43-.07.65.5l.84 2.03c.07.16.11.35.01.56-.1.21-.16.34-.32.52l-.46.5c-.15.16-.32.34-.14.66.18.32.8 1.33 1.72 2.14 1.18 1.06 2.17 1.38 2.49 1.54.32.14.5.11.68-.07l.5-.58c.21-.24.42-.19.7-.1l2.03.96c.3.14.47.21.54.32.07.14.07.76-.16 1.41z"/>
        </svg>
        Continuar en WhatsApp
      </a>

      <style>{`
        @keyframes typing-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.6; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export function ChatDemoSheet({ isOpen, onClose }: ChatDemoSheetProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Demo de respuesta de WhatsApp"
      placement="bottom"
    >
      {isOpen ? <ChatDemoContent key="chat-open" /> : null}
    </Dialog>
  );
}
