from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,os,json,wave,struct,io,math
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1] / 'frontend')
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler);threading.Thread(target=server.serve_forever,daemon=True).start()
analysis={'schema':3,'duration':12,'events':[{'t':0,'label':'G:maj'},{'t':4,'label':'C:maj'},{'t':8,'label':'G:maj'}],'beats':[i*.75 for i in range(16)],'waveform':[.3]*100,'tempo':80}
buf=io.BytesIO()
with wave.open(buf,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(44100);w.writeframes(b''.join(struct.pack('<hh',int(7000*math.sin(2*math.pi*440*i/44100)),int(7000*math.sin(2*math.pi*440*i/44100))) for i in range(44100*12)))
blob=buf.getvalue(); errors=[];store={};id='a'*64
store[f'/studio-data/{id}/analysis']=analysis
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM', '/usr/bin/chromium'),args=['--no-sandbox']);page=browser.new_page(viewport={'width':1440,'height':950});page.set_default_timeout(3500);page.on('pageerror',lambda e:errors.append(str(e)))
 def api(route):
  from urllib.parse import urlsplit
  url=urlsplit(route.request.url).path;method=route.request.method
  if method=='POST':
   if route.request.post_data:
    try:store[url]=json.loads(route.request.post_data)
    except:pass
   route.fulfill(status=204);return
  if url in store:route.fulfill(json=store[url]);return
  if url.endswith('/catalog'):route.fulfill(json=[]);return
  if url.endswith('/instrumental'):route.fulfill(body=blob,content_type='audio/wav');return
  route.fulfill(status=404)
 from pathlib import Path
 import re,base64
 html=Path('index.html').read_text();html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+Path(m[1]).read_text()+'</style>',html)
 html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+Path(m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
 fixture="<script>window.mockStore=STORE;window.fetch=async(url,opts={})=>{const u=String(url);if(opts.method==='POST'){try{mockStore[u]=JSON.parse(opts.body)}catch{}return new Response(null,{status:204});}if(u in mockStore)return new Response(JSON.stringify(mockStore[u]));if(u.endsWith('/catalog'))return new Response('[]');if(u.endsWith('/instrumental'))return new Response(Uint8Array.from(atob(BLOB),c=>c.charCodeAt(0)),{headers:{'Content-Type':'audio/wav'}});return new Response(null,{status:404});};</script>".replace('STORE',json.dumps(store)).replace('BLOB',json.dumps(base64.b64encode(blob).decode()));html=html.replace('<body>','<body>'+fixture)
 page.set_content(html,wait_until='load');page.wait_for_timeout(400);page.evaluate("ProStore.id=async()=> 'a'.repeat(64)")
 print('init errors',errors,flush=True)
 page.locator('input[type=file]').first.set_input_files({'name':'Demo.wav','mimeType':'audio/wav','buffer':blob});page.wait_for_timeout(1100);print('status',page.locator('#analysisStatus').inner_text(),flush=True);assert page.evaluate('!!StudioSession.get().base')

 out=Path(os.environ.get('GS_SCREENSHOTS','/tmp/gs131-shots'));out.mkdir(exist_ok=True)
 page.locator('#chordViewMode').select_option('focus');page.wait_for_timeout(200);assert page.locator('#focusUpcoming131 button').count()==3;assert page.locator('#focus13Progress').count()==0
 assert page.locator('#focusUpcoming131 button').first.inner_text().startswith('G');page.screenshot(path=str(out/'Concentracion.png'))
 page.evaluate('StudioSession.seek(5)');page.wait_for_timeout(200);assert page.locator('#focusUpcoming131 button').count()==2;assert page.locator('#focusUpcoming131 button').first.inner_text().startswith('C')
 page.locator('#chordViewMode').select_option('simple');assert page.locator('#pulseCanvas').is_visible()
 # Master gain affects actual decoded samples, not just the displayed control value.
 page.locator('#transportPlay').click();page.wait_for_timeout(350);assert page.evaluate('!!StudioSession.audio().__studioGain')
 page.evaluate("""()=>{const g=StudioSession.audio().__studioGain;window.testAnalyser=g.context.createAnalyser();testAnalyser.fftSize=2048;g.connect(testAnalyser);window.getRms=()=>{const a=new Float32Array(testAnalyser.fftSize);testAnalyser.getFloatTimeDomainData(a);return Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length)}}""")
 def level(value):
  page.eval_on_selector('#studioVolume', '(e,v)=>{e.value=v;e.dispatchEvent(new Event("input"))}',value);page.wait_for_timeout(220);return page.evaluate('getRms()')
 high=level(100);quarter=level(25);muted=level(0);print('audio RMS 100%, 25%, 0%',high,quarter,muted,flush=True);assert high>.02 and .18<quarter/high<.32 and muted<.0001
 level(100);page.locator('#transportPlay').click();page.locator('#nav-library').click();page.locator('#shapeCapo131').select_option('2');page.locator('#shapeQuery').fill('D');page.locator('#shapeFind').click();assert page.locator('#shapeName').inner_text()=='C';assert 'D' in page.locator('#shapeCapoInfo131').inner_text();assert page.evaluate('StudioSession.get().capo')==0
 page.screenshot(path=str(out/'Acordes_capo.png'))
 page.locator('#shapePitch131').select_option('shape');assert page.locator('#shapeQuery').input_value()=='C';assert 'D' in page.locator('#shapeCapoInfo131').inner_text()
 page.locator('#nav-pdf').click();page.locator('#pdfEditorList button').first.click();assert page.locator('#pdfPositionPreview131 svg').count()==1;page.locator('#pdfPositionGrid131 button').nth(1).click();page.screenshot(path=str(out/'PDF_editor.png'))
 page.locator('#pdfPositionName131').fill('Am7');page.wait_for_timeout(100);assert page.locator('#pdfPositionPreview131 svg').count()==1;page.locator('#pdfPositionSection131').select_option('Coro');page.locator('#pdfPositionApply131').click();assert 'Am7' in page.locator('#pdfEditorList button').first.inner_text();assert 'Coro' in page.locator('#pdfEditorList button').first.inner_text();assert page.evaluate('StudioSession.snapshot().corrections.length')==0
 page.locator('#pdfEditorList button').nth(1).click();page.locator('#pdfPositionExclude131').check();page.locator('#pdfPositionApply131').click();assert 'Excluido' in page.locator('#pdfEditorList button').nth(1).inner_text()
 page.screenshot(path=str(out/'PDF_lista.png'))
 # Capture real PDF blobs instead of the native save handler (not available in this browser).
 page.evaluate("""()=>{window.StudioSave=async(b,n)=>{window.savedPdf={name:n,bytes:Array.from(new Uint8Array(await b.arrayBuffer()))};return '/demo/'+n}}""")
 page.locator('#pdfDiagrams').check();page.locator('#pdfDownload').click();page.wait_for_timeout(160);saved=page.evaluate('savedPdf');assert saved['name'].endswith('.pdf');assert bytes(saved['bytes']).startswith(b'%PDF-');(out/'PDF_export_test.pdf').write_bytes(bytes(saved['bytes']))
 page.locator('#help131Toggle').click();assert page.locator('#helpWorkspace131').is_visible();assert page.locator('#helpContent131 details').count()==5;page.locator('#helpContent131 details').first.locator('summary').click();page.screenshot(path=str(out/'Ayuda.png'))
 manual64=base64.b64encode(Path('help/manual-es.pdf').read_bytes()).decode();page.evaluate("""b=>{const prev=window.fetch;window.fetch=(url,opts)=>String(url)==='/help/manual-es.pdf'?Promise.resolve(new Response(Uint8Array.from(atob(b),c=>c.charCodeAt(0)),{headers:{'Content-Type':'application/pdf'}})):prev(url,opts)}""",manual64);page.locator('#helpContent131 .help-actions131 button').click();page.wait_for_timeout(200);assert page.evaluate('savedPdf.name')=='Guitar_Studio_13.1_Manual_ES.pdf';assert page.evaluate('savedPdf.bytes.length')==len(Path('help/manual-es.pdf').read_bytes())
 page.evaluate("StudioI18n.setLanguage('ja')");assert 'ユーザーガイド' in page.locator('#helpContent131').inner_text();page.evaluate("StudioI18n.setLanguage('en')");assert 'User guide' in page.locator('#helpContent131').inner_text();page.evaluate("StudioI18n.setLanguage('es')");page.locator('#helpBack131').click();assert page.locator('#pulseCanvas').is_visible()
 page.locator('#nav-practice').click();page.wait_for_timeout(150);page.screenshot(path=str(out/'Practica.png'));page.locator('#nav-session').click();page.locator('#prefs123Toggle').click();page.screenshot(path=str(out/'Preferencias.png'));page.locator('#prefs123Toggle').click()
 print('13.1 focus/capo/PDF/help/normal audio tested; errors:',errors,flush=True);assert not errors
 browser.close()
server.shutdown()
