import "server-only";

import crypto from "node:crypto";
import { cookies } from "next/headers";

export const adminCookieName = "no_onions_admin";

export async function isAdminAuthenticated() {
  return (await cookies()).get(adminCookieName)?.value === "1";
}

export function assertAdminPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
