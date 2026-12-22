import {createHandler} from '../scripts/worker-release.mjs';
import assert from 'node:assert/strict';
const app=createHandler({commit:'a'.repeat(40),lessonIds:[]});
const env={LAB_KEY:'a'.repeat(32),AI:{run:async(_,input)=>{
 assert.equal(input.messages.at(-1).content,'What about a longer term?');
 assert.equal(input.messages.length,5);
 return {response:'Two years?'};}}};
const turn=(lines,key=env.LAB_KEY,origin='https://lab.test')=>app.fetch(new Request('https://lab.test/api/live',{method:'POST',headers:{origin,authorization:'Bearer '+key,'content-type':'application/json'},body:JSON.stringify({scenario:'vendor',level:'hard',style:'direct',lines})}),env);
const lines=['Hi','Hello','Can we agree?','What about a longer term?'];
assert.equal((await turn(lines,'bad')).status,401);
assert.equal((await turn(lines,env.LAB_KEY,'https://other.test')).status,403);
assert.equal((await turn(Array(18).fill('x'))).status,400);
assert.equal((await (await turn(lines)).json()).message,'Two years?');
