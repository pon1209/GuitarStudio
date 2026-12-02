import {mkdir,cp,rm,copyFile,chmod,readFile,stat,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
const root='native-runtime';
execFileSync(process.execPath,['tests/fusion160.test.mjs'],{stdio:'inherit'});
if(process.platform!=='darwin'||process.arch!=='x64')throw Error('Compila el motor en macOS Intel con Node x64');
await rm(root,{recursive:true,force:true});await mkdir(join(root,'model'),{recursive:true});await mkdir(join(root,'node_modules'),{recursive:true});
await copyFile(process.execPath,join(root,'node'));await chmod(join(root,'node'),0o755);
for(const f of ['btc-core.mjs','crema-core.mjs','tempo-core.mjs','practice-core.js','harmony-151.js','fusion-160-core.mjs','harmony-audio-worker.mjs','tabcnn-core.mjs'])await copyFile(join('frontend',f),join(root,f));
for(const f of ['native-analysis.mjs','native-fusion.mjs'])await copyFile(join('native-src',f),join(root,f));
for(const f of ['btc_chords.onnx','crema_chords.onnx'])await copyFile(join('frontend/vendor/models',f),join(root,'model',f));
for(const n of ['onnxruntime-node','onnxruntime-common'])await cp(join('node_modules',n),join(root,'node_modules',n),{recursive:true});
const native=join(root,'node_modules/onnxruntime-node/bin/napi-v6');
for(const p of ['linux','win32','darwin/arm64'])await rm(join(native,p),{recursive:true,force:true});
const sign=f=>execFileSync('/usr/bin/codesign',['--force','--sign','-',f],{stdio:'inherit'});
sign(join(root,'node'));
execFileSync('/usr/bin/find',[join(root,'node_modules'),'-type','f','(', '-name','*.dylib','-o','-name','*.node',')','-exec','/usr/bin/codesign','--force','--sign','-','{}',';'],{stdio:'inherit'});
if(execFileSync('/usr/bin/lipo',['-archs',join(root,'node')],{encoding:'utf8'}).trim()!=='x86_64')throw Error('Node no es Intel');
execFileSync('/bin/bash',['scripts/test-native-engine.sh',join(root,'node'),root],{stdio:'inherit'});

// Only remove the browser copies after the real, two-model CPU test passes.
// The HTTP model endpoint reads these same signed application resources.
let saved=0;
for(const f of ['btc_chords.onnx','crema_chords.onnx']){
  const source=join('frontend/vendor/models',f),target=join(root,'model',f);
  const [a,b]=await Promise.all([readFile(source),readFile(target)]);
  if(!a.equals(b))throw Error('Duplicated model differs: '+f);
  saved+=(await stat(source)).size;
  await rm(source);
}
// Source maps and TypeScript declarations are not used at runtime. Keep all licenses.
async function prune(dir){
  for(const e of await readdir(dir,{withFileTypes:true})){
    const p=join(dir,e.name);
    if(e.isDirectory())await prune(p);
    else if(e.isFile()&&(/\.map$|\.d\.(ts|mts|cts)$/.test(e.name)))await rm(p);
  }
}
await prune(join(root,'node_modules'));
// Test the final pruned runtime, not just the staging copy.
execFileSync('/bin/bash',['scripts/test-native-engine.sh',join(root,'node'),root],{stdio:'inherit'});
console.log('Removed duplicate chord-model bytes: '+saved);
