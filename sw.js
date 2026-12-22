const CACHE='jannes-fabelwelt-mobile-v2';
const PRECACHE=["./", "./00-color.jpg", "./00-line.png", "./01-color.jpg", "./01-line.png", "./02-color.jpg", "./02-line.png", "./03-color.jpg", "./03-line.png", "./04-color.jpg", "./04-line.png", "./05-color.jpg", "./05-line.png", "./06-color.jpg", "./06-line.png", "./07-color.jpg", "./07-line.png", "./08-color.jpg", "./08-line.png", "./09-color.jpg", "./09-line.png", "./10-color.jpg", "./10-line.png", "./11-color.jpg", "./11-line.png", "./12-color.jpg", "./12-line.png", "./13-color.jpg", "./13-line.png", "./14-color.jpg", "./14-line.png", "./15-color.jpg", "./15-line.png", "./16-color.jpg", "./16-line.png", "./17-color.jpg", "./17-line.png", "./18-color.jpg", "./18-line.png", "./19-color.jpg", "./19-line.png", "./20-color.jpg", "./20-line.png", "./21-color.jpg", "./21-line.png", "./22-color.jpg", "./22-line.png", "./23-color.jpg", "./23-line.png", "./24-color.jpg", "./24-line.png", "./25-color.jpg", "./25-line.png", "./26-color.jpg", "./26-line.png", "./27-color.jpg", "./27-line.png", "./28-color.jpg", "./28-line.png", "./29-color.jpg", "./29-line.png", "./30-color.jpg", "./30-line.png", "./31-color.jpg", "./31-line.png", "./32-color.jpg", "./32-line.png", "./33-color.jpg", "./33-line.png", "./34-color.jpg", "./34-line.png", "./35-color.jpg", "./35-line.png", "./36-color.jpg", "./36-line.png", "./37-color.jpg", "./37-line.png", "./38-color.jpg", "./38-line.png", "./FONT-LICENSES.txt", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./index.html", "./jost.ttf", "./manifest.webmanifest", "./playfair.ttf"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await Promise.all(PRECACHE.map(async path=>{
  const request=new Request(path,{cache:'reload',credentials:'same-origin'});
  const response=await fetch(request);
  if(!response.ok||response.redirected)throw new Error('Offline asset unavailable');
  const contentType=response.headers.get('content-type')||'';
  if(/\.(png|jpg|ttf)$/.test(path)&&!/^image\/|^font\/|^application\//i.test(contentType))throw new Error('Wrong content type');
  await cache.put(request,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('jannes-fabelwelt-mobile-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 const url=new URL(event.request.url);
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request).catch(async()=>await caches.match('./index.html')||Response.error()));return;
 }
 if(/\.(png|jpg|ttf|webmanifest)$/.test(url.pathname)){
  event.respondWith(caches.match(event.request).then(async cached=>{
   if(cached)return cached;
   const response=await fetch(event.request);
   if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,copy)))}
   return response;
  }));
 }
});
