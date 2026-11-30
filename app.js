"use strict";
const $ = id => document.getElementById(id);
const byId = new Map(MEALS.map(meal => [meal.id,meal]));
const KEY = "makanai-biyori.v1";
const dateFormat = new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"long",day:"numeric",weekday:"short"});
const dayFormat = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"});
const dayKey = () => dayFormat.format(new Date());
const validProfile = p => p && ["f","m","x"].includes(p.sex) && Number.isInteger(p.age) && p.age >= 18 && p.age <= 120;
const validChoice = c => c && byId.get(c.id)?.stores[c.shop];
const fresh = () => ({profile:null,shop:"any",day:"",choice:null,seen:[],history:[],favorites:[],checks:[]});
function restore(){
 const base=fresh();
 try{
  const p=JSON.parse(localStorage.getItem(KEY));
  if(!p || typeof p!=="object")return base;
  if(validProfile(p.profile))base.profile={sex:p.profile.sex,age:p.profile.age};
  if(Object.hasOwn(SHOPS,p.shop))base.shop=p.shop;
  if(typeof p.day==="string")base.day=p.day;
  if(validChoice(p.choice))base.choice={id:p.choice.id,shop:p.choice.shop};
  for(const key of ["seen","history","favorites"])if(Array.isArray(p[key]))base[key]=p[key].filter(id=>byId.has(id)).slice(0,36);
  if(Array.isArray(p.checks))base.checks=p.checks.filter(n=>Number.isInteger(n)&&n>=0&&n<10);
 }catch{}
 return base;
}
let state=restore(), editing=false, section="today";
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{$("status").textContent="このブラウザでは保存できません。開いている間はそのまま使えます。";}}
function nudge(text){$("status").textContent=text;}
function hash(text){let result=2166136261;for(const c of text)result=Math.imul(result^c.charCodeAt(0),16777619);return result>>>0;}
function pool(shop){return MEALS.filter(m=>shop==="any"||m.stores[shop]);}
function rankMeals(s,choices) {
 const seed=[s.day,s.profile.age,s.profile.sex,s.shop].join("|");
 const groups=new Set(s.favorites.map(id=>byId.get(id)?.group));
 return choices.map(m=>{
  const t=hash(seed+"|"+m.id)/4294967296;
  const affinity=s.favorites.includes(m.id)?0.43:groups.has(m.group)?0.22:0;
  return {m,rank:t+affinity};
 }).sort((a,b)=>b.rank-a.rank).map(e=>e.m);
}
function pick(s){
 const available=pool(s.shop);
 let choices=available.filter(m=>!s.seen.includes(m.id));
 if(!choices.length){s.seen=[];choices=available.filter(m=>m.id!==s.choice?.id);}
 if(!choices.length)choices=available;
 const freshMeals=choices.filter(m=>!s.history.slice(-2).includes(m.id));
 const meal=rankMeals(s,freshMeals.length?freshMeals:choices)[0];
 const stores=Object.keys(meal.stores);
 const shop=s.shop==="any"?stores[hash(s.day+meal.id)%stores.length]:s.shop;
 setChoice(s,meal.id,shop);
}
function setChoice(s,id,shop){s.choice={id,shop};s.checks=[];if(!s.seen.includes(id))s.seen.push(id);}
function updateDay(){
 const day=dayKey();
 if(state.day===day)return false;
 if(state.choice)state.history=[...state.history,state.choice.id].slice(-10);
 state.day=day;state.seen=[];state.choice=null;state.checks=[];
 if(state.profile)pick(state);
 persist();return true;
}
function portion(p){
 const rows=[[29,2600,1950],[49,2750,2050],[64,2650,1950],[74,2350,1850],[120,2250,1750]];
 const row=rows.find(r=>p.age<=r[0]);
 if(p.sex==="x")return {grams:150,note:"性別を回答しない場合は、ごはん150gを盛り付け例として表示します。その日の活動量や食欲に合わせて調整してください。"};
 const kcal=row[p.sex==="m"?1:2];
 const grams=Math.round((kcal/2000*150)/10)*10;
 return {grams,note:"身体活動レベル「ふつう」の同じ性・年齢区分の参照値は、1日"+kcal.toLocaleString("ja-JP")+" kcalです。この試作では2,000 kcalにつき炊いたごはん150gを一食の例として比例換算し、10g単位に丸めています。ごはん量は本アプリ独自の盛り付け例です。その日の活動量や食欲に合わせて調整してください。"};
}
const node=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
function updateShopButtons(){for(const b of $("shops").children)b.setAttribute("aria-pressed",String(b.dataset.shop===state.shop));}
function updateShop(shop){
 if(shop===state.shop)return;
 state.shop=shop;state.seen=[];
 if(state.profile){
  const current=byId.get(state.choice?.id);
  if(current && (shop==="any" || current.stores[shop]))setChoice(state,current.id,shop==="any"?state.choice.shop:shop);
  else pick(state);
 }
 persist();render();nudge(shop==="any"?"4店から提案します。":SHOPS[shop]+"の献立に切り替えました。");
}
for(const [id,name] of Object.entries(SHOPS)){const b=node("button","chip",name);b.type="button";b.dataset.shop=id;b.onclick=()=>updateShop(id);$("shops").append(b);}
function updateSaveButton(){
 const active=state.favorites.includes(state.choice?.id);
 $("save-meal").setAttribute("aria-pressed",String(active));
 $("save-meal").querySelector("span").textContent=active?"保存済み":"お気に入り";
}
function renderShopping(meal,shop,serving){
 const variant=meal.stores[shop];
 $("list-store").textContent=SHOPS[shop]+"でそろえる";
 const list=$("items");list.replaceChildren();
 variant.items.forEach(([name,aisle,kind],idx)=>{
  const entry=node("li"),label=node("label"),check=node("input"),copy=node("span","item-copy");
  check.type="checkbox";check.checked=state.checks.includes(idx);
  check.onchange=()=>{state.checks=state.checks.filter(i=>i!==idx);if(check.checked)state.checks.push(idx);persist();syncChecked();};
  copy.append(node("strong","",name),node("small","",kind==="主食"?aisle+"・炊飯後"+serving.grams+"gが盛り付け例":aisle));
  label.append(check,copy,node("span","item-kind",kind));entry.append(label);list.append(entry);
 });
 syncChecked();$("how-to").textContent=variant.how;$("product-link").href=variant.url;$("product-link").textContent=variant.source;$("amount-note").textContent=serving.note;
}
function syncChecked(){$("checked-count").textContent=state.checks.length+" / "+$("items").children.length+" 点";}
function render(){
 const current=!!(state.profile && validChoice(state.choice) && !editing);
 $("today").hidden=section!=="today";$("saved").hidden=section!=="saved";
 for(const id of ["today","saved"]){const nav=$("nav-"+id);if(section===id)nav.setAttribute("aria-current","page");else nav.removeAttribute("aria-current");}
 $("saved-count").hidden=!state.favorites.length;$("saved-count").textContent=state.favorites.length;
 $("today-date").textContent=dateFormat.format(new Date());$("today-date").dateTime=dayKey();
 $("start").hidden=current;$("result").hidden=!current;$("shopping").hidden=!current;
 document.querySelector(".feature").setAttribute("aria-labelledby",current?"dish-title":"hero-title");
 updateShopButtons();
 const meal=current?byId.get(state.choice.id):MEALS[0];
 $("hero-photo").src="./"+meal.id+".webp";$("hero-photo").alt=meal.title+"の盛り付け例";
 $("photo-tag").textContent=current?"今日の一食":"献立の一例";$("photo-title").textContent=meal.title;
 if(current){
  const shop=state.choice.shop,serving=portion(state.profile);
  $("dish-title").textContent=meal.title;$("dish-desc").textContent=meal.desc;$("result-store").textContent="今日は、"+SHOPS[shop]+"で。";
  $("profile-line").textContent=state.profile.age+"歳のあなたへ · ごはんの盛り付け例 "+serving.grams+"g";
  updateSaveButton();renderShopping(meal,shop,serving);
 }
 if(section==="saved")renderFavorites();
}
function openToday(){section="today";render();window.scrollTo(0,0);}
function toggleFavorite(id){
 if(state.favorites.includes(id)){state.favorites=state.favorites.filter(x=>x!==id);nudge("お気に入りから外しました。");}
 else{state.favorites.push(id);nudge("お気に入りに追加しました。");}
 persist();render();
}
function renderFavorites(){
 const host=$("favorites");host.replaceChildren();
 $("saved-intro").textContent=state.favorites.length?"保存した料理と同じ食材の献立も、次の提案に反映されます。":"気に入った一食を、ここに残せます。";
 if(!state.favorites.length){const box=node("div","empty"),b=node("button","secondary","今日の献立へ");b.onclick=openToday;box.append(b);host.append(box);return;}
 for(const id of state.favorites){
  const m=byId.get(id),card=node("article","favcard"),im=node("img"),body=node("div","favbody");
  im.src="./"+id+".webp";im.alt="";im.loading="lazy";body.append(node("h2","",m.title),node("p","",Object.keys(m.stores).map(s=>SHOPS[s]).join("・")));
  const use=node("button","text-button","今日これにする"),remove=node("button","text-button","保存を解除");
  use.onclick=()=>{const shop=m.stores[state.shop]?state.shop:Object.keys(m.stores)[0];if(state.shop!=="any"&&state.shop!==shop)state.shop=shop;setChoice(state,id,shop);editing=false;persist();openToday();$("dish-title").focus();};
  remove.onclick=()=>{toggleFavorite(id);$("saved-title").focus();};body.append(use,remove);card.append(im,body);host.append(card);
 }
}
$("profile").onsubmit=e=>{
 e.preventDefault();const p={sex:$("sex").value,age:$("age").valueAsNumber};
 if(!validProfile(p))return;
 const changed=!state.profile || p.sex!==state.profile.sex || p.age!==state.profile.age;
 state.profile=p;editing=false;if(changed||!state.choice){state.seen=[];pick(state);}persist();render();$("dish-title").focus({preventScroll:true});nudge("今日の献立を決めました。");
};
$("edit-profile").onclick=()=>{editing=true;$("sex").value=state.profile.sex;$("age").value=state.profile.age;render();$("sex").focus();};
$("save-meal").onclick=()=>toggleFavorite(state.choice.id);
$("reroll").onclick=()=>{pick(state);persist();render();nudge("次の一食は"+byId.get(state.choice.id).title+"です。");};
$("nav-saved").onclick=()=>{section="saved";render();$("saved-title").focus({preventScroll:true});window.scrollTo(0,0);};
$("nav-today").onclick=openToday;$("home").onclick=e=>{e.preventDefault();openToday();};
function refreshDay(){if(updateDay())render();}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshDay();});
window.addEventListener("pageshow",refreshDay);setInterval(refreshDay,60000);
updateDay();if(state.profile&&!state.choice){pick(state);persist();}render();
