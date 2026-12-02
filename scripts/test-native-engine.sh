#!/bin/bash
set -euo pipefail
NODE="$1"; ENGINE="$2"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
"$NODE" --input-type=module - "$TMP/test.wav" <<'JS'
import {writeFileSync} from 'node:fs';
const sr=44100,len=sr*8,b=Buffer.alloc(44+len*2);b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(len*2,40);
const chords=[[130.81,164.81,196],[98,123.47,146.83],[110,130.81,164.81],[87.31,110,130.81]];
for(let i=0;i<len;i++){const t=i/sr,k=Math.min(3,Math.floor(t/2)),local=t-k*2,env=Math.min(1,local*30,(2-local)*30);let v=0;for(const f of chords[k])v+=Math.sin(2*Math.PI*f*t)+.3*Math.sin(4*Math.PI*f*t);b.writeInt16LE(Math.round(v*.15*env*32767),44+i*2)}
writeFileSync(process.argv[2],b);
JS
"$NODE" "$ENGINE/native-analysis.mjs" "$TMP/test.wav" "$TMP/result.json" "$TMP/progress.json"
"$NODE" --input-type=module - "$TMP/result.json" <<'JS'
import {readFileSync} from 'node:fs';
const r=JSON.parse(readFileSync(process.argv[2],'utf8'));
if(r.enginesUsed?.length!==2||!r.harmonyVerified||r.engineWarning||!r.events?.some(e=>e.label!=='N')||!r.detailedEvents?.length||!Number.isFinite(r.duration)||Math.abs(r.duration-8)>.1)throw Error('Smoke test failed: '+JSON.stringify(r).slice(0,2000));
for(const list of [r.events,r.detailedEvents])if(!list.every((e,i)=>Number.isFinite(e.t)&&e.t>=0&&e.t<r.duration&&(!i||e.t>list[i-1].t)))throw Error('Invalid chord timeline');
console.log('Both real ONNX models and acoustic verification passed:',r.events.map(e=>e.label).join(' '));
JS
