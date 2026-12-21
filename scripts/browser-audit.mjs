import {spawn} from 'node:child_process';import {mkdtemp,rm} from 'node:fs/promises';import {tmpdir} from 'node:os';import {join} from 'node:path';
const dir=await mkdtemp(join(tmpdir(),'neg-lab-browser-'));const chrome=spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--remote-debugging-port=9222','--user-data-dir='+dir,'about:blank'],{stdio:'ignore'});const wait=ms=>new Promise(r=>setTimeout(r,ms));let ws;try{
let tab;for(let i=0;i<50&&!tab;i++){try{tab=(await (await fetch('http://127.0.0.1:9222/json/list')).json()).find(x=>x.type==='page');}catch{}if(!tab)await wait(200);}if(!tab)throw Error('Chrome unavailable');
ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});let id=0;const pending=new Map(),errors=[];ws.onmessage=e=>{const x=JSON.parse(e.data);if(x.id){const p=pending.get(x.id);pending.delete(x.id);if(p)x.error?p.reject(Error(x.error.message)):p.resolve(x.result);}if(x.method==='Runtime.exceptionThrown')errors.push(x.params.exceptionDetails.text);};
const c=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params}));});const ev=async expression=>{const r=await c('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
await c('Runtime.enable');await c('Page.enable');await c('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:3,mobile:true});await c('Page.navigate',{url:'http://127.0.0.1:8765/'});for(let i=0;i<60;i++){if(await ev('!!document.querySelector(".mobile-workspaces")'))break;await wait(100);}
let n=0;const check=async (label,expression)=>{if(!await ev(expression))throw Error(label);n++;};
await check('seven workspaces','document.querySelectorAll(".mobile-workspaces button").length===7');await check('mobile tap targets','[...document.querySelectorAll(".mobile-workspaces button")].every(b=>b.getBoundingClientRect().height>=44)');await check('mobile no horizontal page overflow','document.documentElement.scrollWidth<=document.documentElement.clientWidth+2');
const click=async text=>ev('(()=>{const b=[...document.querySelectorAll("button")].find(x=>x.textContent.trim()==='+JSON.stringify(text)+');if(!b)throw Error("Missing button");b.click();return true})()');
await click('Family & dialogue');await check('communication shown','[...document.querySelectorAll("details")].some(x=>!x.hidden&&x.querySelector("summary")?.textContent.startsWith("Communication academy"))');
await ev('(()=>{const x=document.querySelector("[aria-label=\\"Search negotiation tools\\"]");x.value="encrypted backup";x.dispatchEvent(new Event("input"));return true})()');await check('cross-workspace search','[...document.querySelectorAll("details")].some(x=>!x.hidden&&x.querySelector("summary")?.textContent.startsWith("Privacy, encrypted"))');
await click('Daily practice & learn');await check('mastery panel available','[...document.querySelectorAll("details")].some(x=>!x.hidden&&x.querySelector("summary")?.textContent.startsWith("Personal mastery"))');

await check('today dashboard visible','!!document.querySelector(".today-training")');
await click('Prepare commute audio');await check('dashboard opens audio','[...document.querySelectorAll("details")].some(x=>!x.hidden&&x.open&&x.querySelector("summary")?.textContent.startsWith("Audio Academy —"))');
await ev('(()=>{const p=document.querySelector("[aria-label=\\"Audio lesson\\"]");p.value="lesson-01";return true})()');await click('Select one lesson');await click('Download and prepare selected audio');
for(let i=0;i<150;i++){if(await ev('(()=>{const a=document.querySelector("[aria-label=\\"Passive audio player\\"]");return !!a?.src&&Number.isFinite(a.duration)&&a.duration>15})()'))break;await wait(100);}
await check('real MP3 decoded online','(()=>{const a=document.querySelector("[aria-label=\\"Passive audio player\\"]");return a?.duration>15&&!a.error})()');
for(let i=0;i<100;i++){if(await ev('!!navigator.serviceWorker?.controller'))break;await wait(100);}
await check('service worker active','!!navigator.serviceWorker?.controller');
await c('Network.enable');await c('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
// A previous blob can still report its old duration until the asynchronous replacement begins.
// Require a fresh source and loaded metadata, then repeat from a clean offline reload.
const previousSource=await ev('document.querySelector("[aria-label=\\"Passive audio player\\"]").src');
await click('Prepare from downloaded audio only');
const readyFor=old=>'(()=>{const a=document.querySelector("[aria-label=\\"Passive audio player\\"]");return !!a&&a.src.startsWith("blob:")&&a.src!=='+JSON.stringify(old)+'&&a.readyState>=1&&Number.isFinite(a.duration)&&a.duration>15&&!a.error})()';
for(let i=0;i<150;i++){if(await ev(readyFor(previousSource)))break;await wait(100);}
await check('fresh cache-only audio decodes offline',readyFor(previousSource));
await c('Page.reload');for(let i=0;i<100;i++){if(await ev('!!document.querySelector(".today-training")'))break;await wait(100);}await check('offline app reload','!!document.querySelector(".today-training")');
await click('Prepare commute audio');await ev('(()=>{document.querySelector("[aria-label=\\"Audio lesson\\"]").value="lesson-01";return true})()');await click('Select one lesson');await click('Prepare from downloaded audio only');
for(let i=0;i<150;i++){if(await ev(readyFor("")))break;await wait(100);}
await check('cached audio decodes after offline reload',readyFor(""));
const play=await c('Runtime.evaluate',{expression:'document.querySelector("[aria-label=\\"Passive audio player\\"]").play().then(()=>true)',awaitPromise:true,returnByValue:true,userGesture:true});if(play.exceptionDetails||play.result.value!==true)throw Error('Offline audio playback did not start');
for(let i=0;i<50;i++){if(await ev('document.querySelector("[aria-label=\\"Passive audio player\\"]").currentTime>0.2'))break;await wait(100);}
await check('actual offline playback advances','document.querySelector("[aria-label=\\"Passive audio player\\"]").currentTime>0.2');await ev('document.querySelector("[aria-label=\\"Passive audio player\\"]").pause();true');
await c('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});

await c('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});await check('desktop no overflow','document.documentElement.scrollWidth<=document.documentElement.clientWidth+2');if(errors.length)throw Error('Uncaught browser errors: '+errors.join('; '));console.log(n+' Chromium viewport and navigation checks passed.');
}finally{ws?.close();chrome.kill();await wait(200);await rm(dir,{recursive:true,force:true}).catch(()=>{});}
