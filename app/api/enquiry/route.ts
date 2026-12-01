import { createHash } from "node:crypto";

const MAX_RESUME_BYTES = 3 * 1024 * 1024;
const MAX_BODY_BYTES = MAX_RESUME_BYTES + 32 * 1024;
const EMAIL = /^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/;
const FAILURE = "We couldn’t send your message. Please try again or email support@gmfb.co.nz.";

function error(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

async function readForm(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("empty");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new Error("size");
    }
    chunks.push(value);
  }
  return new Request(request.url, {
    method: "POST", headers: { "Content-Type": request.headers.get("content-type") ?? "" },
    body: Buffer.concat(chunks),
  }).formData();
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    // Next can use an internal localhost URL behind the public Host header.
    const host = request.headers.get("host") ?? new URL(request.url).host;
    try {
      const source = new URL(origin);
      if (!/^https?:$/.test(source.protocol) || source.host !== host.toLowerCase()) return error("Please submit this form from the GMFB website.", 403);
    } catch {
      return error("Please submit this form from the GMFB website.", 403);
    }
  }
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) return error("Please submit the enquiry form.", 415);
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return error("Your CV must be 3 MB or smaller.", 413);

  let data: FormData;
  try {
    data = await readForm(request);
  } catch (cause) {
    return cause instanceof Error && cause.message === "size" ? error("Your CV must be 3 MB or smaller.", 413) : error("We couldn’t read your form. Please try again.");
  }
  if (data.get("website")) return Response.json({ success: true });
  const kind = data.get("kind");
  if (kind !== "enquiry" && kind !== "application") return error("Please choose a valid form.");
  const application = kind === "application";
  const fields: Record<string, string> = {};
  for (const [key, limit] of Object.entries({ name: 160, email: 254, business: 160, phone: 40, message: 4000 })) {
    const value = data.get(key) ?? "";
    if (typeof value !== "string" || value.length > limit || (key !== "message" && /[\r\n\x00]/.test(value))) return error("Please check your form fields and try again.");
    fields[key] = value.trim();
  }
  if (!fields.name || !EMAIL.test(fields.email) || (!application && !fields.message) || (application && !fields.phone)) return error("Please complete the required fields with a valid email address.");
  const requestId = data.get("requestId");
  if (typeof requestId !== "string" || !/^[0-9a-f-]{36}$/i.test(requestId)) return error("Please refresh the page and try again.");

  const attachments: { filename: string; content: string }[] = [];
  const resume = data.get("resume");
  if (application) {
    if (!(resume instanceof File) || !resume.size) return error("Please attach your CV.");
    if (resume.size > MAX_RESUME_BYTES) return error("Your CV must be 3 MB or smaller.", 413);
    const extension = resume.name.split(".").pop()?.toLowerCase();
    const bytes = Buffer.from(await resume.arrayBuffer());
    const valid = extension === "pdf" ? bytes.subarray(0, 5).toString() === "%PDF-" : extension === "docx" ? bytes.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])) : extension === "doc" && bytes.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]));
    if (!valid) return error("Please upload a valid PDF, DOC or DOCX file.");
    attachments.push({ filename: resume.name.replace(/[^a-zA-Z0-9._ -]/g, "-").slice(-180), content: bytes.toString("base64") });
  } else if (resume instanceof File && resume.size) {
    return error("CV uploads are available on the Careers form.");
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO?.split(",").map(value => value.trim()).filter(Boolean);
  if (!apiKey || !to?.length || to.some(address => !EMAIL.test(address))) {
    console.error("Enquiry email configuration is missing or invalid.");
    return error(FAILURE, 503);
  }
  const payload = {
    from: process.env.RESEND_FROM?.trim() || "GMFB Website <forms@weblaunch.co.nz>",
    to, reply_to: fields.email,
    subject: `GMFB ${application ? "application" : "enquiry"} — ${application ? fields.name : fields.business || fields.name}`,
    text: [`New ${application ? "career application" : "website enquiry"}`, "", `Name: ${fields.name}`, `Email: ${fields.email}`, `Phone: ${fields.phone || "Not supplied"}`, ...(!application ? [`Business: ${fields.business || "Not supplied"}`] : []), "", fields.message || "No additional notes.", "", "Submitted through the GMFB website."].join("\n"),
    ...(attachments.length ? { attachments } : {}),
  };
  const idempotencyKey = `gmfb-${createHash("sha256").update(requestId + JSON.stringify(payload)).digest("hex")}`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || typeof result.id !== "string") {
      console.error("Resend rejected an enquiry email", { status: response.status });
      return error(FAILURE, 502);
    }
    return Response.json({ success: true });
  } catch {
    console.error("Resend enquiry request failed or timed out.");
    return error(FAILURE, 502);
  }
}
