use super::{AppState,error,host_ok,same_origin};
use axum::{body::Bytes,extract::{State,Path},http::{HeaderMap,StatusCode},response::{IntoResponse,Response}};
use serde_json::{json,Value};
use std::{sync::{Arc,Mutex,atomic::{AtomicBool,Ordering}},time::{Duration,Instant},process::{Command,Stdio},path::PathBuf};
use tauri::Manager;
pub struct NativeJob {id:String,state:Mutex<Value>,cancel:AtomicBool,done:AtomicBool}
pub type Slot=Arc<Mutex<Option<Arc<NativeJob>>>>;
impl NativeJob {
 fn set(&self,v:Value){if let Ok(mut s)=self.state.lock(){*s=v;}}
 fn finish(&self,v:Value){self.set(v);self.done.store(true,Ordering::Release);}
}
pub fn cancel_active(slot:&Slot){if let Ok(s)=slot.lock(){if let Some(j)=s.as_ref(){j.cancel.store(true,Ordering::Release);}}}
fn find(s:&AppState,id:&str)->Option<Arc<NativeJob>>{s.native_job.lock().ok()?.as_ref().filter(|j|j.id==id).cloned()}
pub async fn start(State(s):State<AppState>,Path(id):Path<String>,h:HeaderMap,b:Bytes)->Response{
 if !host_ok(&h,&s)||!same_origin(&h,&s){return error(StatusCode::FORBIDDEN,"Solicitud no permitida");}
 if uuid::Uuid::parse_str(&id).is_err()||b.is_empty()||b.len()>150*1024*1024{return error(StatusCode::BAD_REQUEST,"Audio inválido o demasiado grande");}
 let ext=match h.get("x-studio-audio-ext").and_then(|v|v.to_str().ok()).unwrap_or(""){"mp3"=>"mp3","m4a"=>"m4a","mp4"=>"mp4","aac"=>"aac","wav"=>"wav","aif"=>"aif","aiff"=>"aiff","flac"=>"flac","caf"=>"caf","ogg"=>"ogg","opus"=>"opus",_=>"audio"};
 let root=match s.desktop.path().resource_dir(){Ok(r)=>r.join("NativeEngine"),Err(e)=>return error(StatusCode::SERVICE_UNAVAILABLE,e)};
 if !root.join("node").is_file()||!root.join("native-analysis.mjs").is_file(){return error(StatusCode::SERVICE_UNAVAILABLE,"Motor local no incluido. Instala el DMG completo.");}
 let job=Arc::new(NativeJob{id,state:Mutex::new(json!({"status":"running","n":0,"msg":"Preparando audio local…"})),cancel:AtomicBool::new(false),done:AtomicBool::new(false)});
 {
  let mut slot=match s.native_job.lock(){Ok(v)=>v,Err(_)=>return error(StatusCode::INTERNAL_SERVER_ERROR,"Estado de análisis no disponible")};
  if let Some(old)=slot.as_ref(){if !old.done.load(Ordering::Acquire){return error(StatusCode::CONFLICT,"Hay otro análisis en curso. Cancélalo primero.");}}
  *slot=Some(job.clone());
 }
 tauri::async_runtime::spawn_blocking(move||{
  let result=run(root,ext,b,&job);
  match result{Ok(v)=>job.finish(json!({"status":"complete","result":v})),Err(e)=>job.finish(json!({"status":"error","error":e}))}
 });
 (StatusCode::ACCEPTED,axum::Json(json!({"ok":true}))).into_response()
}
pub async fn status(State(s):State<AppState>,Path(id):Path<String>,h:HeaderMap)->Response{
 if !host_ok(&h,&s)||h.get("x-studio-request").and_then(|v|v.to_str().ok())!=Some("1"){return error(StatusCode::FORBIDDEN,"Solicitud no permitida");}
 let Some(j)=find(&s,&id)else{return error(StatusCode::NOT_FOUND,"Análisis no encontrado");};
 let v=match j.state.lock(){Ok(v)=>v.clone(),Err(_)=>return error(StatusCode::INTERNAL_SERVER_ERROR,"Estado no disponible")};
 axum::Json(v).into_response()
}
pub async fn cancel(State(s):State<AppState>,Path(id):Path<String>,h:HeaderMap)->Response{
 if !host_ok(&h,&s)||!same_origin(&h,&s){return error(StatusCode::FORBIDDEN,"Solicitud no permitida");}
 if let Some(j)=find(&s,&id){j.cancel.store(true,Ordering::Release);}
 StatusCode::NO_CONTENT.into_response()
}
fn run(root:PathBuf,ext:&str,b:Bytes,job:&NativeJob)->Result<Value,String>{
 let dir=tempfile::Builder::new().prefix("guitar-analysis-").tempdir().map_err(|e|e.to_string())?;
 let p=dir.path();let input=p.join(format!("input.{ext}"));let output=p.join("result.json");let progress=p.join("progress.json");let log=p.join("engine.log");
 std::fs::write(&input,&b).map_err(|e|e.to_string())?;drop(b);
 if job.cancel.load(Ordering::Acquire){return Err("Análisis cancelado".into());}
 let stdout=std::fs::File::create(&log).map_err(|e|e.to_string())?;let stderr=stdout.try_clone().map_err(|e|e.to_string())?;
 let mut child=Command::new(root.join("node")).arg("--max-old-space-size=1024").arg(root.join("native-analysis.mjs")).arg(&input).arg(&output).arg(&progress).current_dir(&root).env_clear().env("PATH","/usr/bin:/bin").env("TMPDIR",p).env("HOME",p).stdin(Stdio::null()).stdout(Stdio::from(stdout)).stderr(Stdio::from(stderr)).spawn().map_err(|e|format!("No se pudo iniciar el motor local: {e}"))?;
 let start=Instant::now();
 let exit=loop{
  if job.cancel.load(Ordering::Acquire)||start.elapsed()>Duration::from_secs(1800){let _=child.kill();let _=child.wait();return Err(if job.cancel.load(Ordering::Acquire){"Análisis cancelado"}else{"Tiempo de análisis agotado"}.into());}
  match child.try_wait(){Ok(Some(v))=>break v,Ok(None)=>{},Err(e)=>{let _=child.kill();let _=child.wait();return Err(e.to_string());}}
  if let Ok(bytes)=std::fs::read(&progress){if let Ok(v)=serde_json::from_slice::<Value>(&bytes){job.set(json!({"status":"running","n":v["n"],"msg":v["msg"]}));}}
  std::thread::sleep(Duration::from_millis(180));
 };
 if let Ok(bytes)=std::fs::read(&output){
  if let Ok(v)=serde_json::from_slice::<Value>(&bytes){
   if let Some(e)=v.get("error").and_then(Value::as_str){return Err(e.to_owned());}
   if exit.success()&&v.get("events").and_then(Value::as_array).is_some_and(|e|!e.is_empty()&&e.iter().any(|x|x["label"].as_str().is_some_and(|l|l!="N"))){return Ok(v);}
  }
 }
 let details=std::fs::read_to_string(&log).unwrap_or_default();
 let tail:String=details.chars().rev().take(600).collect::<Vec<_>>().into_iter().rev().collect();
 Err(format!("El motor terminó sin resultado ({exit}). {tail}"))
}
