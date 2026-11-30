"use strict";
const $ = id => document.getElementById(id);
const SHOPS = {any:"おまかせ",seven:"セブン",family:"ファミマ",lawson:"ローソン",ok:"オーケー",mybasket:"まいばすけっと"};
const sexLabels = {f:"女性",m:"男性",x:"その他・回答しない"};
const ageBand = age => age<30?"18–29歳":age<40?"30代":age<50?"40代":age<60?"50代":"60歳以上";
const KEY = "makanai-biyori.v1";
const dateFormat = new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"long",day:"numeric",weekday:"short"});
const dayFormat = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"});
const dayKey = () => dayFormat.format(new Date());
const validProfile = p => p && Object.hasOwn(sexLabels,p.sex) && Number.isInteger(p.age) && p.age>=18 && p.age<=120;
function restore() {
  const s = {catalog:4,includeHeat:false,profile:null,shop:"any",day:"",choice:null,plans:[],seen:[],history:[],favorites:[],drafts:{}};
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    if (!p || typeof p!=="object") return s;
    if (validProfile(p.profile)) s.profile={age:p.profile.age,sex:p.profile.sex};
    if (Object.hasOwn(SHOPS,p.shop)) s.shop=p.shop;
    s.includeHeat=p.includeHeat===true;
    s.day=typeof p.day==="string"?p.day:"";
    const oldShop=p.choice?.shop || p.shop;
    function migrate(id) {
      if (reportSets.has(id)) return id;
      return MEALS.find(m=>m.legacy===id && m.shop===oldShop)?.id || MEALS.find(m=>m.legacy===id)?.id;
    }
    const existing = value => [...new Set((Array.isArray(value)?value:[]).map(migrate).filter(Boolean))];
    s.favorites=existing(p.favorites).map(id=>{
      const set=reportSets.get(id);
      return set.size<MIN_ITEMS?reportId(set,[]):id;
    });
    s.history=existing(p.history).filter(id=>byId.has(id));
    s.seen=existing(p.seen).filter(id=>byId.has(id));
    const available=new Set(pool(s.shop,s.includeHeat).map(m=>m.id));
    s.plans=existing(p.plans).filter(id=>available.has(id)).slice(0,PLAN_COUNT);
    const choice=migrate(typeof p.choice==="string"?p.choice:p.choice?.id);
    s.choice=available.has(choice)?choice:null;
    for (const [id,d] of Object.entries(p.drafts || {})) {
      const meal=byId.get(id);
      if (!meal || !d) continue;
      let chosen=[];
      if (p.catalog===4 && Array.isArray(d.chosen)) {
        chosen=[...new Set(d.chosen.filter(key=>meal.extras.includes(key)))].slice(0,MAX_ITEMS-MIN_ITEMS);
      } else if (p.catalog===3 && Number.isInteger(d.size)) {
        chosen=meal.legacySlots.slice(MIN_ITEMS,Math.min(MAX_ITEMS,d.size));
      }
      const keys=[...meal.base,...chosen];
      const checks=keys.filter(key=>Array.isArray(d.checks) && d.checks.includes(key));
      // The previous queue is used only to avoid repeating it on this visit.
      s.drafts[id]={chosen,checks,queue:Array.isArray(d.queue)?d.queue:[]};
    }
    if (p.catalog===2 && s.choice && Array.isArray(p.checks)) {
      const meal=byId.get(s.choice);
      s.drafts[s.choice]={chosen:[],queue:[],checks:meal.items.filter((_,i)=>p.checks.includes(i))};
    }
  } catch {}
  return s;
}
let state=restore(), editing=false, section=location.hash==="#community"?"community":location.hash==="#saved"?"saved":"today";
function nudge(message){$("status").textContent=message;}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{nudge("ブラウザに保存できません。開いている間は使えます。");}}
function draft(id) {
  if (!state.drafts[id]) {
    const d={chosen:[],checks:[],queue:[]};
    shuffleRemaining(byId.get(id),d);
    state.drafts[id]=d;
    persist();
  }
  return state.drafts[id];
}
function reshuffleDrafts() {
  for (const [id,d] of Object.entries(state.drafts)) shuffleRemaining(byId.get(id),d);
  persist();
}
function selectedSet(id=state.choice) {
  if (!id) return null;
  const meal=byId.get(id), chosen=draft(id).chosen;
  return makeSet(meal,[...meal.base,...chosen],reportId(meal,chosen));
}
function updateDay(){
  const today=dayKey();
  if(state.day===today)return false;
  if(state.choice)state.history=[...state.history,state.choice].slice(-10);
  state.day=today;state.seen=[];state.drafts={};state.plans=[];state.choice=null;
  if(state.profile)suggest(state);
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
function updateShop(shop){
  if(shop===state.shop)return;
  state.shop=shop;state.seen=[];
  if(state.profile)suggest(state,state.choice);
  persist();render();
  if(state.profile && !editing)$("choices-title").focus();
  nudge(shop==="any"?"5店から提案します。":SHOPS[shop]+"の候補に切り替えました。");
}
function buildShopChoices(root,allLabel,onSelect) {
  for(const [id,name] of Object.entries(SHOPS)){
    const button=node("button","chip shop-choice");
    button.type="button";button.dataset.shop=id;
    const shop=shopsById.get(id);
    if(shop)button.append(photo(shop.brandLogo.local,"","shop-choice-logo"));
    button.append(node("span","",id==="any"?allLabel:name));
    button.onclick=()=>onSelect(id);
    root.append(button);
  }
}
function markShopChoice(root,id) {
  for(const button of root.children)button.setAttribute("aria-pressed",String(button.dataset.shop===id));
}
buildShopChoices($("shops"),SHOPS.any,updateShop);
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
function showSetPhotos(container,set) {
  container.replaceChildren();
  for(const product of set.products)container.append(photo(product.local,product.name,"set-photo"));
}
function showPreview() {
  const input={age:$("age").valueAsNumber,sex:$("sex").value};
  const choices=pool(state.shop,state.includeHeat);
  let meal=choices.find(m=>m.id===state.choice) || choices[0];
  if(validProfile(input)){
    const same=state.profile?.sex===input.sex && state.profile.age===input.age;
    const preview={...state,profile:input,seen:[]};
    suggest(preview,same?state.choice:null);
    meal=byId.get(preview.choice);
  }
  const set=selectedSet(meal.id), shop=shopsById.get(meal.shop);
  const visuals=$("preview-images");visuals.dataset.meal=meal.id;
  showSetPhotos(visuals,set);
  $("pack-logo").src="./"+shop.brandLogo.local;$("pack-logo").alt=shop.brandName+"のロゴ";
  $("photo-title").textContent=meal.title;$("photo-tag").textContent=SHOPS[meal.shop]+"のセット · "+set.size+"品";
}
$("profile").oninput=showPreview;
function renderCards(){
  const root=$("plan-cards");
  root.replaceChildren();
  for(const id of [state.choice,...state.plans.filter(other=>other!==state.choice)]){
    const set=selectedSet(id), active=state.choice===id;
    const b=node("button","plan-card");
    b.type="button";b.dataset.plan=id;
    b.setAttribute("aria-pressed",String(active));b.setAttribute("aria-controls","shopping");
    b.setAttribute("aria-label",SHOPS[set.shop]+"の献立「"+set.title+"」、"+set.size+"品");
    const head=node("span","plan-meta");
    head.append(node("span","",SHOPS[set.shop]),node("span","plan-active",active?"✓ 選択中":"選ぶ"));
    const pictures=node("span","set-photos");showSetPhotos(pictures,set);
    b.append(pictures,head,node("strong","plan-title",set.title));
    const items=node("span","plan-products");
    for(const product of set.products.slice(0,MIN_ITEMS)){
      const row=node("span","plan-row"),br=brandFor(product,set.shop);
      row.append(node("span","",product.name),photo(br.file,br.name+"のロゴ","plan-logo"));
      items.append(row);
    }
    const foot=node("span","plan-foot",(set.prep==="cold"?"温め不要":"レンジのみ")+" · "+set.size+"品"+(set.size>MIN_ITEMS?"（追加"+(set.size-MIN_ITEMS)+"品）":""));
    b.append(items,foot);
    b.onclick=()=>{
      if(state.choice===id)return;
      state.choice=id;persist();render();
      root.querySelector('[aria-pressed="true"]').focus();
      nudge(set.title+"の買い物メモに切り替えました。");
    };
    root.append(b);
  }
}
function syncChecked(){
  $("checked-count").textContent=draft(state.choice).checks.length+" / "+selectedSet().size+" 点をチェック";
}
function renderShopping(set){
  const shop=set.shop, serving=portion(state.profile);
  $("list-store").textContent=SHOPS[shop]+"でそろえる";
  $("dish-title").textContent=set.title;
  $("dish-desc").textContent=set.desc;
  const rice=set.products.some(p=>p.kind==="主食" && /ごはん|ご飯/.test(p.name));
  $("profile-line").textContent=(set.prep==="cold"?"そのまま食べられます":"レンジで温めるだけ")+" · "+set.size+"品"+(rice?" · ごはんの盛り付け例 "+serving.grams+"g":"");
  const saved=state.favorites.includes(set.reportId);
  $("save-meal").setAttribute("aria-pressed",String(saved));
  $("save-meal").querySelector("span").textContent=saved?"保存済み":"お気に入り";
  const list=$("items");list.replaceChildren();
  set.products.forEach((product,i)=>{
    const key=set.keys[i], current=draft(set.id);
    const entry=node("li","product-line"),copy=node("div","item-copy"),label=node("label"),check=node("input");
    check.type="checkbox";check.checked=current.checks.includes(key);
    check.onchange=()=>{current.checks=current.checks.filter(k=>k!==key);if(check.checked)current.checks.push(key);persist();syncChecked();};
    label.append(check,node("strong","",product.name));
    const links=node("div","source-links");
    links.append(sourceLink(product.evidenceLabel || "商品掲載ページ",product.source));
    if(product.stockSource && product.stockSource!==product.source)links.append(sourceLink(product.stockLabel || "店舗の取扱掲載",product.stockSource));
    copy.append(label,node("small","item-detail",(i>=MIN_ITEMS?"追加 · ":"")+product.kind+" · "+product.aisle),links);
    const brand=brandFor(product,shop),visual=sourceLink("",product.source);
    visual.className="item-visual";visual.setAttribute("aria-label",product.name+"の商品情報を開く");
    visual.append(photo(product.local,product.name+"の商品画像","packshot"),photo(brand.file,brand.name+"のロゴ","product-logo"));
    entry.append(copy,visual);list.append(entry);
  });
  syncChecked();
  const full=set.size===MAX_ITEMS;
  $("add-item").disabled=full;$("undo-item").hidden=set.size===MIN_ITEMS;
  $("next-extra").hidden=full;
  if(!full){
    const nextKey=draft(set.id).queue[0];
    $("next-product").textContent=shopsById.get(shop).products[nextKey].name;
  }
  $("size-note").textContent=full?"6品になりました（上限）":set.size+"品 ／ 最大6品";
  $("how-to").textContent=set.how;$("amount-note").textContent=serving.note;
  document.querySelector(".amount-details").hidden=!rice;
  $("share-disclosure").textContent="任意で、"+ageBand(state.profile.age)+"・"+sexLabels[state.profile.sex]+"として、表示中の"+set.size+"品の組み合わせを記録できます。「買った」「食べた」を押すと、この年代・性別とセットが「みんなの食卓」に1件から表示されます。";
  if(window.refreshReportControls)window.refreshReportControls();
}
function changeSize(delta){
  const meal=byId.get(state.choice),d=draft(state.choice);
  const next=MIN_ITEMS+d.chosen.length+delta;
  if(next<MIN_ITEMS || next>MAX_ITEMS)return;
  let key;
  if(delta>0){
    key=d.queue.shift();d.chosen.push(key);
  }else{
    key=d.chosen.pop();d.queue.push(key);
    d.checks=d.checks.filter(k=>k!==key);
  }
  persist();render();
  if(next===MAX_ITEMS)$("undo-item").focus({preventScroll:true});
  if(next===MIN_ITEMS)$("add-item").focus({preventScroll:true});
  nudge(shopsById.get(meal.shop).products[key].name+(delta>0?"を追加しました。":"を戻しました。")+next+"品です。");
}
$("shuffle-item").onclick=()=>{
  const d=draft(state.choice);
  shuffleRemaining(byId.get(state.choice),d);
  persist();renderShopping(selectedSet());
  nudge("次の1品は「"+$("next-product").textContent+"」です。");
};
$("add-item").onclick=()=>changeSize(1);
$("undo-item").onclick=()=>changeSize(-1);
function render(){
  const current=Boolean(state.profile && state.choice && !editing);
  for(const id of ["today","saved","community"]){
    $(id).hidden=section!==id;
    if(id===section)$("nav-"+id).setAttribute("aria-current","page");
    else $("nav-"+id).removeAttribute("aria-current");
  }
  $("saved-count").hidden=!state.favorites.length;$("saved-count").textContent=state.favorites.length;
  const date=dateFormat.format(new Date());
  $("today-date").textContent=date;$("today-date").dateTime=dayKey();$("result-date").textContent=date;
  document.querySelector(".feature").hidden=current;
  for(const id of ["choices-heading","plan-section","shopping"])$(id).hidden=!current;
  markShopChoice($("shops"),state.shop);
  $("include-heat").checked=state.includeHeat;
  const choices=pool(state.shop,state.includeHeat);
  $("pool-note").textContent=(state.includeHeat?"調理不要":"温め不要")+" · 全"+choices.length+"献立";
  if(current){
    $("reroll").hidden=choices.length<=PLAN_COUNT;
    renderCards();renderShopping(selectedSet());
  }else{
    showPreview();
  }
  if(section==="saved")renderFavorites();
}
function openToday(){history.replaceState(null,"",location.pathname+location.search);section="today";render();window.scrollTo(0,0);}
function toggleFavorite(id){
  if(state.favorites.includes(id)){state.favorites=state.favorites.filter(x=>x!==id);nudge("お気に入りから外しました。");}
  else{state.favorites.push(id);nudge("この組み合わせをお気に入りに追加しました。");}
  persist();render();
}
function renderFavorites(){
  const host=$("favorites");host.replaceChildren();
  $("saved-intro").textContent=state.favorites.length?"追加した品数も含めて、保存した組み合わせをもう一度選べます。":"気に入った一食を、ここに残せます。";
  if(!state.favorites.length){const box=node("div","empty"),b=node("button","secondary","今日の献立へ");b.onclick=openToday;box.append(b);host.append(box);return;}
  for(const id of state.favorites){
    const set=reportSets.get(id),card=node("article","favcard"),im=photo(set.products[0].local,"",""),body=node("div","favbody");
    body.append(node("h2","",set.title),node("p","",SHOPS[set.shop]+" · "+set.size+"品 · "+(set.prep==="cold"?"温め不要":"レンジのみ")));
    const use=node("button","text-button","今日これにする"),remove=node("button","text-button","保存を解除");
    use.onclick=()=>{
      if(set.prep==="heat")state.includeHeat=true;
      if(state.shop!=="any" && state.shop!==set.shop)state.shop=set.shop;
      const d=draft(set.id);
      d.chosen=set.keys.slice(MIN_ITEMS);d.checks=d.checks.filter(k=>set.keys.includes(k));
      shuffleRemaining(byId.get(set.id),d);
      if(state.profile)suggest(state,set.id);
      editing=false;persist();openToday();if(state.profile)$("dish-title").focus();
    };
    remove.onclick=()=>{toggleFavorite(id);$("saved-title").focus();};
    body.append(use,remove);card.append(im,body);host.append(card);
  }
}
$("profile").onsubmit=e=>{
  e.preventDefault();const p={sex:$("sex").value,age:$("age").valueAsNumber};
  if(!validProfile(p))return;
  const changed=!state.profile || p.sex!==state.profile.sex || p.age!==state.profile.age;
  state.profile=p;editing=false;
  const featured=$("preview-images").dataset.meal;
  if(changed || state.choice!==featured){state.seen=[];suggest(state,featured);}
  persist();render();$("choices-title").focus();nudge("今日の献立候補を3つ表示しました。");
};
$("edit-profile").onclick=()=>{editing=true;$("sex").value=state.profile.sex;$("age").value=state.profile.age;render();$("sex").focus();};
$("save-meal").onclick=()=>toggleFavorite(selectedSet().reportId);
$("reroll").onclick=()=>{suggest(state);reshuffleDrafts();render();nudge("次の3候補を表示しました。");};
$("nav-saved").onclick=()=>{history.replaceState(null,"",location.pathname+location.search+"#saved");section="saved";render();$("saved-title").focus({preventScroll:true});window.scrollTo(0,0);};
$("nav-today").onclick=openToday;$("home").onclick=e=>{e.preventDefault();openToday();};
$("include-heat").onchange=()=>{
  state.includeHeat=$("include-heat").checked;state.seen=[];
  if(state.profile)suggest(state,state.includeHeat?null:state.choice);
  persist();render();
};
function refreshDay(){if(updateDay())render();}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshDay();});
window.addEventListener("pageshow",e=>{
  if(e.persisted){updateDay();reshuffleDrafts();render();}
  else refreshDay();
});setInterval(refreshDay,60000);
updateDay();
reshuffleDrafts();
if(state.profile && (state.plans.length!==PLAN_COUNT || !state.plans.includes(state.choice))){suggest(state,state.choice);persist();}
render();
