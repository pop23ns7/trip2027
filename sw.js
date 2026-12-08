// 離線啟動：網頁本身存在手機；共用資料由 app.js 另外同步
const V='hkd27-v2-13';
const CORE=['./','index.html','app.js?v=13','data.enc.js?v=13','manifest.webmanifest','icon-192.png','icon-512.png','img/s11.jpg','img/s13.jpg','img/s14.jpg','img/s15.jpg','img/s17.jpg','img/s20.jpg','img/s21.jpg','img/s31.jpg','img/s32.jpg','img/s33.jpg','img/s41.jpg','img/s42.jpg','img/s50.jpg','img/s70.jpg','img/s71.jpg','img/s77.jpg','img/s81.jpg','img/s82.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // Google API 不快取
  // 先用網路拿最新版，失敗再用手機裡的版本
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
