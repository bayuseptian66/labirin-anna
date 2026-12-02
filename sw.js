const C='labirin-anna-v1';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "ambil_boneka.mp3", "anna_senang.mp3", "bintang.mp3", "elsa_senang.mp3", "menang_level.mp3", "mulai_level.mp3", "musik_labirin.mp3", "sampai_gerbang.mp3"];
const CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>c.add(new Request(CDN,{mode:'no-cors'})).catch(()=>{}))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const html=e.request.mode==='navigate'||e.request.url.endsWith('.html');
  if(html){e.respondWith(fetch(e.request,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})))});
