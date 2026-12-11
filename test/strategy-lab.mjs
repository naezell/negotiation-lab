import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const rows = [","const $=id=>"],["function seededMission(","function mountFreeFeatures("],["function compareStrategy(","function mountStrategyLab("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const fail=f=>{try{f();return false}catch{return true}};const c=cases[0],q=['What is driving the timing?','It sounds like there are constraints.'],a=[Math.round(c.target*.85),Math.round(c.target*.95),c.target];const result=compareStrategy(c,'balanced',q,a);check('two paths',result.length===2&&result[0].label==='Discovery first');check('same first question and offer reversed',result[0].transcript[1].text===q[0]&&result[1].transcript[1].text.startsWith('Offer:'));check('deterministic',JSON.stringify(result)===JSON.stringify(compareStrategy(c,'balanced',q,a)));check('bounded outcomes',result.every(x=>x.status!=='active'&&x.score>=0&&x.score<=100&&(x.price===null||x.price<=c.limit)));check('above ceiling rejected',fail(()=>compareStrategy(c,'balanced',q,[1,2,c.limit+1])));check('decreasing rejected',fail(()=>compareStrategy(c,'balanced',q,[3,2,1])));check('empty question rejected',fail(()=>compareStrategy(c,'balanced',[],a)));check('invalid profile rejected',fail(()=>compareStrategy(c,'unknown',q,a)));return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' strategy comparison checks passed.');
