use axum::{extract::{State,Path}, routing::{get,post}, Json, Router, response::{Html,IntoResponse}, http::StatusCode};
use serde::Deserialize;
use serde_json::{json,Value};
use std::{collections::HashMap, sync::{Arc,Mutex}};
use uuid::Uuid;

#[derive(Default)]
struct Room { white:String, black:Option<String>, moves:Vec<Value>, roster:Option<Value> }
type Shared = Arc<Mutex<HashMap<String,Room>>>;
#[derive(Deserialize,Default)]
struct Request { code:Option<String>, token:Option<String>, version:Option<usize>, m:Option<Value>, pr:Option<String>, roster:Option<Value> }
fn error(status:StatusCode, msg:&str)->(StatusCode,Json<Value>){(status,Json(json!({"error":msg})))}
fn token()->String { Uuid::new_v4().simple().to_string() }
async fn api(State(rooms):State<Shared>,Path(action):Path<String>,Json(req):Json<Request>)->(StatusCode,Json<Value>){
 let mut rooms=rooms.lock().unwrap();
 if action=="create" {
  if let Some(ref roster)=req.roster {
   let valid_side=|key:&str,lo:u64,hi:u64| {
    let Some(a)=roster.get(key).and_then(|v|v.as_array()) else {return false};
    let mut ids=std::collections::HashSet::new();
    a.len()==16 && a.iter().all(|v|v.as_u64().map_or(false,|n|n>=lo && n<hi && ids.insert(n)))
   };
   if !valid_side("home",0,26) || !valid_side("away",26,53) {return error(StatusCode::BAD_REQUEST,"Некорректный состав")}
  }
  let code=loop {let c=Uuid::new_v4().simple().to_string()[..8].to_uppercase(); if !rooms.contains_key(&c){break c}};
  let t=token(); rooms.insert(code.clone(),Room{white:t.clone(),roster:req.roster,..Room::default()});
  return (StatusCode::OK,Json(json!({"code":code,"token":t,"color":"w"})));
 }
 let code=req.code.unwrap_or_default().trim().to_uppercase();
 let Some(room)=rooms.get_mut(&code) else {return error(StatusCode::NOT_FOUND,"Комната не найдена")};
 if action=="join" {
  if room.black.is_some(){return error(StatusCode::CONFLICT,"Комната заполнена")}
  let t=token(); room.black=Some(t.clone());
  return (StatusCode::OK,Json(json!({"code":code,"token":t,"color":"b"})));
 }
 let t=req.token.unwrap_or_default();
 let side=if t==room.white {"w"} else if room.black.as_ref()==Some(&t) {"b"} else {return error(StatusCode::FORBIDDEN,"Нет доступа")};
 if action=="state" {return (StatusCode::OK,Json(json!({"moves":room.moves,"ready":room.black.is_some(),"roster":room.roster})))}
 if action=="move" {
  if room.black.is_none() || req.version!=Some(room.moves.len()) || side!=if room.moves.len()%2==0 {"w"} else {"b"} {
   return error(StatusCode::CONFLICT,"Подождите своего хода")
  }
  let m=req.m.unwrap_or(Value::Null); let pr=req.pr.unwrap_or_default();
  let valid=|key:&str| m.get(key).and_then(|v|v.as_array()).map_or(false,|a|a.len()==2 && a.iter().all(|n|n.as_u64().map_or(false,|v|v<8)));
  if !valid("from") || !valid("to") || !["q","r","b","n"].contains(&pr.as_str()) {return error(StatusCode::BAD_REQUEST,"Некорректный ход")}
  room.moves.push(json!({"m":m,"pr":pr})); return (StatusCode::OK,Json(json!({"ok":true})))
 }
 error(StatusCode::NOT_FOUND,"Не найдено")
}
async fn home()->Html<&'static str>{Html(include_str!("chess.html"))}
async fn app_js()->impl IntoResponse{([(axum::http::header::CONTENT_TYPE,"application/javascript; charset=utf-8")],include_str!("app.js"))}
async fn health()->impl IntoResponse{"ok"}
#[tokio::main]
async fn main(){
 let rooms:Shared=Arc::new(Mutex::new(HashMap::new()));
 let app=Router::new().route("/",get(home)).route("/chess.html",get(home)).route("/app.js",get(app_js)).route("/health",get(health)).route("/api/{action}",post(api)).with_state(rooms);
 let port=std::env::var("PORT").unwrap_or_else(|_|"8000".into());
 let listener=tokio::net::TcpListener::bind(format!("0.0.0.0:{port}")).await.unwrap();
 axum::serve(listener,app).await.unwrap();
}
