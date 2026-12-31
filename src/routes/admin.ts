import { Router } from "express";
import { prisma } from "../db";
import { orderTotal } from "../lib/pricing";

export const admin = Router();

// Recompute a stored order's total from its lines, for support refunds.
admin.post("/orders/:id/recalculate", async (req, res) => {
  const id = Number(req.params.id);
  const lines = await prisma.orderLine.findMany({ where: { orderId: id } });
  const order = await prisma.order.update({ where: { id }, data: { totalCents: orderTotal(lines) } });
  res.json(order);
});

admin.get("/customers", async (_req, res) => {
  res.json(await prisma.customer.findMany({ include: { orders: true } }));
});
