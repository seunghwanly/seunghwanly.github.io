/**
 * Renders public/og.png (1200×630), the link preview image, from the same
 * pieces as the home hero: the name and role in Black Han Sans, the share
 * description in Pretendard, and the three glass illustrations.
 *
 * Text comes from `site` in src/lib/content.ts, so run this again after
 * changing the name, role or `metadata.shareDescription`:
 *   npm run og
 *
 * Needs Google Chrome and network access (fonts load from Google Fonts and
 * jsDelivr). Set CHROME_PATH if Chrome is not in the default macOS location.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { site } from "../src/lib/content.ts";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(projectRoot, "public/og.png");
const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const WIDTH = 1200;
const HEIGHT = 630;

const siteUrl = readFileSync(path.join(projectRoot, "astro.config.mjs"), "utf8").match(/site:\s*"([^"]+)"/)?.[1];
if (!siteUrl) {
  console.error("Could not read `site` from astro.config.mjs.");
  process.exit(1);
}

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const illustration = (name) => pathToFileURL(path.join(projectRoot, "public/illustrations", `${name}.svg`)).href;
const emphasisText = encodeURIComponent([...new Set([...site.name, ...site.role])].join(""));

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8" />
<link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" rel="stylesheet" />
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&display=block&text=${emphasisText}" rel="stylesheet" />
<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    position: relative;
    background:
      radial-gradient(520px 420px at 930px 330px, #e8f0fe 0%, rgba(232, 240, 254, 0) 70%),
      #ffffff;
    font-family: "Pretendard Variable", Pretendard, sans-serif;
    color: #191f28;
    -webkit-font-smoothing: antialiased;
  }
  .copy { position: absolute; left: 80px; top: 92px; width: 600px; }
  .name { margin: 0; font-family: "Black Han Sans", sans-serif; font-weight: 400; font-size: 148px; line-height: 152px; letter-spacing: -.01em; color: #191f28; }
  .role { margin: 10px 0 0; font-family: "Black Han Sans", sans-serif; font-weight: 400; font-size: 56px; line-height: 64px; color: #1b64da; }
  .lede { margin: 36px 0 0; font-size: 26px; line-height: 40px; font-weight: 500; color: #4e5968; word-break: keep-all; }
  .url { position: absolute; left: 80px; bottom: 56px; margin: 0; font-size: 22px; line-height: 28px; font-weight: 700; color: #1b64da; }
  .art img { position: absolute; width: 230px; height: 230px; filter: drop-shadow(0 22px 28px rgba(27, 100, 218, .2)); }
  .art img:nth-child(1) { left: 728px; top: 64px; rotate: -4deg; }
  .art img:nth-child(2) { left: 930px; top: 196px; width: 250px; height: 250px; rotate: 4deg; }
  .art img:nth-child(3) { left: 760px; top: 340px; rotate: -2deg; }
</style>
</head>
<body>
  <div class="copy">
    <h1 class="name">${escape(site.name)}</h1>
    <p class="role">${escape(site.role)}</p>
    <p class="lede">${escape(site.metadata.shareDescription)}</p>
  </div>
  <p class="url">${escape(new URL(siteUrl).host)}</p>
  <div class="art">
    <img alt="" src="${illustration("layers")}" />
    <img alt="" src="${illustration("smartphone")}" />
    <img alt="" src="${illustration("terminal")}" />
  </div>
</body>
</html>`;

const workDir = mkdtempSync(path.join(tmpdir(), "og-"));
try {
  const page = path.join(workDir, "og.html");
  writeFileSync(page, html);
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--allow-file-access-from-files",
      "--force-device-scale-factor=1",
      `--window-size=${WIDTH},${HEIGHT}`,
      "--virtual-time-budget=8000",
      `--screenshot=${output}`,
      pathToFileURL(page).href,
    ],
    { stdio: "ignore" },
  );
  console.log(`wrote ${path.relative(projectRoot, output)}`);
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
