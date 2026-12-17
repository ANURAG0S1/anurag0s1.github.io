// Runs after `vite build` and `vite build --ssr`. It renders the page to HTML,
// puts it inside #root, inlines the stylesheet and preloads the main font, so
// the first paint needs only the HTML file.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const htmlPath = path.join(dist, "index.html");

let html = fs.readFileSync(htmlPath, "utf8");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const appHtml = render();
if (!appHtml || !appHtml.includes("<h1")) throw new Error("Prerender produced no page content");
if (!html.includes('<div id="root"></div>')) throw new Error("Empty #root not found in dist/index.html");
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

// Inline the stylesheet so it doesn't block the first paint as a second request.
const cssLink = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error("Stylesheet link not found");
const cssFile = path.join(dist, cssLink[1]);
const css = fs.readFileSync(cssFile, "utf8");
html = html.replace(cssLink[0], () => `<style>${css}</style>`);
fs.rmSync(cssFile);

// Preload the Latin Geist font that the hero headline uses.
const font = fs.readdirSync(path.join(dist, "assets")).find((f) => /^geist-latin-wght-normal-.*\.woff2$/.test(f));
if (!font) throw new Error("Geist Latin font not found in dist/assets");
html = html.replace(
  "<style>",
  () => `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    <style>`,
);

fs.writeFileSync(htmlPath, html);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${(appHtml.length / 1024).toFixed(1)} KiB of HTML, inlined ${(css.length / 1024).toFixed(1)} KiB of CSS, preloaded ${font}`);
