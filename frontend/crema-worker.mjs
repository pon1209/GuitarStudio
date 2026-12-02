import * as ort from './ort/ort.webgpu.min.mjs';
import {estimateRhythm} from './tempo-core.mjs';
import {decodeTags,HOP} from './crema-core.mjs';
const progress=(n,msg)=>postMessage({type:'progress',n,msg});
self.onmessage=async({data})=>{if(data.type!=='analyze')return;let session,output,input;try{
 ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('./ort/',import.meta.url).href;
 progress(5,'CREMA · Cargando modelo ONNX…');
 session=await ort.InferenceSession.create(new URL('./model/crema_chords.onnx',import.meta.url).href,{executionProviders:['wasm'],graphOptimizationLevel:'all'});
 if(!session.inputNames.includes('audio')||!session.outputNames.includes('chord_tag'))throw Error('El modelo no corresponde a CREMA compatible.');
 const audio=data.audio;if(!(audio instanceof Float32Array)||audio.length<HOP)throw Error('Audio demasiado corto o inválido');
 for(let i=0;i<audio.length;i++)audio[i]=Math.max(-1,Math.min(1,audio[i]));
 progress(12,'CREMA · Analizando audio completo (puede tardar)…');
 input=new ort.Tensor('float32',audio,[1,audio.length]);output=await session.run({audio:input},['chord_tag','chord_pitch','chord_root','chord_bass']);
 const t=output.chord_tag,frames=Math.floor(audio.length/HOP);if(t.dims.join(',')!==`${frames},170`)throw Error('Dimensiones CREMA incompatibles: '+t.dims.join(','));
 progress(94,'CREMA · Organizando acordes y estimando BPM…');
 postMessage({type:'result',events:decodeTags(t.data,frames),...estimateRhythm(audio,44100),evidence:{tags:Float32Array.from(t.data),pitch:output.chord_pitch.data.slice(),root:output.chord_root.data.slice(),bass:output.chord_bass.data.slice(),frames,hop:HOP/44100},key:''});
}catch(e){postMessage({type:'error',message:e.message||String(e)})}finally{if(output)for(const t of Object.values(output))t.dispose?.();input?.dispose?.();await session?.release?.()}};
