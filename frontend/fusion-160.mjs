import {label as btcLabel,CLASSES,HOP,SR} from './btc-core.mjs';
import {LABELS,HOP as CH,SR as CS} from './crema-core.mjs';
const notes=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const intervals={maj:[0,4,7],min:[0,3,7],7:[0,4,7,10],maj7:[0,4,7,11],min7:[0,3,7,10],sus2:[0,2,7],sus4:[0,5,7],dim:[0,3,6],aug:[0,4,8],maj6:[0,4,7,9],min6:[0,3,7,9],dim7:[0,3,6,9],hdim7:[0,3,6,10],minmaj7:[0,3,7,11]};
const clamp=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
const top=a=>Array.from(a.keys()).sort((i,j)=>a[j]-a[i]).slice(0,6);
function row(s,field,width,i){return s?.[field]&&i>=0&&i<s.frames&&s[field].length>=s.frames*width?Array.from(s[field].subarray?s[field].subarray(i*width,(i+1)*width):s[field].slice(i*width,(i+1)*width),clamp):null;}
export function fuse(btc,crema,spectral,P){
 const vocab=[...new Set(Array.from({length:CLASSES},(_,i)=>P.normalize(btcLabel(i))))],n=vocab.indexOf('N');
 const maps=[Array.from({length:CLASSES},(_,i)=>vocab.indexOf(P.normalize(btcLabel(i)))),LABELS.map(l=>vocab.indexOf(P.normalize(l)))];
 const meta=vocab.map(l=>{const [r,q]=l.split(':');const root=notes.indexOf(r);return root>=0&&intervals[q]?{root,tones:intervals[q].map(x=>(x+root)%12)}:null;});
 function dist(data,i,map,logits){const a=data.subarray(i*CLASSES,(i+1)*CLASSES),out=new Float64Array(vocab.length);if(a.length!==CLASSES||!a.every(Number.isFinite))throw Error('Distribución inválida');const max=logits?Math.max(...a):0;let sum=0;for(let k=0;k<CLASSES;k++){const v=logits?Math.exp(a[k]-max):clamp(a[k]);out[map[k]]+=v;sum+=v;}if(!sum)throw Error('Distribución vacía');return out.map(x=>x/sum);}
 function fit(k,p){const m=meta[k];if(!m||!p)return 0;let a=0,b=0;for(let i=0;i<12;i++)if(m.tones.includes(i))a+=p[i]-.35*Math.max(0,.42-p[i]);else b+=p[i];return a/m.tones.length-.60*b/(12-m.tones.length);}
 const ev=crema.evidence,hop=HOP/SR,count=Math.min(btc.frames,Math.ceil(btc.duration/hop)),frames=[],paths=[];
 if(!count||!ev?.frames||!btc.logits||!ev.tags)throw Error('Evidencia incompleta');
 for(let i=0;i<count;i++){
  const t=i*hop,j=Math.min(ev.frames-1,Math.floor(t/(CH/CS)+1e-6)),z=spectral?.hop>0?Math.min(spectral.frames-1,Math.round(t/spectral.hop)):-1;
  const a=dist(btc.logits,i,maps[0],true),b=dist(ev.tags,j,maps[1],false),ta=top(a),tb=top(b),p=row(ev,'pitch',12,j),ac=row(spectral,'pitch',12,z),rt=row(ev,'root',13,j);
  const w=Math.max(.30,Math.min(.70,.52+.22*((a[ta[0]]-a[ta[1]])-(b[tb[0]]-b[tb[1]]))));
  const f={t,j,z,a,b,p,ac};frames.push(f);
  const prev=paths[i-1],cur=new Map(),candidates=new Set([...ta,...tb,n]);
  if(prev)for(const [k] of [...prev.entries()].sort((a,b)=>b[1].score-a[1].score).slice(0,2))candidates.add(k);
  const strong=ta[0]===tb[0]&&Math.min(a[ta[0]],b[tb[0]])>=.60;
  const change=i&&ac&&frames[i-1].ac?ac.reduce((s,v,k)=>s+Math.abs(v-frames[i-1].ac[k]),0)/12:0;
  const penalty=strong?.006:Math.max(.012,.075-.18*change);
  for(const k of candidates){const m=meta[k];let emit=w*a[k]+(1-w)*b[k];if(m)emit+=.07*fit(k,p)+(ac?.some(x=>x>.2)?.06*fit(k,ac):0)+.025*(rt?.[m.root]||0);if(ta[0]===k&&tb[0]===k)emit+=.055;
   let score=emit,from=null;if(prev){score=-Infinity;for(const [l,v] of prev){const x=v.score+emit-(l===k?0:penalty);if(x>score){score=x;from=l;}}}cur.set(k,{score,from});}
  paths.push(cur);
 }
 let last=[...paths.at(-1)].sort((a,b)=>b[1].score-a[1].score)[0][0];for(let i=count-1;i>=0;i--){frames[i].k=last;last=paths[i].get(last).from;}
 for(let i=1;i<count-1;i++){const f=frames[i],k=frames[i-1].k;if(f.k===n&&k!==n&&frames[i+1].k===k&&f.a[n]<.65&&f.b[n]<.65&&fit(k,f.p)>.62&&fit(k,f.ac)>.62)f.k=k;}
 const events=[],detailedEvents=[];
 for(let i=0;i<count;){let j=i+1;while(j<count&&frames[j].k===frames[i].k)j++;const k=frames[i].k,l=vocab[k],m=meta[k],confidence=frames.slice(i,j).reduce((s,f)=>s+Math.max(f.a[k],f.b[k]),0)/(j-i);let label=l;
  if(m&&j-i>=3){const low=Array(13).fill(0),ac=Array(12).fill(0);let valid=0;const pairs=[];for(let t=i;t<j;t++){const f=frames[t],b=row(ev,'bass',13,f.j),a=row(spectral,'bass',12,f.z);if(!a||!b)continue;valid++;pairs.push([a,b]);for(let p=0;p<13;p++)low[p]+=b[p];for(let p=0;p<12;p++)ac[p]+=a[p];}if(valid>=3){const bass=low.slice(0,12).indexOf(Math.max(...low.slice(0,12))),ab=ac.indexOf(Math.max(...ac)),agree=pairs.filter(([a,b])=>a[bass]>.65&&b[bass]>.65).length;if(bass===ab&&bass!==m.root&&m.tones.includes(bass)&&agree/valid>=.70&&low[bass]/valid>=.78&&ac[bass]/valid>=.72&&low[bass]>Math.max(low[m.root]*1.5,low[12])&&ac[bass]>ac[m.root]*1.4)label=P.normalize(l+'/'+notes[bass]);}}
  events.push({t:frames[i].t,label:l,confidence});detailedEvents.push({t:frames[i].t,label,confidence});i=j;}
 if(!events.some(e=>e.label!=='N'))throw Error('Sin acordes válidos');
 return {events,detailedEvents};
}
