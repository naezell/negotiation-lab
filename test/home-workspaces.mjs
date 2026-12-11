import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["function homeGroup(","function organizeHome("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};\nfor(const title of ['Car Buying Lab — research, plan, rehearse','Vehicle research — EPA data','Dealership Visit — sales desk','Dealership Arena — compete'])check('car classification',homeGroup(title,'')==='car');\nfor(const title of ['Conflict Lab','Reverse-role Lab','Multi-party Lab','Tournament','Email Lab','Rival Network','Executive Campaign'])check('advanced classification',homeGroup(title,'')==='advanced');\ncheck('project section',homeGroup('','car-projects-panel')==='car');\ncheck('case files',homeGroup('','')==='training');\ncheck('unknown not lost',homeGroup('Unknown','')==='training');\ncheck('project first',carPanelOrder('','car-projects-panel')===0);\ncheck('research before competition',carPanelOrder('Car Buying Lab — research','')<carPanelOrder('Dealership Arena',''));\nreturn n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' workspace navigation assertions passed.');
