const prefix='deutsch-dima:'+self.registration.scope+':'
const cacheName=prefix+'v11'
const root=self.registration.scope
const assets=['index.html','app.js','lookup.js','style.css','course.js','extra.js','reading.js','tutor.js','sync.js','logic.js','berlin.svg','manifest.webmanifest','icon192.png','icon512.png'].map(file=>new URL(file,root).href)
self.addEventListener('install',event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.search=''
  const key=url.href===root?assets[0]:url.href
  if(!assets.includes(key))return
  event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(key))||fetch(event.request)))
})
