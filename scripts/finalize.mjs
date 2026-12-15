import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = ".output/public";
const base = (process.env.VITE_SITE_BASE || "/").replace(/\/$/, "");
const origin = process.env.VITE_SITE_ORIGIN || "https://abzi-negar.ir";
const normalize = (path) => path.replace(/\/$/, "") || "/";
const aliases = new Map([
  ["/research/ai-iot-india-shrimp-farms", "/analysis/ai-iot-india-shrimp-farms"],
  ["/research/global-shrimp-farming-analysis", "/analysis/global-shrimp-farming-analysis"],
  ["/records/omarsa", "/companies/omarsa"],
]);
const sitemap = [];
const htmlFiles = (await readdir(output, { recursive: true })).filter((file) => file.endsWith("index.html"));
if (!htmlFiles.includes("index.html") || htmlFiles.length < 20) throw new Error("Static route output is incomplete.");

for (const file of htmlFiles) {
  const diskPath = join(output, file);
  const html = await readFile(diskPath, "utf8");
  const path = normalize(`/${file.replace(/index\.html$/, "")}`);
  const canonicalPath = aliases.get(path) || path;
  const url = new URL(`${base}${canonicalPath === "/" ? "/" : `${canonicalPath}/`}`, origin).href;
  const needsCanonical = !html.includes('rel="canonical"');
  const extra = `${needsCanonical ? `<link rel="canonical" href="${url}">` : ""}${path === "/search" ? '<meta name="robots" content="noindex,follow">' : ""}`;
  if (extra) await writeFile(diskPath, html.replace("</head>", `${extra}</head>`));
  if (path !== "/search" && !aliases.has(path)) sitemap.push(url);
}

await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.sort().map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}\n</urlset>\n`);
await writeFile(join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${new URL(`${base}/sitemap.xml`, origin)}\n`);
await writeFile(join(output, ".nojekyll"), "");
const homeLink = base ? `${base}/` : "/";
await writeFile(join(output, "404.html"), `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>صفحه پیدا نشد | آبزی‌نگر</title></head><body><main><h1>صفحه پیدا نشد</h1><p><a href="${homeLink}">بازگشت به خانهٔ آبزی‌نگر</a></p></main></body></html>\n`);
console.log(`Verified ${htmlFiles.length} static HTML files and generated ${sitemap.length} sitemap entries.`);
