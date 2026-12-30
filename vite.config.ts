import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { site } from "./src/data/site.ts";

/** Writes the site identity into index.html, so crawlers see it without running JS. */
function siteMeta(): Plugin {
  const escape = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const values: Record<string, string> = {
    SITE_TITLE: `${site.name} | ${site.role}`,
    SITE_DESCRIPTION: site.description,
    SITE_HEADLINE: site.headline,
    OG_IMAGE: `${site.url ? site.url.replace(/\/$/, "") + "/" : "./"}images/og-image.png`,
  };
  return {
    name: "site-meta",
    transformIndexHtml: (html) => html.replace(/__(\w+)__/g, (m, key) => (key in values ? escape(values[key]) : m)),
  };
}

export default defineConfig({
  base: "./", // works at a domain root or in a subfolder such as GitHub Pages
  plugins: [react(), tailwindcss(), siteMeta()],
});
