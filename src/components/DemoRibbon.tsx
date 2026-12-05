import { DEMO_MODE } from "../config";

export function DemoRibbon() {
  if (!DEMO_MODE) return null;

  return (
    <div
      role="banner"
      aria-label="Modo demo activo"
      className="sticky top-0 z-50 w-full bg-gold-500 text-ink-950 text-center text-xs font-bold py-1.5 tracking-widest uppercase select-none"
    >
      DEMO · Modelo en oferta —{" "}
      <a
        href="https://www.instagram.com/logicodespot/"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-ink-800 transition-colors"
      >
        @logicodespot
      </a>
    </div>
  );
}
