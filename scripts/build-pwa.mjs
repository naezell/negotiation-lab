import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {deflateSync} from 'node:zlib';
const root=new URL('../',import.meta.url),dist=new URL('dist/',root);
await mkdir(dist,{recursive:true});
for(const name of ['index.html','manifest.webmanifest','sw.js'])await copyFile(new URL(name,root),new URL(name,dist));
// Generate deterministic opaque PNG icons without dependencies or image APIs.
const crc32=b=>{let c=0xffffffff;for(const x of b){c^=x;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
function chunk(type,data){const name=Buffer.from(type),len=Buffer.alloc(4),crc=Buffer.alloc(4);len.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([name,data])));return Buffer.concat([len,name,data,crc]);}
function icon(n){const raw=Buffer.alloc(n*(n*3+1));for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n;const gold=(v>.27&&v<.73)&&((u>.29&&u<.35)||(u>.65&&u<.71)||Math.abs(u-(.32+(v-.27)*.36/.46))<.035);const line=v>.76&&v<.78&&u>.29&&u<.71;const color=gold||line?[229,184,121]:[12,19,27];const i=y*(n*3+1)+1+x*3;raw[i]=color[0];raw[i+1]=color[1];raw[i+2]=color[2];}const ih=Buffer.alloc(13);ih.writeUInt32BE(n,0);ih.writeUInt32BE(n,4);ih[8]=8;ih[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
for(const [name,n] of [['icon-192.png',192],['icon-512.png',512],['apple-touch-icon.png',180]])await writeFile(new URL(name,dist),icon(n));
console.log('Static PWA built in dist/; publish only that directory.');
