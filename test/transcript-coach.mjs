import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const s=html.split('<script type="module">')[1].split('</script>')[0];
new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const sections=[["const rows = [","const $=id=>"],["function seededMission(","function mountFreeFeatures("],["function transcriptReview(","function mountTranscriptReview("]].map(([a,b])=>part(a,b));
const checks="let n=0;const check=(l,v)=>{if(!v)throw Error(l);n++};const c=cases[0];let g=createState(c);g=transition(c,g,{type:'message',text:'Offer: $999,999'});check('typed offer not formal',advancedReport(c,g).offers.length===0&&g.notes[0].action==='message');g=transition(c,g,{type:'offer',amount:c.target,trade:false});check('actual offer recognized',advancedReport(c,g).offers[0].amount===c.target&&advancedReport(c,g).offers[0].turn===2);g=transition(c,g,{type:'pause'});g=transition(c,g,{type:'walk'});const r=transcriptReview(c,g);check('turn alignment',r.rows.length===4&&r.rows[1].player.startsWith('Offer:')&&r.rows[2].action==='pause'&&r.rows[3].action==='walk');check('actual offers only',r.actualOffers.length===1);check('early pricing advice',r.findings.some(x=>x.kind==='Discovery before price'&&x.turn===2));const legacy=structuredClone(g);for(const x of legacy.notes)delete x.action;check('legacy explicit',transcriptReview(c,legacy).unknown===4&&advancedReport(c,legacy).offers.length===0);return n;";
const passed=new Function([...sections,checks].join('\n'))();
console.log(passed+' transcript coach checks passed.');
