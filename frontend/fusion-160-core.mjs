// Guitar Studio 16: adaptive posterior fusion, bounded temporal decoding and corroborated bass. Original models unchanged.
export function fusionFactory(vocab,maps,N=170){
 const names=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
 const iv={maj:[0,4,7],min:[0,3,7],7:[0,4,7,10],maj7:[0,4,7,11],min7:[0,3,7,10],dim:[0,3,6],aug:[0,4,8],sus2:[0,2,7],sus4:[0,5,7],min6:[0,3,7,9],maj6:[0,4,7,9],minmaj7:[0,3,7,11],dim7:[0,3,6,9],hdim7:[0,3,6,10]};
 const meta=vocab.map(l=>{const [r,q]=l.split(':');const root=names.indexOf(r);return root>=0&&iv[q]?{root,tones:iv[q].map(x=>(x+root)%12)}:null});
 const ni=vocab.indexOf('N'),hop=2048/22050;
 const clamp=v=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;
 const top=(a,n=6)=>Array.from(a.keys()).sort((i,j)=>a[j]-a[i]).slice(0,n);
 function distribution(data,i,map,logits){
  const a=data.subarray(i*N,(i+1)*N),out=new Float64Array(vocab.length);
  if(a.length!==N||!a.every(Number.isFinite))throw Error('Distribución de acordes inválida');
  const max=logits?Math.max(...a):0;let sum=0;
  for(let k=0;k<N;k++){const p=logits?Math.exp(a[k]-max):clamp(a[k]);out[map[k]]+=p;sum+=p;}
  if(!(sum>0))throw Error('Distribución vacía');
  for(let k=0;k<out.length;k++)out[k]/=sum;
  return out;
 }
 function row(src,field,width,i){
  if(!src?.[field]||i<0||i>=src.frames||src[field].length<src.frames*width)return null;
  return Array.from({length:width},(_,k)=>clamp(src[field][i*width+k]));
 }
 function fit(k,p){
  const m=meta[k];if(!m||!p)return 0;
  let inside=0,outside=0,missing=0;
  for(let n=0;n<12;n++){if(m.tones.includes(n)){inside+=p[n];missing+=Math.max(0,.42-p[n]);}else outside+=p[n];}
  return inside/m.tones.length-.60*outside/(12-m.tones.length)-.35*missing/m.tones.length;
 }
 function fuse(btc,crema,spectral,duration){
  if(!Number.isFinite(duration)||duration<=0||!btc.frames||!crema.frames)throw Error('Audio sin fotogramas');
  const count=Math.min(btc.frames,Math.ceil(duration/hop)),frames=[];
  for(let i=0;i<count;i++){
   const t=i*hop,j=Math.min(crema.frames-1,Math.floor(t/(4096/44100)+1e-6));
   const z=spectral?.hop>0?Math.min(spectral.frames-1,Math.round(t/spectral.hop)):-1;
   const a=distribution(btc.logits,i,maps[0],true),b=distribution(crema.tags,j,maps[1],false);
   const ta=top(a),tb=top(b),p=row(crema,'pitch',12,j),ac=row(spectral,'pitch',12,z),rt=row(crema,'root',13,j);
   const ga=a[ta[0]]-a[ta[1]],gb=b[tb[0]]-b[tb[1]];
   const w=Math.max(.30,Math.min(.70,.52+.22*(ga-gb)));
   const candidates=[...new Set([...ta,...tb,ni])].filter(k=>k>=0);
   const scores=new Map();
   for(const k of candidates){
    const m=meta[k];let s=w*a[k]+(1-w)*b[k];
    if(m){
     // A corroborating acoustic representation may break a tie, not override strong consensus.
     s+=.07*fit(k,p)+(ac?.some(v=>v>.2)?.06*fit(k,ac):0)+.025*(rt?.[m.root]||0);
    }
    if(ta[0]===k&&tb[0]===k)s+=.055;
    scores.set(k,s);
   }
   const ranked=[...candidates].sort((k,l)=>scores.get(l)-scores.get(k));
   frames.push({t,j,z,a,b,ta,tb,scores,ranked,p,ac,confidence:0});
  }
  // Dynamic path: discourage flicker only when local evidence is weak.
  const paths=[];
  for(let i=0;i<frames.length;i++){
   const f=frames[i],prev=paths[i-1],cur=new Map();
   const consensus=f.ta[0]===f.tb[0]&&Math.min(f.a[f.ta[0]],f.b[f.tb[0]])>=.60;
   const change=i&&f.ac&&frames[i-1].ac?f.ac.reduce((s,v,k)=>s+Math.abs(v-frames[i-1].ac[k]),0)/12:0;
   const penalty=consensus?.006:Math.max(.012,.075-.18*change);
   const candidates=new Set(f.ranked);
   if(prev){const best=[...prev.entries()].sort((a,b)=>b[1].value-a[1].value).slice(0,2);for(const [k] of best)candidates.add(k);}
   for(const k of candidates){
    const emission=f.scores.get(k)??(.52*f.a[k]+.48*f.b[k]+.07*fit(k,f.p)+.04*fit(k,f.ac));
    let value=emission,from=null;
    if(prev){value=-Infinity;for(const [l,v] of prev){const score=v.value+emission-(l===k?0:penalty);if(score>value){value=score;from=l;}}}
    cur.set(k,{value,from});
   }
   paths.push(cur);
  }
  let last=[...paths.at(-1).entries()].sort((a,b)=>b[1].value-a[1].value)[0][0];
  for(let i=frames.length-1;i>=0;i--){const f=frames[i];f.k=last;f.confidence=Math.max(f.a[last],f.b[last]);last=paths[i].get(last).from;}
  // A short gap is filled only when both adjacent chords match and two pitch views support them.
  for(let i=1;i<frames.length-1;i++){
   const f=frames[i],l=frames[i-1].k;
   if(f.k===ni&&l!==ni&&frames[i+1].k===l&&f.a[ni]<.65&&f.b[ni]<.65&&fit(l,f.p)>.62&&fit(l,f.ac)>.62){f.k=l;f.confidence=Math.max(f.a[l],f.b[l]);}
  }
  const events=[],detailedEvents=[];
  for(let i=0;i<frames.length;){
   let j=i+1;while(j<frames.length&&frames[j].k===frames[i].k)j++;
   const k=frames[i].k,l=vocab[k],m=meta[k],confidence=frames.slice(i,j).reduce((s,f)=>s+f.confidence,0)/(j-i);
   let label=l;
   if(m&&j-i>=3){
    const low=Array(13).fill(0),ac=Array(12).fill(0);let valid=0,agree=0;
    for(let t=i;t<j;t++){
     const f=frames[t],b=row(crema,'bass',13,f.j),a=row(spectral,'bass',12,f.z);
     if(!a||!b)continue;valid++;for(let p=0;p<13;p++)low[p]+=b[p];for(let p=0;p<12;p++)ac[p]+=a[p];
    }
    if(valid>=3){
     const bass=low.slice(0,12).indexOf(Math.max(...low.slice(0,12))), ab=ac.indexOf(Math.max(...ac));
     for(let t=i;t<j;t++){const f=frames[t],b=row(crema,'bass',13,f.j),a=row(spectral,'bass',12,f.z);if(a&&b&&b[bass]>.65&&a[bass]>.65)agree++;}
     if(bass===ab&&bass!==m.root&&m.tones.includes(bass)&&agree/valid>=.70&&low[bass]/valid>=.78&&ac[bass]/valid>=.72&&low[bass]>Math.max(low[m.root]*1.5,low[12])&&ac[bass]>ac[m.root]*1.4)label=l+'/'+names[bass];
    }
   }
   events.push({t:frames[i].t,label:l,confidence});detailedEvents.push({t:frames[i].t,label,confidence});i=j;
  }
  if(!events.some(e=>e.label!=='N'))throw Error('La fusión no detectó acordes válidos.');
  return {events,detailedEvents};
 }
 return {fuse};
}
