// Only used at build time. The app reads bundled M4A files offline.
import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const folder='frontend/vendor/acoustic';await mkdir(folder,{recursive:true});
const base='https://raw.githubusercontent.com/facebookincubator/Meta-open-sound/meta-steel-guitar-v1.0.0/systems/instruments/meta-steel-guitar/';
const notes=['C','Cs','D','Ds','E','F','Fs','G','Gs','A','As','B'];
const roots=[64,59,55,50,45,40],strings=['HighE','B','G','D','A','LowE'];
const rows=[];
for(let s=0;s<6;s++)for(const f of [0,5,10,15,20]){const midi=roots[s]+f,name=notes[midi%12]+(Math.floor(midi/12)-1),stem=`INSGuitarSteel_String${strings[s]}_Vel02_${name}_01`,file=`s${s}-${midi}.m4a`,path=`${folder}/${file}`;let b;try{b=await readFile(path);}catch{}if(!b||b.length<1000||b.toString('ascii',4,8)!=='ftyp'){const r=await fetch(base+'ogg/'+stem+'.ogg',{signal:AbortSignal.timeout(90000)});if(!r.ok)throw Error('Acoustic sample '+stem+': '+r.status);const ogg=Buffer.from(await r.arrayBuffer());if(ogg.toString('ascii',0,4)!=='OggS')throw Error('Invalid OGG '+stem);const temp=`${folder}/${stem}.ogg`;await writeFile(temp,ogg);execFileSync('ffmpeg',['-v','error','-y','-i',temp,'-t','5','-ac','1','-ar','44100','-c:a','aac','-b:a','128k',path]);await (await import('node:fs/promises')).unlink(temp);b=await readFile(path);}rows.push({s,midi,file,sha256:createHash('sha256').update(b).digest('hex')});}
await writeFile(`${folder}/manifest.json`,JSON.stringify({source:'Meta Steel Guitar v1.0.0',license:'CC0-1.0',samples:rows},null,2));console.log('Acoustic steel guitar samples:',rows.length);
