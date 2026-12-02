import assert from 'node:assert/strict';
import {fusionFactory} from '../frontend/fusion-160-core.mjs';
const vocab=["C:maj","G:7","D:sus4","N"],maps=[[0,1,2,3],[0,1,2,3]],N=4;
const factory=fusionFactory(vocab,maps,N);
function fixture(seq, bass=0){let logits=[],tags=[],pitch=[],root=[],low=[],ab=[];for(const k of seq){logits.push(...vocab.map((_,i)=>i===k?8:-8));tags.push(...vocab.map((_,i)=>i===k?1:0));const pc=k===0?[0,4,7]:k===1?[7,11,2,5]:k===2?[2,7,9]:[];pitch.push(...Array.from({length:12},(_,i)=>pc.includes(i)?1:0));root.push(...Array.from({length:13},(_,i)=>i===(k===0?0:k===1?7:k===2?2:12)?1:0));low.push(...Array.from({length:13},(_,i)=>i===bass?1:0));ab.push(...Array.from({length:12},(_,i)=>i===bass?1:0));}const frames=seq.length;return [{frames,logits:Float32Array.from(logits)},{frames,tags:Float32Array.from(tags),pitch,root,bass:low},{frames,hop:2048/22050,pitch,bass:ab},frames*2048/22050];}
for(const [seq,bass,expected] of [[[0,0,1,0,0],0,['C:maj','G:7','C:maj']],[[2,2,2],2,['D:sus4']],[[3,3,0,0,3],0,['N','C:maj','N']]]){
 const r=factory.fuse(...fixture(seq,bass));assert.deepEqual(r.events.map(e=>e.label),expected);
 assert(r.events.every((e,i)=>Number.isFinite(e.t)&&(!i||e.t>r.events[i-1].t)));
}
assert.equal(factory.fuse(...fixture([0,0,0,0],4)).detailedEvents[0].label,'C:maj/E');
const f=fixture([0,0,0,0],4);f[2]=null;assert.equal(factory.fuse(...f).detailedEvents[0].label,'C:maj');
console.log('Fusion 16 synthetic contracts passed');
