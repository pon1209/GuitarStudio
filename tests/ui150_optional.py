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
 fixture="""window.mockStore=STORE;const nativeFetch=window.fetch.bind(window);window.fetch=async(url,opts={})=>{const u=String(url);if(u==='/studio-desktop'){const a=JSON.parse(opts.body);window.mockNative=window.mockNative||{awake:false,fullscreen:false};if(a.action==='awake')mockNative.awake=a.enabled;if(a.action==='fullscreen')mockNative.fullscreen=!mockNative.fullscreen;return new Response(JSON.stringify({active:a.action.startsWith('awake')?mockNative.awake:mockNative.fullscreen}));}if(u.includes('/acoustic/manifest.json'))return new Response(JSON.stringify({samples:[{midi:64,s:0,file:'test.wav'}]}));if(u.includes('/acoustic/test.wav')||u.endsWith('/instrumental'))return new Response(Uint8Array.from(atob(BLOB),c=>c.charCodeAt(0)),{headers:{'Content-Type':'audio/wav'}});if(!u.startsWith('/studio-'))return nativeFetch(url,opts);if(opts.method==='POST'){try{mockStore[u]=JSON.parse(opts.body)}catch{}return new Response(null,{status:204});}if(u in mockStore)return new Response(JSON.stringify(mockStore[u]));if(u.endsWith('/catalog'))return new Response('[]');return new Response(null,{status:404});};""".replace('STORE',json.dumps(store)).replace('BLOB',json.dumps(base64.b64encode(blob).decode()))
 import re
 html=Path('index.html').read_text();html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>'+Path(m[1]).read_text()+'</style>',html);html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>'+Path(m[1]).read_text().replace('</script>','<\\/script>')+'</script>',html)
 fixture+=';const NativeWorker=window.Worker;window.Worker=function(url,...args){return new NativeWorker(url.includes("strum-133-worker")?URL.createObjectURL(new Blob(['+json.dumps(Path('strum-133-worker.js').read_text())+'],{type:"text/javascript"})):url,...args)};';html=html.replace('<body>','<body><script>'+fixture+'</script>');page.set_content(html,wait_until='load');page.wait_for_timeout(400);page.evaluate("ProStore.id=async()=> 'a'.repeat(64)")
 page.on('dialog',lambda d:d.accept())
 print('init errors',errors,flush=True)
 page.locator('input[type=file]').first.set_input_files({'name':'Demo.wav','mimeType':'audio/wav','buffer':blob});page.wait_for_timeout(1100);print('status',page.locator('#analysisStatus').inner_text(),flush=True);assert page.evaluate('!!StudioSession.get().base')

 out=Path(os.environ.get('GS_SCREENSHOTS','/tmp/gs150shots'));out.mkdir(exist_ok=True)
 page.locator('#awake150').click();page.wait_for_timeout(100);assert page.locator('#awake150').get_attribute('aria-pressed')=='true';assert page.evaluate('mockNative.awake')
 page.locator('#awake150').click();page.wait_for_timeout(100);assert not page.evaluate('mockNative.awake')
 page.locator('#full150').click();page.wait_for_timeout(100);assert page.evaluate('mockNative.fullscreen');page.locator('#full150').click();page.wait_for_timeout(100)
 page.locator('#commandOpen150').click();page.locator('#query150').fill('metronmo');assert 'Metrónomo' in page.locator('#results150').inner_text();page.screenshot(path=str(out/'Command.png'));page.locator('#query150').fill('Líneas');page.keyboard.press('Enter');assert page.locator('#chordViewMode').input_value()=='lines'
 page.locator('#layoutOpen150').click();before_order=page.locator('#layoutList150 span').all_text_contents();page.locator('#layoutList150 .layout-row150').first.locator('button').last.click();after_order=page.locator('#layoutList150 span').all_text_contents();assert after_order[1]==before_order[0];page.screenshot(path=str(out/'Layout.png'));page.locator('#layoutReset150').click();page.locator('#layoutClose150').click()
 for mode,selector in [('simple','#pulseCanvas'),('detail','#chordDetail'),('focus','#focus13'),('lines','#lines142')]:
  page.locator(f'#viewModes146 button[data-view={mode}]').click();page.wait_for_timeout(130)
  assert page.locator('#chordViewMode').input_value()==mode
  assert page.locator(f'#viewModes146 button[data-view={mode}]').get_attribute('aria-pressed')=='true'
  assert page.locator(selector).is_visible(),mode
  page.evaluate('StudioSession.seek(13)');page.wait_for_timeout(100)
  page.screenshot(path=str(out/(mode+'.png')))
 page.locator('#viewModes146 button[data-view=lines]').focus();page.keyboard.press('Home');assert page.locator('#chordViewMode').input_value()=='simple'
 page.keyboard.press('ArrowRight');assert page.locator('#chordViewMode').input_value()=='detail'
 page.keyboard.press('ArrowRight');assert page.locator('#chordViewMode').input_value()=='focus'
 page.wait_for_timeout(150);assert page.locator('#focusDuration146 i').evaluate('e=>e.style.transform') not in ['', 'scaleX(0)']
 page.keyboard.press('End');assert page.locator('#chordViewMode').input_value()=='lines'
 page.locator('#panel146-nav').click();assert page.locator('body').evaluate("e=>e.classList.contains('collapse-nav13')")
 page.locator('#panel146-tools').click();assert page.locator('.desktop-right').is_hidden()
 page.locator('#panel146-tools').click();assert page.locator('.desktop-right').is_visible()
 page.locator('#sessionTempoButton').click();assert page.locator('#tempoDialog').is_visible();page.locator('#tempoDialog .studio-head button').click()
 page.locator('#panel146-nav').click();assert not page.locator('body').evaluate("e=>e.classList.contains('collapse-nav13')")
 page.evaluate("StudioI18n.setLanguage('en')");assert page.locator('#viewModes146 button[data-view=lines]').inner_text()=='Lines'
 page.evaluate("StudioI18n.setLanguage('ja')");assert page.locator('#viewModes146 button[data-view=lines]').inner_text()=='ライン'
 page.evaluate("StudioI18n.setLanguage('es')")
 page.locator('#appearance13').evaluate("e=>{e.value='dark';e.dispatchEvent(new Event('change',{bubbles:true}))}");page.wait_for_timeout(100);page.screenshot(path=str(out/'dark.png'));page.locator('#appearance13').evaluate("e=>{e.value='light';e.dispatchEvent(new Event('change',{bubbles:true}))}")
 page.set_viewport_size({'width':1024,'height':720});page.wait_for_timeout(150)
 for mode in ['simple','detail','focus','lines']:
  page.locator(f'#viewModes146 button[data-view={mode}]').click();page.wait_for_timeout(80)
  assert page.locator('#viewModes146').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),mode
 page.set_viewport_size({'width':1440,'height':950});page.wait_for_timeout(100)
 page.locator('#viewModes146 button[data-view=lines]').click();page.wait_for_timeout(150)
 assert page.locator('#lineChord144 #studioChordDiagram svg').count()==1
 assert page.locator('.session-lower').is_hidden()
 assert page.locator('#lines142Scroll').evaluate('e=>e.clientHeight')>390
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
 # Change and delete a chord; the original time interval remains unchanged.
 page.locator('#chordViewMode').select_option('lines');page.locator('#lines143Size').select_option('8');page.evaluate('StudioSession.seek(13)');page.wait_for_timeout(100)
 before=page.evaluate('StudioSession.get().data.segments.map(e=>[e.t,e.end,e.label])');print('before',before,flush=True)
 page.locator('#linesEdit145').click();page.locator('.lines142-chord.playing').click();page.locator('#lineEditValue145').fill('Am');page.locator('#lineEdit145 button[type=submit]').click();page.wait_for_timeout(150)
 after=page.evaluate('StudioSession.get().data.segments.map(e=>[e.t,e.end,e.label])');assert [(e[0],e[1]) for e in before]==[(e[0],e[1]) for e in after];assert [e[2] for e in after if e[0]==12]==['A:min'];
 page.locator('.lines142-chord.playing').click();page.locator('#lineDelete145').click();page.wait_for_timeout(150);after=page.evaluate('StudioSession.get().data.segments.map(e=>[e.t,e.end,e.label])');assert [e[2] for e in after if e[0]==12]==['N'];assert [(e[0],e[1]) for e in before]==[(e[0],e[1]) for e in after];assert page.locator('.lines142-chord.playing').inner_text()=='';page.screenshot(path=str(out/'Lineas_edicion.png'))
 page.locator('#metroStart').click();page.wait_for_timeout(100);assert page.locator('#metroStart').get_attribute('aria-pressed')=='true';page.locator('#metroFold145 summary').click();assert page.locator('#metroInput').is_hidden();assert page.locator('#metroStart').get_attribute('aria-pressed')=='true';page.locator('#metroFold145 summary').click();assert page.locator('#metroInput').is_visible();page.locator('#metroStart').click()
 page.locator('#nav-tab').click();page.wait_for_timeout(100);assert page.locator('#tabImportScore14').count()==0;assert page.locator('#tabFromSong132').count()==0
 page.locator('#tabChordText145').click();page.locator('#chordTextInput145').fill('C G | Am F');assert page.locator('#chordTextAdd145').is_enabled();assert page.locator('#chordTextPreview145 svg').count()>0;page.screenshot(path=str(out/'Acordes_texto.png'));page.locator('#chordTextAdd145').click();assert page.evaluate('TabStudio132.get().events.length')==4;assert page.locator('#tabScore132 svg').count()>0;assert page.locator('#tabPlay132 svg').count()==1;assert page.locator('#tabStop132 svg').count()==1;page.screenshot(path=str(out/'Tab.png'))
 page.locator('#tabChordText145').click();page.locator('#chordTextInput145').fill('C incorrecto');assert page.locator('#chordTextAdd145').is_disabled();page.locator('#chordTextInput145').fill('D');page.locator('#chordTextAdd145').click();assert page.evaluate('TabStudio132.get().events.length')==5;page.locator('#tabUndo132').click();assert page.evaluate('TabStudio132.get().events.length')==4
 page.locator('#tabScore132 [data-event="0"]').click();page.locator('#tabScore132 [data-event="2"]').click(modifiers=['Shift']);assert page.locator('#tabScore132 .tab-selected150').count()>=3
 before=page.evaluate('TabStudio132.get().events');page.locator('#tabLater150').click();after=page.evaluate('TabStudio132.get().events');assert after==[before[3],*before[:3]],(before,after)
 page.locator('#tabUndo132').click();assert page.evaluate('TabStudio132.get().events')==before
 page.locator('#tabScore132 [data-event="1"]').click(button='right');assert page.locator('#tabContext150').is_visible();page.screenshot(path=str(out/'TabContext.png'));page.keyboard.press('Escape');assert not page.locator('#tabContext150').is_visible()
 page.locator('#tabScore132 [data-event="1"]').click();page.locator('#tabFrom150').click();page.wait_for_timeout(250);page.locator('#tabStop132').click();page.screenshot(path=str(out/'Tab150.png'))
 assert not errors,errors
 print('15.0 browser tests passed',flush=True);browser.close()
server.shutdown()
