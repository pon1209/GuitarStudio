from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,os,json,wave,struct,io,math
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1] / 'frontend')
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler);threading.Thread(target=server.serve_forever,daemon=True).start()
analysis={'schema':3,'duration':42,'events':[{'t':0,'label':'G:maj'},{'t':4,'label':'C:maj'},{'t':8,'label':'G:maj'},{'t':12,'label':'D:maj'},{'t':15,'label':'D:sus4'},{'t':18,'label':'E:min'},{'t':21,'label':'A:min'},{'t':24,'label':'C:maj'},{'t':27,'label':'D:maj'},{'t':30,'label':'G:maj'},{'t':36,'label':'C:maj'}],'beats':[i*.75 for i in range(56)],'waveform':[.3]*100,'tempo':80}
buf=io.BytesIO()
with wave.open(buf,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(16000);w.writeframes(b''.join(struct.pack('<hh',int(7000*math.sin(2*math.pi*440*i/16000)),int(7000*math.sin(2*math.pi*440*i/16000))) for i in range(16000*42)))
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
 import base64
 fixture="""window.mockStore=STORE;const nativeFetch=window.fetch.bind(window);window.fetch=async(url,opts={})=>{const u=String(url);if(u.includes('/acoustic/manifest.json'))return new Response(JSON.stringify({samples:[{midi:64,s:0,file:'test.wav'}]}));if(u.includes('/acoustic/test.wav')||u.endsWith('/instrumental'))return new Response(Uint8Array.from(atob(BLOB),c=>c.charCodeAt(0)),{headers:{'Content-Type':'audio/wav'}});if(!u.startsWith('/studio-'))return nativeFetch(url,opts);if(opts.method==='POST'){try{mockStore[u]=JSON.parse(opts.body)}catch{}return new Response(null,{status:204});}if(u in mockStore)return new Response(JSON.stringify(mockStore[u]));if(u.endsWith('/catalog'))return new Response('[]');return new Response(null,{status:404});};""".replace('STORE',json.dumps(store)).replace('BLOB',json.dumps(base64.b64encode(blob).decode()))
 import re
 html=Path('index.html').read_text();html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+Path(m[1]).read_text()+'</style>',html);html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+Path(m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
 fixture+=';const NativeWorker=window.Worker;window.Worker=function(url,...args){return new NativeWorker(url.includes("strum-133-worker")?URL.createObjectURL(new Blob(['+json.dumps(Path('strum-133-worker.js').read_text())+'],{type:"text/javascript"})):url,...args)};';html=html.replace('<body>','<body><script>'+fixture+'</script>');page.set_content(html,wait_until='load');page.wait_for_timeout(400);page.evaluate("ProStore.id=async()=> 'a'.repeat(64)")
 page.on('dialog',lambda d:d.accept())
 print('init errors',errors,flush=True)
 page.locator('input[type=file]').first.set_input_files({'name':'Demo.wav','mimeType':'audio/wav','buffer':blob});page.wait_for_timeout(1100);print('status',page.locator('#analysisStatus').inner_text(),flush=True);assert page.evaluate('!!StudioSession.get().base')

 out=Path(os.environ.get('GS_SCREENSHOTS','/tmp/gs143shots'));out.mkdir(exist_ok=True)
 page.locator('#chordViewMode').select_option('lines');page.wait_for_timeout(150)
 assert page.locator('#lineChord144 #studioChordDiagram svg').count()==1
 assert page.locator('.session-lower').is_hidden()
 assert page.locator('#lines142Scroll').evaluate('e=>e.clientHeight')>450
 page.locator('#lines143Size').select_option('8');page.evaluate('StudioSession.seek(13)');page.wait_for_timeout(100)
 assert page.locator('.lines142-cursor').count()==1
 assert page.locator('.lines142-chord.playing').inner_text()=='D'
 colors=page.locator('.lines142-chord').evaluate_all('es=>[...new Set(es.map(e=>getComputedStyle(e).backgroundColor))]');assert len(colors)==1,colors
 page.screenshot(path=str(out/'Lineas.png'))
 page.locator('#lineChord144 summary').click();assert page.locator('#studioChordDiagram').is_hidden();page.locator('#lineChord144 summary').click()
 page.locator('#lineTools144').click();assert page.locator('.desktop-right').is_hidden();page.locator('#lineTools144').click();assert page.locator('.desktop-right').is_visible()
 page.evaluate("StudioSession.seek(30)");page.wait_for_timeout(100);assert page.locator('.lines142-row.active').get_attribute('data-row')=='5'
 page.locator('#mixerToggle141').click();assert page.locator('#mixerRows141 input').count()==2;assert page.locator('#mix141-song').is_visible() and page.locator('#mix141-metro').is_visible();page.screenshot(path=str(out/'Mezclador.png'));page.locator('#mixerClose141').click()
 page.locator('#chordViewMode').select_option('simple');assert page.locator('.session-lower #studioCurrent').count()==1
 # The preview UI is exercised with extracted text/geometry from the supplied score; PDF.js binary not available in this environment.
 page.locator('#nav-tab').click();page.wait_for_timeout(100)
 page.evaluate("""()=>{const row={n:6,top:50,gap:7,left:15,right:385,bars:[15,200,385]};const items=[{text:'3',x:45,y:88,width:4,size:7},{text:'0',x:80,y:74,width:4,size:7},{text:'0',x:80,y:67,width:4,size:7},{text:'10',x:240,y:53,width:8,size:7},{text:'X',x:300,y:88,width:4,size:7}];window.preview144=SheetImport144.preview([{rows:[row],items}], 'Prueba PDF');}""")
 assert page.locator('#sheetApply144').is_enabled();assert page.locator('#sheetScore144 svg').count()>0;page.screenshot(path=str(out/'Importar.png'));page.locator('#sheetApply144').click();assert page.evaluate('window.preview144.then(r=>r.project.events.length>0)')
 # All string labels remain in ABC notation even in Spanish.
 assert page.locator('#tuneStrings .tune-string strong').all_text_contents()==['Auto','6 · E','5 · A','4 · D','3 · G','2 · B','1 · E']
 assert not errors,errors
 print('14.4 browser: full height, monochrome, SVG sidebar, collapsible tools, 2 mixer channels, restored simple mode, preview, ABC labels passed',flush=True);browser.close()
server.shutdown()
