(function(root){'use strict';
const qualities={m:'min',min:'min',maj:'maj',m7:'min7',min7:'min7',m6:'min6',min6:'min6',6:'maj6',maj6:'maj6',mMaj7:'minmaj7',minmaj7:'minmaj7',m7b5:'hdim7',hdim7:'hdim7',7:'7',maj7:'maj7',dim:'dim',dim7:'dim7',aug:'aug',sus2:'sus2',sus4:'sus4'};
function label(s,P){s=s.replaceAll('♯','#').replaceAll('♭','b');if(/^(N\.?C\.?|N|-)$/i.test(s))return 'N';const m=/^([A-Ga-g])([#b]?)([A-Za-z0-9]*)(?:\/([A-Ga-g])([#b]?))?$/.exec(s);if(!m||m[3]&&!Object.hasOwn(qualities,m[3]))throw Error('Acorde no válido: '+s);const v=P.normalize(m[1].toUpperCase()+m[2]+':'+(qualities[m[3]]||'maj')+(m[4]?'/'+m[4].toUpperCase()+m[5]:''));if(v==='N')throw Error('Acorde no válido: '+s);return v;}
function parse(text,p,C,P,duration='bar'){
 text=String(text||'').trim();if(!text||text.length>10000)throw Error('Escribe los acordes primero (máximo 10000 caracteres).');const bar=C.barTicks(p.meter),out=[];
 const groups=text.includes('|')?text.split('|').map(s=>s.trim()).filter(Boolean):null;
 const emit=(token,ticks)=>{const l=label(token,P),f=l==='N'?null:P.shape(l);if(l!=='N'&&!f)throw Error('No hay digitación para '+token);const notes=f?f.map((v,i)=>({s:5-i,f:v})).filter(n=>n.f>=0):[];if(notes.some(n=>n.f>24-p.capo))throw Error('Digitación fuera del alcance con este capo: '+token);let first=true;while(ticks>0){const d=C.durations.find(v=>v<=ticks);if(!d)throw Error('Duración incompatible');out.push({d,notes:notes.map(n=>({...n})),...(first&&l!=='N'?{chord:P.display(l)}:{})});first=false;ticks-=d;if(out.length>1000)throw Error('Límite de 1000 eventos');}};
 const tokens=s=>s.split(/[\s,;]+/).filter(Boolean);
 if(groups){if(!groups.length)throw Error('Escribe al menos un acorde.');for(const group of groups){const ts=tokens(group),units=bar/120;if(!ts.length||units%ts.length!==0)throw Error('Los acordes del compás deben dividirse en duraciones iguales de semicorcheas: '+group);for(const t of ts)emit(t,bar/ts.length);}}
 else {const d=duration==='bar'?bar:Number(duration);if(!Number.isInteger(d)||d<120||d%120||d>1920)throw Error('Duración no válida');for(const t of tokens(text))emit(t,d);}
 if(!out.length)throw Error('Escribe al menos un acorde.');return out;
}
const api={label,parse};if(typeof module==='object'&&module.exports)module.exports=api;else root.ChordText145=api;
})(globalThis);
