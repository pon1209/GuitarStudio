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

 out=Path(os.environ.get('GS_SCREENSHOTS','/tmp/gs14-master'));out.mkdir(exist_ok=True)
 # record real canvas geometry at two positions, separately for both modes.
 page.evaluate("""()=>{const c=document.querySelector('#pulseCanvas'),g=c.getContext('2d'),r=g.roundRect.bind(g);g.roundRect=function(x,y,w,h,...rest){window.rect14={x,w};return r(x,y,w,h,...rest)}}""")
 for mode in ['simple','detail']:
  page.locator('#chordViewMode').select_option(mode);page.evaluate('StudioSession.seek(.5)');page.wait_for_timeout(130)
  a=page.evaluate('rect14');page.evaluate('StudioSession.seek(1)');page.wait_for_timeout(130);b=page.evaluate('rect14');assert abs(a['w']-b['w'])<.1 and a['x']>b['x'],(mode,a,b)
  page.screenshot(path=str(out/(mode+'.png')))
 page.locator('#chordViewMode').select_option('focus');page.wait_for_timeout(200);page.screenshot(path=str(out/'focus.png'))
 page.get_by_role('button',name='Smart Capo',exact=True).click();page.wait_for_function("document.querySelectorAll('#capoResults14 .master14-row').length===13",timeout=60000);page.screenshot(path=str(out/'capo.png'));page.locator('#smartCapo14 button').first.click()
 page.locator('#pulseStudio').evaluate('(d)=>d.showModal()');page.get_by_role('button',name='Editor visual de pulso',exact=True).click();page.locator('#beatBpm14').fill('90');page.get_by_role('button',name='Regenerar pulso',exact=True).click();page.screenshot(path=str(out/'beat.png'));page.locator('#beatEditor14').get_by_role('button',name='Aplicar',exact=True).click();assert page.evaluate('StudioSession.get().data.tempo')==90
 page.locator('#nav-edit').click();page.get_by_role('button',name='Editar intervalo',exact=True).click();page.locator('#rangeStart14').fill('1');page.locator('#rangeEnd14').fill('2');page.locator('#rangeChord14').fill('Am7');page.locator('#range14').get_by_role('button',name='Aplicar',exact=True).click();assert page.evaluate("StudioSession.get().data.segments.some(e=>e.t===1&&e.end===2&&e.label==='A:min7')")
 page.locator('#undo13').click();assert not page.evaluate("StudioSession.get().data.segments.some(e=>e.t===1&&e.label==='A:min7')")
 page.locator('#nav-practice').click();page.locator('#fingering14 summary').click();page.wait_for_timeout(800);assert page.locator('#fingering14 svg').count()>0
 page.locator('#loop14').get_by_role('button',name='Repetir',exact=True).click();assert page.evaluate('StudioSession.get().loopEnabled');page.locator('#loop14').get_by_role('button',name='Detener',exact=True).click();assert not page.evaluate('StudioSession.get().loopEnabled');page.screenshot(path=str(out/'practice.png'))
 page.locator('#nav-tab').click();page.locator('#tabTitle132').fill('Mi composición');page.locator('#tabTitle132').press('Tab');page.locator('#fretScale133').select_option('caged');assert page.locator('#caged14').is_visible();assert page.locator('.fret132 button[data-highlight=true]').count()>0
 page.locator('#fretScale133').select_option('all');
 for i in range(4):page.locator('.fret132 button').nth(i).click()
 assert len(page.evaluate('TabStudio132.get().events'))==4
 page.locator('#tabDuplicateBar14').click();assert len(page.evaluate('TabStudio132.get().events'))==8
 page.locator('#tabUndo132').click();assert len(page.evaluate('TabStudio132.get().events'))==4
 result=page.evaluate("()=>{const p=TabStudio132.get(),x=TabImport14.xml(TabCore132.xml(p),'test'),m=TabImport14.midi(TabCore132.midi(p),'test');return [x.events.length,m.events.length,TabCore132.pitch(x.events[0].notes[0]),TabCore132.pitch(p.events[0].notes[0])];}");assert result==[4,4,64,64],result
 page.locator('#tabScore132 [data-event]').first.click();page.locator('#holdDuration14').select_option('960');page.locator('#holdApply14').click();assert page.evaluate('TabStudio132.get().events[0].notes[0].h')==960;page.screenshot(path=str(out/'tab.png'))
 page.evaluate("StudioI18n.setLanguage('ja')");assert '小節を複製' in page.locator('#tabDuplicateBar14').inner_text();page.evaluate("StudioI18n.setLanguage('es')")
 assert not errors,errors
 print('14.0 browser: timeline, capo, beat, chord range, practice, CAGED, bars, MIDI/XML and language passed',flush=True);browser.close()
server.shutdown()
