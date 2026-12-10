import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const meetingFields=","function mountMeetingDesk("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const fail=f=>{try{f();return false}catch{return true}};const raw={title:'Renewal',goal:'Reliable service',hypotheses:'Possible renewal pressure'};check('missing title',fail(()=>meetingPlan({goal:'x'})));const p=meetingPlan(raw);check('missing fields explicit',!p.complete&&p.missing.length===8);check('separates hypotheses',meetingBrief(p).includes('hypotheses only')&&meetingBrief(p).includes('Not yet established'));check('alternative reminder',p.prompts.some(x=>x.includes('alternative')));const all=Object.fromEntries(meetingFields.map(([k])=>[k,'defined']));check('all fields filled',meetingPlan(all).complete);const a=meetingSave([],raw,null),b=meetingSave(a.records,{...raw,goal:'New goal'},a.record.id);check('edit preserves id',b.records.length===1&&b.record.id===a.record.id&&b.record.fields.goal==='New goal');check('original untouched',a.record.fields.goal==='Reliable service');check('unknown edit blocked',fail(()=>meetingSave([],raw,'missing')));check('record limit',fail(()=>meetingSave(Array.from({length:20},(_,i)=>({id:String(i)})),raw,null)));return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' meeting desk checks passed.');
