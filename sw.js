/* RWANDA Lang moved into SpeakWorld (RYU 2026-11-29). This worker replaces the old one on phones and installed apps:
   it deletes the old app's saved files (app shell caches + the "rw-audio" clip store), sends any open window to
   SpeakWorld in 르완다어, then removes itself, so the old address only shows the short "옮겼어요" page. */
const U="https://speakworld.pages.dev/#rw/";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil((async()=>{
  try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(_){}
  try{await new Promise(r=>{const q=indexedDB.deleteDatabase("rw-audio");q.onsuccess=q.onerror=q.onblocked=()=>r()})}catch(_){}
  try{await self.clients.claim();const cs=await self.clients.matchAll({type:"window"});await Promise.all(cs.map(c=>c.navigate(U).catch(()=>{})))}catch(_){}
  try{await self.registration.unregister()}catch(_){}
})())});
/* no fetch handler: every request goes to the network (the new index.html sends people on) */
