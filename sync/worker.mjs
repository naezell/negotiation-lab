// Optional single-user encrypted snapshot endpoint. Deploy only after configuring a private token and exact APP_ORIGIN.
const MAX=1400000;
function reply(body,status,origin){return new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store","Access-Control-Allow-Origin":origin,"Vary":"Origin","X-Content-Type-Options":"nosniff"}});}
function tokenEqual(a,b){if(typeof a!=="string"||typeof b!=="string"||!/^[a-f0-9]{64}$/i.test(a)||!/^[a-f0-9]{64}$/i.test(b))return false;let v=0;for(let i=0;i<64;i++)v|=a.charCodeAt(i)^b.charCodeAt(i);return v===0;}
function validBackup(raw){if(typeof raw!=="string"||raw.length>MAX)return false;try{const x=JSON.parse(raw);return x.kind==="negotiation-lab-encrypted"&&x.version===1&&x.kdf==="PBKDF2-SHA256"&&x.iterations===600000&&x.cipher==="AES-256-GCM"&&typeof x.salt==="string"&&x.salt.length===24&&typeof x.iv==="string"&&x.iv.length===16&&typeof x.data==="string"&&x.data.length>=24&&/^[A-Za-z0-9+/]*={0,2}$/.test(x.data);}catch{return false;}}
async function boundedBody(request){const reader=request.body?.getReader();if(!reader)throw Error("empty");let total=0;const parts=[];try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX+256){await reader.cancel();throw Error("too large");}parts.push(value);}}finally{reader.releaseLock();}const all=new Uint8Array(total);let offset=0;for(const p of parts){all.set(p,offset);offset+=p.length;}return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(all));}
export {tokenEqual,validBackup,boundedBody};
export default {async fetch(request,env){
 const origin=request.headers.get("Origin"),allowed=env.APP_ORIGIN;
 if(!allowed||origin!==allowed)return new Response("Forbidden",{status:403,headers:{"Cache-Control":"no-store"}});
 if(new URL(request.url).pathname!=="/snapshot")return reply({error:"not found"},404,origin);
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"GET, PUT, OPTIONS","Access-Control-Allow-Headers":"Authorization, Content-Type","Access-Control-Max-Age":"600","Vary":"Origin"}});
 if(!tokenEqual(request.headers.get("Authorization")?.replace(/^Bearer /,""),env.SYNC_TOKEN))return reply({error:"unauthorized"},401,origin);
 try{
 if(request.method==="GET"){const row=await env.DB.prepare("SELECT version, backup FROM snapshots WHERE id=1").first();if(!row)return reply({error:"database not initialized"},503,origin);return reply({version:row.version,backup:row.backup},200,origin);}
 if(request.method!=="PUT")return reply({error:"method"},405,origin);
 let data;try{data=await boundedBody(request);}catch{return reply({error:"invalid or oversized body"},400,origin);}
 if(!Number.isSafeInteger(data?.expectedVersion)||data.expectedVersion<0||data.expectedVersion>=Number.MAX_SAFE_INTEGER||!validBackup(data.backup))return reply({error:"invalid snapshot"},400,origin);
 const r=await env.DB.prepare("UPDATE snapshots SET version=version+1, backup=? WHERE id=1 AND version=?").bind(data.backup,data.expectedVersion).run();
 if(r.meta.changes!==1)return reply({error:"revision conflict"},409,origin);return reply({version:data.expectedVersion+1},200,origin);
 }catch{return reply({error:"storage unavailable or quota exceeded"},503,origin);}
}};
