import { Router } from "express";
import { prisma } from "../db";
import { bulkDiscount } from "../lib/discounts";

export const orders = Router();

orders.post("/", async (req, res) => {
  const { customerId, items } = req.body as {
    customerId: number;
    items: { bookId: number; quantity: number }[];
  };
  const found = await prisma.book.findMany({ where: { id: { in: items.map((i) => i.bookId) } } });
  const lines = items.map((item) => ({
    bookId: item.bookId,
    quantity: item.quantity,
    priceCents: found.find((b) => b.id === item.bookId)?.priceCents ?? 0,
  }));
  const order = await prisma.order.create({
    data: { customerId, totalCents: bulkDiscount(lines), lines: { create: lines } },
  });
  res.status(201).json(order);
});

orders.get("/:id", async (req, res) => {
  const order = await prisma.order.findUnique({
    where: { id: Number(req.params.id) },
    include: { lines: true },
  });
  if (!order) return res.status(404).json({ error: "not found" });
  res.json(order);
});
