import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const rows = [","const $=id=>"],["function carResearchLinks(","function mountCarLab("],["const visitScenarios=","function mountDealershipVisit("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const fail=f=>{try{f();return false}catch{return true}};\nfor(const spec of visitScenarios){\n const start=visitStart(spec,32000,34000);check('invalid ceiling',fail(()=>visitStart(spec,35000,34000)));let agreements=0;\n for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++)for(let e=0;e<3;e++){\n let r=start;for(const choice of [a,b,c,d,e])r=visitStep(spec,r,choice);\n const best=a===1&&b===(spec.used?0:1)&&c===(spec.trade?0:1)&&d===1&&e===1;\n if(r.status==='agreement')agreements++;\n check('bounded guided path',r.stage===5&&r.history.length===5&&visitReport(r).score>=0&&visitReport(r).score<=100&&(r.status==='agreement')===best&&(r.status==='walk')===(e===2)&&(r.finalPrice!==null)===best&&(!best||r.finalPrice<=r.limit));\n }\n check('only one verified path',agreements===1);\n}\nreturn n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' dealership visit assertions passed.');
