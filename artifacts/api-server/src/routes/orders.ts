import { Router } from "express";
import { db, ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

function formatOrder(o: typeof ordersTable.$inferSelect) {
  return {
    id: o.id,
    clientId: o.clientId ?? null,
    clientName: o.clientName,
    clientEmail: o.clientEmail ?? null,
    items: (o.items as unknown[]) ?? [],
    total: Number(o.total),
    status: o.status,
    createdAt: o.createdAt.toISOString(),
  };
}

router.get("/orders", async (req, res) => {
  try {
    const { clientId, clientEmail } = req.query;
    let rows = await db.select().from(ordersTable).orderBy(ordersTable.createdAt);
    if (clientId) {
      const id = Number(clientId);
      rows = rows.filter((r) => r.clientId === id);
    }
    if (clientEmail && typeof clientEmail === "string") {
      rows = rows.filter((r) => r.clientEmail === clientEmail);
    }
    res.json(rows.map(formatOrder));
  } catch (err) {
    req.log.error({ err }, "Error listing orders");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post("/orders", async (req, res) => {
  const { clientId, clientName, clientEmail, items, total } = req.body;
  try {
    const [order] = await db
      .insert(ordersTable)
      .values({ clientId: clientId ?? null, clientName, clientEmail: clientEmail ?? null, items, total: String(total), status: "pending" })
      .returning();
    res.status(201).json(formatOrder(order));
  } catch (err) {
    req.log.error({ err }, "Error creating order");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.patch("/orders/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;
  try {
    const [order] = await db.update(ordersTable).set({ status }).where(eq(ordersTable.id, id)).returning();
    if (!order) { res.status(404).json({ error: "Commande non trouvée" }); return; }
    res.json(formatOrder(order));
  } catch (err) {
    req.log.error({ err }, "Error updating order");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
