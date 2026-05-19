import { Router } from "express";
import { db, servicesTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

function formatService(s: typeof servicesTable.$inferSelect) {
  return {
    id: s.id,
    name: s.name,
    description: s.description ?? null,
    price: Number(s.price),
    duration: s.duration,
    category: s.category ?? null,
    active: s.active,
  };
}

router.get("/services", async (req, res) => {
  try {
    const rows = await db.select().from(servicesTable);
    res.json(rows.map(formatService));
  } catch (err) {
    req.log.error({ err }, "Error listing services");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post("/services", async (req, res) => {
  const { name, description, price, duration, category, active } = req.body;
  try {
    const [service] = await db
      .insert(servicesTable)
      .values({ name, description, price: String(price), duration, category, active: active ?? true })
      .returning();
    res.status(201).json(formatService(service));
  } catch (err) {
    req.log.error({ err }, "Error creating service");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.patch("/services/:id", async (req, res) => {
  const id = Number(req.params.id);
  const updates: Record<string, unknown> = {};
  const fields = ["name", "description", "price", "duration", "active"] as const;
  for (const field of fields) {
    if (req.body[field] !== undefined) {
      if (field === "price") updates[field] = String(req.body[field]);
      else updates[field] = req.body[field];
    }
  }
  try {
    const [service] = await db.update(servicesTable).set(updates).where(eq(servicesTable.id, id)).returning();
    if (!service) { res.status(404).json({ error: "Service non trouvé" }); return; }
    res.json(formatService(service));
  } catch (err) {
    req.log.error({ err }, "Error updating service");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.delete("/services/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    await db.delete(servicesTable).where(eq(servicesTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting service");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
