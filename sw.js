// Ambil dari internet dulu (agar update langsung terpakai); kalau offline pakai salinan tersimpan.
var CACHE='rekons-v2';
var AWAL=[
 "./",
 "index.html",
 "penjualan.html",
 "uangmasuk.html",
 "manifest.webmanifest",
 "icon-192.png",
 "icon-512.png",
 "https://cdn.jsdelivr.net",
 "https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/css/all.min.css",
 "https://cdn.jsdelivr.net/npm/dexie@3.2.4/dist/dexie.min.js",
 "https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js",
 "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",
 "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"
];
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return Promise.allSettled(AWAL.map(function(u){return c.add(u)}))}));
});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||!/^https?:/.test(r.url))return;
  e.respondWith(fetch(r).then(function(res){
    if(res.ok||res.type==='opaque'){var salin=res.clone();e.waitUntil(caches.open(CACHE).then(function(c){return c.put(r,salin)}))}
    return res;
  }).catch(function(){return caches.match(r).then(function(c){return c||Response.error()})}));
});
