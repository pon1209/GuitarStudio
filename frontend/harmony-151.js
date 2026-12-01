/* Fusión 15.1: postprocesado conservador; no cambia los modelos ni el análisis original. */
(function(root){'use strict';const api=(function fusionFactory(){
  const notes=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
  const iv={maj:[0,4,7],min:[0,3,7],7:[0,4,7,10],maj7:[0,4,7,11],min7:[0,3,7,10],sus2:[0,2,7],sus4:[0,5,7],dim:[0,3,6],aug:[0,4,8],maj6:[0,4,7,9],min6:[0,3,7,9],dim7:[0,3,6,9],hdim7:[0,3,6,10],minmaj7:[0,3,7,11]};
  const clamp=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
  const base=l=>String(l||'N').split('/')[0];
  const parse=l=>{const [r,q]=base(l).split(':');const n=notes.indexOf(r);return n>=0&&iv[q]?{n,q,tones:iv[q].map(v=>(n+v)%12)}:null;};
  const valid=(e,d)=>Array.isArray(e)&&e.length&&e.every((v,i)=>Number.isFinite(v.t)&&v.t>=0&&v.t<d&&typeof v.label==='string'&&(!i||v.t>e[i-1].t));
  const at=(events,t)=>{let l=0,r=events.length;while(l<r){const m=(l+r)>>1;if(events[m].t<=t)l=m+1;else r=m;}return l?events[l-1]:null;};
  const near=(events,t,label,window)=>events.filter((e,i)=>i>0&&base(e.label)===base(label)&&base(events[i-1].label)!==base(e.label)&&Math.abs(e.t-t)<=window).sort((a,b)=>Math.abs(a.t-t)-Math.abs(b.t-t))[0];
  function frameMean(src,field,width,t0,t1){
    if(!src||!Number.isFinite(src.hop)||src.hop<=0||!Number.isInteger(src.frames)||src.frames<1||!src[field]||src[field].length<src.frames*width)return null;
    let start=Math.max(0,Math.ceil(t0/src.hop-1e-7)),end=Math.min(src.frames,Math.ceil(t1/src.hop-1e-7));if(start>=end)return null;
    const a=Array(width).fill(0);for(let i=start;i<end;i++)for(let k=0;k<width;k++)a[k]+=clamp(src[field][i*width+k]);return a.map(v=>v/(end-start));
  }
  function fit(label,p){const x=parse(label);if(!x||!p)return 0;const inside=x.tones.reduce((s,k)=>s+p[k],0)/x.tones.length;const outside=p.reduce((s,v,k)=>s+(x.tones.includes(k)?0:v),0)/(12-x.tones.length);return inside-.6*outside;}
  function bassChoice(label,nb,ab){
    const x=parse(label);if(!x||!nb||!ab)return label;
    const k=ab.indexOf(Math.max(...ab)),m=nb.slice(0,12).indexOf(Math.max(...nb.slice(0,12)));
    if(k===m&&k!==x.n&&x.tones.includes(k)&&ab[k]>=.82&&nb[k]>=.78&&ab[x.n]<=.48&&nb[k]-nb[x.n]>=.28&&nb[k]>(nb[12]||0))return base(label)+'/'+notes[k];
    return label;
  }
  function refine(btc,crema,rows,spectral,P){
    const d=btc.duration,ev=crema.evidence;if(!valid(rows,d)||!valid(btc.events,d)||!valid(crema.events,d)||!ev?.pitch||!ev?.hop)return rows;
    const out=rows.map(e=>({...e}));const hop=ev.hop;
    for(let i=0;i<out.length;i++){
      const r=out[i],end=rows[i+1]?.t??d,dur=end-r.t;
      const p=frameMean(ev,'pitch',12,r.t,end),a=frameMean(spectral,'pitch',12,r.t,end);
      if(!p)continue;
      const b=at(btc.events,r.t+dur/2),c=at(crema.events,r.t+dur/2);
      if(!b||!c)continue;
      if(r.label==='N'){
        const prev=rows[i-1],next=rows[i+1];
        // Only bridge short interior holes with corroborating pitch; never fill introductions, endings, or silence.
        if(prev&&next&&prev.label!=='N'&&base(prev.label)===base(next.label)&&dur<=Math.min(.55,60/(btc.tempo||crema.tempo||110))&&a&&fit(prev.label,p)>=.68&&fit(prev.label,a)>=.68){
          r.label=prev.label===next.label?prev.label:base(prev.label);r.confidence=Math.min(.65,clamp(prev.confidence),clamp(next.confidence));
        }
        continue;
      }
      // Retain existing seventh/suspended labels unless competing evidence clearly wins.
      // Model confidence is a score, not a calibrated joint probability.
      if(a&&base(b.label)!==base(c.label)&&dur>=Math.max(.18,hop*2)){
        const labels=[...new Set([r.label,b.label,c.label])].filter(l=>parse(l));
        const prev=rows[i-1],next=rows[i+1];
        const score=l=>{const support=(base(b.label)===base(l)?clamp(b.confidence):0)+(base(c.label)===base(l)?clamp(c.confidence):0);const context=(prev&&base(prev.label)===base(l)?1:0)+(next&&base(next.label)===base(l)?1:0);return .24*support+.36*fit(l,p)+.36*fit(l,a)+.035*context;};
        const candidate=labels.sort((x,y)=>score(y)-score(x))[0];
        if(candidate&&base(candidate)!==base(r.label)&&score(candidate)-score(r.label)>.16&&fit(candidate,p)>fit(r.label,p)+.07&&fit(candidate,a)>fit(r.label,a)+.07){r.label=candidate;r.confidence=Math.min(.8,Math.max(clamp(b.confidence),clamp(c.confidence)));}
      }
      if(dur>=Math.max(.28,hop*3)&&a&&fit(r.label,p)>=.55&&fit(r.label,a)>=.55){
        const label=bassChoice(r.label,frameMean(ev,'bass',13,r.t,end),frameMean(spectral,'bass',12,r.t,end));r.label=P.normalize(label);
      }
    }
    // Correct small rounding differences only when both engines agree on a transition.
    // Never force chord changes onto the metronome or erase fast changes.
    for(let i=1;i<out.length;i++){
      const r=out[i],prev=out[i-1],next=out[i+1];
      if(base(r.label)===base(prev.label)||r.label==='N'||prev.label==='N')continue;
      const b=near(btc.events,r.t,r.label,.12),c=near(crema.events,r.t,r.label,.12);
      if(!b||!c||Math.abs(b.t-c.t)>.065)continue;
      if(base(at(btc.events,b.t-.00001)?.label)!==base(prev.label)||base(at(crema.events,c.t-.00001)?.label)!==base(prev.label))continue;
      const t=(b.t+c.t)/2;
      if(t>prev.t+Math.min(.045,(r.t-prev.t)/2)&&t<(next?.t??d)-Math.min(.045,((next?.t??d)-r.t)/2))r.t=t;
    }
    const merged=[];for(const r of out){if(merged.at(-1)?.label!==r.label)merged.push(r);}
    return valid(merged,d)?merged:rows;
  }
  function rhythm(btc,crema,legacy){
    const d=btc.duration;
    const good=x=>Number.isFinite(x.tempo)&&x.tempo>=30&&x.tempo<=300&&Array.isArray(x.beats)&&x.beats.length>=3&&x.beats.every((v,i)=>Number.isFinite(v)&&v>=0&&v<=d&&(!i||v>x.beats[i-1]));
    const b=good(btc),c=good(crema);if(!b&&!c)return {tempo:legacy.tempo,beats:legacy.beats};
    if(b&&!c)return {tempo:btc.tempo,beats:btc.beats};if(c&&!b)return {tempo:crema.tempo,beats:crema.beats};
    if(Math.abs(btc.tempo-crema.tempo)>Math.max(2,btc.tempo*.025))return {tempo:legacy.tempo,beats:legacy.beats};
    // Average only closely matching pulse grids; otherwise retain BTC's native estimate.
    if(btc.beats.length!==crema.beats.length||btc.beats.some((t,i)=>Math.abs(t-crema.beats[i])>.065))return {tempo:btc.tempo,beats:btc.beats};
    return {tempo:Math.round((btc.tempo+crema.tempo)/2),beats:btc.beats.map((t,i)=>(t+crema.beats[i])/2)};
  }
  return {refine,rhythm};
})();if(typeof module==='object')module.exports=api;else root.Harmony151=api;})(globalThis);
