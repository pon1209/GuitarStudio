(function(root){'use strict';
function align(rows,d,enabled=true){if(!enabled||!rows.length||!Array.isArray(d.beats)||d.beats.length<2)return rows;const beats=[...new Set(d.beats.filter(Number.isFinite))].sort((a,b)=>a-b);if(beats.length<2)return rows;
const bounds=[...new Set(rows.flatMap(e=>[e.t,e.end]))].sort((a,b)=>a-b),locked=new Set(rows.filter(e=>e.manual||e.label==='N'||e.held).flatMap(e=>[e.t,e.end]));
const nearest=t=>{let lo=0,hi=beats.length;while(lo<hi){const m=(lo+hi)>>1;if(beats[m]<t)lo=m+1;else hi=m;}const a=beats[lo-1],b=beats[lo];const n=a===undefined?b:b===undefined?a:t-a<=b-t?a:b;const gap=a!==undefined&&b!==undefined?b-a:60/(d.tempo||100);return Math.abs(n-t)<=Math.min(.15,gap*.30)&&n>0&&n<d.duration?n:t;};
const mapped=bounds.map(t=>t<=0||t>=d.duration||locked.has(t)?t:nearest(t));
for(let i=1;i<mapped.length;i++){if(mapped[i]-mapped[i-1]<.02){mapped[i-1]=bounds[i-1];mapped[i]=bounds[i];}}
if(mapped.some((v,i)=>i&&v<=mapped[i-1]))return rows;
const m=new Map(bounds.map((v,i)=>[v,mapped[i]]));return rows.map(e=>({...e,originalStart:e.originalStart??e.t,originalEnd:e.originalEnd??e.end,t:m.get(e.t),end:m.get(e.end)}));}
if(typeof module==='object'&&module.exports){module.exports={align};return;}
let enabled=true;try{enabled=localStorage.getItem('studio-lines-align')!=='false';}catch{}
root.StudioBeat161={get enabled(){return enabled},align:(rows,d)=>align(rows,d,enabled),set(v){enabled=!!v;try{localStorage.setItem('studio-lines-align',String(enabled));}catch{}const b=document.getElementById('beatAlign161');if(b)b.checked=enabled;root.StudioSession?.invalidateBeat161();}};
function init(){const h=document.querySelector('#studioPulse .studio-head');if(!h)return;const label=document.createElement('label');label.className='beat-align161';const b=document.createElement('input');b.type='checkbox';b.id='beatAlign161';b.checked=enabled;b.onchange=()=>root.StudioBeat161.set(b.checked);label.append(b,document.createTextNode(' Alinear al pulso'));h.append(label);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(globalThis);
