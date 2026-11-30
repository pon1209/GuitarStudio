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
 page.locator('#chordViewMode').select_option('lines');page.wait_for_timeout(120)
 for n in [8,12,16,24]:
  page.locator('#lines143Size').select_option(str(n));page.wait_for_timeout(80)
  assert page.locator('.lines142-counts span').count()==n
  assert page.locator('.lines142-row[data-row]').count()==math.ceil(56/n)
  page.evaluate('StudioSession.seek(13)');page.wait_for_timeout(80)
  assert page.locator('.lines142-row.active').get_attribute('data-row')==str(int((13/.75)//n))
  assert page.locator('.lines142-cursor').count()==1
  assert page.locator('.lines142-chord.playing').inner_text()=='D'
 page.locator('#lines143Size').select_option('auto');page.wait_for_timeout(120)
 def size():return page.locator('.lines142-counts span').count()
 def width():return page.locator('#lines142').evaluate('e=>e.clientWidth')
 normal=size();print('normal',normal,width(),flush=True)
 page.evaluate("document.body.classList.add('collapse-nav13','collapse-tools13')");page.wait_for_timeout(200)
 wide=size();print('collapsed',wide,width(),flush=True);assert wide>normal and wide==16
 page.screenshot(path=str(out/'Lineas_16.png'))
 page.evaluate("document.body.classList.remove('collapse-nav13','collapse-tools13')");page.wait_for_timeout(200);assert size()==normal
 page.locator('#lines143Size').select_option('12');page.evaluate("StudioI18n.setLanguage('ja')");page.wait_for_timeout(100);assert page.locator('label[for=lines143Size]').inner_text()=='1行あたりの拍数';page.evaluate("StudioI18n.setLanguage('es')")
 page.locator('#nav-tab').click();page.wait_for_timeout(120)
 for i in [0,2,3]:page.locator('.fret132 button').nth(i).click()
 assert len(page.evaluate('TabStudio132.get().events'))==3
 assert page.locator('#tabCursor143').inner_text()=='Nueva nota al final'
 pos=page.evaluate('StudioSession.position()')
 page.keyboard.press('ArrowLeft');assert page.locator('#tabCursor143').inner_text()=='Nota 3 / 3'
 page.keyboard.press('ArrowLeft');assert page.locator('#tabCursor143').inner_text()=='Nota 2 / 3'
 page.locator('.fret132 button').nth(5).click();assert page.evaluate('TabStudio132.get().events[1].notes[0].f')==5
 assert len(page.evaluate('TabStudio132.get().events'))==3
 page.keyboard.press('ArrowRight');assert page.locator('#tabCursor143').inner_text()=='Nota 3 / 3'
 page.keyboard.press('ArrowRight');assert page.locator('#tabCursor143').inner_text()=='Nueva nota al final'
 page.locator('.fret132 button').nth(7).click();assert len(page.evaluate('TabStudio132.get().events'))==4
 assert page.evaluate('StudioSession.position()')==pos
 page.keyboard.press('ArrowLeft');assert page.locator('#tabCursor143').inner_text()=='Nota 4 / 4'
 page.keyboard.press('ArrowLeft');assert page.locator('#tabCursor143').inner_text()=='Nota 3 / 4'
 page.evaluate("StudioI18n.setLanguage('en')");page.wait_for_timeout(100);assert page.locator('#tabCursor143').inner_text()=='Note 3 / 4';page.evaluate("StudioI18n.setLanguage('es')")
 page.screenshot(path=str(out/'Tab_Teclado.png'))
 page.locator('#tabStudio132 [data-mode=learn]').click();page.keyboard.press('ArrowLeft');assert len(page.evaluate('TabStudio132.get().events'))==4
 assert page.evaluate('StudioSession.position()')==pos
 assert not errors,errors
 print('14.3 browser: adaptive width, explicit sizes, cursor, editing, append, isolation and languages passed',flush=True);browser.close()
server.shutdown()
