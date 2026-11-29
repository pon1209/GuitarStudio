const assert=require('node:assert/strict');const {validate,validAnalysis}=require('../frontend/projects-121.js');
const analysis={schema:3,duration:10,events:[{t:0,label:'G:maj'},{t:5,label:'D:7/F#'}],detailedEvents:[{t:0,label:'G:maj'},{t:4.9,label:'G:sus4'},{t:5,label:'D:7/F#'}],beats:[0,.5,1],waveform:[.1,.2],tempo:120};
const project={format:'gstudio',version:1,projects:[{item:{id:'a'.repeat(64),name:'Demo.mp3'},analysis,session:{capo:2,rate:1,corrections:[{t:0,end:1,label:'G:maj7'}],voicings:[['G:maj',[3,2,0,0,0,3]]],practice:{patterns:{0:['↓','↑','×','·']}}}}]};
assert(validAnalysis(analysis));assert.deepEqual(validate(JSON.parse(JSON.stringify(project))),project);
assert.throws(()=>validate({...project,projects:[project.projects[0],project.projects[0]]}));assert.throws(()=>validate({...project,version:2}));assert(!validAnalysis({...analysis,events:[{t:0,label:'<script>'}]}));assert(!validAnalysis({...analysis,beats:[1,0]}));assert.throws(()=>validate({...project,projects:[{...project.projects[0],session:{voicings:[['G:maj',[3,2,0,0,0,'<svg>']]]}}]}));console.log('Proyectos 12.1: formato, ida/vuelta JSON y rechazo de datos inválidos OK');

const timed={t:0,end:1,label:'G:maj',capo:2,f:[3,2,0,0,0,3]};
const withPosition=JSON.parse(JSON.stringify(project));withPosition.projects[0].session.eventVoicings=[timed];
assert.deepEqual(validate(JSON.parse(JSON.stringify(withPosition))),withPosition);
for(const bad of [{...timed,end:0},{...timed,capo:13},{...timed,f:[1,2,3,4,5,99]},{...timed,label:'<svg>'}]){const copy=JSON.parse(JSON.stringify(withPosition));copy.projects[0].session.eventVoicings=[bad];assert.throws(()=>validate(copy));}
console.log('Digitaciones por intervalo: exportación/importación y validación OK');
