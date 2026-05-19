import { Router } from "express";
import { db, clientsTable, ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/clients", async (req, res) => {
  try {
    const clients = await db.select().from(clientsTable);
    const orders = await db.select().from(ordersTable);
    const orderCounts = orders.reduce<Record<number, number>>((acc, o) => {
      if (o.clientId) acc[o.clientId] = (acc[o.clientId] ?? 0) + 1;
      return acc;
    }, {});
    res.json(
      clients.map((c) => ({
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone ?? null,
        orderCount: orderCounts[c.id] ?? 0,
        createdAt: c.createdAt.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Error listing clients");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.get("/clients/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const [client] = await db.select().from(clientsTable).where(eq(clientsTable.id, id)).limit(1);
    if (!client) { res.status(404).json({ error: "Client non trouvé" }); return; }
    const orders = await db.select().from(ordersTable).where(eq(ordersTable.clientId, id));
    res.json({
      id: client.id,
      name: client.name,
      email: client.email,
      phone: client.phone ?? null,
      orderCount: orders.length,
      createdAt: client.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Error getting client");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
