// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Static site for GitHub Pages: `astro build` writes plain HTML/CSS/JS to dist/.
export default defineConfig({
  site: "https://seunghwanly.github.io",
  vite: {
    plugins: [tailwindcss()],
  },
});
