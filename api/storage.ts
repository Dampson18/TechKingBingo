import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";

export type RecordType = "booking" | "order" | "inquiry";
export type StoredRecord = Record<string, any> & {
  id: string;
  createdAt: string;
  status: string;
};

type LocalRecords = {
  bookings: StoredRecord[];
  orders: StoredRecord[];
  inquiries: StoredRecord[];
};

export class DatabaseUnavailableError extends Error {
  statusCode = 503;

  constructor(message: string) {
    super(message);
    this.name = "DatabaseUnavailableError";
  }
}

let sqlClient: ReturnType<typeof neon> | undefined;
let schemaPromise: Promise<unknown> | undefined;

function getSqlClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  sqlClient ??= neon(connectionString);
  return sqlClient;
}

async function ensureSchema(sql: NonNullable<ReturnType<typeof getSqlClient>>) {
  schemaPromise ??= sql`
    CREATE TABLE IF NOT EXISTS techking_records (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      record_type TEXT NOT NULL CHECK (record_type IN ('booking', 'order', 'inquiry')),
      status TEXT NOT NULL DEFAULT 'new',
      payload JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  try {
    await schemaPromise;
  } catch (error) {
    schemaPromise = undefined;
    throw error;
  }
}

function localDataFile() {
  return path.join(process.cwd(), "data", "records.json");
}

function readLocalRecords(): LocalRecords {
  const file = localDataFile();
  const directory = path.dirname(file);
  if (!fs.existsSync(directory)) fs.mkdirSync(directory, { recursive: true });
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify({ bookings: [], orders: [], inquiries: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(file, "utf8")) as LocalRecords;
}

function writeLocalRecords(records: LocalRecords) {
  const file = localDataFile();
  fs.writeFileSync(file, JSON.stringify(records, null, 2));
}

function localKey(type: RecordType): keyof LocalRecords {
  if (type === "inquiry") return "inquiries";
  return `${type}s` as "bookings" | "orders";
}

function mapDatabaseRow(row: any): StoredRecord {
  return {
    ...row.payload,
    id: String(row.id),
    createdAt: new Date(row.created_at).toISOString(),
    status: row.status,
  };
}

function requireDatabaseInProduction() {
  if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
    throw new DatabaseUnavailableError("Database is not configured. Set DATABASE_URL to a Neon Postgres connection string.");
  }
}

export async function createRecord(type: RecordType, payload: Record<string, any>): Promise<StoredRecord> {
  const sql = getSqlClient();
  if (sql) {
    await ensureSchema(sql);
    const rows = await sql`
      INSERT INTO techking_records (record_type, status, payload)
      VALUES (${type}, 'new', ${JSON.stringify(payload)}::jsonb)
      RETURNING id, created_at, status, payload
    `;
    return mapDatabaseRow((rows as unknown as any[])[0]);
  }

  requireDatabaseInProduction();
  const records = readLocalRecords();
  const item: StoredRecord = { ...payload, id: randomUUID(), createdAt: new Date().toISOString(), status: "new" };
  records[localKey(type)].unshift(item);
  writeLocalRecords(records);
  return item;
}

export async function getRecords(type: RecordType): Promise<StoredRecord[]> {
  const sql = getSqlClient();
  if (sql) {
    await ensureSchema(sql);
    const rows = await sql`
      SELECT id, created_at, status, payload
      FROM techking_records
      WHERE record_type = ${type}
      ORDER BY created_at DESC
    `;
    return (rows as unknown as any[]).map(mapDatabaseRow);
  }

  requireDatabaseInProduction();
  return readLocalRecords()[localKey(type)];
}