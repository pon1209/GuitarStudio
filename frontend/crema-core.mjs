// CREMA ONNX model card: mono 44.1 kHz, hop 4096, lexicographic tag encoder.
export const SR=44100,HOP=4096,CLASSES=170;
const roots=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const qualities=['maj','min','aug','dim','maj6','min6','7','maj7','min7','dim7','hdim7','minmaj7','sus2','sus4'];
export const LABELS=Object.freeze([...roots.flatMap(r=>qualities.map(q=>r+':'+q)),'N','X'].sort());
export function decodeTags(data,frames){
 if(!Number.isInteger(frames)||frames<1||data.length!==frames*CLASSES)throw Error('Dimensiones CREMA incompatibles');
 const segments=[];let seg;
 for(let i=0;i<frames;i++){
  let best=0;const off=i*CLASSES;for(let j=0;j<CLASSES;j++){const p=data[off+j];if(!Number.isFinite(p)||p<0||p>1.00001)throw Error('Probabilidades CREMA inválidas');if(p>data[off+best])best=j;}
  const label=LABELS[best]==='X'?'N':LABELS[best],confidence=Math.min(1,data[off+best]);
  if(!seg||seg.label!==label){seg={t:i*HOP/SR,label,confidence,count:1};segments.push(seg)}else{seg.confidence=(seg.confidence*seg.count+confidence)/++seg.count;}
 }
 return segments.map(({count,...seg})=>seg);
}
