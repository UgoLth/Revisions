import fs from 'node:fs';
import crypto from 'node:crypto';
const root=new URL('../dist/',import.meta.url);
function walk(dir,base=''){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(new URL(`${f.name}/`,dir),`${base}${f.name}/`):[`${base}${f.name}`]);}
const files=walk(root).filter(f=>f!=='sw.js');
const hash=crypto.createHash('sha256');for(const f of files){hash.update(f);hash.update(fs.readFileSync(new URL(f,root)));}
const version=`aot5121-${hash.digest('hex').slice(0,12)}`;
fs.writeFileSync(new URL('sw.js',root),`const CACHE=${JSON.stringify(version)};const FILES=${JSON.stringify(['/',...files.map(f=>'/'+f)])};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('aot5121-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;if(!FILES.includes(url.pathname)&&event.request.mode!=='navigate')return;event.respondWith(caches.open(CACHE).then(async cache=>{const cached=await cache.match(event.request.mode==='navigate'?'/':url.pathname);return cached||fetch(event.request)}))});`);
console.log(`Offline cache ready: ${files.length} files (${version}).`);
