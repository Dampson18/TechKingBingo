import { createHmac, timingSafeEqual } from "node:crypto";

const TOKEN_LIFETIME_MS = 8 * 60 * 60 * 1000;

function getSigningSecret() {
  return process.env.ADMIN_TOKEN_SECRET || process.env.ADMIN_PASSWORD;
}

export function createAdminToken() {
  const secret = getSigningSecret();
  if (!secret) throw new Error("Set ADMIN_PASSWORD before enabling admin login.");

  const payload = Buffer.from(JSON.stringify({ expiresAt: Date.now() + TOKEN_LIFETIME_MS })).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function isValidAdminToken(token: string) {
  const secret = getSigningSecret();
  if (!secret) return false;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;

  const expected = createHmac("sha256", secret).update(payload).digest();
  let actual: Buffer;
  try {
    actual = Buffer.from(signature, "base64url");
  } catch {
    return false;
  }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;

  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof claims.expiresAt === "number" && claims.expiresAt > Date.now();
  } catch {
    return false;
  }
}