import {mkdir,cp,readFile,writeFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
const dest='frontend/vendor'; await mkdir(dest,{recursive:true});
await mkdir(dest+'/ort',{recursive:true});
for(const name of ['ort.webgpu.min.mjs','ort-wasm-simd-threaded.jsep.mjs','ort-wasm-simd-threaded.jsep.wasm'])await cp('node_modules/onnxruntime-web/dist/'+name,dest+'/ort/'+name);
await cp('node_modules/signalsmith-stretch',dest+'/stretch',{recursive:true});
await cp('node_modules/@spotify/basic-pitch/model',dest+'/pitch-model',{recursive:true});
await build({stdin:{contents:`export {BasicPitch,outputToNotesPoly,noteFramesToTime} from '@spotify/basic-pitch';`,resolveDir:process.cwd()},bundle:true,platform:'browser',format:'esm',outfile:dest+'/pitch.mjs',minify:true,define:{'process.env.NODE_ENV':'"production"'}});
const base='https://huggingface.co/nilsbc/beat-this-onnx/resolve/main/';
for(const [name,hash] of [['beat_this_small0.onnx','53fda6e96afae7f44d898fa5f020272eda967a92839306bf7a3d0898fb8a0d9a'],['logmel.onnx','f5afa499f5a42b05ea89a214561170cd4b76f92d67d3227f7c9833e8d79bbb43']]){
 const path=dest+'/'+name;let bytes;try{bytes=await readFile(path)}catch{};if(!bytes||createHash('sha256').update(bytes).digest('hex')!==hash){const r=await fetch(base+name,{signal:AbortSignal.timeout(180000)});if(!r.ok)throw Error('Descarga '+name+': '+r.status);bytes=Buffer.from(await r.arrayBuffer());if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('SHA256 inválido '+name);await writeFile(path,bytes);}
}
for(const [url,name] of [[base+'LICENSE','beat-license.txt'],['https://raw.githubusercontent.com/Signalsmith-Audio/signalsmith-stretch/main/LICENSE.txt','stretch-license.txt']]){try{const r=await fetch(url);if(r.ok)await writeFile(dest+'/'+name,await r.text());}catch{}}
const modelFiles=await readdir(dest+'/pitch-model');if(!modelFiles.includes('model.json'))throw Error('Falta model.json de transcripción');
console.log('Dependencias de práctica preparadas.');
const tabBase='https://huggingface.co/cstr/tabcnn-onnx/resolve/c15524a6944febe68129d26c2a89eca455b5499d/';
for(const [name,hash] of [['tabcnn-gpfx.onnx','8d9ce59157bdab37fb4816d32d7f29f3da0cdbf3c7876707c819af4d1f88e6b7'],['tabcnn-cqt.bin','4e5dfa1f10f76545a30cbfd3224431503dbad943b1def78624632284e6df597a']]){
 const path=dest+'/'+name;let bytes;try{bytes=await readFile(path)}catch{};if(!bytes||createHash('sha256').update(bytes).digest('hex')!==hash){const r=await fetch(tabBase+name,{signal:AbortSignal.timeout(180000)});if(!r.ok)throw Error('Descarga '+name+': '+r.status);bytes=Buffer.from(await r.arrayBuffer());if(createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('SHA256 inválido '+name);await writeFile(path,bytes);}
}
