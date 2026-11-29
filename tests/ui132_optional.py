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

 out=Path(os.environ.get('GS_SCREENSHOTS','/tmp/gs132-shots'));out.mkdir(exist_ok=True)
 page.locator('#chordViewMode').select_option('focus');page.wait_for_timeout(250)
 before=page.locator('#focusUpcoming131 button').first.evaluate('(e)=>parseFloat(e.style.width)');page.evaluate('StudioSession.seek(1)');page.wait_for_timeout(200);after=page.locator('#focusUpcoming131 button').first.evaluate('(e)=>parseFloat(e.style.width)');assert abs(before-after)<.1 and after>0,(before,after)
 page.screenshot(path=str(out/'Concentracion.png'))
 page.evaluate('StudioSession.seek(5)');page.wait_for_timeout(200);assert page.locator('#focusUpcoming131 button').first.inner_text().startswith('C')
 page.locator('#nav-practice').click();page.wait_for_timeout(350);assert page.locator('#coach132').is_visible();page.locator('#coachList132 button').first.click();assert page.evaluate('Object.keys(StudioPractice.snapshot().settings.patterns).length')==1;page.screenshot(path=str(out/'Practica.png'))
 page.locator('#nav-tab').click();assert page.locator('#tabStudio132').is_visible();assert not page.locator('#coach132').is_visible();page.locator('#tabTitle132').fill('Mi composición');page.locator('#tabTitle132').press('Tab')
 page.locator('.fret132 button').nth(3).click();page.locator('.fret132 button').nth(13+1).click();page.locator('[data-entry=staff]').click();page.locator('[data-pitch="64"]').click();page.locator('[data-entry=tab]').click();page.locator('#tabEntry132 input').fill('2');page.locator('#tabEntry132 button').click();assert len(page.evaluate('TabStudio132.get().events'))==4
 page.locator('#tabRest132').click();page.locator('#tabUndo132').click();assert len(page.evaluate('TabStudio132.get().events'))==4;page.locator('#tabRedo132').click();assert len(page.evaluate('TabStudio132.get().events'))==5
 page.locator('#tabSave132').click();page.wait_for_timeout(700);assert page.evaluate("mockStore['/studio-data/global/tabs'][0].title")=='Mi composición'
 page.locator('[data-entry=fret]').click();page.screenshot(path=str(out/'Tab_Studio.png'))
 page.locator('[data-entry=staff]').click();page.screenshot(path=str(out/'Pentagrama.png'))
 page.evaluate("()=>{StudioSave=async(b,n)=>{window.savedTab={name:n,bytes:Array.from(new Uint8Array(await b.arrayBuffer()))};return '/demo/'+n}}")
 for sel,ext,magic in [('tabPdf132','.pdf',b'%PDF'),('tabMidi132','.mid',b'MThd'),('tabXml132','.musicxml',b'<?xml'),('tabExport132','.gstudio',b'{')]:
  page.locator('#'+sel).click();page.wait_for_timeout(150);o=page.evaluate('savedTab');assert o['name'].endswith(ext);assert bytes(o['bytes']).startswith(magic);(out/('Tab_test'+ext)).write_bytes(bytes(o['bytes']))
 page.evaluate("StudioI18n.setLanguage('ja')");assert '五線譜' in page.locator('[data-entry=staff]').inner_text();page.evaluate("StudioI18n.setLanguage('es')")
 page.locator('#nav-session').click();assert not page.locator('#tabStudio132').is_visible();assert not errors,errors
 print('13.2 timeline, coach, tab editing, save, exports and languages passed',flush=True);browser.close()
server.shutdown()
