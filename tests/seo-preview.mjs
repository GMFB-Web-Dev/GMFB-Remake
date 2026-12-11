import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const env = { ...process.env, VERCEL_ENV: "preview" };
for (const key of ["PAYLOAD_BLOG_API_URL", "PAYLOAD_TENANT_ID", "PAYLOAD_BLOG_READ_TOKEN", "PAYLOAD_MEDIA_ORIGIN"]) delete env[key];
let output = "";
function start(args) {
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", ...args], { env, stdio: ["ignore", "pipe", "pipe"] });
  child.stdout.on("data", chunk => { output += chunk; });
  child.stderr.on("data", chunk => { output += chunk; });
  return child;
}
let preview;
try {
  const build = start(["build"]);
  assert.equal(await new Promise(resolve => build.on("exit", resolve)), 0, output);
  preview = start(["start", "--hostname", "127.0.0.1", "--port", "8080"]);
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (output.includes("EADDRINUSE")) throw new Error("Port 8080 is occupied; stop only your own preview first.");
    try { if ((await fetch("http://127.0.0.1:8080/")).ok) { ready = true; break; } } catch {}
    await delay(100);
  }
  assert.ok(ready);
  for (const path of ["/", "/blog", "/blog/website-costing-jobs"]) {
    const response = await fetch(`http://127.0.0.1:8080${path}`);
    const body = await response.text();
    assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
    assert.match(body, /name="robots" content="noindex/);
    assert.doesNotMatch(body, /GTM-WMCKDQ6Z|id="gmfb-google-tag-manager"/);
    assert.match(body, /rel="canonical" href="https:\/\/gmfb.co.nz/);
  }
  assert.match(await (await fetch("http://127.0.0.1:8080/robots.txt")).text(), /Disallow: \//);
  assert.doesNotMatch(await (await fetch("http://127.0.0.1:8080/sitemap.xml")).text(), /<loc>/);
  console.log("PASS: preview pages/headers are noindex, robots disallow crawling, sitemap is empty, GTM is absent, and canonicals use the public domain.");
} finally { preview?.kill("SIGTERM"); }
