/* The original browser engines remain intact. Tauri uses the packaged CPU engine. */
(function(root){'use strict';
 const headers={'x-studio-request':'1'};
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const check=signal=>{if(signal?.aborted)throw new DOMException('Cancelado','AbortError')};
 async function analyze(file,{signal,cache,progress=()=>{}}={}){
  check(signal);
  const key='native-160|'+[file.name,file.size,file.lastModified].join('|');
  const cached=cache?.get(key);if(cached?.hybrid){progress(100,'Análisis recuperado');return cached.hybrid}
  const id=crypto.randomUUID(),url='/native-analysis/'+id;
  const cancel=()=>fetch(url+'/cancel',{method:'POST',headers,keepalive:true}).catch(()=>{});
  signal?.addEventListener('abort',cancel,{once:true});
  let started=false;
  try{
   progress(0,'Preparando audio local…');
   const ext=(file.name.split('.').pop()||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
   const r=await fetch(url,{method:'POST',headers:{...headers,'x-studio-audio-ext':ext,'content-type':'application/octet-stream'},body:file});
   const v=await r.json();if(!r.ok)throw Error(v.error||'No se pudo iniciar el análisis local');
   started=true;check(signal);
   for(;;){
    check(signal);
    const res=await fetch(url,{headers,cache:'no-store',signal});const s=await res.json();
    if(!res.ok||s.status==='error')throw Error(s.error||'Error del análisis local');
    if(s.status==='complete'){
     const a=s.result;if(!a||!Array.isArray(a.events)||!a.events.some(e=>e.label!=='N'))throw Error('Resultado de acordes inválido');
     if(!a.engineWarning&&cache){cache.set(key,{hybrid:a});while(cache.size>5)cache.delete(cache.keys().next().value)}
     progress(100,'Análisis terminado');return a;
    }
    if(s.status!=='running')throw Error('Estado de análisis inválido');
    progress(Number(s.n)||0,s.msg||'Analizando…');await sleep(250);
   }
  }finally{signal?.removeEventListener('abort',cancel);if(started&&signal?.aborted)cancel()}
 }
 root.HybridAnalysis={...root.HybridAnalysis,analyze};
})(globalThis);
