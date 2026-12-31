import { Router } from "express";
import { prisma } from "../db";
import { withTax } from "../lib/pricing";

export const books = Router();

books.get("/", async (_req, res) => {
  const all = await prisma.book.findMany({ orderBy: { title: "asc" } });
  res.json(all.map((book) => ({ ...book, priceWithTaxCents: withTax(book.priceCents) })));
});

books.get("/:id", async (req, res) => {
  const book = await prisma.book.findUnique({ where: { id: Number(req.params.id) } });
  if (!book) return res.status(404).json({ error: "not found" });
  res.json({ ...book, priceWithTaxCents: withTax(book.priceCents) });
});
