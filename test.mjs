// Self-check: run with `node test.mjs`. Loads the page script without a DOM and checks generators and study advice.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const js=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(x=>x.includes('__wl'));
new Function(js)();
const {GEN,GL,BANK,bankLevel,buildLevel,LVQ,buildExam,NFIX,advice,CATS}=globalThis.__wl;

for(const [k,g] of Object.entries(GEN))for(let i=0;i<2000;i++){const q=g();
  assert.ok(q.a>=0&&new Set(q.opts).size===q.opts.length&&!q.opts.some(o=>/NaN|undefined/.test(o)),`bad ${k}: ${JSON.stringify(q)}`)}
const tests=Array.from({length:NFIX},(_,i)=>buildExam(50,i+1));
assert.deepEqual(buildExam(50,1).map(q=>q.q),tests[0].map(q=>q.q),'fixed tests are deterministic');
tests.forEach(t=>{assert.equal(t.length,50);assert.ok(t.every((q,i)=>!i||t[i-1].d<=q.d),'full tests go from easy to hard')});
for(const k of Object.keys(GEN))assert.ok([1,2,3].includes(GL[k]),`no level for ${k}`);
for(const lv of [1,2,3]){for(let r=0;r<200;r++){const t=buildLevel(lv);assert.equal(t.length,LVQ);assert.ok(t.every(q=>q.d===lv),`level ${lv} mixes difficulties`);const ids=t.map(q=>q.q+'|'+q.opts[q.a]).filter(id=>BANK.some(b=>b[1]+'|'+b[2]===id));assert.equal(new Set(ids).size,ids.length,'bank item repeated')}}
assert.equal(bankLevel(BANK.find(b=>/stitch in time/.test(b[1]))),3);assert.equal(bankLevel(BANK.find(b=>/GLOVE/.test(b[1]))),1);

const by=(o)=>Object.fromEntries(CATS.map(c=>[c,{t:10,o:9,a:10,s:100,...o[c]}]));
const base={n:50,answered:50,used:700,secs:720,slow:0,wrong:5};
let r=advice(by({Math:{o:3},Verbal:{s:250},Logic:{o:7}}),base);
assert.match(r.tag.Math,/Study/);assert.equal(r.tag.Verbal,'Speed up');assert.equal(r.tag.Logic,'Review');assert.match(r.tag.Series,/Strong/);
assert.match(r.html,/Don't spend study time here/);
r=advice(by({Attention:{a:2,o:1}}),{...base,answered:42,used:720});
assert.equal(r.tag.Attention,'Not reached');assert.doesNotMatch(r.html,/<b>Attention<\/b>/);assert.match(r.html,/ran out of time with 8 unanswered/);
r=advice(by({}),{...base,answered:30,used:300});
assert.match(r.html,/stopped with 20 unanswered/);
console.log('ok');
