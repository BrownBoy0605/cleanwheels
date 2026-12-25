import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

/**
 * Admin login for the /allBookings page and the booking-management APIs.
 *
 * The password lives in the ADMIN_PASSWORD environment variable (never in code,
 * because the repository is public). After a correct login the browser gets an
 * httpOnly cookie holding `<expiry>.<signature>`, signed with the password, so
 * changing ADMIN_PASSWORD logs everyone out.
 */

export const ADMIN_COOKIE = "cw_admin";
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 12; // 12 hours, in seconds

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? "";
}

export function isAdminConfigured(): boolean {
  return adminPassword().length > 0;
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

function sign(expiresAt: number, password: string): string {
  return createHmac("sha256", password).update(`cleanwheels-admin.${expiresAt}`).digest("hex");
}

export function isPasswordCorrect(input: unknown): boolean {
  const password = adminPassword();
  return password.length > 0 && typeof input === "string" && safeEqual(input, password);
}

export function createSessionToken(): string {
  const expiresAt = Date.now() + ADMIN_SESSION_MAX_AGE * 1000;
  return `${expiresAt}.${sign(expiresAt, adminPassword())}`;
}

export function isValidSessionToken(token: string | undefined): boolean {
  const password = adminPassword();
  if (!password || !token) return false;
  const [expiresRaw, signature] = token.split(".");
  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || !signature || expiresAt < Date.now()) return false;
  return safeEqual(signature, sign(expiresAt, password));
}

export function isAdminRequest(request: NextRequest): boolean {
  return isValidSessionToken(request.cookies.get(ADMIN_COOKIE)?.value);
}
