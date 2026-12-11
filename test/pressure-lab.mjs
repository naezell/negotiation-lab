import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const pressureItems=","function mountPressureLab("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const fail=f=>{try{f();return false}catch{return true}};for(const spec of pressureItems){const a=pressureStart(spec);check('invalid choice',fail(()=>pressureStep(spec,a,3)));let perfect=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++){const b=pressureStep(spec,a,i),c=pressureStep(spec,b,j),r=pressureReport(c);check('path bounded',c.status==='complete'&&r.score>=0&&r.score<=100&&c.answers.length===2&&a.answers.length===0);if(r.score===100)perfect++;check('completed locked',fail(()=>pressureStep(spec,c,0)));}check('one optimal path',perfect===1);}return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' pressure lab checks passed.');
