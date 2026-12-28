import express from "express";
import { createAdminToken, isValidAdminToken } from "./auth";
import { createRecord, DatabaseUnavailableError, getRecords, type RecordType } from "./storage";

const app = express();
app.use(express.json({ limit: "100kb" }));

const asyncHandler = (
  handler: (req: express.Request, res: express.Response) => Promise<unknown>,
) => (req: express.Request, res: express.Response, next: express.NextFunction) => {
  Promise.resolve(handler(req, res)).catch(next);
};

app.post("/api/admin/login", (req, res) => {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(503).json({ error: "Admin login is not configured. Set ADMIN_PASSWORD." });
  }
  if (String(req.body.password ?? "") !== adminPassword) {
    return res.status(401).json({ error: "Incorrect password" });
  }
  try {
    return res.json({ token: createAdminToken() });
  } catch {
    return res.status(503).json({ error: "Admin login is not configured correctly." });
  }
});

const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = String(req.headers.authorization ?? "").replace(/^Bearer\s+/i, "");
  if (!isValidAdminToken(token)) return res.status(401).json({ error: "Admin authentication required" });
  return next();
};

const listRecords = (type: RecordType) => asyncHandler(async (_req, res) => {
  res.json(await getRecords(type));
});

const saveRecord = (type: RecordType) => asyncHandler(async (req, res) => {
  const payload = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : {};

  if (type === "inquiry") {
    payload.name = String(payload.name ?? "").trim();
    payload.email = String(payload.email ?? "").trim();
    payload.phone = String(payload.phone ?? "").trim();
    payload.message = String(payload.message ?? "").trim();
    if (!payload.name || !payload.email || !payload.message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return res.status(400).json({ error: "Enter a valid email address." });
    }
  }

  if (type === "booking") {
    for (const field of ["name", "phone", "service", "date", "time"]) {
      payload[field] = String(payload[field] ?? "").trim();
      if (!payload[field]) return res.status(400).json({ error: `The ${field} field is required.` });
    }
  }

  if (type === "order" && (!payload.customer || !Array.isArray(payload.items) || payload.items.length === 0)) {
    return res.status(400).json({ error: "Customer details and at least one order item are required." });
  }

  const record = await createRecord(type, payload);
  return res.status(201).json(record);
});

app.get("/api/bookings", requireAdmin, listRecords("booking"));
app.post("/api/bookings", saveRecord("booking"));

app.get("/api/orders", requireAdmin, listRecords("order"));
app.post("/api/orders", saveRecord("order"));

app.get("/api/inquiries", requireAdmin, listRecords("inquiry"));
app.post("/api/inquiries", saveRecord("inquiry"));

app.get("/api/admin/export", requireAdmin, asyncHandler(async (_req, res) => {
  const [inquiries, bookings, orders] = await Promise.all([
    getRecords("inquiry"),
    getRecords("booking"),
    getRecords("order"),
  ]);
  const rows: unknown[][] = [
    ["Type", "ID", "Name", "Email", "Phone", "Created", "Status"],
    ...inquiries.map((item) => ["Inquiry", item.id, item.name, item.email, item.phone ?? "", item.createdAt, item.status]),
    ...bookings.map((item) => ["Booking", item.id, item.name, item.email ?? "", item.phone ?? "", item.createdAt, item.status]),
    ...orders.map((item) => ["Order", item.id, item.customer?.name ?? "", item.customer?.email ?? "", item.customer?.phone ?? "", item.createdAt, item.status]),
  ];
  const csv = rows.map((row) => row.map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
  res.header("Content-Type", "text/csv; charset=utf-8").send(csv);
}));

app.use((error: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("API request failed:", error);
  const status = error instanceof DatabaseUnavailableError ? 503 : 500;
  res.status(status).json({
    error: status === 503
      ? error.message
      : "The request could not be completed. Please try again shortly.",
  });
});

export default app;
