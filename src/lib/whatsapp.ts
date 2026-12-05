import { BUSINESS } from "../config";
import { formatPrice } from "./format";
import type { CartLine, CartTotals } from "./pricing";

export type ServiceType = "mesa" | "llevar" | "delivery";

export interface OrderMessageInput {
  customerName: string;
  serviceType: ServiceType;
  mesa?: number | null;
  address?: string;
  comments?: string;
  lines: CartLine[];
  totals: CartTotals;
}

const SERVICE_LABELS: Record<ServiceType, string> = {
  mesa: "En mesa",
  llevar: "Para llevar",
  delivery: "Delivery",
};

export function buildOrderMessage(order: OrderMessageInput): string {
  const lines: string[] = [`🍽️ *Pedido — ${BUSINESS.name}*`, `Cliente: *${order.customerName.trim()}*`];

  lines.push(`Servicio: *${SERVICE_LABELS[order.serviceType]}*`);

  if (order.serviceType === "mesa" && order.mesa != null && order.mesa > 0) {
    lines.push(`Mesa: *${order.mesa}*`);
  }

  if (order.serviceType === "delivery" && order.address?.trim()) {
    lines.push(`Dirección: *${order.address.trim()}*`);
  }

  lines.push("", "*Detalle:*");

  for (const line of order.lines) {
    const noteSuffix = line.note?.trim() ? ` _(Nota: ${line.note.trim()})_` : "";
    lines.push(
      `• ${line.quantity}x ${line.name} — ${formatPrice(line.price * line.quantity)}${noteSuffix}`,
    );
  }

  lines.push(
    "",
    `Subtotal (est.): ${formatPrice(order.totals.subtotal)}`,
    `ITBIS (est.): ${formatPrice(order.totals.tax)}`,
    `Propina legal (est.): ${formatPrice(order.totals.service)}`,
    `*Total estimado: ${formatPrice(order.totals.total)}*`,
  );

  if (order.comments?.trim()) {
    lines.push("", `Comentarios: ${order.comments.trim()}`);
  }

  lines.push("", "Enviado desde el menú digital.");

  return lines.join("\n");
}

export interface BuildWhatsAppUrlInput {
  demoMode: boolean;
  demoMessage: string;
  number: string;
  order?: OrderMessageInput;
}

export function buildWhatsAppUrl(input: BuildWhatsAppUrlInput): string {
  const message = input.demoMode
    ? input.demoMessage
    : input.order
      ? buildOrderMessage(input.order)
      : input.demoMessage;

  return `https://wa.me/${input.number}?text=${encodeURIComponent(message)}`;
}

export function getDemoWhatsAppUrl(number: string, demoMessage: string): string {
  return buildWhatsAppUrl({
    demoMode: true,
    demoMessage,
    number,
  });
}
