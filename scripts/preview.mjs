import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const output = resolve(".output/public");
const base = (process.env.VITE_SITE_BASE || "/").replace(/\/$/, "");
const port = Number(process.env.PORT || 4173);
const mime = new Map([
  [".html", "text/html; charset=utf-8"], [".js", "text/javascript"], [".css", "text/css"],
  [".xml", "application/xml"], [".txt", "text/plain"], [".ico", "image/x-icon"],
  [".woff2", "font/woff2"], [".webp", "image/webp"], [".pdf", "application/pdf"],
]);

createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");
  try {
    if (base && url.pathname === base) {
      response.writeHead(308, { Location: `${base}/${url.search}` }).end();
      return;
    }
    if (!url.pathname.startsWith(`${base}/`)) throw new Error("Outside site base");
    let file = resolve(output, `.${decodeURIComponent(url.pathname.slice(base.length))}`);
    if (file !== output && !file.startsWith(`${output}${sep}`)) throw new Error("Outside site output");
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
        return;
      }
      file = resolve(file, "index.html");
    }
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": mime.get(extname(file)) || "application/octet-stream" });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    response.writeHead(404, { "Content-Type": mime.get(".html") });
    response.end(request.method === "HEAD" ? undefined : await readFile(resolve(output, "404.html")).catch(() => "Run npm run build first."));
  }
}).listen(port, "127.0.0.1", () => console.log(`Static preview http://127.0.0.1:${port}${base}/`));
