import { Router } from "express";
import { db, productsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

function formatProduct(p: typeof productsTable.$inferSelect) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    price: Number(p.price),
    description: p.description ?? null,
    imageUrl: p.imageUrl ?? null,
    emoji: p.emoji,
    stock: p.stock,
    active: p.active,
  };
}

router.get("/products", async (req, res) => {
  try {
    const { category } = req.query;
    let rows = await db.select().from(productsTable);
    if (category && typeof category === "string") {
      rows = rows.filter((r) => r.category === category);
    }
    res.json(rows.map(formatProduct));
  } catch (err) {
    req.log.error({ err }, "Error listing products");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post("/products", async (req, res) => {
  const { name, category, price, description, imageUrl, emoji, stock, active } = req.body;
  try {
    const [product] = await db
      .insert(productsTable)
      .values({ name, category, price: String(price), description, imageUrl, emoji: emoji ?? "🐾", stock: stock ?? "En stock", active: active ?? true })
      .returning();
    res.status(201).json(formatProduct(product));
  } catch (err) {
    req.log.error({ err }, "Error creating product");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.get("/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id)).limit(1);
    if (!product) { res.status(404).json({ error: "Produit non trouvé" }); return; }
    res.json(formatProduct(product));
  } catch (err) {
    req.log.error({ err }, "Error getting product");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.patch("/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  const updates: Record<string, unknown> = {};
  const fields = ["name", "category", "price", "description", "imageUrl", "emoji", "stock", "active"] as const;
  for (const field of fields) {
    if (req.body[field] !== undefined) {
      if (field === "price") updates[field] = String(req.body[field]);
      else updates[field] = req.body[field];
    }
  }
  try {
    const [product] = await db.update(productsTable).set(updates).where(eq(productsTable.id, id)).returning();
    if (!product) { res.status(404).json({ error: "Produit non trouvé" }); return; }
    res.json(formatProduct(product));
  } catch (err) {
    req.log.error({ err }, "Error updating product");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.delete("/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    await db.delete(productsTable).where(eq(productsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting product");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
