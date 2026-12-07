/**
 * Cuts Pretendard Variable down to the characters the site uses and writes it
 * as WOFF2 (6.6MB TTF → tens of KB). Runs before `astro dev` and `astro build`.
 *
 * The character set is every character in src/ plus printable ASCII, so a new
 * word in content.ts is picked up on the next build.
 */
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join, extname } from "node:path";
import subsetFont from "subset-font";

const root = new URL("..", import.meta.url).pathname;
const source = join(root, "assets/fonts/PretendardVariable.ttf");
const target = join(root, "public/fonts/pretendard-subset.woff2");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if ([".ts", ".astro", ".md", ".css"].includes(extname(entry.name))) yield path;
  }
}

const chars = new Set();
for (let c = 0x20; c < 0x7f; c++) chars.add(String.fromCharCode(c));
for (const c of "·…–—‘’“”→←↑↓×•✓%") chars.add(c);
for await (const file of walk(join(root, "src"))) {
  for (const c of await readFile(file, "utf8")) if (c.codePointAt(0) >= 0x20) chars.add(c);
}

const font = await subsetFont(await readFile(source), [...chars].join(""), {
  targetFormat: "woff2",
  preserveNameIds: [0, 1, 2, 3, 4, 5, 6],
});
await mkdir(join(root, "public/fonts"), { recursive: true });
await writeFile(target, font);
console.log(`subset-font: ${chars.size} chars → ${(font.length / 1024).toFixed(0)}KB ${target.slice(root.length)}`);
