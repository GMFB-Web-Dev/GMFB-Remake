import { test, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/enquiry/route.ts";

const previous = { RESEND_API_KEY: process.env.RESEND_API_KEY, CONTACT_TO: process.env.CONTACT_TO, RESEND_FROM: process.env.RESEND_FROM };
afterEach(() => {
  mock.restoreAll();
  for (const [key, value] of Object.entries(previous)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

function setup() {
  process.env.RESEND_API_KEY = "re_test_not_a_real_key";
  process.env.CONTACT_TO = "enquiries@example.com, careers@example.com";
  delete process.env.RESEND_FROM;
  const calls = [];
  mock.method(globalThis, "fetch", async (url, init) => {
    calls.push({ url, ...init, payload: JSON.parse(init.body) });
    return Response.json({ id: "email-test-id" });
  });
  return calls;
}

function form(overrides = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({ kind: "enquiry", name: "Test Visitor", business: "Test Business", email: "visitor@example.com", phone: "0210000000", message: "Website enquiry test", requestId: "12345678-1234-4234-8234-123456789012", ...overrides })) data.set(key, value);
  return data;
}

function request(data, origin = "https://gmfb.example") {
  return new Request("https://gmfb.example/api/enquiry", { method: "POST", headers: { Origin: origin }, body: data });
}

test("enquiry goes to configured recipients with visitor Reply-To and stable retry key", async () => {
  const calls = setup();
  const data = form({ to: "untrusted@example.com" });
  assert.equal((await POST(request(data))).status, 200);
  assert.equal((await POST(request(data))).status, 200);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.deepEqual(calls[0].payload.to, ["enquiries@example.com", "careers@example.com"]);
  assert.equal(calls[0].payload.from, "GMFB Website <forms@weblaunch.co.nz>");
  assert.equal(calls[0].payload.reply_to, "visitor@example.com");
  assert.match(calls[0].payload.text, /Business: Test Business/);
  assert.equal(calls[0].headers["Idempotency-Key"], calls[1].headers["Idempotency-Key"]);
  assert.equal(calls[0].payload.attachments, undefined);
  await POST(request(form({ message: "Changed enquiry" })));
  assert.notEqual(calls[0].headers["Idempotency-Key"], calls[2].headers["Idempotency-Key"]);
});

test("career application includes original CV bytes and supports a verified sender override", async () => {
  const calls = setup();
  process.env.RESEND_FROM = "GMFB Careers <careers@weblaunch.co.nz>";
  const bytes = "%PDF-1.7\nCV test fixture\n%%EOF";
  const data = form({ kind: "application", message: "", resume: new File([bytes], "Test CV.pdf", { type: "application/pdf" }) });
  assert.equal((await POST(request(data))).status, 200);
  assert.equal(calls[0].payload.from, process.env.RESEND_FROM);
  assert.equal(calls[0].payload.attachments[0].filename, "Test CV.pdf");
  assert.equal(Buffer.from(calls[0].payload.attachments[0].content, "base64").toString(), bytes);
  assert.match(calls[0].payload.subject, /application/);
});

test("invalid fields and untrusted origins never reach Resend", async () => {
  const calls = setup();
  for (const overrides of [{ email: "bad-address" }, { name: "\r\nInjected" }, { message: " " }, { kind: "other" }, { message: "x".repeat(4001) }, { requestId: "bad" }]) {
    assert.equal((await POST(request(form(overrides)))).status, 400);
  }
  assert.equal((await POST(request(form(), "https://other.example"))).status, 403);
  assert.equal(calls.length, 0);
});

test("careers rejects missing, oversized and disguised CV files", async () => {
  const calls = setup();
  for (const resume of ["", new File(["not a PDF"], "resume.pdf"), new File(["%PDF-"], "resume.exe")]) {
    assert.equal((await POST(request(form({ kind: "application", resume })))).status, 400);
  }
  const oversized = new File([new Uint8Array(3 * 1024 * 1024 + 1)], "resume.pdf");
  assert.equal((await POST(request(form({ kind: "application", resume: oversized })))).status, 413);
  assert.equal(calls.length, 0);
});

test("same-origin validation uses the public Host when Next has an internal localhost URL", async () => {
  const calls = setup();
  const make = origin => new Request("http://localhost:8080/api/enquiry", { method: "POST", headers: { Host: "127.0.0.1:8080", Origin: origin }, body: form() });
  assert.equal((await POST(make("http://127.0.0.1:8080"))).status, 200);
  assert.equal((await POST(make("http://localhost:8080"))).status, 403);
  assert.equal((await POST(make("null"))).status, 403);
  assert.equal(calls.length, 1);
});

test("oversized request streams and malformed multipart bodies are rejected", async () => {
  const calls = setup();
  const oversized = new Request("https://gmfb.example/api/enquiry", { method: "POST", headers: { "Content-Type": "multipart/form-data; boundary=test" }, body: new Uint8Array(3 * 1024 * 1024 + 32769) });
  assert.equal((await POST(oversized)).status, 413);
  const malformed = new Request("https://gmfb.example/api/enquiry", { method: "POST", headers: { "Content-Type": "multipart/form-data; boundary=test" }, body: "broken" });
  assert.equal((await POST(malformed)).status, 400);
  assert.equal(calls.length, 0);
});

test("spam trap does not send email", async () => {
  const calls = setup();
  assert.equal((await POST(request(form({ website: "spam.example" })))).status, 200);
  assert.equal(calls.length, 0);
});

test("missing configuration returns an actionable failure without sending", async () => {
  const calls = setup();
  delete process.env.RESEND_API_KEY;
  assert.equal((await POST(request(form()))).status, 503);
  assert.equal(calls.length, 0);
});

test("provider rejection and network failure never report success or expose provider details", async () => {
  setup();
  mock.method(globalThis, "fetch", async () => Response.json({ message: "private provider detail" }, { status: 403 }));
  const response = await POST(request(form()));
  assert.equal(response.status, 502);
  assert.doesNotMatch(JSON.stringify(await response.json()), /private provider detail/);
  mock.method(globalThis, "fetch", async () => { throw new Error("network"); });
  assert.equal((await POST(request(form()))).status, 502);
});
