// Prices are whole cents everywhere; tax is applied once, to the order total.
export const TAX_RATE = 0.0825;

export interface Line {
  priceCents: number;
  quantity: number;
}

export function subtotal(lines: Line[]): number {
  return lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
}

export function withTax(cents: number): number {
  // Round tax up to the next cent, as the new tax rules require.
  return cents + Math.ceil(cents * TAX_RATE);
}

export function orderTotal(lines: Line[]): number {
  return withTax(subtotal(lines));
}
