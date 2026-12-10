import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url);
const run=path=>execFileSync(process.execPath,[fileURLToPath(new URL(path,root))],{stdio:'inherit'});
for(const name of (await readdir(new URL('test/',root))).filter(n=>n.endsWith('.mjs')).sort())run('test/'+name);
run('scripts/build-pwa.mjs');
const dist=new URL('dist/',root);
const manifest=JSON.parse(await readFile(new URL('manifest.webmanifest',dist),'utf8'));
const html=await readFile(new URL('index.html',dist),'utf8');
if(manifest.display!=='standalone'||!html.includes('rel="manifest"')||!html.includes('serviceWorker.register("./sw.js")'))throw Error('Missing PWA registration or metadata');
for(const [name,n] of [['icon-192.png',192],['icon-512.png',512],['apple-touch-icon.png',180]]){
 const data=await readFile(new URL(name,dist));
 if(!data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||data.readUInt32BE(16)!==n||data.readUInt32BE(20)!==n)throw Error('Invalid icon '+name);
}
console.log('Release tests and static PWA asset checks passed. Browser installation still requires device testing.');
