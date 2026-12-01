// Fusion is separate from the original BTC and CREMA feature extraction and models.
import {label as btcLabel,CLASSES} from './btc-core.mjs';
import {LABELS} from './crema-core.mjs';
import Practice from './practice-core.js';
const N=CLASSES, names=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const intervals={maj:[0,4,7],min:[0,3,7],7:[0,4,7,10],maj7:[0,4,7,11],min7:[0,3,7,10],dim:[0,3,6],aug:[0,4,8],sus2:[0,2,7],sus4:[0,5,7],maj6:[0,4,7,9],min6:[0,3,7,9],dim7:[0,3,6,9],hdim7:[0,3,6,10],minmaj7:[0,3,7,11]};
const vocab=[...new Set(Array.from({length:N},(_,i)=>Practice.normalize(btcLabel(i))))];
const maps=[Array.from({length:N},(_,i)=>vocab.indexOf(Practice.normalize(btcLabel(i)))),LABELS.map(l=>vocab.indexOf(Practice.normalize(l)))];
function distribution(data,frame,map,logits=false){
  const a=data.subarray(frame*N,(frame+1)*N),out=new Float64Array(vocab.length);
  if(a.length!==N||!a.every(Number.isFinite))throw Error('Distribución de acordes inválida');
  const max=logits?Math.max(...a):0;let sum=0;
  for(let i=0;i<N;i++){const p=logits?Math.exp(a[i]-max):Math.max(0,a[i]);out[map[i]]+=p;sum+=p}
  if(sum>0)for(let i=0;i<out.length;i++)out[i]/=sum;
  return out;
}
const top=(a,n=5)=>Array.from(a.keys()).sort((i,j)=>a[j]-a[i]).slice(0,n);
const clamp=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export function fuseNative(btc,crema,spectral,duration){
  const hop=2048/22050, count=Math.min(btc.frames,Math.ceil(duration/hop)), rows=[];
  for(let i=0;i<count;i++){
    const j=Math.min(i,crema.frames-1),a=distribution(btc.logits,i,maps[0],true),b=distribution(crema.tags,j,maps[1]),candidates=new Set([...top(a),...top(b)]);
    let best=-1,score=-Infinity,margin=0,second=-Infinity;
    for(const k of candidates){
      const l=vocab[k], [r,q]=l.split(':'),ri=names.indexOf(r),tones=intervals[q]?.map(v=>(v+ri)%12);
      let support=0;
      if(tones&&ri>=0){let inside=0,outside=0;
        for(let p=0;p<12;p++){const neural=clamp(crema.pitch[j*12+p]),ac=spectral?clamp(spectral.pitch[Math.min(i,spectral.frames-1)*12+p]):neural,v=.75*neural+.25*ac;
          if(tones.includes(p))inside+=v;else outside+=v;
        }
        support=inside/tones.length-.45*outside/(12-tones.length);
        support=.7*support+.3*clamp(crema.root[j*13+ri]);
      }
      const s=.56*a[k]+.44*b[k]+.09*support;
      if(s>score){second=score;score=s;best=k}else second=Math.max(second,s);
    }
    margin=score-second;rows.push({t:i*hop,label:vocab[best],confidence:Math.max(a[best],b[best]),margin,j});
  }
  // Suppress only a weak one- or two-frame island bracketed by the same chord.
  for(let i=1;i<rows.length-1;){let j=i+1;while(j<rows.length&&rows[j].label===rows[i].label)j++;
    if(j-i<=2&&j<rows.length&&rows[i-1].label===rows[j].label&&rows.slice(i,j).every(r=>r.margin<.16&&r.confidence<.85))for(let k=i;k<j;k++)rows[k].label=rows[i-1].label;
    i=j;
  }
  const events=[],detailedEvents=[];
  for(let i=0;i<rows.length;){let j=i+1;while(j<rows.length&&rows[j].label===rows[i].label)j++;
    const l=rows[i].label,[r,q]=l.split(':'),ri=names.indexOf(r),tones=intervals[q],confidence=rows.slice(i,j).reduce((s,x)=>s+x.confidence,0)/(j-i);
    let detailed=l;
    if(tones&&ri>=0&&j-i>=5){
      const low=Array(12).fill(0),ac=Array(12).fill(0);
      for(let k=i;k<j;k++)for(let p=0;p<12;p++){low[p]+=clamp(crema.bass[rows[k].j*13+p]);if(spectral)ac[p]+=clamp(spectral.bass[Math.min(k,spectral.frames-1)*12+p])}
      const bass=low.indexOf(Math.max(...low));
      if(bass!==ri&&tones.includes((bass-ri+12)%12)&&low[bass]/(j-i)>.78&&low[bass]>low[ri]*1.6&&(!spectral||ac[bass]>ac[ri]*1.3))detailed=Practice.normalize(l+'/'+names[bass]);
    }
    events.push({t:rows[i].t,label:l,confidence});detailedEvents.push({t:rows[i].t,label:detailed,confidence});i=j;
  }
  if(!events.some(e=>e.label!=='N'))throw Error('La fusión no detectó acordes válidos.');
  return {events,detailedEvents};
}
