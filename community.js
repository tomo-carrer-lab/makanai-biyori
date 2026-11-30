"use strict";
(() => {
  const api = "https://makanai-community.tomoforgpt.chatgpt.site/v1";
  const tokenKey = "makanai-community-device-v1";
  const receiptKey = "makanai-community-receipts-v1";
  const bands = ["18–29歳","30代","40代","50代","60歳以上"];
  const eventNames = {bought:"買った",ate:"食べた"};
  let event = "bought", stats = null, loadSerial = 0, pending = false;
  let eventChosen = false;
  let reportContext = "", receipts = [];
  try {
    const saved = JSON.parse(localStorage.getItem(receiptKey));
    if(Array.isArray(saved))receipts=saved.filter(r=>r && typeof r.day==="string" && r.day===dayKey());
  } catch {}
  function deviceToken() {
    let token=localStorage.getItem(tokenKey);
    if(!/^[a-f0-9]{64}$/.test(token||"")){
      token=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,"0")).join("");
      localStorage.setItem(tokenKey,token);
    }
    return token;
  }
  function receiptFor(meal,kind){return receipts.find(r=>r.day===dayKey() && r.meal===meal && r.kind===kind);}
  function refreshReports(){
    const meal=selectedSet()?.reportId;
    if(reportContext!==meal){$("report-status").textContent="";reportContext=meal;}
    for(const [kind,name] of Object.entries(eventNames)){
      const button=$("report-"+kind),posted=!!receiptFor(meal,kind);
      button.textContent=posted?name+"記録を取り消す":"このセットを"+name;
      button.disabled=pending;button.setAttribute("aria-pressed",String(posted));
    }
  }
  window.refreshReportControls=refreshReports;
  refreshReports();
  async function record(kind){
    if(pending || !state.profile || !state.choice)return;
    const meal=selectedSet().reportId,old=receiptFor(meal,kind);
    const payload=old?{meal,kind,day:old.day}:{meal,kind,band:ageBand(state.profile.age),sex:state.profile.sex};
    pending=true;refreshReports();$("report-status").textContent="送信中…";
    try{
      const response=await fetch(api+"/report",{
        method:old?"DELETE":"POST",credentials:"omit",cache:"no-store",
        headers:{"Content-Type":"application/json",Authorization:"Bearer "+deviceToken()},
        body:JSON.stringify(payload),signal:AbortSignal.timeout(16000)
      });
      if(response.status===429)throw new Error("この種類の記録は1端末につき1日6セットまでです。");
      if(!response.ok)throw new Error("通信できませんでした。接続を確認して、もう一度お試しください。");
      const result=await response.json();
      receipts=receipts.filter(r=>r.day===dayKey() && !(r.meal===meal && r.kind===kind));
      if(result.saved)receipts.push({day:result.day,meal,kind});
      try{localStorage.setItem(receiptKey,JSON.stringify(receipts));}catch{}
      if(selectedSet()?.reportId===meal)$("report-status").textContent=result.saved?"「"+eventNames[kind]+"」の記録を受け付けました。今日中は取り消せます。":"この記録を取り消しました。";
      if(result.saved){event=kind;eventChosen=true;}
      stats=null;
      if(section==="community")loadStats();
    }catch(error){
      if(selectedSet()?.reportId===meal)$("report-status").textContent=error.message.startsWith("この種類")?error.message:"記録を確認できません。ブラウザの保存設定と接続を確認して、もう一度お試しください。";
    }finally{pending=false;refreshReports();}
  }
  for(const kind of Object.keys(eventNames))$("report-"+kind).onclick=()=>record(kind);
  function fillSelect(id,all,options){
    const select=$(id);select.add(new Option(all,""));
    for(const [value,label] of options)select.add(new Option(label,value));
    select.onchange=renderStats;
  }
  fillSelect("community-age","すべての年代",bands.map(x=>[x,x]));
  fillSelect("community-sex","すべての性別",Object.entries(sexLabels));
  let selectedShop="any";
  buildShopChoices($("community-shop"),"すべてのお店",id=>{selectedShop=id;renderStats();});
  markShopChoice($("community-shop"),selectedShop);
  for(const btn of document.querySelectorAll("[data-event]")){
    btn.onclick=()=>{event=btn.dataset.event;eventChosen=true;renderStats();};
  }
  function groupLine(row,withGroup){
    const meal=reportSets.get(row.meal),products=meal.products,li=node("li","rank-row");
    const picture=photo(products[0].local,"","rank-image");
    const text=node("div","rank-text");
    const context=[SHOPS[meal.shop]];
    if(withGroup)context.push(row.band,sexLabels[row.sex]);
    text.append(node("small","",context.join(" · ")),node("strong","",meal.title+"（"+meal.size+"品）"),node("span","",products.map(p=>p.name).join(" ＋ ")));
    const count=node("strong","rank-count",row.n+"件");
    li.append(picture,text,count);return li;
  }
  function list(rows,withGroup){
    const ul=node("ul","rank-list");for(const row of rows)ul.append(groupLine(row,withGroup));return ul;
  }
  function renderStats(){
    const band=$("community-age").value,sex=$("community-sex").value;
    markShopChoice($("community-shop"),selectedShop);
    const byGroup=!!(band||sex);
    for(const btn of document.querySelectorAll("[data-event]"))btn.setAttribute("aria-pressed",String(btn.dataset.event===event));
    $("ranking-title").textContent=event==="bought"?"よく買われたセット":"よく食べられたセット";
    $("ranking").replaceChildren();$("cohorts").replaceChildren();
    if(!stats)return;
    const match=row=>reportSets.has(row.meal) && row.kind===event && (selectedShop==="any"||reportSets.get(row.meal).shop===selectedShop);
    const cohorts=stats.cohorts.filter(r=>match(r)&&(!band||r.band===band)&&(!sex||r.sex===sex));
    // A filtered ranking is built only from cohort buckets already eligible for publication.
    let ranking=stats.overall.filter(match);
    if(byGroup){
      const counts=new Map();
      for(const row of cohorts)counts.set(row.meal,(counts.get(row.meal)||0)+row.n);
      ranking=Array.from(counts,([meal,n])=>({meal,n})).sort((a,b)=>b.n-a.n);
    }
    $("community-state").textContent=ranking.length?stats.from+" 〜 "+stats.to+" の集計":"この条件の記録はまだありません。";
    if(ranking.length)$("ranking").append(list(ranking,false));
    $("cohorts").append(node("h2","","年代・性別ごとの記録"));
    if(cohorts.length)$("cohorts").append(list(cohorts,true));
    else $("cohorts").append(node("p","community-empty","該当する記録が届くと、ここに年代・性別ごとの件数が表示されます。"));
  }
  async function loadStats(){
    const serial=++loadSerial;stats=null;renderStats();$("community-state").textContent="記録を読み込み中…";
    try{
      const response=await fetch(api+"/stats",{credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(16000)});
      if(!response.ok)throw new Error();
      const data=await response.json();
      if(!Array.isArray(data.overall)||!Array.isArray(data.cohorts))throw new Error();
      if(serial!==loadSerial)return;
      if(!eventChosen){
        const hasReports=kind=>data.overall.some(row=>row.kind===kind && reportSets.has(row.meal));
        event=!hasReports("bought") && hasReports("ate") ? "ate" : "bought";
      }
      stats=data;renderStats();
    }catch{
      if(serial===loadSerial)$("community-state").textContent="集計を取得できませんでした。「再読み込み」で再度確認できます。";
    }
  }
  function openCommunity(){
    section="community";history.replaceState(null,"",location.pathname+location.search+"#community");
    render();loadStats();$("community-title").focus({preventScroll:true});window.scrollTo(0,0);
  }
  $("nav-community").onclick=openCommunity;$("community-reload").onclick=loadStats;
  if(section==="community")loadStats();
})();
