import { useState } from "react";

import { parseMesaParam } from "../lib/format";
import { QrModal } from "./QrModal";

function getInitialMesa(): number {
  const raw = new URLSearchParams(window.location.search).get("mesa");
  return parseMesaParam(raw) ?? 1;
}

export function ScanAndOrder() {
  const [mesa, setMesa] = useState<number>(getInitialMesa);
  const [mesaInput, setMesaInput] = useState<string>(String(getInitialMesa()));
  const [showQr, setShowQr] = useState(false);

  const qrUrl = `${window.location.origin}/?mesa=${mesa}`;

  const handleMesaChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const raw = e.target.value;
    setMesaInput(raw);
    const parsed = parseMesaParam(raw);
    if (parsed !== null) setMesa(parsed);
  };

  return (
    <section
      id="scan-and-order"
      aria-labelledby="scan-heading"
      className="py-14 px-4"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* QR preview */}
        <div className="inline-flex flex-col items-center gap-6 bg-white border border-cream-200 shadow-[var(--shadow-card)] rounded-[var(--radius-28)] px-8 py-10 w-full sm:w-auto">
          <div>
            <h2
              id="scan-heading"
              className="font-display text-3xl font-bold text-navy-900 mb-2"
            >
              Pide desde tu mesa
            </h2>
            <p className="text-ink-muted text-sm">
              Genera un QR por mesa para que tus clientes ordenen al instante.
            </p>
          </div>

          {/* Mesa input */}
          <div className="flex items-center gap-3">
            <label htmlFor="mesa-input" className="text-ink-muted text-sm font-medium whitespace-nowrap">
              Número de mesa:
            </label>
            <input
              id="mesa-input"
              type="number"
              inputMode="numeric"
              min={1}
              max={99}
              value={mesaInput}
              onChange={handleMesaChange}
              className="w-20 bg-cream-100 border border-cream-200 rounded-[var(--radius-btn)] px-3 py-2 text-center text-navy-900 text-sm focus:outline-none focus:border-gold-500 transition-colors min-h-11"
              aria-label="Número de mesa"
            />
          </div>

          {/* QR code illustration */}
          <div
            className="w-32 h-32 bg-cream-100 border-2 border-dashed border-navy-900/20 rounded-[var(--radius-20)] flex items-center justify-center cursor-pointer hover:border-gold-500 transition-colors"
            onClick={() => setShowQr(true)}
            role="button"
            tabIndex={0}
            aria-label="Ver código QR a tamaño completo"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setShowQr(true);
              }
            }}
          >
            <span className="text-5xl" aria-hidden="true">📷</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setShowQr(true)}
              className="btn-gold flex-1"
              aria-label={`Ver código QR para mesa ${mesa}`}
            >
              📱 Ver QR Mesa {mesa}
            </button>
            <a
              href={`/qr?mesa=${mesa}`}
              className="flex-1 min-h-11 inline-flex items-center justify-center rounded-full border border-navy-900 text-navy-900 font-semibold text-sm"
            >
              Página imprimible /qr
            </a>
          </div>

          <p className="text-ink-faint text-xs max-w-xs">
            El código QR lleva a:{" "}
            <span className="font-mono break-all text-ink-muted">{qrUrl}</span>
          </p>
        </div>
      </div>

      {showQr && (
        <QrModal
          url={qrUrl}
          mesa={mesa}
          onClose={() => setShowQr(false)}
        />
      )}
    </section>
  );
}
