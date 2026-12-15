import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import publishedRecords from "./src/content/published-records.json";
import { articles, mergeAtlas, regions, type AtlasRecord } from "./src/lib/content";

const records = mergeAtlas(publishedRecords as AtlasRecord[]);
const dynamicPaths = new Set([
  ...regions.map(({ slug }) => `/farms/${slug}`),
  ...articles.map(({ slug }) => `/research/${slug}`),
  ...records.map(({ slug }) => `/records/${slug}`),
  ...records.filter(({ kind }) => kind === "farm").map(({ slug }) => `/farms/${slug}`),
]);

export default defineConfig({
  base: process.env["VITE_SITE_BASE"] || "/",
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    tanstackStart({
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        crawlLinks: false,
        failOnError: true,
        concurrency: 4,
      },
      pages: [...dynamicPaths].map((path) => ({ path })),
    }),
    nitro({ preset: "node-server" }),
    react(),
    tailwindcss(),
  ],
});
