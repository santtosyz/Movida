import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"));
const serviceWorker = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");

test("PWA manifesto descreve instalação em português", () => {
  assert.equal(manifest.name, "Moriva | Seu lar, no seu ritmo");
  assert.equal(manifest.lang, "pt-BR");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "/");
  assert.ok(manifest.icons.some((icon) => icon.src === "/icon.svg"));
});

test("service worker não armazena respostas privadas ou autenticadas", () => {
  assert.match(serviceWorker, /startsWith\('\/api\/'\)/);
  assert.match(serviceWorker, /startsWith\('\/auth\/'\)/);
  assert.match(serviceWorker, /request\.mode === 'navigate'/);
  assert.match(serviceWorker, /caches\.match\('\/offline\.html'\)/);
});
