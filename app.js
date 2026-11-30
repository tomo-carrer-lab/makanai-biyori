"use strict";
const $ = id => document.getElementById(id);
const shopsById = new Map(CATALOG.map(shop=>[shop.shop,shop]));
const SHOPS = {any:"おまかせ",seven:"セブン",family:"ファミマ",lawson:"ローソン",ok:"オーケー",mybasket:"まいばすけっと"};
const MEALS = CATALOG.flatMap(store=>store.meals.map(meal=>({
 ...meal, legacy:meal.id, id:store.shop+"."+meal.id, shop:store.shop,
 products:meal.items.map(key=>store.products[key])
})));
const sexLabels = {f:"女性",m:"男性",x:"その他・回答しない"};
const ageBand = age => age<30?"18–29歳":age<40?"30代":age<50?"40代":age<60?"50代":"60歳以上";
const byId = new Map(MEALS.map(meal => [meal.id,meal]));
const KEY = "makanai-biyori.v1";
const dateFormat = new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"long",day:"numeric",weekday:"short"});
const dayFormat = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"});
const dayKey = () => dayFormat.format(new Date());
const validProfile = p => p && ["f","m","x"].includes(p.sex) && Number.isInteger(p.age) && p.age >= 18 && p.age <= 120;
const validChoice = c => c && byId.get(c.id)?.shop===c.shop;
const fresh = () => ({catalog:2,includeHeat:false,profile:null,shop:"any",day:"",choice:null,seen:[],history:[],favorites:[],checks:[]});
function restore(){
 const base=fresh();
 try{
  const p=JSON.parse(localStorage.getItem(KEY));
  if(!p || typeof p!=="object")return base;
  if(validProfile(p.profile))base.profile={sex:p.profile.sex,age:p.profile.age};
  if(Object.hasOwn(SHOPS,p.shop))base.shop=p.shop;
  if(typeof p.day==="string")base.day=p.day;
  base.includeHeat=p.includeHeat===true;
  // Older releases keyed meals by dish alone. Keep preferences for dishes still represented.
  function migrate(id, preferredShop) {
   if(byId.has(id))return id;
   return MEALS.find(m=>m.legacy===id && m.shop===preferredShop)?.id ?? MEALS.find(m=>m.legacy===id)?.id;
  }
  if(p.choice){
   const id=migrate(p.choice.id,p.choice.shop), meal=byId.get(id);
   if(meal && meal.shop===p.choice.shop && (base.shop==="any"||base.shop===meal.shop) && (base.includeHeat||meal.prep==="cold"))base.choice={id,shop:meal.shop};
  }
  for(const key of ["seen","history","favorites"])if(Array.isArray(p[key]))base[key]=[...new Set(p[key].map(id=>migrate(id,p.choice?.shop)).filter(Boolean))];
  if(p.catalog===2 && base.choice && Array.isArray(p.checks))base.checks=p.checks.filter(i=>Number.isInteger(i)&&i>=0&&i<byId.get(base.choice.id).products.length);
 }catch{}
 return base;
}
let state=restore(), editing=false, section=location.hash==="#community"?"community":location.hash==="#saved"?"saved":"today";
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{$("status").textContent="このブラウザでは保存できません。開いている間はそのまま使えます。";}}
function nudge(text){$("status").textContent=text;}
function hash(text){let result=2166136261;for(const c of text)result=Math.imul(result^c.charCodeAt(0),16777619);return result>>>0;}
function pool(shop,includeHeat=state.includeHeat){return MEALS.filter(m=>(shop==="any"||m.shop===shop)&&(includeHeat||m.prep==="cold"));}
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
 const available=pool(s.shop,s.includeHeat);
 let choices=available.filter(m=>!s.seen.includes(m.id));
 if(!choices.length){s.seen=[];choices=available.filter(m=>m.id!==s.choice?.id);}
 if(!choices.length)choices=available;
 const freshMeals=choices.filter(m=>!s.history.slice(-2).includes(m.id));
 const meal=rankMeals(s,freshMeals.length?freshMeals:choices)[0];
 setChoice(s,meal.id,meal.shop);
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
  if(current && (shop==="any" || current.shop===shop))state.seen=[current.id];
  else pick(state);
 }
 persist();render();nudge(shop==="any"?"5店から提案します。":SHOPS[shop]+"の献立に切り替えました。");
}
for(const [id,name] of Object.entries(SHOPS)){const b=node("button","chip",name);b.type="button";b.dataset.shop=id;b.onclick=()=>updateShop(id);$("shops").append(b);}
function updateSaveButton(){
 const active=state.favorites.includes(state.choice?.id);
 $("save-meal").setAttribute("aria-pressed",String(active));
 $("save-meal").querySelector("span").textContent=active?"保存済み":"お気に入り";
}
function brandFor(product,shop){
 const store=shopsById.get(shop);
 return { file:(product.brandLogo || store.brandLogo).local, name:product.brandName || store.brandName };
}
function photo(file,alt,cls){
 const img=node("img",cls);img.src="./"+file;img.alt=alt;img.decoding="async";return img;
}
function sourceLink(title,url){
 const a=node("a","source-link",title);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;
}
function renderShopping(meal,shop,serving){
 $("list-store").textContent=SHOPS[shop]+"でそろえる";
 const list=$("items");list.replaceChildren();
 meal.products.forEach((product,idx)=>{
  const entry=node("li","product-line"),copy=node("div","item-copy"),label=node("label"),check=node("input");
  check.type="checkbox";check.checked=state.checks.includes(idx);
  check.onchange=()=>{state.checks=state.checks.filter(i=>i!==idx);if(check.checked)state.checks.push(idx);persist();syncChecked();};
  label.append(check,node("strong","",product.name));
  const links=node("div","source-links");
  links.append(sourceLink(product.evidenceLabel || "商品掲載ページ",product.source));
  if(product.stockSource && product.stockSource!==product.source)links.append(sourceLink(product.stockLabel || "店舗の取扱掲載",product.stockSource));
  copy.append(label,node("small","item-detail",product.kind+" · "+product.aisle),links);
  const brand=brandFor(product,shop),visual=sourceLink("",product.source);
  visual.className="item-visual";visual.setAttribute("aria-label",product.name+"の商品情報を開く");
  visual.append(photo(product.local,product.name+"の商品画像","packshot"),photo(brand.file,brand.name+"のロゴ","product-logo"));
  entry.append(copy,visual);list.append(entry);
 });
 syncChecked();$("how-to").textContent=meal.how;$("amount-note").textContent=serving.note;
 document.querySelector(".amount-details").hidden=!meal.products.some(p=>p.kind==="主食" && /ごはん|ご飯/.test(p.name));
 const group=ageBand(state.profile.age)+"・"+sexLabels[state.profile.sex];
 $("share-disclosure").textContent="任意で、"+group+"としてこのセット全体を集計に加えます。選んだだけでは送信されません。";
 if(window.refreshReportControls)window.refreshReportControls();
}
function syncChecked(){$("checked-count").textContent=state.checks.length+" / "+$("items").children.length+" 点";}
function render(){
 const current=!!(state.profile && validChoice(state.choice) && !editing);
 $("today").hidden=section!=="today";$("saved").hidden=section!=="saved";$("community").hidden=section!=="community";
 for(const id of ["today","saved","community"]){const nav=$("nav-"+id);if(section===id)nav.setAttribute("aria-current","page");else nav.removeAttribute("aria-current");}
 $("saved-count").hidden=!state.favorites.length;$("saved-count").textContent=state.favorites.length;
 $("today-date").textContent=dateFormat.format(new Date());$("today-date").dateTime=dayKey();
 $("start").hidden=current;$("result").hidden=!current;$("shopping").hidden=!current;
 document.querySelector(".feature").setAttribute("aria-labelledby",current?"dish-title":"hero-title");
 updateShopButtons();
 $("include-heat").checked=state.includeHeat;
 const choices=pool(state.shop);
 $("pool-note").textContent=(state.includeHeat?"調理不要":"温め不要")+" · "+choices.length+"献立";
 const meal=current?byId.get(state.choice.id):choices.find(m=>m.prep==="cold") || choices[0];
 const item=meal.products[0],shop=meal.shop,brand=brandFor(item,shop);
 const figure=document.querySelector(".food-photo");
 figure.classList.add("official-product");
 $("hero-photo").src="./"+item.local;$("hero-photo").alt=item.name+"の商品画像";
 $("pack-brand").hidden=false;$("pack-logo").src="./"+brand.file;$("pack-logo").alt=brand.name+"のロゴ";
 $("photo-tag").textContent=current?"店頭で探す商品":"献立の一例 · "+SHOPS[shop];
 $("photo-title").textContent=item.name;$("photo-note").textContent="掲載商品画像";
 if(current){
  const serving=portion(state.profile),riceMeal=meal.products.some(p=>p.kind==="主食"&&/ごはん|ご飯/.test(p.name));
  $("dish-title").textContent=meal.title;$("dish-desc").textContent=meal.desc;$("result-store").textContent="今日は、"+SHOPS[shop]+"で。";
  $("profile-line").textContent=(meal.prep==="cold"?"そのまま食べられます":"レンジで温めるだけ")+" · 買うもの"+meal.products.length+"点"+(riceMeal?" · ごはんの盛り付け例 "+serving.grams+"g":"");
  $("reroll").disabled=choices.length<=1;
  updateSaveButton();renderShopping(meal,shop,serving);
 }
 if(section==="saved")renderFavorites();
}
function openToday(){history.replaceState(null,"",location.pathname+location.search);section="today";render();window.scrollTo(0,0);}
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
  im.src="./"+m.products[0].local;im.alt="";im.loading="lazy";body.append(node("h2","",m.title),node("p","",SHOPS[m.shop]+" · "+(m.prep==="cold"?"温め不要":"レンジのみ")));
  const use=node("button","text-button","今日これにする"),remove=node("button","text-button","保存を解除");
  use.onclick=()=>{const shop=m.shop;if(m.prep==="heat")state.includeHeat=true;if(state.shop!=="any"&&state.shop!==shop)state.shop=shop;setChoice(state,id,shop);editing=false;persist();openToday();$("dish-title").focus();};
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
$("nav-saved").onclick=()=>{history.replaceState(null,"",location.pathname+location.search+"#saved");section="saved";render();$("saved-title").focus({preventScroll:true});window.scrollTo(0,0);};
$("nav-today").onclick=openToday;$("home").onclick=e=>{e.preventDefault();openToday();};
$("include-heat").onchange=()=>{
 state.includeHeat=$("include-heat").checked;state.seen=[];
 if(state.profile && (!state.choice||!pool(state.shop).some(m=>m.id===state.choice.id)))pick(state);
 if(state.choice)state.seen=[state.choice.id];persist();render();
};
function refreshDay(){if(updateDay())render();}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshDay();});
window.addEventListener("pageshow",refreshDay);setInterval(refreshDay,60000);
updateDay();if(state.profile&&!state.choice){pick(state);persist();}render();
