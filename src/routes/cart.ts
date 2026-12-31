import { Router } from "express";
import { prisma } from "../db";
import { bulkDiscount } from "../lib/discounts";
import { subtotal } from "../lib/pricing";

export const cart = Router();

// Quote a cart without saving anything.
cart.post("/quote", async (req, res) => {
  const items: { bookId: number; quantity: number }[] = req.body.items ?? [];
  const found = await prisma.book.findMany({ where: { id: { in: items.map((i) => i.bookId) } } });
  const lines = items.map((item) => ({
    priceCents: found.find((b) => b.id === item.bookId)?.priceCents ?? 0,
    quantity: item.quantity,
  }));
  res.json({ subtotalCents: subtotal(lines), totalCents: bulkDiscount(lines) });
});
