const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const origin = import.meta.env["VITE_SITE_ORIGIN"] || "https://abzi-negar.ir";

export function sitePath(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? `${base}${path}` : path;
}

export function pageUrl(path: string) {
  const page = path.endsWith("/") ? path : `${path}/`;
  return new URL(sitePath(page), origin).href;
}
