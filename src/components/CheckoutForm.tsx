import { useCallback, useState } from "react";

import { parseMesaParam } from "../lib/format";
import type { ServiceType } from "../lib/whatsapp";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import { DEMO_MODE, DEMO_WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../config";
import { formatPrice } from "../lib/format";
import { useCart } from "../state/CartProvider";
import { Dialog } from "./Dialog";

interface CheckoutFormProps {
  isOpen: boolean;
  onClose: () => void;
  onDemoSubmit: () => void;
}

function getInitialMesa(): number | null {
  const raw = new URLSearchParams(window.location.search).get("mesa");
  return parseMesaParam(raw);
}

export function CheckoutForm({ isOpen, onClose, onDemoSubmit }: CheckoutFormProps) {
  const { lines, totals, dispatch } = useCart();
  const [name, setName] = useState("");
  const [serviceType, setServiceType] = useState<ServiceType>("mesa");
  const [mesa, setMesa] = useState<string>(String(getInitialMesa() ?? "1"));
  const [address, setAddress] = useState("");
  const [comments, setComments] = useState("");
  const [nameError, setNameError] = useState("");

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>): void => {
      e.preventDefault();
      setNameError("");

      const trimmedName = name.trim();
      if (!trimmedName) {
        setNameError("Por favor ingresa tu nombre.");
        return;
      }

      if (DEMO_MODE) {
        onDemoSubmit();
        return;
      }

      const mesaNum = parseMesaParam(mesa);
      const url = buildWhatsAppUrl({
        demoMode: false,
        demoMessage: DEMO_WHATSAPP_MESSAGE,
        number: WHATSAPP_NUMBER,
        order: {
          customerName: trimmedName,
          serviceType,
          mesa: serviceType === "mesa" ? mesaNum : null,
          address: serviceType === "delivery" ? address.trim() : undefined,
          comments: comments.trim() || undefined,
          lines: [...lines],
          totals,
        },
      });
      window.open(url, "_blank", "noopener,noreferrer");
      dispatch({ type: "clear" });
      onClose();
    },
    [name, serviceType, mesa, address, comments, lines, totals, dispatch, onClose, onDemoSubmit],
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmar pedido"
      placement="bottom"
    >
      <form onSubmit={handleSubmit} noValidate className="p-5 space-y-5 pb-8">
        {/* Name */}
        <div className="space-y-1.5">
          <label htmlFor="checkout-name" className="text-sm text-cream-50/70 font-medium">
            Tu nombre <span className="text-gold-400">*</span>
          </label>
          <input
            id="checkout-name"
            type="text"
            autoComplete="given-name"
            placeholder="Ej: María González"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError) setNameError("");
            }}
            aria-describedby={nameError ? "name-error" : undefined}
            aria-invalid={nameError ? "true" : undefined}
            className="w-full bg-ink-700/70 border border-ink-600 rounded-[var(--radius-btn)] px-3 py-2 text-sm text-cream-50 placeholder:text-cream-50/30 focus:outline-none focus:border-gold-400 transition-colors min-h-11"
          />
          {nameError && (
            <p id="name-error" role="alert" className="text-berry-light text-xs">
              {nameError}
            </p>
          )}
        </div>

        {/* Service type */}
        <div className="space-y-2">
          <span className="text-sm text-cream-50/70 font-medium">Tipo de servicio</span>
          <div className="flex flex-wrap gap-2">
            {(["mesa", "llevar", "delivery"] as const).map((type) => {
              const labels: Record<ServiceType, string> = {
                mesa: "🪑 En mesa",
                llevar: "🥡 Para llevar",
                delivery: "🛵 Delivery",
              };
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setServiceType(type)}
                  aria-pressed={serviceType === type}
                  className={`px-4 py-2 rounded-[var(--radius-pill)] text-sm font-medium min-h-10 transition-colors ${
                    serviceType === type
                      ? "bg-gold-400 text-ink-950"
                      : "bg-ink-700 text-cream-50/70 hover:bg-ink-600"
                  }`}
                >
                  {labels[type]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mesa number */}
        {serviceType === "mesa" && (
          <div className="space-y-1.5">
            <label htmlFor="checkout-mesa" className="text-sm text-cream-50/70 font-medium">
              Número de mesa
            </label>
            <input
              id="checkout-mesa"
              type="number"
              inputMode="numeric"
              min={1}
              max={999}
              value={mesa}
              onChange={(e) => setMesa(e.target.value)}
              className="w-28 bg-ink-700/70 border border-ink-600 rounded-[var(--radius-btn)] px-3 py-2 text-sm text-cream-50 focus:outline-none focus:border-gold-400 transition-colors min-h-11"
            />
          </div>
        )}

        {/* Delivery address */}
        {serviceType === "delivery" && (
          <div className="space-y-1.5">
            <label htmlFor="checkout-address" className="text-sm text-cream-50/70 font-medium">
              Dirección de entrega <span className="text-gold-400">*</span>
            </label>
            <input
              id="checkout-address"
              type="text"
              autoComplete="street-address"
              placeholder="Calle, número, sector…"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required={serviceType === "delivery"}
              className="w-full bg-ink-700/70 border border-ink-600 rounded-[var(--radius-btn)] px-3 py-2 text-sm text-cream-50 placeholder:text-cream-50/30 focus:outline-none focus:border-gold-400 transition-colors min-h-11"
            />
          </div>
        )}

        {/* Comments */}
        <div className="space-y-1.5">
          <label htmlFor="checkout-comments" className="text-sm text-cream-50/70 font-medium">
            Comentarios{" "}
            <span className="text-cream-50/40 font-normal">(opcional)</span>
          </label>
          <textarea
            id="checkout-comments"
            rows={2}
            maxLength={280}
            placeholder="Alergias, instrucciones especiales…"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="w-full bg-ink-700/70 border border-ink-600 rounded-[var(--radius-btn)] px-3 py-2 text-sm text-cream-50 placeholder:text-cream-50/30 resize-none focus:outline-none focus:border-gold-400 transition-colors"
          />
        </div>

        {/* Summary */}
        <div className="bg-ink-700/50 rounded-[var(--radius-card)] p-3 space-y-1 text-sm">
          <div className="flex justify-between text-cream-50/60">
            <span>Subtotal</span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>
          <div className="flex justify-between text-cream-50/60">
            <span>ITBIS (est.)</span>
            <span>{formatPrice(totals.tax)}</span>
          </div>
          <div className="flex justify-between text-cream-50/60">
            <span>Propina legal (est.)</span>
            <span>{formatPrice(totals.service)}</span>
          </div>
          <div className="flex justify-between font-bold text-cream-50 border-t border-ink-600 pt-1 mt-1">
            <span>Total estimado</span>
            <span className="text-gold-400">{formatPrice(totals.total)}</span>
          </div>
        </div>

        {/* Submit */}
        <button type="submit" className="btn-gold w-full text-base">
          {DEMO_MODE ? "📱 Ver demo de pedido" : "💬 Enviar por WhatsApp"}
        </button>

        {DEMO_MODE && (
          <p className="text-cream-50/30 text-xs text-center">
            Modo demo — No se enviará ningún pedido real.
          </p>
        )}
      </form>
    </Dialog>
  );
}
