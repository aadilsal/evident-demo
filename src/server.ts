import express from "express";
import { admin } from "./routes/admin";
import { books } from "./routes/books";
import { cart } from "./routes/cart";
import { orders } from "./routes/orders";

const app = express();
app.use(express.json());

app.use("/books", books);
app.use("/cart", cart);
app.use("/orders", orders);
app.use("/admin", admin);

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(Number(process.env.PORT ?? 3000));
