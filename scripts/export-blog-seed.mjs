import { mkdir, writeFile } from "node:fs/promises";
import { articles } from "../app/lib/articles.ts";
import { articleContent } from "../app/lib/article-content.ts";

await mkdir(new URL("../content/", import.meta.url), { recursive: true });
await writeFile(new URL("../content/payload-blog-seed.json", import.meta.url), `${JSON.stringify({
  schemaVersion: 1,
  tenant: { name: "GMFB", slug: "gmfb", website: "https://gmfb.co.nz" },
  posts: articles.map(article => ({ ...article, status: "published", imageAlt: article.title, previousSlugs: [], content: articleContent[article.slug] ?? [] })),
}, null, 2)}\n`);
console.log(`Exported ${articles.length} complete articles without inventing publication dates.`);
