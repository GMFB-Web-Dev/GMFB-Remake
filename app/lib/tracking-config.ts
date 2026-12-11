export function tagManagerId() {
  const id = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-WMCKDQ6Z";
  if (process.env.VERCEL_ENV === "preview" || process.env.SITE_NOINDEX === "true") return null;
  return id && /^GTM-[A-Z0-9]+$/.test(id) ? id : null;
}
