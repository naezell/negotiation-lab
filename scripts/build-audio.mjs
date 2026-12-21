import {readFile,mkdir,writeFile,rm} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url),html=await readFile(new URL('index.html',root),'utf8');
const match=html.match(/const audioLessons=(\[[^\n]+\]);\n/);if(!match)throw Error('Missing catalog');
const lessons=JSON.parse(match[1]);if(lessons.length!==91)throw Error('Unexpected lesson count');
const model=process.env.KOKORO_MODEL,voices=process.env.KOKORO_VOICES;if(!model||!voices)throw Error('Set KOKORO_MODEL and KOKORO_VOICES to the verified local assets.');
const only=process.env.AUDIO_TEST_LESSONS?.split(',').filter(Boolean);if(only?.some(id=>!lessons.some(l=>l.id===id)))throw Error('Unknown test lesson');
const chosen=only?lessons.filter(l=>only.includes(l.id)):lessons;
const dir=new URL(only?'dist/audio-test/':'dist/audio/',root);await mkdir(dir,{recursive:true});
const temp=mkdtempSync(join(tmpdir(),'negotiation-audio-'));const index=[];
try {
 const input=join(temp,'lessons.json');await writeFile(input,JSON.stringify(chosen));
 execFileSync(process.env.KOKORO_PYTHON||'python3',[fileURLToPath(new URL('scripts/render-kokoro.py',root)),'--model',resolve(model),'--voices',resolve(voices),'--lessons',input,'--out',fileURLToPath(dir),'--threads',process.env.KOKORO_THREADS||'2'],{stdio:'inherit'});
 for(const l of chosen){
  const target=fileURLToPath(new URL(l.id+'.mp3',dir));
  const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','format=duration,size:stream=codec_name,sample_rate,channels,bit_rate','-of','json',target],{encoding:'utf8'}));
  const seconds=Number(probe.format.duration);if(seconds<15||seconds>480||Number(probe.format.size)>3000000||probe.streams[0].codec_name!=='mp3'||probe.streams[0].sample_rate!=='22050'||probe.streams[0].channels!==1||Number(probe.streams[0].bit_rate)!==48000)throw Error('Invalid generated audio '+l.id);
  execFileSync('ffmpeg',['-v','error','-xerror','-i',target,'-f','null','-'],{stdio:'ignore'});
  const family=['teen','spouse'].includes(l.track),parts=l.segments||[{role:'narrator',text:l.script}];
  index.push({id:l.id,title:l.title,track:l.track,kind:l.kind||'lesson',seconds:Math.round(seconds),bytes:Number(probe.format.size),voices:[...new Set(['narrator',...parts.map(p=>p.role)])],narrator:family?'af_heart':'am_michael'});
 }
 if(!only){const pathMatch=html.match(/const audioPaths=(\[[^\n]+\]);\n/);if(!pathMatch)throw Error('Missing pathways');const paths=JSON.parse(pathMatch[1]).map(p=>({...p,seconds:p.ids.reduce((n,id)=>{const row=index.find(x=>x.id===id);if(!row)throw Error('Missing pathway audio '+id);return n+row.seconds;},0)}));await writeFile(new URL('catalog.json',dir),JSON.stringify({engine:'kokoro-onnx',voiceRevision:'kokoro-v1',lessons:index,paths},null,2));for(const p of paths)console.log('Path: '+p.title+' — '+Math.round(p.seconds/60)+' minutes');}
 console.log('Generated '+index.length+' MP3 lessons, '+Math.round(index.reduce((n,x)=>n+x.seconds,0)/60)+' unique minutes, '+Math.round(index.reduce((n,x)=>n+x.bytes,0)/1000000)+' MB.');
} finally {await rm(temp,{recursive:true,force:true});}
