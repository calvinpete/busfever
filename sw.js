// Bus Rush offline support: keeps the game, the 3D engine and the font after the first launch.
// Online, players always get the newest game. Offline, or after 3 seconds without an answer, they get the kept copy.
const PREFIX='bus-rush-',CACHE=PREFIX+'v2';
const CORE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png',
 './vendor/three-r128.min.js','./vendor/lilita-one-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'}))))
 .then(()=>self.skipWaiting()))});
// Other games can share this address, so only this game's old copies are removed.
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const scope=self.registration.scope,url=e.request.url.split(/[?#]/)[0].replace(/\/index\.html$/,'/');
 if(e.request.method!=='GET'||!url.startsWith(scope))return;
 const kept=caches.open(CACHE).then(c=>c.match(url));
 const newest=()=>fetch(url,{cache:'no-cache'}).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(url,res.clone())}return res});
 // Files in vendor/ never change: a new version gets a new name.
 if(url.startsWith(scope+'vendor/')){e.respondWith(kept.then(hit=>hit||newest()));return}
 const net=newest();e.waitUntil(net.catch(()=>{}));
 e.respondWith(kept.then(hit=>hit?Promise.race([net.then(res=>res.ok?res:hit,()=>hit),new Promise(r=>setTimeout(r,3000,hit))]):net))});
