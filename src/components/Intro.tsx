import { useEffect, useRef, useState } from "react";

import { BUSINESS, INTRO_MS } from "../config";
import { useReducedMotion } from "../hooks/useReducedMotion";

const SESSION_KEY = "buen-sabor-intro-seen";

function shouldSkip(): boolean {
  if (typeof window === "undefined") return true;
  if (new URLSearchParams(window.location.search).get("intro") === "0") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    if (sessionStorage.getItem(SESSION_KEY) === "1") return true;
  } catch {
    // ignore
  }
  return false;
}

interface IntroProps {
  onDone: () => void;
}

export function Intro({ onDone }: IntroProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldSkip());
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finish = (): void => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    onDone();
  };

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }

    timerRef.current = setTimeout(finish, INTRO_MS);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  useEffect(() => {
    if (!visible) {
      h1Ref.current?.focus();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Pantalla de bienvenida"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink-950"
      style={{ pointerEvents: "all" }}
    >
      {/* Bokeh bg */}
      <div className="bokeh bokeh-gold absolute w-96 h-96 -top-24 left-1/4 opacity-20" aria-hidden="true" />
      <div className="bokeh bokeh-pine absolute w-72 h-72 bottom-10 right-10 opacity-20" aria-hidden="true" />

      {/* Logo draw animation */}
      <div
        className="mb-8"
        style={{
          animation: reducedMotion ? "none" : "intro-logo 1.4s cubic-bezier(0.4,0,0.2,1) forwards",
        }}
        aria-hidden="true"
      >
        <img
          src="/assets/brand/logo-buen-sabor.webp"
          alt=""
          width={120}
          height={120}
          className="object-contain rounded-full border-2 border-gold-400/40"
          style={{
            filter: "drop-shadow(0 0 24px rgba(212,168,67,0.4))",
          }}
        />
      </div>

      <div
        style={{
          animation: reducedMotion ? "none" : "intro-text 0.8s ease 0.9s both",
        }}
        className="text-center px-6"
      >
        <p className="font-script text-gold-400 text-xl mb-2">Bienvenido a</p>
        <p className="font-display text-4xl font-bold text-cream-50">{BUSINESS.name}</p>
        <p className="text-cream-50/50 text-sm mt-2">Menú Digital Navideño 🎄</p>
      </div>

      <button
        type="button"
        onClick={finish}
        className="mt-12 text-cream-50/40 text-sm underline hover:text-cream-50/70 transition-colors min-h-11 px-4"
      >
        Saltar intro
      </button>

      <style>{`
        @keyframes intro-logo {
          from { opacity: 0; transform: scale(0.7); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes intro-text {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
