import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "records.json");

const getRecords = () => {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify({ bookings: [], orders: [], inquiries: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(dataFile, "utf8"));
};

const saveRecords = (records: { bookings: any[]; orders: any[]; inquiries: any[] }) => {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(dataFile, JSON.stringify(records, null, 2));
};

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const HOST = process.env.HOST || "0.0.0.0";

  app.use(express.json({ limit: "100kb" }));

  const adminPassword = process.env.ADMIN_PASSWORD || "TechKing2026";
  const adminSessions = new Set<string>();

  app.post("/api/admin/login", (req, res) => {
    if (String(req.body.password ?? "") !== adminPassword) {
      return res.status(401).json({ error: "Incorrect password" });
    }
    const token = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    adminSessions.add(token);
    res.json({ token });
  });

  const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const token = String(req.headers.authorization ?? "").replace(/^Bearer\s+/i, "");
    if (!adminSessions.has(token)) return res.status(401).json({ error: "Admin authentication required" });
    next();
  };

  app.get("/api/bookings", requireAdmin, (_req, res) => res.json(getRecords().bookings));
  app.post("/api/bookings", (req, res) => {
    const records = getRecords();
    const booking = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString(), status: "new" };
    records.bookings.unshift(booking);
    saveRecords(records);
    res.status(201).json(booking);
  });

  app.get("/api/orders", requireAdmin, (_req, res) => res.json(getRecords().orders));
  app.post("/api/orders", (req, res) => {
    const records = getRecords();
    const order = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString(), status: "new" };
    records.orders.unshift(order);
    saveRecords(records);
    res.status(201).json(order);
  });

  app.get("/api/inquiries", requireAdmin, (_req, res) => res.json(getRecords().inquiries));
  app.post("/api/inquiries", (req, res) => {
    const records = getRecords();
    const name = String(req.body.name ?? "").trim();
    const email = String(req.body.email ?? "").trim();
    const message = String(req.body.message ?? "").trim();
    if (!name || !email || !message) return res.status(400).json({ error: "Name, email, and message are required." });

    const inquiry = {
      ...req.body,
      name,
      email,
      message,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: "new",
    };
    records.inquiries.unshift(inquiry);
    saveRecords(records);
    res.status(201).json(inquiry);
  });

  app.get("/api/admin/export", requireAdmin, (_req, res) => {
    const records = getRecords();
    const rows = [
      ["Type", "ID", "Name", "Email", "Phone", "Created", "Status"],
      ...records.inquiries.map((item: any) => ["Inquiry", item.id, item.name, item.email, item.phone ?? "", item.createdAt, item.status]),
      ...records.bookings.map((item: any) => ["Booking", item.id, item.name, item.email ?? "", item.phone ?? "", item.createdAt, item.status]),
      ...records.orders.map((item: any) => ["Order", item.id, item.customer?.name ?? "", item.customer?.email ?? "", item.customer?.phone ?? "", item.createdAt, item.status]),
    ];
    const csv = rows.map((row: string[]) => row.map((value: string) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
    res.header("Content-Type", "text/csv").send(csv);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => res.sendFile(path.join(distPath, "index.html")));
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST === "0.0.0.0" ? "localhost" : HOST}:${PORT}`);
  });
}

startServer();
