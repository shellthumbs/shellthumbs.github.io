import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const indexHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

const routes = ["formats", "downloads", "pricing", "privacy", "terms"];

for (const route of routes) {
  const routeDir = path.join(distDir, route);
  fs.mkdirSync(routeDir, { recursive: true });
  const routeHtml = indexHtml.replace(
    '<link rel="canonical" href="https://shellthumbs.github.io/" />',
    `<link rel="canonical" href="https://shellthumbs.github.io/${route}" />`
  );
  fs.writeFileSync(path.join(routeDir, "index.html"), routeHtml, "utf-8");
}

console.log(`[copy-routes] Generated static entrypoints for: ${routes.join(", ")}`);
