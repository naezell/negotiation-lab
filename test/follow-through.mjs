import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(start,end){const a=s.indexOf(start),b=s.indexOf(end,a);if(a<0||b<0)throw Error('Missing section '+start);return s.slice(a,b);}
const sections=[["const rows = [","const $=id=>"],["function followThroughStart(","function mountFollowThrough("]].map(([a,b])=>part(a,b));
const checks="\nlet n=0;const check=(label,v)=>{if(!v)throw Error(label);n++};const fail=f=>{try{f();return false}catch{return true}};\nfor(const c of cases){\n const active=createState(c);\n check('no follow-through before agreement',fail(()=>followThroughStart(c,active)));\n const done={...active,status:'agreement',deal:{price:c.target,trade:true},skills:{verification:1}};\n for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let z=0;z<3;z++){\n  let r=followThroughStart(c,done);\n  for(const choice of [a,b,z])r=followThroughStep(c,r,choice);\n  const report=followThroughReport(r);\n  check('complete valid path',r.status==='complete'&&r.history.length===3&&report.score>=0&&report.score<=100&&report.issues>=0&&((a===0&&b===1&&z===2)===(report.score===100)));\n }\n check('invalid choice',fail(()=>followThroughStep(c,followThroughStart(c,done),3)));\n}\nreturn n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' follow-through logic assertions passed.');
