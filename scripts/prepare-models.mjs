import {readFile,mkdir,writeFile,rename,unlink} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const source=await readFile('src-tauri/src/main.rs','utf8');
const rows=[...source.matchAll(/\("([^"]+\.onnx)","(https:\/\/[^"\n]+)","([a-f0-9]{64})"\)/g)].map(m=>m.slice(1));
const expected=['btc_chords.onnx','crema_chords.onnx','spleeter-vocals.onnx','spleeter-accompaniment.onnx'];
if(rows.length!==4||expected.some((name,i)=>rows[i][0]!==name))throw Error('Manifest original incorrecto');
const dir='frontend/vendor/models';await mkdir(dir,{recursive:true});
const digest=b=>createHash('sha256').update(b).digest('hex');
for(const [name,url,hash] of rows){const path=dir+'/'+name;let b;try{b=await readFile(path)}catch{}if(b&&digest(b)===hash)continue;const r=await fetch(url,{signal:AbortSignal.timeout(300000)});if(!r.ok)throw Error('Descarga '+name+': '+r.status);b=Buffer.from(await r.arrayBuffer());if(digest(b)!==hash)throw Error('SHA256 inválido: '+name);const tmp=path+'.tmp';try{await writeFile(tmp,b);await rename(tmp,path)}finally{await unlink(tmp).catch(()=>{})}console.log('Modelo original verificado: '+name);}
