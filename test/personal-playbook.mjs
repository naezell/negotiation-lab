import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const playbookKinds=","function mountPlaybook("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const fail=f=>{try{f();return false}catch{return true}};check('seven starter moves',starterMoves.length===7);const raw={kind:'Label',title:'Concern',phrase:'It sounds like timing matters.',context:'Schedule'};const a=playbookSave([],raw,null);check('saved entry',a.length===1&&a[0].title==='Concern');const b=playbookSave(a,{...raw,title:'Updated'},a[0].id);check('edit preserves ID',b[0].id===a[0].id&&b[0].title==='Updated'&&a[0].title==='Concern');check('search context',playbookFilter(a,'All','schedule').length===1);check('filter by technique',playbookFilter(a,'Mirror','').length===0);check('blank response blocked',fail(()=>playbookSave([],{...raw,phrase:' '},null)));check('invalid technique blocked',fail(()=>playbookEntry({...raw,kind:'Unknown'})));check('unknown edit blocked',fail(()=>playbookSave([],raw,'missing')));check('limit enforced',fail(()=>playbookSave(Array.from({length:60},(_,i)=>({id:String(i)})),raw,null)));return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' playbook checks passed.');
