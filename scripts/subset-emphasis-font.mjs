/**
 * Writes the Black Han Sans subset that draws the name and role on the home page.
 *
 * The page inlines this file into its HTML, so the heading paints in its own
 * font on the first frame instead of waiting on two Google Fonts round trips.
 * Google subsets the font for us through the `text=` parameter; only the
 * glyphs of `site.name` and `site.role` end up in the file (about 3 KB).
 *
 * Run it again after changing `site.name` or `site.role` in src/lib/content.ts:
 *   npm run font:emphasis
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../src/lib/content.ts";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(projectRoot, "src/assets/fonts/black-han-sans-emphasis.woff2");

// Google returns woff2 only to browsers that advertise support for it.
const userAgent =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

const text = [...new Set([...site.name, ...site.role])].join("");
const cssUrl = `https://fonts.googleapis.com/css2?family=Black+Han+Sans&text=${encodeURIComponent(text)}`;

const css = await (await fetch(cssUrl, { headers: { "User-Agent": userAgent } })).text();
const fontUrl = css.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)\s*format\('woff2'\)/)?.[1];
if (!fontUrl) {
  console.error(`No woff2 URL in the Google Fonts response:\n${css}`);
  process.exit(1);
}

const response = await fetch(fontUrl);
if (!response.ok) {
  console.error(`Font download failed: ${response.status} ${fontUrl}`);
  process.exit(1);
}
const font = Buffer.from(await response.arrayBuffer());

mkdirSync(path.dirname(output), { recursive: true });
writeFileSync(output, font);
console.log(`wrote ${path.relative(projectRoot, output)} (${font.length} bytes) for "${text}"`);
