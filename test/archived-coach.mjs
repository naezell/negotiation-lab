import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const archiveTopics=","function mountArchivedCoach("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const f=(kind,turn=1)=>({kind,turn,alternative:'Ask for evidence'});const review=(findings,rows=[{action:'message'}])=>({title:'Case',findings,rows});check('empty honest',archivedCoaching([]).focus===null);const a=review([f('Authority'),f('Authority',2)]);check('duplicates within one review not recurrence',archivedCoaching([a]).topics[0].count===1&&archivedCoaching([a]).focus===null);const b=review([f('Authority'),f('Composure')],[{action:'legacy'}]);const r=archivedCoaching([a,b]);check('recurring across distinct reviews',r.focus.kind==='Authority'&&r.focus.count===2);check('legacy count',r.legacy===1&&r.observations===2);check('single finding not called recurring',r.topics.find(x=>x.kind==='Composure').recurring===false);check('unknown findings ignored',archivedCoaching([review([f('Unknown')])]).topics.length===0);check('bounded sample',archivedCoaching(Array.from({length:12},()=>a)).sample===10);check('example provenance',r.focus.example.turn===1&&r.focus.example.title==='Case');return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' archived coaching checks passed.');
