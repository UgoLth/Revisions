import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { getBasePath } from './base-path.mjs';

const root = new URL('../dist/', import.meta.url);
const base = getBasePath(process.env.BASE_PATH);
const origin = 'https://example.test';
const file = path => new URL(path, root);
const index = fs.readFileSync(file('index.html'), 'utf8');
const references = [...index.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
assert.ok(references.length >= 4, 'Les ressources de la page doivent être présentes.');
for (const ref of references) {
  assert.ok(ref.startsWith(base), `Ressource hors du chemin ${base} : ${ref}`);
  assert.ok(fs.existsSync(file(ref.slice(base.length))), `Fichier manquant : ${ref}`);
}
const manifest = JSON.parse(fs.readFileSync(file('manifest.webmanifest'), 'utf8'));
for (const path of [manifest.start_url, manifest.scope]) {
  assert.equal(new URL(path, `${origin}${base}manifest.webmanifest`).pathname, base);
}
for (const icon of manifest.icons) {
  const url = new URL(icon.src, `${origin}${base}manifest.webmanifest`);
  assert.ok(url.pathname.startsWith(base));
  assert.ok(fs.existsSync(file(url.pathname.slice(base.length))));
}
const listeners = {};
const self = { location: { origin }, addEventListener: (event, fn) => { listeners[event] = fn; } };
const worker = fs.readFileSync(file('sw.js'), 'utf8');
const meta = vm.runInNewContext(`${worker}\n;({BASE, FILES, PREFIX, CACHE})`, { self });
assert.equal(meta.BASE, base);
for (const name of ['chapters','chapter-1','chapter-2','chapter-3','chapter-4','chapter-5','transversal','cases']) {
  assert.ok(meta.FILES.includes(`${base}data/${name}.json`), `Banque absente du cache : ${name}`);
}
for (const ref of meta.FILES) {
  assert.ok(ref.startsWith(base), `Chemin du cache incorrect : ${ref}`);
  assert.ok(fs.existsSync(file(ref === base ? 'index.html' : ref.slice(base.length))));
}
// Test real worker event handlers with a simulated Cache API, not a browser.
const cached = new Map(meta.FILES.map(url => [url, { cached: url }]));
const deleted = [];
const caches = {
  open: async () => ({ match: async path => cached.get(path), put: async (path,response) => { cached.set(path,response); } }),
  keys: async () => [meta.CACHE, `${meta.PREFIX}old`, 'another-application'],
  delete: async key => { deleted.push(key); return true; }
};
self.clients = { claim: async () => {} };
const network = { available: false };
const fetchMock = async () => {
  if (!network.available) throw Error('Hors connexion');
  return { ok: true, fresh: true, clone: () => ({ cached: base, version: 'fresh' }) };
};
vm.runInNewContext(worker, { self, caches, fetch: fetchMock, URL });
for (const [pathname, mode, expected] of [[`${base}data/chapter-1.json`, 'cors', `${base}data/chapter-1.json`], [base, 'navigate', base]]) {
  let response;
  listeners.fetch({ request: { url: `${origin}${pathname}`, method: 'GET', mode }, respondWith: promise => { response = promise; } });
  assert.equal((await response)?.cached, expected, 'Le hors connexion doit servir les bonnes ressources.');
}
network.available = true;
let freshPage;
listeners.fetch({ request: { url: `${origin}${base}`, method: 'GET', mode: 'navigate' }, respondWith: promise => { freshPage = promise; } });
assert.equal((await freshPage).fresh, true, 'La navigation en ligne doit récupérer la dernière interface.');
network.available = false;
let offlinePage;
listeners.fetch({ request: { url: `${origin}${base}`, method: 'GET', mode: 'navigate' }, respondWith: promise => { offlinePage = promise; } });
assert.equal((await offlinePage).version, 'fresh', 'La dernière interface doit rester disponible hors connexion.');
let activation;
listeners.activate({ waitUntil: promise => { activation = promise; } });
await activation;
assert.deepEqual(deleted, [`${meta.PREFIX}old`], 'Le cache d’une autre application doit être conservé.');
console.log(`Paquet statique vérifié pour ${base} : chemins, manifeste, banques, hors connexion et isolation du cache.`);
