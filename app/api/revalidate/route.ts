import { revalidatePath, revalidateTag } from "next/cache";
import { BLOG_CACHE_TAG } from "../../lib/blog-contract";
import { isBlogWebhook, isWebhookAuthorized } from "../../lib/blog-webhook";

export async function POST(request: Request) {
  if (!isWebhookAuthorized(request.headers.get("authorization"), process.env.PAYLOAD_REVALIDATE_SECRET)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return Response.json({ error: "Expected JSON" }, { status: 415 });
  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: "Missing body" }, { status: 400 });
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) { await reader.cancel(); return Response.json({ error: "Body too large" }, { status: 413 }); }
      chunks.push(value);
    }
    const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!isBlogWebhook(data, process.env.PAYLOAD_TENANT_ID)) return Response.json({ error: "Invalid blog event" }, { status: 400 });
  } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  // Blocking expiry prevents a deleted/unpublished post being served stale.
  revalidateTag(BLOG_CACHE_TAG, { expire: 0 });
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/sitemap.xml");
  return Response.json({ revalidated: true, scope: "gmfb-blog" });
}
