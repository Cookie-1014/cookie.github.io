const bucket='SkyGarden-res-v1',base=new URL('./',self.location.href),home=base.href
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(home)||r.headers.has('Range'))return
 const leaf=r.url.slice(home.length).split('?')[0]
 if(!/^[a-f0-9]{12}\.(bin|js)$/.test(leaf)||r.cache==='reload')return
 e.respondWith((async()=>{
  const cache=await caches.open(bucket).catch(()=>null)
  if(!cache)return fetch(r)
  const hit=await cache.match(r).catch(()=>null)
  if(hit)return hit
  const ans=await fetch(r)
  if(ans.ok){
   const copy=ans.clone()
   const job=(async()=>{
    const a=await copy.clone().arrayBuffer()
    const h=new Uint8Array(await crypto.subtle.digest('SHA-256',a))
    if(Array.from(h.slice(0,6),v=>v.toString(16).padStart(2,'0')).join('')===leaf.slice(0,12))await cache.put(r,copy)
   })()
   e.waitUntil(job.catch(()=>{}))
  }
  return ans
 })())
})
