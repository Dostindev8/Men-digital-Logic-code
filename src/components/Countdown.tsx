import { useEffect, useState } from "react";

import { CHRISTMAS } from "../config";
import { getChristmasStatus } from "../lib/christmas";
import type { ChristmasStatus } from "../lib/christmas";
import { useTheme } from "../state/ThemeProvider";

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

export function Countdown() {
  const { christmasOn } = useTheme();

  const [status, setStatus] = useState<ChristmasStatus>(() =>
    getChristmasStatus(new Date(), CHRISTMAS.date, CHRISTMAS.hideAfter),
  );

  useEffect(() => {
    if (!christmasOn) return;

    const tick = (): void => {
      setStatus(getChristmasStatus(new Date(), CHRISTMAS.date, CHRISTMAS.hideAfter));
    };

    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [christmasOn]);

  if (!christmasOn || !status.visible) return null;

  const isChristmasDay = status.days === 0 && status.hours === 0 && status.minutes === 0 && status.seconds === 0;

  if (isChristmasDay) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full bg-pine/20 border-y border-pine/30 py-3 text-center"
      >
        <span className="text-gold-400 font-display text-xl font-bold">
          🎄 ¡Feliz Navidad!
        </span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="off"
      className="w-full bg-navy-900/60 backdrop-blur-sm border-y border-gold-700/30 py-4"
    >
      <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
        <span className="text-cream-50/70 text-sm font-sans tracking-wide flex items-center gap-2">
          <span role="img" aria-label="árbol de navidad">🎄</span>
          Faltan para Navidad:
        </span>

        <div className="flex gap-3" aria-label={status.message}>
          {[
            { label: "días", value: status.days },
            { label: "horas", value: status.hours },
            { label: "min", value: status.minutes },
            { label: "seg", value: status.seconds },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col items-center">
              <span className="text-gold-400 font-display text-2xl font-bold leading-none tabular-nums">
                {padTwo(value)}
              </span>
              <span className="text-cream-50/40 text-[10px] uppercase tracking-wider mt-0.5">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
