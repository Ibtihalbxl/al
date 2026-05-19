import { Router } from "express";
import { db, ordersTable, productsTable, clientsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/dashboard/stats", async (req, res) => {
  try {
    const [orders, products, clients] = await Promise.all([
      db.select().from(ordersTable).orderBy(desc(ordersTable.createdAt)),
      db.select().from(productsTable),
      db.select().from(clientsTable),
    ]);

    const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total), 0);
    const recentOrders = orders.slice(0, 5).map((o) => ({
      id: o.id,
      clientId: o.clientId ?? null,
      clientName: o.clientName,
      items: (o.items as unknown[]) ?? [],
      total: Number(o.total),
      status: o.status,
      createdAt: o.createdAt.toISOString(),
    }));

    const topProducts = products.filter((p) => p.active).slice(0, 5).map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      price: Number(p.price),
      description: p.description ?? null,
      imageUrl: p.imageUrl ?? null,
      emoji: p.emoji,
      stock: p.stock,
      active: p.active,
    }));

    res.json({
      totalOrders: orders.length,
      totalRevenue,
      totalProducts: products.filter((p) => p.active).length,
      totalClients: clients.length,
      recentOrders,
      topProducts,
    });
  } catch (err) {
    req.log.error({ err }, "Error getting dashboard stats");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
