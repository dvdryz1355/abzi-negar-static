import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const output = ".output/public";
const base = (process.env.VITE_SITE_BASE || "/").replace(/\/$/, "");
const htmlFiles = (await readdir(output, { recursive: true })).filter((file) => file.endsWith("index.html"));
const siteOrigin = "https://static-preview.invalid";
const errors = [];

for (const file of htmlFiles) {
  const html = await readFile(join(output, file), "utf8");
  const page = new URL(`${base}/${file.replace(/index\.html$/, "")}`, siteOrigin);
  if (!html.includes('<html lang="fa" dir="rtl">') || !html.includes("<h1") || !html.includes('rel="canonical"')) {
    errors.push(`${file}: missing prerendered heading, language, or canonical URL`);
  }
  for (const [, reference] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    if (!reference || reference.startsWith("#")) continue;
    const url = new URL(reference.replaceAll("&amp;", "&"), page);
    if (url.origin !== siteOrigin) continue;
    if (!url.pathname.startsWith(`${base}/`)) {
      errors.push(`${file}: ${reference} is outside the site path`);
      continue;
    }
    const filename = join(output, decodeURIComponent(url.pathname.slice(base.length)));
    const target = url.pathname.endsWith("/") || !existsSync(filename) ? join(filename, "index.html") : filename;
    if (!existsSync(target)) errors.push(`${file}: missing ${reference}`);
  }
}

if (errors.length) throw new Error([...new Set(errors)].join("\n"));
console.log(`Checked HTML and local link targets across ${htmlFiles.length} pages.`);
