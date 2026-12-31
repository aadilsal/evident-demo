import { orderTotal, type Line } from "./pricing";

// Ten percent off orders of five books or more.
export function bulkDiscount(lines: Line[]): number {
  const books = lines.reduce((n, line) => n + line.quantity, 0);
  const total = orderTotal(lines);
  return books >= 5 ? Math.round(total * 0.9) : total;
}
