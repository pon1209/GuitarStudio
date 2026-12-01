// Offline macOS chord analysis. Native CPU ONNX Runtime; unchanged model weights and core algorithms.
import {readFileSync,writeFileSync,renameSync,mkdtempSync,rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import * as ort from 'onnxruntime-node';
import {features,predict,FRAMES,BINS,CLASSES,HOP as BTC_HOP,SR as BTC_SR} from './btc-core.mjs';
import {decodeTags,HOP as CREMA_HOP,SR as CREMA_SR} from './crema-core.mjs';
import {estimateRhythm} from './tempo-core.mjs';
import Practice from './practice-core.js';
import {fuseNative} from './native-fusion.mjs';
import Harmony151 from './harmony-151.js';
const dir=dirname(fileURLToPath(import.meta.url)),[source,resultFile,progressFile]=process.argv.slice(2);
const atomic=(path,obj)=>{writeFileSync(path+'.tmp',JSON.stringify(obj));renameSync(path+'.tmp',path)};
let percent=0;
const report=(n,msg)=>{percent=Math.max(percent,Math.min(100,n));atomic(progressFile,{n:percent,msg})};
function pcm(file,rate,tmp){
  const out=join(tmp,'mono-'+rate+'.wav');
  execFileSync('/usr/bin/afconvert',['-f','WAVE','-d','LEF32@'+rate,'-c','1',file,out],{stdio:['ignore','ignore','pipe'],timeout:120000});
  const b=readFileSync(out);if(b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WAVE')throw Error('Formato PCM inválido');
  let fmt=null,bytes=null;
  for(let i=12;i+8<=b.length;){const n=b.readUInt32LE(i+4),start=i+8;if(start+n>b.length)throw Error('WAV incompleto');const tag=b.toString('ascii',i,i+4);if(tag==='fmt ')fmt=b.subarray(start,start+n);if(tag==='data')bytes=b.subarray(start,start+n);i=start+n+(n&1)}
  if(!fmt||!bytes||fmt.length<16||fmt.readUInt16LE(2)!==1||fmt.readUInt32LE(4)!==rate||fmt.readUInt16LE(14)!==32||bytes.length%4)throw Error('Conversión PCM no compatible');
  const format=fmt.readUInt16LE(0);if(format!==3&&!(format===65534&&fmt.length>=40&&fmt.readUInt16LE(24)===3))throw Error('Se esperaba PCM float32');
  const outPCM=new Float32Array(bytes.length/4);for(let i=0;i<outPCM.length;i++){const x=bytes.readFloatLE(i*4);outPCM[i]=Number.isFinite(x)?Math.max(-1,Math.min(1,x)):0}
  return outPCM;
}
const opts={executionProviders:['cpu'],graphOptimizationLevel:'all',intraOpNumThreads:2,interOpNumThreads:1};
const normalize=(events,d)=>events.filter(e=>e.t<d).map(e=>({...e,label:Practice.normalize(e.label)}));
const checkEvents=(events,name)=>{if(!events.length||!events.some(e=>e.label!=='N'))throw Error(name+' no detectó acordes válidos')};
async function btcAnalyze(audio,duration){
  report(6,'Analizando espectro musical…');
  const feat=features(audio,p=>report(6+21*p,'Extrayendo espectro musical…'));
  const session=await ort.InferenceSession.create(join(dir,'model','btc_chords.onnx'),opts);
  try{
    if(!session.inputNames.includes('cqt')||!session.outputNames.includes('logits'))throw Error('Contrato BTC incompatible');
    const accum=new Float32Array(feat.count*CLASSES),weights=new Float32Array(feat.count);let window=0;
    const events=await predict(feat,async input=>{
      const tensor=new ort.Tensor('float32',input,[1,FRAMES,BINS]);let r;
      try{r=await session.run({cqt:tensor});const t=r.logits;if(t.dims.join(',')!=='1,108,170')throw Error('Dimensiones BTC incompatibles: '+t.dims.join(','));
        const data=Float32Array.from(t.data),s=window++*54,n=Math.min(FRAMES,feat.count-s),last=s+FRAMES>=feat.count;
        for(let i=0;i<n;i++){const w=Math.min(s===0?27:i+1,last?27:FRAMES-i,27)/27;weights[s+i]+=w;for(let c=0;c<CLASSES;c++)accum[(s+i)*CLASSES+c]+=data[i*CLASSES+c]*w}return data;
      }finally{tensor.dispose?.();if(r)for(const t of Object.values(r))t.dispose?.()}
    },p=>report(27+20*p,'Reconociendo progresiones…'));
    for(let i=0;i<feat.count;i++)for(let c=0;c<CLASSES;c++)accum[i*CLASSES+c]/=weights[i]||1;
    const normalized=normalize(events,duration);checkEvents(normalized,'Primera etapa');
    return {events:normalized,logits:accum,frames:feat.count,...estimateRhythm(audio,BTC_SR)};
  }finally{await session.release()}
}
async function cremaAnalyze(audio,duration){
  report(49,'Verificando acordes y bajo…');
  const session=await ort.InferenceSession.create(join(dir,'model','crema_chords.onnx'),opts);let input,r;
  try{
    input=new ort.Tensor('float32',audio,[1,audio.length]);
    r=await session.run({audio:input},['chord_tag','chord_pitch','chord_root','chord_bass']);
    const t=r.chord_tag,frames=Math.floor(audio.length/CREMA_HOP);
    if(t.dims.join(',')!==frames+',170'||r.chord_pitch.data.length!==frames*12||r.chord_root.data.length!==frames*13||r.chord_bass.data.length!==frames*13)throw Error('Dimensiones CREMA incompatibles: '+t.dims.join(','));
    const tags=Float32Array.from(t.data),events=normalize(decodeTags(tags,frames),duration);checkEvents(events,'Segunda etapa');
    return {events,tags,frames,pitch:Float32Array.from(r.chord_pitch.data),root:Float32Array.from(r.chord_root.data),bass:Float32Array.from(r.chord_bass.data),...estimateRhythm(audio,CREMA_SR)};
  }finally{input?.dispose?.();if(r)for(const t of Object.values(r))t.dispose?.();await session.release()}
}
async function acoustic(audio){
  globalThis.self=globalThis;let result,error;
  globalThis.postMessage=d=>{if(d.result)result=d.result;else if(d.error)error=d.error;else if(Number.isFinite(d.progress))report(83+12*d.progress,'Verificación acústica…')};
  try{await import('./harmony-audio-worker.mjs');self.onmessage({data:{audio}});if(!result)throw Error(error||'Sin resultado acústico');return result}
  finally{delete globalThis.postMessage;delete globalThis.onmessage;delete globalThis.self}
}
async function main(){
  const tmp=mkdtempSync(join(tmpdir(),'guitar-pcm-'));
  try{
    report(1,'Preparando audio local…');const a=pcm(source,BTC_SR,tmp),b=pcm(source,CREMA_SR,tmp),duration=b.length/CREMA_SR;
    if(duration<.1||duration>360||!a.length)throw Error('Duración no admitida (máximo seis minutos)');
    let btc,crema,spectral;const warnings=[];
    try{btc=await btcAnalyze(a,duration)}catch(e){warnings.push('Primera etapa: '+e.message)}
    try{crema=await cremaAnalyze(b,duration)}catch(e){warnings.push('Segunda etapa: '+e.message)}
    if(!btc&&!crema)throw Error(warnings.join(' | '));
    let events,detailedEvents;
    if(btc&&crema){
      try{spectral=await acoustic(a)}catch(e){warnings.push('Verificación acústica: '+e.message)}
      report(96,'Combinando probabilidades y afinando cambios…');
      ({events,detailedEvents}=fuseNative(btc,crema,spectral,duration));
      const evidence={pitch:crema.pitch,root:crema.root,bass:crema.bass,frames:crema.frames,hop:CREMA_HOP/CREMA_SR};
      detailedEvents=Harmony151.refine({...btc,duration},{...crema,duration,evidence},detailedEvents,spectral,Practice);
    }else{events=(btc||crema).events;detailedEvents=events}
    const baseRhythm=btc?.tempo?btc:crema||btc,rhythm=btc&&crema?Harmony151.rhythm({...btc,duration},{...crema,duration},baseRhythm):baseRhythm,waveform=Array.from({length:480},(_,i)=>{let peak=0;for(let k=Math.floor(i*a.length/480);k<Math.floor((i+1)*a.length/480);k++)peak=Math.max(peak,Math.abs(a[k]));return peak});
    const result={duration,events,detailedEvents,tempo:rhythm.tempo||0,beats:rhythm.beats||[],key:'',waveform,harmonyVerified:!!spectral,engineWarning:warnings.length?warnings.join(' | '):null,enginesUsed:[btc?'BTC':null,crema?'CREMA':null].filter(Boolean)};
    atomic(resultFile,result);report(100,'Análisis terminado');
  }finally{rmSync(tmp,{recursive:true,force:true})}
}
try{if(!source||!resultFile||!progressFile)throw Error('Argumentos incompletos');await main()}catch(e){if(resultFile)atomic(resultFile,{error:String(e.message||e)});console.error(e);process.exitCode=1}
