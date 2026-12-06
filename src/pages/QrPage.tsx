import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

import { BRAND_LOGO, BUSINESS, SITE_URL } from "../config";
import { parseMesaParam } from "../lib/format";

function buildMenuUrl(mesa: number | null): string {
  const base = SITE_URL || window.location.origin;
  const url = new URL(base);
  url.pathname = "/";
  if (mesa != null) url.searchParams.set("mesa", String(mesa));
  return url.toString();
}

export function QrPage() {
  const mesa = useMemo(
    () => parseMesaParam(new URLSearchParams(window.location.search).get("mesa")),
    [],
  );
  const menuUrl = useMemo(() => buildMenuUrl(mesa), [mesa]);
  const [pngUrl, setPngUrl] = useState<string | null>(null);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([
      QRCode.toDataURL(menuUrl, {
        width: 512,
        margin: 2,
        color: { dark: "#0B1F4B", light: "#FFFFFF" },
        errorCorrectionLevel: "Q",
      }),
      QRCode.toString(menuUrl, {
        type: "svg",
        margin: 2,
        color: { dark: "#0B1F4B", light: "#FFFFFF" },
        errorCorrectionLevel: "Q",
      }),
    ])
      .then(([png, svg]) => {
        if (cancelled) return;
        setPngUrl(png);
        setSvgMarkup(svg);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [menuUrl]);

  const downloadPng = (): void => {
    if (!pngUrl) return;
    const a = document.createElement("a");
    a.href = pngUrl;
    a.download = mesa != null ? `buen-sabor-mesa-${mesa}.png` : "buen-sabor-menu.png";
    a.click();
  };

  const downloadSvg = (): void => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = mesa != null ? `buen-sabor-mesa-${mesa}.svg` : "buen-sabor-menu.svg";
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <div className="min-h-dvh bg-surface text-ink">
      <div className="max-w-lg mx-auto px-4 py-10 print:py-4">
        <div className="bg-white rounded-[var(--radius-28)] shadow-[var(--shadow-md)] border border-cream-200 overflow-hidden print:shadow-none">
          <div className="bg-navy-900 text-white text-center py-3 px-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase">
              Escanea y ordena
            </p>
          </div>

          <div className="p-6 sm:p-8 flex flex-col items-center gap-5">
            <img
              src={BRAND_LOGO}
              alt={BUSINESS.name}
              width={96}
              height={96}
              className="object-contain w-24 h-24"
            />
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold text-navy-900">
                {BUSINESS.name}
              </h1>
              {mesa != null && (
                <p className="mt-1 text-sm font-semibold text-gold-600">
                  Mesa {mesa}
                </p>
              )}
              <p className="text-ink-muted text-sm mt-2">
                Menú Digital · Logic Code Spot
              </p>
            </div>

            {error ? (
              <p className="text-berry text-sm text-center" role="alert">
                No se pudo generar el QR. Reintenta recargando la página.
              </p>
            ) : !pngUrl ? (
              <div className="w-64 h-64 rounded-[var(--radius-20)] bg-cream-100 animate-pulse" />
            ) : (
              <div className="p-4 bg-white border border-cream-200 rounded-[var(--radius-20)]">
                <img
                  src={pngUrl}
                  alt={`Código QR del menú${mesa != null ? ` mesa ${mesa}` : ""}`}
                  width={256}
                  height={256}
                  className="w-64 h-64"
                />
              </div>
            )}

            <p className="text-xs text-ink-faint text-center break-all max-w-xs">
              {menuUrl}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full print:hidden">
              <button
                type="button"
                onClick={downloadPng}
                disabled={!pngUrl}
                className="btn-gold flex-1 disabled:opacity-40"
              >
                Descargar PNG
              </button>
              <button
                type="button"
                onClick={downloadSvg}
                disabled={!svgMarkup}
                className="flex-1 min-h-11 rounded-full border border-navy-900 text-navy-900 font-semibold disabled:opacity-40"
              >
                Descargar SVG
              </button>
            </div>

            <a
              href={menuUrl}
              className="text-sm text-navy-900 underline underline-offset-4 print:hidden min-h-11 inline-flex items-center"
            >
              Abrir menú
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
