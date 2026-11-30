const assert=require('node:assert/strict'),C=require('../frontend/lines-142-core.js');
for(const [w,n] of [[600,8],[899,8],[900,12],[1199,12],[1200,16],[1799,16],[1800,24]])assert.equal(C.perRow('auto',w),n);
for(const n of [8,12,16,24]){
 assert.equal(C.perRow(String(n),100),n);
 const g=C.grid(Array.from({length:48},(_,i)=>i*.5),24,120,n);
 assert.equal(g.per,n);assert.equal(g.count,48/n);
 assert.deepEqual(C.position(g,n*.5),{row:1,percent:0,beat:0});
 assert.equal(C.position(g,24).percent,100);
 const r=C.rows(g,[{t:n*.5-.25,end:n*.5+.5,label:'D'}]);
 assert.equal(r[0].parts[0].width,50/n);assert.equal(r[1].parts[0].width,100/n);
 assert.equal(r[1].parts[0].start,n*.5);
 for(const t of [0,1.1,4.2,8,12.3,24])assert(Math.abs(C.timeAt(g,C.beatAt(g,t))-t)<1e-8);
}
console.log('14.3 adaptive row sizes, cursor boundaries, chord splitting and time preservation passed');
