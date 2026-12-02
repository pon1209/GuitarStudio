import * as ort from './ort/ort.webgpu.min.mjs';
import {estimateRhythm} from './tempo-core.mjs';
import {features,predict,FRAMES,BINS,CLASSES} from './btc-core.mjs';
const progress=(n,msg)=>postMessage({type:'progress',n,msg});
self.onmessage=async({data})=>{if(data.type!=='analyze')return;let session;try{
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('./ort/',import.meta.url).href;
progress(5,'BTC · Cargando modelo ONNX…');session=await ort.InferenceSession.create(new URL('./model/btc_chords.onnx',import.meta.url).href,{executionProviders:['wasm'],graphOptimizationLevel:'all'});
if(session.inputNames[0]!=='cqt'||!session.outputNames.includes('logits'))throw Error('El modelo no corresponde al BTC compatible.');
const feat=features(data.audio,p=>progress(8+Math.round(42*p),'BTC · Extrayendo espectro CQT… '+Math.round(p*100)+'%'));
const logits=new Float32Array(feat.count*CLASSES),weights=new Float32Array(feat.count);let window=0;
const events=await predict(feat,async input=>{const tensor=new ort.Tensor('float32',input,[1,FRAMES,BINS]);let r;try{r=await session.run({cqt:tensor});const t=r.logits;if(t.dims.join(',')!=='1,108,170')throw Error('Dimensiones BTC incompatibles');const values=Float32Array.from(t.data),s=window++*54,n=Math.min(FRAMES,feat.count-s),last=s+FRAMES>=feat.count;for(let i=0;i<n;i++){const w=Math.min(s===0?27:i+1,last?27:FRAMES-i,27)/27;weights[s+i]+=w;for(let k=0;k<CLASSES;k++)logits[(s+i)*CLASSES+k]+=values[i*CLASSES+k]*w;}return values;}finally{tensor.dispose?.();if(r)for(const v of Object.values(r))v.dispose?.();}},p=>progress(50+Math.round(49*p),'BTC · Reconociendo acordes… '+Math.round(p*100)+'%'));
for(let i=0;i<feat.count;i++)for(let k=0;k<CLASSES;k++)logits[i*CLASSES+k]/=weights[i]||1;
postMessage({type:'result',events,logits,frames:feat.count,...estimateRhythm(data.audio,22050),key:''},[logits.buffer]);
}catch(e){postMessage({type:'error',message:e.message||String(e)})}finally{await session?.release?.()}};
