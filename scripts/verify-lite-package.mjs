import {readFile,stat,access} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
const root=process.argv[2];
if(!root)throw Error('Packaged NativeEngine path required');
const src=await readFile('src-tauri/src/main.rs','utf8');
for(const name of ['btc_chords.onnx','crema_chords.onnx']){
  const manifest=[...src.matchAll(/\("([^"]+\.onnx)","(https:\/\/[^"]+)","([a-f0-9]{64})"\)/g)].find(m=>m[1]===name);
  if(!manifest)throw Error('Missing manifest: '+name);
  const model=join(root,'model',name);
  const digest=createHash('sha256').update(await readFile(model)).digest('hex');
  if(digest!==manifest[3])throw Error('Packaged model differs: '+name);
  let duplicate=false;
  try{await access(join('frontend/vendor/models',name));duplicate=true;}catch(e){if(e.code!=='ENOENT')throw e;}
  if(duplicate)throw Error('Duplicate frontend model: '+name);
  console.log(name+' original SHA256 verified, bytes '+(await stat(model)).size);
}
for(const name of ['spleeter-vocals.onnx','spleeter-accompaniment.onnx'])await access(join('frontend/vendor/models',name));
console.log('Single-copy chord models and Spleeter staging verified');
