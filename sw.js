const C='rafeeq-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const q=e.request;
  // الصوت بيتخزن من داخل التطبيق
  if(q.method!='GET'||q.headers.has('range')||q.url.endsWith('.mp3'))return;
  const save=r=>{if(r.ok||r.type=='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r};
  e.respondWith(q.mode=='navigate'
    ?fetch(q).then(save).catch(()=>caches.match(q).then(r=>r||caches.match('index.html')))
    :caches.match(q).then(r=>r||fetch(q).then(save)));
});
