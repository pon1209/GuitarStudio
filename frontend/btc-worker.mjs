import * as ort from './ort/ort.webgpu.min.mjs';
import {estimateRhythm} from './tempo-core.mjs';
import {features,predict,FRAMES,BINS} from './btc-core.mjs';
const progress=(n,msg)=>postMessage({type:'progress',n,msg});
self.onmessage=async({data})=>{if(data.type!=='analyze')return;let session;try{
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('./ort/',import.meta.url).href;
progress(5,'BTC · Cargando modelo ONNX…');session=await ort.InferenceSession.create(new URL('./model/btc_chords.onnx',import.meta.url).href,{executionProviders:['wasm'],graphOptimizationLevel:'all'});
if(session.inputNames[0]!=='cqt'||!session.outputNames.includes('logits'))throw Error('El modelo no corresponde al BTC compatible.');
const feat=features(data.audio,p=>progress(8+Math.round(42*p),'BTC · Extrayendo espectro CQT… '+Math.round(p*100)+'%'));
const events=await predict(feat,async input=>{const r=await session.run({cqt:new ort.Tensor('float32',input,[1,FRAMES,BINS])});const t=r.logits;if(t.dims.join(',')!=='1,108,170')throw Error('Dimensiones BTC incompatibles');return t.data},p=>progress(50+Math.round(49*p),'BTC · Reconociendo acordes… '+Math.round(p*100)+'%'));
postMessage({type:'result',events,...estimateRhythm(data.audio,22050),key:''});
}catch(e){postMessage({type:'error',message:e.message||String(e)})}finally{await session?.release?.()}};
