const F=require('../frontend/harmony-151.js');
const count=(function syntheticTests(F){
  const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
  const P={normalize:x=>x};
  function fixture(labels,d=.6,hop=.1,tones=[2,6,9],bassNote=6){
    const frames=Math.ceil(d/hop),pitch=new Float32Array(frames*12),bass=new Float32Array(frames*13),ab=new Float32Array(frames*12);
    for(let i=0;i<frames;i++){for(const k of tones)pitch[i*12+k]=1;bass[i*13+bassNote]=.95;ab[i*12+bassNote]=.95;}
    const events=labels.map(([t,label])=>({t,label,confidence:.95}));const a={duration:d,tempo:100,events};return [a,{...a,evidence:{frames,hop,pitch,bass}},{frames,hop,pitch,bass:ab}];
  }
  let [b,c,a]=fixture([[0,'D:maj']]);assert(F.refine(b,c,b.events,a,P)[0].label==='D:maj/F#','inversion corroborated');
  a.bass.fill(0);assert(F.refine(b,c,b.events,a,P)[0].label==='D:maj','no inversion without acoustic bass');
  [b,c,a]=fixture([[0,'D:maj'],[.2,'N'],[.3,'D:maj']],.6,.1,[2,6,9],2);
  assert(F.refine(b,c,b.events,a,P).length===1,'bridge supported gap');
  a.pitch.fill(0);assert(F.refine(b,c,b.events,a,P).some(x=>x.label==='N'),'preserve silence');
  [b,c,a]=fixture([[0,'N'],[.1,'D:maj'],[.4,'N']],.6,.1,[2,6,9],2);
  assert(F.refine(b,c,b.events,a,P)[0].label==='N'&&F.refine(b,c,b.events,a,P).at(-1).label==='N','preserve edges');
  [b,c,a]=fixture([[0,'D:maj'],[.1,'G:maj'],[.2,'D:maj']],.6,.1,[2,6,9],2);assert(F.refine(b,c,b.events,a,P).length===3,'keep fast agreed changes');
  [b,c,a]=fixture([[0,'D:sus4']],.6,.1,[2,7,9],2);assert(F.refine(b,c,b.events,a,P)[0].label==='D:sus4','suspended chord retained');
  const old=[{t:0,label:'D:maj',confidence:.9},{t:.3,label:'G:maj',confidence:.9}];b={duration:.8,events:[{t:0,label:'D:maj'},{t:.34,label:'G:maj'}]};c={duration:.8,events:[{t:0,label:'D:maj'},{t:.36,label:'G:maj'}],evidence:{frames:8,hop:.1,pitch:new Float32Array(96)}};assert(Math.abs(F.refine(b,c,old,null,P)[1].t-.35)<1e-8,'joint boundary');
  const r=F.rhythm({duration:3,tempo:120,beats:[0,.5,1,1.5]},{tempo:121,beats:[.02,.52,1.02,1.52]},{tempo:120,beats:[0,.5,1,1.5]});assert(Math.abs(r.beats[0]-.01)<1e-8,'pulse consensus');
  assert(F.rhythm({duration:3,tempo:120,beats:[0,.5,1,1.5]},{tempo:60,beats:[0,1,2]},{tempo:120,beats:[0,.5,1,1.5]}).tempo===120,'do not average octaves');
  assert(F.refine(b,{events:[]},old,null,P)===old,'fallback missing evidence');
  return 11;
})(F);
console.log('Harmony 15.1: '+count+' cases passed');
