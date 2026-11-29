from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,os,json,wave,struct,io
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1] / 'frontend')
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler);threading.Thread(target=server.serve_forever,daemon=True).start()
analysis={'schema':3,'duration':12,'events':[{'t':0,'label':'G:maj'},{'t':4,'label':'C:maj'},{'t':8,'label':'G:maj'}],'beats':[i*.75 for i in range(16)],'waveform':[.3]*100,'tempo':80}
buf=io.BytesIO()
with wave.open(buf,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(44100);w.writeframes(struct.pack('<hh',100,100)*44100*12)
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
 page.locator('#chordViewMode').select_option('focus');page.wait_for_timeout(200);assert page.locator('#focus13').is_visible();assert page.locator('#focusNowSvg13 svg').count()==1;assert not page.locator('#pulseCanvas').is_visible()
 page.locator('#chordViewMode').select_option('simple');assert page.locator('#pulseCanvas').is_visible();assert not page.locator('#focus13').is_visible()
 page.locator('#nav-edit').click();page.locator('#chordEditList button').first.click();page.locator('#editPositionGrid125 button').nth(1).click();page.locator('#editPosition125 button[type=submit]').click();assert page.evaluate('StudioSession.snapshot().eventVoicings.length')==1
 page.locator('#undo13').click();assert page.evaluate('StudioSession.snapshot().eventVoicings.length')==0;page.locator('#redo13').click();assert page.evaluate('StudioSession.snapshot().eventVoicings.length')==1
 page.locator('#nav-session').click();page.locator('#prefs123Toggle').click();assert 'Gary Castro' in page.locator('.prefs13-credit').inner_text();page.locator('#collapseNav13').check();assert page.locator('body').evaluate("x=>x.classList.contains('collapse-nav13')");page.locator('#collapseNav13').uncheck();page.locator('#collapseTools13').check();assert not page.locator('.desktop-right').is_visible();page.locator('#collapseTools13').uncheck();page.locator('#prefs123Language').select_option('ja');page.wait_for_timeout(100);assert '開発者' in page.locator('.prefs13-credit').inner_text();page.locator('#prefs123Language').select_option('es');page.locator('#progressive13').check();page.locator('#countIn13').check();page.locator('#backupNow13').click();page.wait_for_timeout(500);print('backup status',page.locator('#prefs13Status').inner_text(),flush=True);assert page.evaluate("!!mockStore['/studio-data/global/backup']");page.locator('#prefs123Toggle').click()
 page.locator('#nav-practice').click();page.wait_for_timeout(250);assert page.locator('#practiceMain').is_visible();assert float(page.locator('#studioSpeed').input_value())==.75;page.evaluate("for(let i=0;i<3;i++)document.dispatchEvent(new Event('studio-loop-cycle'))");assert float(page.locator('#studioSpeed').input_value())==.8;page.locator('#nav-session').click();assert float(page.locator('#studioSpeed').input_value())==1;print('final errors',errors,flush=True);assert not errors
 browser.close()
server.shutdown()
