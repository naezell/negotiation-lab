import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const styleExercises=","function mountStyleTrainer("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};check('eight unique exercises',styleExercises.length===8&&new Set(styleExercises.map(x=>x.id)).size===8);check('unknown represented',styleExercises.some(x=>x.style==='unknown'));for(const item of styleExercises){let perfect=0;for(const style of Object.keys(styleLabels))for(let i=0;i<3;i++){const r=styleGrade(item,style,i);check('score bounded and exact',r.score===50*Number(style===item.style)+50*Number(i===1));if(r.score===100)perfect++;}check('one best pair',perfect===1);}return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' style training checks passed.');
