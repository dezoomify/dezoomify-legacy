import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const dist = new URL("dist/", root);
const assets = [
  "404.html",
  "browser-init.js",
  "cover.png",
  "dezoomers",
  "error.svg",
  "favicon.png",
  "icon.svg",
  "index.html",
  "style.css",
  "zoommanager.js",
];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const asset of assets) {
  cpSync(fileURLToPath(new URL(asset, root)), fileURLToPath(new URL(asset, dist)), { recursive: true });
}
const routes = { version: 1, include: ["/proxy"], exclude: [] };
writeFileSync(new URL("_routes.json", dist), JSON.stringify(routes) + "\n");
