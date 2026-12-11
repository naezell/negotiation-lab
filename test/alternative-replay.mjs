import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const rows = [","const $=id=>"],["function seededMission(","function mountFreeFeatures("],["function forkPractice(","function mountBranchReplay("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const fail=f=>{try{f();return false}catch{return true}};const c=cases[0],g=createState(c),before=JSON.stringify(g),original=transition(c,g,{type:'walk'});const a=forkPractice(c,g,[{type:'message',text:'What is driving the timing?'},{type:'walk'}]);check('original checkpoint immutable',JSON.stringify(g)===before&&original.turn===1);check('different path',a.turn===2&&a.status==='walk');check('correct transcript',a.transcript[1].text==='What is driving the timing?');check('active score pending',branchSummary(c,g).score===null);check('ended score available',Number.isFinite(branchSummary(c,a).score));check('over limit rejected',fail(()=>forkPractice(c,g,[{type:'offer',amount:c.limit+1}])));check('ended checkpoint rejected',fail(()=>forkPractice(c,original,[])));check('no action after end',fail(()=>forkPractice(c,g,[{type:'walk'},{type:'pause'}])));check('case mismatch',fail(()=>forkPractice(cases[1],g,[])));return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' alternative replay checks passed.');
