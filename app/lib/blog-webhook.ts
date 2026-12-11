import { timingSafeEqual } from "node:crypto";
import { validBlogSlug } from "./blog-contract";

export function isWebhookAuthorized(header: string | null, secret: string | undefined): boolean {
  if (!secret || secret.length < 32 || !header?.startsWith("Bearer ")) return false;
  const given = Buffer.from(header.slice(7));
  const expected = Buffer.from(secret);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export function isBlogWebhook(value: unknown, tenantId: string | undefined): boolean {
  if (!tenantId || !value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  return data.tenantId === tenantId && ["create", "update", "delete", "publish", "unpublish"].includes(String(data.event))
    && validBlogSlug(data.slug) && (data.previousSlug === undefined || data.previousSlug === null || validBlogSlug(data.previousSlug));
}
