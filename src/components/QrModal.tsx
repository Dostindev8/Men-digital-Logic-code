import { useEffect, useState } from "react";
import QRCode from "qrcode";

import { Dialog } from "./Dialog";

interface QrModalProps {
  url: string;
  mesa: number;
  onClose: () => void;
}

function QrContent({ url, mesa, onClose }: QrModalProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    void QRCode.toDataURL(url, {
      width: 280,
      margin: 2,
      color: { dark: "#0B0B0E", light: "#FDFBF4" },
      errorCorrectionLevel: "Q",
    })
      .then((result) => {
        if (!cancelled) setDataUrl(result);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  const handleDownload = (): void => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `buen-sabor-mesa-${mesa}.png`;
    a.click();
  };

  return (
    <div className="p-6 flex flex-col items-center gap-5">
      {error ? (
        <p className="text-berry-light text-sm text-center">
          Error al generar el código QR. Intenta de nuevo.
        </p>
      ) : !dataUrl ? (
        <div className="w-[280px] h-[280px] bg-ink-700 rounded-[var(--radius-card)] animate-pulse" />
      ) : (
        <>
          <div className="p-3 bg-cream-50 rounded-[var(--radius-card)]">
            <img
              src={dataUrl}
              alt={`Código QR para mesa ${mesa}`}
              width={280}
              height={280}
            />
          </div>
          <p className="text-cream-50/50 text-xs text-center max-w-[240px] leading-relaxed break-all">
            {url}
          </p>
        </>
      )}

      <div className="flex gap-3 w-full">
        <button
          type="button"
          onClick={handleDownload}
          disabled={!dataUrl}
          className="btn-gold flex-1 disabled:opacity-40"
        >
          ⬇ Descargar PNG
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 min-h-11 border border-ink-600 text-cream-50/70 rounded-[var(--radius-btn)] hover:bg-ink-700 transition-colors"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}

export function QrModal({ url, mesa, onClose }: QrModalProps) {
  return (
    <Dialog
      isOpen
      onClose={onClose}
      title={`Código QR — Mesa ${mesa}`}
      placement="center"
    >
      <QrContent key={url} url={url} mesa={mesa} onClose={onClose} />
    </Dialog>
  );
}
