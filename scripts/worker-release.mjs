// Existing Worker deployment adapter. Build at release time with the tested HTML,
// manifest, service worker, and icons; the audio release tag must equal the main commit.
export function createHandler({html,manifest,sw,icons,commit,lessonIds}){
 if(!/^[a-f0-9]{40}$/.test(commit)||!Array.isArray(lessonIds)||lessonIds.some(id=>!/^lesson-\d{2}$/.test(id)))throw Error("Invalid release configuration");
 const allowed=new Set([...lessonIds.map(id=>id+".mp3"),"catalog.json"]),base="https://github.com/naezell/negotiation-lab/releases/download/audio-"+commit+"/";
 const staticHeaders={"cache-control":"no-cache","x-content-type-options":"nosniff","referrer-policy":"no-referrer","x-frame-options":"DENY","x-negotiation-lab-commit":commit,"x-negotiation-lab-release":"v0.61"};
 return {async fetch(request){
  const path=new URL(request.url).pathname;if(!["GET","HEAD"].includes(request.method))return new Response("Method not allowed",{status:405,headers:{Allow:"GET, HEAD"}});
  if(path.startsWith("/audio/")){
   const name=path.slice(7);if(!allowed.has(name))return new Response("Not found",{status:404});
   // No browser headers, cookies, credentials, user data, or arbitrary URLs forwarded.
   const type=name.endsWith(".mp3")?"audio/mpeg":"application/json";
   try{const upstream=await fetch(base+name,{method:request.method,redirect:"follow",headers:{Accept:type}});if(!upstream.ok)return new Response("Audio unavailable",{status:502});const actual=upstream.headers.get("content-type")||"";if(/text\/html/i.test(actual))return new Response("Invalid media",{status:502});
    const headers={...staticHeaders,"content-type":type,"cache-control":"public, max-age=86400"};const len=upstream.headers.get("content-length");if(len&&/^\d+$/.test(len))headers["content-length"]=len;return new Response(request.method==="HEAD"?null:upstream.body,{headers});
   }catch{return new Response("Audio unavailable",{status:502});}
  }
  let body,type;if(path==="/"||path==="/index.html"){body=html;type="text/html; charset=utf-8"}else if(path==="/manifest.webmanifest"){body=manifest;type="application/manifest+json"}else if(path==="/sw.js"){body=sw;type="application/javascript; charset=utf-8"}else if(Object.hasOwn(icons,path)){body=Uint8Array.from(atob(icons[path]),c=>c.charCodeAt(0));type="image/png"}else return new Response("Not found",{status:404});
  return new Response(request.method==="HEAD"?null:body,{headers:{...staticHeaders,"content-type":type}});
 }};
}
