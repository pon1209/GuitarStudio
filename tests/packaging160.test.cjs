const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync('src-tauri/src/main.rs','utf8'),conf=JSON.parse(fs.readFileSync('src-tauri/tauri.conf.json','utf8'));
assert.equal(conf.identifier,'studio.guitar.tauri.spleeter');assert.equal(conf.build.frontendDist,'../tauri-shell');assert.equal(conf.version,'16.1.0');assert(fs.existsSync('tauri-shell/index.html'));
assert(s.includes('Assets::get(&bundled)'));assert(s.includes('valid(&asset.data,name,hash)'));assert(s.includes('Assets::get(&format!("vendor/models/{n}"))'));assert(s.includes('Assets::get(&format!("vendor/ort/{n}"))'));
assert(fs.readFileSync('scripts/prepare-pro.mjs','utf8').includes("import('./prepare-models.mjs')"));assert.equal([...s.matchAll(/\("([^"]+\.onnx)","(https:\/\/[^"\n]+)","([a-f0-9]{64})"\)/g)].length,4);
console.log('Packaging 16: original models, embedded routes, stable identity passed');
