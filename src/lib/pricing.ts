// Prices are whole cents everywhere; tax is applied once, to the order total.
export const TAX_RATE = 0.08;

export interface Line {
  priceCents: number;
  quantity: number;
}

export function subtotal(lines: Line[]): number {
  // load test 03, second push
  return lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
}

export function withTax(cents: number): number {
  return Math.round(cents * (1 + TAX_RATE));
}

export function orderTotal(lines: Line[]): number {
  return withTax(subtotal(lines));
}
