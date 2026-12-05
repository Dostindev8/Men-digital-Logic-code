export interface CartLine {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  note?: string;
}

export interface PricingOptions {
  taxRate: number;
  serviceRate: number;
  pricesIncludeTax: boolean;
}

export interface CartTotals {
  subtotal: number;
  tax: number;
  service: number;
  total: number;
}

function lineTotal(line: CartLine): number {
  return line.price * line.quantity;
}

export function computeTotals(lines: CartLine[], options: PricingOptions): CartTotals {
  const subtotal = Math.round(lines.reduce((sum, line) => sum + lineTotal(line), 0));

  if (options.pricesIncludeTax) {
    const service = Math.round(subtotal * options.serviceRate);
    return {
      subtotal,
      tax: 0,
      service,
      total: subtotal + service,
    };
  }

  const tax = Math.round(subtotal * options.taxRate);
  const service = Math.round(subtotal * options.serviceRate);

  return {
    subtotal,
    tax,
    service,
    total: subtotal + tax + service,
  };
}