import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db, clientsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";
const JWT_SECRET = process.env.SESSION_SECRET ?? "allodresseur-secret";

router.post("/auth/admin/login", async (req, res) => {
  const { password } = req.body;
  if (!password || password !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Mot de passe incorrect" });
    return;
  }
  const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "24h" });
  res.json({ token, role: "admin" });
});

router.post("/auth/client/register", async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) {
    res.status(400).json({ error: "Champs requis manquants" });
    return;
  }
  try {
    const existing = await db.select().from(clientsTable).where(eq(clientsTable.email, email)).limit(1);
    if (existing.length > 0) {
      res.status(400).json({ error: "Un compte existe déjà avec cet email" });
      return;
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const [client] = await db.insert(clientsTable).values({ name, email, passwordHash, phone: phone ?? null }).returning();
    const token = jwt.sign({ role: "client", clientId: client.id }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({
      token,
      role: "client",
      client: {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        orderCount: 0,
        createdAt: client.createdAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Error registering client");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post("/auth/client/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: "Email et mot de passe requis" });
    return;
  }
  try {
    const [client] = await db.select().from(clientsTable).where(eq(clientsTable.email, email)).limit(1);
    if (!client) {
      res.status(401).json({ error: "Email ou mot de passe incorrect" });
      return;
    }
    const valid = await bcrypt.compare(password, client.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Email ou mot de passe incorrect" });
      return;
    }
    const token = jwt.sign({ role: "client", clientId: client.id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      role: "client",
      client: {
        id: client.id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        orderCount: 0,
        createdAt: client.createdAt.toISOString(),
      },
    });
  } catch (err) {
    req.log.error({ err }, "Error logging in client");
    res.status(500).json({ error: "Erreur serveur" });
  }
});

export default router;
