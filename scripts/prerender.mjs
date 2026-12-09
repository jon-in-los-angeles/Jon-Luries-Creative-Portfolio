// Runs after `vite build`: renders the page to HTML so the content is in the
// file the server sends, instead of appearing only after the JavaScript runs.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist/public");
const ssrDir = path.resolve("dist/ssr");
const { render } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const emptyRoot = '<div id="root"></div>';
if (!template.includes(emptyRoot)) {
  throw new Error(`index.html has no ${emptyRoot} to render into`);
}
const page = (url) =>
  template.replace(emptyRoot, `<div id="root">${render(url)}</div>`);

fs.writeFileSync(path.join(dist, "index.html"), page("/"));

const notFound = page("/404")
  .replace(/<title>[^<]*<\/title>/, "<title>Page not found - Jon Lurie</title>")
  .replace(/\s*<link rel="canonical"[^>]*>/, "")
  .replace("</head>", '  <meta name="robots" content="noindex" />\n  </head>');
fs.writeFileSync(path.join(dist, "404.html"), notFound);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log("prerendered index.html and 404.html");
