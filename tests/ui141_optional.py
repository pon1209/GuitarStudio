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
 import base64
 fixture="""window.mockStore=STORE;const nativeFetch=window.fetch.bind(window);window.fetch=async(url,opts={})=>{const u=String(url);if(u.includes('/acoustic/manifest.json'))return new Response(JSON.stringify({samples:[{midi:64,s:0,file:'test.wav'}]}));if(u.includes('/acoustic/test.wav')||u.endsWith('/instrumental'))return new Response(Uint8Array.from(atob(BLOB),c=>c.charCodeAt(0)),{headers:{'Content-Type':'audio/wav'}});if(!u.startsWith('/studio-'))return nativeFetch(url,opts);if(opts.method==='POST'){try{mockStore[u]=JSON.parse(opts.body)}catch{}return new Response(null,{status:204});}if(u in mockStore)return new Response(JSON.stringify(mockStore[u]));if(u.endsWith('/catalog'))return new Response('[]');return new Response(null,{status:404});};""".replace('STORE',json.dumps(store)).replace('BLOB',json.dumps(base64.b64encode(blob).decode()))
 import re
 html=Path('index.html').read_text();html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+Path(m[1]).read_text()+'</style>',html);html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+Path(m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
 fixture+=';const NativeWorker=window.Worker;window.Worker=function(url,...args){return new NativeWorker(url.includes("strum-133-worker")?URL.createObjectURL(new Blob(['+json.dumps(Path('strum-133-worker.js').read_text())+'],{type:"text/javascript"})):url,...args)};';html=html.replace('<body>','<body><script>'+fixture+'</script>');page.set_content(html,wait_until='load');page.wait_for_timeout(400);page.evaluate("ProStore.id=async()=> 'a'.repeat(64)")
 page.on('dialog',lambda d:d.accept())
 print('init errors',errors,flush=True)
 page.locator('input[type=file]').first.set_input_files({'name':'Demo.wav','mimeType':'audio/wav','buffer':blob});page.wait_for_timeout(1100);print('status',page.locator('#analysisStatus').inner_text(),flush=True);assert page.evaluate('!!StudioSession.get().base')

 out=Path(os.environ.get('GS_SCREENSHOTS','/tmp/gs141shots'));out.mkdir(exist_ok=True)
 page.locator('#nav-tab').click();page.wait_for_timeout(150);assert page.locator('#tabTools141').is_visible();assert page.locator('#tabTools141 #tabDuration132').count()==1
 page.locator('#tabTools141 details').first.locator('summary').click();page.locator('#tabTitle132').fill('Mi composición');page.locator('#tabTitle132').press('Tab');page.locator('#tabTools141 details').first.locator('summary').click()
 for i in [0,2,3,5]:page.locator('.fret132 button').nth(i).click()
 assert len(page.evaluate('TabStudio132.get().events'))==4
 page.locator('#tabScore132 [data-event="1"]').first.click();page.locator('#tabTools141 button[data-tech="H"]').click();assert page.evaluate('TabStudio132.get().events[1].tech')=='H'
 page.locator('#tabTools141 button[data-tech="×"]').click();assert page.evaluate('TabStudio132.get().events[1].tech')=='×'
 page.locator('#tabUndo132').click();assert page.evaluate('TabStudio132.get().events[1].tech')=='H'
 page.locator('#tabStudio132 [data-mode=learn]').click();before=len(page.evaluate('TabStudio132.get().events'));page.locator('.fret132 button').nth(4).click();assert len(page.evaluate('TabStudio132.get().events'))==before
 page.locator('#tabStudio132 [data-mode=compose]').click();page.locator('#tabScore132 [data-event="1"]').first.click();page.evaluate('document.activeElement.blur()');page.wait_for_timeout(150);page.locator('.desktop-right').evaluate('(e)=>e.scrollTop=0');page.locator('.desktop-center').evaluate('(e)=>e.scrollTop=0');page.wait_for_timeout(100);page.screenshot(path=str(out/'Tab_Studio.png'))
 page.locator('#tabTools141 details').last.locator('summary').click();page.locator('#tabTools141').get_by_role('button',name='Vista previa',exact=True).click();assert page.locator('#tabPrintPreview141 svg').count()>0;page.locator('#tabPrintPreview141').get_by_role('button',name='Cerrar').click();page.locator('#nav-practice').click();assert not page.locator('#tabTools141').is_visible();page.locator('#mixerToggle141').click();assert page.locator('#mixerPanel141').is_visible()
 page.locator('#mix141-song').evaluate("e=>{e.value=25;e.dispatchEvent(new Event('input'))}");assert page.locator('#studioVolume').input_value()=='25'
 page.locator('#mix141-metro').evaluate("e=>{e.value=0;e.dispatchEvent(new Event('input'))}");assert page.evaluate('StudioMixer141.get().metro')==0
 # Render independent audio buses offline with actual signal.
 result=page.evaluate("""async()=>{StudioMixer141.set('notes',.25);StudioMixer141.set('tab',1);let out=[];for(const k of ['notes','metro','tab']){let c=new OfflineAudioContext(1,2205,44100),o=c.createOscillator();o.connect(StudioMixer141.bus(c,k));o.start();let b=await c.startRendering();out.push(Math.max(...b.getChannelData(0).map(Math.abs)));}return out;}""");assert abs(result[0]-.25)<.001 and result[1]==0 and abs(result[2]-1)<.001,result
 page.screenshot(path=str(out/'Mezclador.png'));page.locator('#mixerClose141').click();assert not page.locator('#mixerPanel141').is_visible()
 page.locator('#nav-tab').click();page.evaluate("StudioI18n.setLanguage('ja')");assert '音価' in page.locator('#tabTools141').inner_text();page.evaluate("StudioI18n.setLanguage('es')")
 assert not errors,errors
 print('14.1 browser: contextual tools, fret, techniques, undo, study, mixer isolation, navigation and languages passed',flush=True);browser.close()
server.shutdown()
