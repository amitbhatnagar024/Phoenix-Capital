// Build the static site into ./dist.  Usage: node build.mjs   (preview copy: PREVIEW=1 node build.mjs)
import { rmSync, mkdirSync, writeFileSync, cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "./src/config.mjs";
import { page, PREVIEW } from "./src/layout.mjs";
import { pages } from "./src/pages.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, "dist");
const write = (rel, c) => { const f = join(DIST, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, c); };

rmSync(DIST, { recursive: true, force: true });
cpSync(join(ROOT, "src/static"), DIST, { recursive: true });
for (const p of pages) write(p.file || join(p.path, "index.html"), page(p));

const today = new Date().toISOString().slice(0, 10);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.domain}/${p.path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", PREVIEW ? `# Preview copy: not for search engines\nUser-agent: *\nDisallow: /\n` : `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);
write("site.webmanifest", JSON.stringify({ name: "Phoenix Accountancy", short_name: "Phoenix", start_url: "/", display: "browser", background_color: "#0B0E13", theme_color: "#0B0E13", icons: [{ src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] }, null, 2));
write("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n  Content-Security-Policy: default-src 'self'; img-src 'self' data: https://images.unsplash.com; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self' https:; form-action 'self' https:; base-uri 'self'\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
write(".nojekyll", "");
console.log(`Built ${pages.length} pages into dist/${PREVIEW ? " (PREVIEW mode)" : ""}`);
