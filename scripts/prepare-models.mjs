// Download the exact existing ONNX weights at build time, never on the user's Mac.
import {readFile,mkdir,writeFile,rename,unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const source=await readFile('src-tauri/src/main.rs','utf8');
const rows=[...source.matchAll(/\("([^"]+\.onnx)","(https:\/\/[^"]+)","([a-f0-9]{64})"\)/g)].map(m=>m.slice(1));
const expected=['btc_chords.onnx','crema_chords.onnx','spleeter-vocals.onnx','spleeter-accompaniment.onnx'];
if(rows.length!==4||expected.some((name,i)=>rows[i][0]!==name))throw Error('Missing or unexpected original model manifest');
const dir='frontend/vendor/models';
await mkdir(dir,{recursive:true});
const digest=b=>createHash('sha256').update(b).digest('hex');
for(const [name,url,hash] of rows){
  const path=dir+'/'+name;let b;
  try{b=await readFile(path);}catch{if(name==='btc_chords.onnx'||name==='crema_chords.onnx'){try{const previous=await readFile('native-runtime/model/'+name);if(digest(previous)===hash){b=previous;await writeFile(path,b);}}catch{}}}
  if(b&&digest(b)===hash){console.log('Verified '+name);continue;}
  const r=await fetch(url,{signal:AbortSignal.timeout(300000)});
  if(!r.ok)throw Error('Model '+name+': '+r.status);
  b=Buffer.from(await r.arrayBuffer());
  if(digest(b)!==hash)throw Error('SHA256 mismatch: '+name);
  const tmp=path+'.tmp';
  try{await writeFile(tmp,b);await rename(tmp,path);}finally{await unlink(tmp).catch(()=>{});}
  console.log('Verified and bundled '+name);
}
