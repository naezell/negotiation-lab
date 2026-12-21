import {readFileSync} from 'node:fs';const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');const s=html.split('<script type="module">')[1].split('</script>')[0];new Function(s);
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);}
const fn=new Function('coachTracks','coachRetentionDue','coachPatterns','coachProfile','masteryDaily',part('function todayTraining(','let todayRefresh=')+';return todayTraining;')(['professional','teen','spouse','politics','religion'],()=>[],()=>[],()=>[],()=>['one']);
const day='2026-12-11',empty=fn({},day);if(empty.done||empty.active||empty.track!=='mixed'||empty.eligible!==1)throw Error('empty dashboard');
const x=fn({personalMastery:{preferred:'teen',records:[{mode:'daily',day}],active:{mode:'assessment'}},coachIntelligence:{plan:{weeks:[{tasks:[{id:'t',day}]}],checked:[]},retentionActive:{}},coachJournal:[{follow:day,reviewed:false}],audioAcademy:{weekly:{sessions:[{day,minutes:20}]},completed:['a','a']}},day);
if(!x.done||!x.active||!x.retentionActive||x.task.id!=='t'||x.session.minutes!==20||x.follow!==1||x.completedAudio!==1||x.track!=='teen')throw Error('dashboard state');
const valid=new Function(part('async function audioLooksValid(','async function audioFile(')+';return audioLooksValid;')();
if(!await valid(new Blob([new Uint8Array([255,251,144,100,...new Uint8Array(200)])]))||await valid(new Blob(['<html>'+('x'.repeat(200))]))||await valid(new Blob([new Uint8Array([255,251])])) )throw Error('MP3 validation');
console.log('Daily dashboard state and MP3 data checks passed.');
