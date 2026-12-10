// Cache the app shell only. Never store live research API responses.
const CACHE='negotiation-lab-shell-v043';
const PREFIX='negotiation-lab-shell-';
const ROOT=new URL('./',self.location.href);
const assets=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const item of assets){const url=new URL(item,ROOT);const response=await fetch(url,{cache:'reload'});if(!response.ok)throw Error('App asset unavailable: '+item);const type=response.headers.get('content-type')||'';if(item==='./'&&!type.includes('text/html'))throw Error('Invalid shell');if(item.endsWith('.png')&&!type.includes('image/png'))throw Error('Invalid icon');if(item.endsWith('.webmanifest')&&!/json|manifest/.test(type))throw Error('Invalid manifest');await cache.put(url,response);}})());
});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==ROOT.origin)return;
 const isHome=req.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL('index.html',ROOT).pathname);
 const isAsset=assets.slice(1).some(item=>url.href===new URL(item,ROOT).href);
 if(!isHome&&!isAsset)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE),key=isHome?ROOT:url;
  if(isHome){try{const response=await fetch(req);if(response.ok&&(response.headers.get('content-type')||'').includes('text/html')){await cache.put(key,response.clone());return response;}if(response.status>=500)return (await cache.match(key))||response;return response;}catch{const cached=await cache.match(key);return cached||new Response('Open Negotiation Lab online once to prepare offline use.',{status:503,headers:{'content-type':'text/plain; charset=utf-8'}});}}
  return (await cache.match(key))||fetch(req);
 })());
});
