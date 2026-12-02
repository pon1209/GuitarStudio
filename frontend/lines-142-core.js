(function(root){'use strict';
const PER_ROW=8, SIZES=[8,12,16,24];
function perRow(mode,width){const n=Number(mode);if(SIZES.includes(n))return n;return width>=1800?24:width>=1200?16:width>=900?12:8;}
function upper(a,t){let lo=0,hi=a.length;while(lo<hi){const m=(lo+hi)>>1;if(a[m]<=t)lo=m+1;else hi=m;}return lo;}
// Beat coordinates are piecewise linear in the original audio clock, not playback speed.
function grid(beats,duration,bpm,size=PER_ROW){const per=SIZES.includes(size)?size:PER_ROW;duration=Number(duration);if(!Number.isFinite(duration)||duration<=0)return null;const fallback=60/Math.max(30,Math.min(300,Number(bpm)||100));const detected=[...new Set((beats||[]).filter(t=>Number.isFinite(t)&&t>=0&&t<=duration))].sort((a,b)=>a-b).filter((t,i,a)=>!i||t-a[i-1]>=.015);const intervals=detected.slice(1).map((v,i)=>v-detected[i]).filter(v=>v>=.08&&v<=3);const median=a=>{const b=a.slice().sort((x,y)=>x-y);return b.length?b[Math.floor(b.length/2)]:fallback;};const first=median(intervals.slice(0,8)),last=median(intervals.slice(-8));const points=detected.length?[...detected]:[0];let leading=0;while(points[0]>0.000001){points.unshift(points[0]-first);leading++;}if(Math.abs(points[0])<.000001)points[0]=0;while(points.at(-1)<duration||(points.length-1)%per)points.push(points.at(-1)+last);const count=Math.ceil((points.length-1)/per);return {points,count,per,duration,leading,estimated:detected.length<2};}
function beatAt(g,t){const p=g.points,i=Math.max(0,Math.min(p.length-2,upper(p,t)-1));return i+Math.max(0,Math.min(1,(t-p[i])/(p[i+1]-p[i])));}
function timeAt(g,b){const p=g.points,v=Math.max(0,Math.min(p.length-1,b)),i=Math.min(p.length-2,Math.floor(v));return Math.max(0,Math.min(g.duration,p[i]+(v-i)*(p[i+1]-p[i])));}
function position(g,t){const per=g.per||PER_ROW;const b=beatAt(g,Math.max(0,Math.min(g.duration,t))),row=Math.min(g.count-1,Math.floor(b/per));return {row,percent:(b-row*per)*100/per,beat:Math.min(per-1,Math.floor(b-row*per))};}
function rows(g,events){const per=g.per||PER_ROW;const result=Array.from({length:g.count},(_,i)=>({i,parts:[]}));for(const e of events||[]){const a=Math.max(0,e.t),z=Math.min(g.duration,e.end);if(!Number.isFinite(a)||!Number.isFinite(z)||z<=a)continue;const start=beatAt(g,a),end=beatAt(g,z);for(let r=Math.floor(start/per);r<result.length&&r*per<end;r++){const offset=r*per,l=Math.max(start,offset),h=Math.min(end,offset+per);if(h-l<1e-8)continue;result[r].parts.push({...e,start:timeAt(g,l),stop:timeAt(g,h),left:(l-offset)*100/per,width:(h-l)*100/per});}}return result;}
function alignedRows(g,events,snap=true){
 const bounds=[...new Set(events.flatMap(e=>[e.t,e.end]).filter(t=>Number.isFinite(t)&&t>=0&&t<=g.duration))].sort((a,b)=>a-b);
 const exact=bounds.map(t=>beatAt(g,t)), mapped=exact.map((b,i)=>{const n=Math.round(b);return snap&&bounds[i]>0&&bounds[i]<g.duration&&Math.abs(n-b)<=.30?n:b;});
 // Do not collapse short chords, even if both endpoints round to the same beat.
 for(let i=1;i<mapped.length;i++)if(mapped[i]-mapped[i-1]<.000001){mapped[i-1]=exact[i-1];mapped[i]=exact[i];}
 // A restored boundary must not cross its preceding neighbour.
 if(mapped.some((b,i)=>i&&b<=mapped[i-1]))mapped.splice(0,mapped.length,...exact);
 const map=new Map(bounds.map((t,i)=>[t,mapped[i]]));
 const shifted=events.map(e=>({...e,originalStart:e.originalStart??e.t,originalEnd:e.originalEnd??e.end,t:timeAt(g,map.get(Math.max(0,e.t))??beatAt(g,e.t)),end:timeAt(g,map.get(Math.min(g.duration,e.end))??beatAt(g,e.end))}));
 return rows(g,shifted);
}
const api={PER_ROW,perRow,grid,beatAt,timeAt,position,rows,alignedRows};if(typeof module==='object'&&module.exports)module.exports=api;else root.StudioLinesCore142=api;
})(globalThis);
