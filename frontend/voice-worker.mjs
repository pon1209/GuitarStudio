import {separate,wav,RATE,F,T} from './voice-core.mjs';
const progress=(n,msg)=>postMessage({type:'progress',n,msg});
self.onmessage=async({data})=>{const sessions=[];try{
 const channels=[data.left,data.right];let output;
  const ort=await import('./ort/ort.webgpu.min.mjs');ort.env.wasm.numThreads=self.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||2):1;ort.env.wasm.wasmPaths=new URL('./ort/',import.meta.url).href;
  progress(5,'Cargando separación neuronal…');
  for(const filename of ['spleeter-vocals.onnx','spleeter-accompaniment.onnx']){
   const s=await ort.InferenceSession.create(new URL('./model/'+filename,import.meta.url).href,{executionProviders:['wasm'],graphOptimizationLevel:'all'});sessions.push(s);
   if(s.inputNames.length!==1||s.outputNames.length!==1)throw Error('Modelo de separación incompatible.');
  }
  output=await separate(channels,async x=>{
   const input=new ort.Tensor('float32',x,[2,1,T,F]),predictions=[];
   try{for(const s of sessions){const res=await s.run({[s.inputNames[0]]:input});const t=res[s.outputNames[0]];try{if(t.dims.join(',')!==`2,1,${T},${F}`)throw Error('Dimensiones neuronales incompatibles: '+t.dims.join(','));predictions.push(Float32Array.from(t.data));}finally{t.dispose?.();}}return predictions;}finally{input.dispose?.();}
  },p=>progress(10+85*p,'Separando voz con IA… '+Math.round(p*100)+'%'));
 progress(96,'Preparando pista instrumental…');const bytes=wav(output);postMessage({type:'result',bytes},[bytes]);
 }catch(e){postMessage({type:'error',message:e.message||String(e)})}finally{for(const s of sessions)try{await s.release?.()}catch{}}};
