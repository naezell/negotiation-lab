import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const consistencyItems=","function mountConsistencyLab("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const fail=f=>{try{f();return false}catch{return true}};check('8 unique pairs',consistencyItems.length===8&&new Set(consistencyItems.map(x=>x.id)).size===8);check('all three categories represented',new Set(consistencyItems.map(x=>x.kind)).size===3);for(const item of consistencyItems){let perfect=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++){const r=consistencyGrade(item,i,j);check('bounded distinct grading',r.score===50*Number(i===item.kind)+50*Number(j===1)&&r.preferred===item.question);if(r.score===100)perfect++;}check('one optimal path',perfect===1);check('invalid choice rejected',fail(()=>consistencyGrade(item,-1,1)));}return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' evidence lab checks passed.');
