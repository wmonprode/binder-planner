// Binder Planner offline support (version 40). Pages come from the network first, so updates arrive straight away; the saved copy is used only offline or when the connection is very slow.
const CACHE='binder-planner-40';
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-64.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('binder-planner-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(r,res)=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/version.json'))return;
 // An address with a version in it (fb.js?v=40) always holds the same file, so the saved copy is as good as a new one
 if(u.searchParams.has('v')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>keep(r,res))));return}
 const net=fetch(r,{cache:'no-cache'}).then(res=>keep(r,res)),saved=()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):null));
 // Opening the app on a bad connection: after 4 seconds the saved copy opens. The new one still comes in behind it, for next time
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(new Promise(done=>{const t=r.mode==='navigate'?setTimeout(()=>saved().then(m=>m&&done(m)),4000):0;
  net.then(res=>{clearTimeout(t);done(res)},()=>{clearTimeout(t);saved().then(m=>done(m||Response.error()))})}))});
