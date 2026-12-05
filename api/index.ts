import express from "express";

const app = express();
app.use(express.json({ limit: "100kb" }));

const bookings: any[] = [];
const orders: any[] = [];
const inquiries: any[] = [];
const adminPassword = process.env.ADMIN_PASSWORD || "TechKing2026";
const adminSessions = new Set<string>();

app.post("/api/admin/login", (req, res) => {
  if (String(req.body.password ?? "") !== adminPassword) {
    return res.status(401).json({ error: "Incorrect password" });
  }
  const token = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  adminSessions.add(token);
  return res.json({ token });
});

const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = String(req.headers.authorization ?? "").replace(/^Bearer\s+/i, "");
  if (!adminSessions.has(token)) return res.status(401).json({ error: "Admin authentication required" });
  return next();
};

app.get("/api/bookings", requireAdmin, (_req, res) => res.json(bookings));
app.post("/api/bookings", (req, res) => {
  const booking = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString(), status: "new" };
  bookings.unshift(booking);
  res.status(201).json(booking);
});

app.get("/api/orders", requireAdmin, (_req, res) => res.json(orders));
app.post("/api/orders", (req, res) => {
  const order = { ...req.body, id: Date.now().toString(), createdAt: new Date().toISOString(), status: "new" };
  orders.unshift(order);
  res.status(201).json(order);
});

app.get("/api/inquiries", requireAdmin, (_req, res) => res.json(inquiries));
app.post("/api/inquiries", (req, res) => {
  const name = String(req.body.name ?? "").trim();
  const email = String(req.body.email ?? "").trim();
  const message = String(req.body.message ?? "").trim();
  if (!name || !email || !message) return res.status(400).json({ error: "Name, email, and message are required." });
  const inquiry = { ...req.body, name, email, message, id: Date.now().toString(), createdAt: new Date().toISOString(), status: "new" };
  inquiries.unshift(inquiry);
  return res.status(201).json(inquiry);
});

app.get("/api/admin/export", requireAdmin, (_req, res) => {
  const rows: string[][] = [
    ["Type", "ID", "Name", "Email", "Phone", "Created", "Status"],
    ...inquiries.map((item: any) => ["Inquiry", item.id, item.name, item.email, item.phone ?? "", item.createdAt, item.status]),
    ...bookings.map((item: any) => ["Booking", item.id, item.name, item.email ?? "", item.phone ?? "", item.createdAt, item.status]),
    ...orders.map((item: any) => ["Order", item.id, item.customer?.name ?? "", item.customer?.email ?? "", item.customer?.phone ?? "", item.createdAt, item.status]),
  ];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
  res.header("Content-Type", "text/csv").send(csv);
});

export default app;
