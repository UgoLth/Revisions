import fs from 'node:fs';
import crypto from 'node:crypto';
import { getBasePath } from './base-path.mjs';
const base = getBasePath(process.env.BASE_PATH);
const prefix = `aot5121-v2-${crypto.createHash('sha256').update(base).digest('hex').slice(0,8)}-`;
const root=new URL('../dist/',import.meta.url);
function walk(dir,base=''){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(new URL(`${f.name}/`,dir),`${base}${f.name}/`):[`${base}${f.name}`]);}
const files=walk(root).filter(f=>f!=='sw.js');
const hash=crypto.createHash('sha256');for(const f of files){hash.update(f);hash.update(fs.readFileSync(new URL(f,root)));}
const version=`${prefix}${hash.digest('hex').slice(0,12)}`;
fs.writeFileSync(new URL('sw.js',root),`const BASE=${JSON.stringify(base)};const PREFIX=${JSON.stringify(prefix)};const CACHE=${JSON.stringify(version)};const FILES=${JSON.stringify([base,...files.map(f=>base+f)])};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(BASE))return;if(!FILES.includes(url.pathname)&&event.request.mode!=='navigate')return;event.respondWith(caches.open(CACHE).then(async cache=>{if(event.request.mode==='navigate'){try{const response=await fetch(event.request);if(response.ok){await cache.put(BASE,response.clone());return response}}catch{}const cached=await cache.match(BASE);return cached||fetch(event.request)}const cached=await cache.match(url.pathname);return cached||fetch(event.request)}))});`);
console.log(`Offline cache ready: ${files.length} files (${version}).`);
