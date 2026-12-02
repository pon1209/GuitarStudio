import assert from 'node:assert/strict';
import {fuse} from '../frontend/fusion-160.mjs';
import {label,CLASSES,HOP,SR} from '../frontend/btc-core.mjs';
import {LABELS} from '../frontend/crema-core.mjs';
import P from '../frontend/practice-core.js';
const hop=HOP/SR;
function fixture(seq,bass=0){const frames=seq.length,logits=new Float32Array(frames*CLASSES).fill(-8),tags=new Float32Array(frames*CLASSES),pitch=new Float32Array(frames*12),root=new Float32Array(frames*13),low=new Float32Array(frames*13),ab=new Float32Array(frames*12);for(let i=0;i<frames;i++){const l=seq[i],bi=Array.from({length:CLASSES},(_,j)=>P.normalize(label(j))).indexOf(l),ci=LABELS.findIndex(x=>P.normalize(x)===l);logits[i*CLASSES+bi]=8;tags[i*CLASSES+ci]=1;const pc=l==='C:maj'?[0,4,7]:l==='G:7'?[7,11,2,5]:l==='D:sus4'?[2,7,9]:[];for(const x of pc)pitch[i*12+x]=1;root[i*13+(pc[0]??12)]=1;low[i*13+bass]=1;ab[i*12+bass]=1;}return [{duration:frames*hop,frames,logits},{evidence:{frames,tags,pitch,root,bass:low}},{frames,hop,pitch,bass:ab},P];}
for(const [seq,expected] of [[['C:maj','C:maj','G:7','C:maj'],['C:maj','G:7','C:maj']],[['D:sus4','D:sus4'],['D:sus4']],[['N','C:maj','C:maj','N'],['N','C:maj','N']]]){const r=fuse(...fixture(seq));assert.deepEqual(r.events.map(e=>e.label),expected);assert(r.events.every((e,i)=>Number.isFinite(e.t)&&(!i||e.t>r.events[i-1].t)));}
const f=fixture(Array(4).fill('C:maj'),4);assert.equal(fuse(...f).detailedEvents[0].label,'C:maj/E');f[2]=null;assert.equal(fuse(...f).detailedEvents[0].label,'C:maj');console.log('Fusion 16: passing chords, suspension, no-chord, inversion, no acoustic data, time passed');
