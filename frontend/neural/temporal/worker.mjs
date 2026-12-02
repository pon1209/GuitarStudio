import * as ort from '../../ort/ort.webgpu.min.mjs';
import {extract,contextualPredict,decode,WINDOW,SAMPLE_RATE} from './core.mjs';
self.onmessage=async({data})=>{let session;try{
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('../../ort/',import.meta.url).href;
const r=await fetch(new URL('./labels.json',import.meta.url),{credentials:'same-origin'});if(!r.ok)throw Error('Model not yet available');const meta=await r.json();
if(meta.window!==WINDOW||meta.sampleRate!==SAMPLE_RATE||meta.labels.length!==121)throw Error('Invalid GS Neural 0.3 metadata');
session=await ort.InferenceSession.create(new URL('./gs-neural-03.onnx',import.meta.url).href,{executionProviders:['wasm'],graphOptimizationLevel:'all'});
const input=extract(data.audio,n=>self.postMessage({progress:.4*n}));
const pred=await contextualPredict(input,async x=>{const out=await session.run({features:new ort.Tensor('float32',x,[1,WINDOW,72])});return {chord:out.chord.data,bass:out.bass.data,boundary:out.boundary.data};},n=>self.postMessage({progress:.4+.59*n}));
const events=decode(input,pred,meta,data.audio.length/SAMPLE_RATE);self.postMessage({progress:1});self.postMessage({events});
}catch(e){self.postMessage({error:String(e.message||e)});}finally{await session?.release?.();}};
