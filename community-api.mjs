// Only public aggregate rows leave the database. Device keys authorize their own daily records.
const origins = new Set(["https://tomo-carrer-lab.github.io", "https://makanai-biyori.tomoforgpt.chatgpt.site", "https://makanai-community.tomoforgpt.chatgpt.site"]);
const bands = new Set(["18–29歳","30代","40代","50代","60歳以上"]);
const genders = new Set(["f","m","x"]);
const kinds = new Set(["bought","ate"]);
const minDevices = 3;
const japanDay = date => new Date(date.valueOf() + 9 * 3600000).toISOString().slice(0,10);

function reply(data, status, origin) {
  const headers = new Headers({"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","Vary":"Origin"});
  if(origins.has(origin)){
    headers.set("Access-Control-Allow-Origin",origin);
    headers.set("Access-Control-Allow-Methods","GET, POST, DELETE, OPTIONS");
    headers.set("Access-Control-Allow-Headers","Authorization, Content-Type");
    headers.set("Access-Control-Max-Age","600");
  }
  return new Response(status===204 ? null : JSON.stringify(data),{status,headers});
}

export async function handleReportApi(request, db, validMeals, now=new Date()){
  const path=new URL(request.url).pathname;
  const origin=request.headers.get("Origin");
  const send=(data,status=200)=>reply(data,status,origin);
  if(!["/v1/report","/v1/stats"].includes(path))return send({error:"not_found"},404);
  if(origin && !origins.has(origin))return send({error:"origin"},403);
  if(request.method==="OPTIONS")return send(null,204);
  const cutoff=japanDay(new Date(now.valueOf()-29*86400000));
  const today=japanDay(now);
  if(path==="/v1/stats"){
    if(request.method!=="GET")return send({error:"method"},405);
    const [overall,cohorts]=await db.batch([
      db.prepare("SELECT kind,meal,COUNT(*) AS n FROM reports WHERE day>=? GROUP BY kind,meal HAVING COUNT(DISTINCT device)>=? ORDER BY n DESC,meal").bind(cutoff,minDevices),
      db.prepare("SELECT kind,meal,band,sex,COUNT(*) AS n FROM reports WHERE day>=? GROUP BY kind,meal,band,sex HAVING COUNT(DISTINCT device)>=? ORDER BY n DESC,meal,band,sex").bind(cutoff,minDevices),
    ]);
    return send({from:cutoff,to:today,minDevices,overall:overall.results,cohorts:cohorts.results});
  }
  if(!["POST","DELETE"].includes(request.method))return send({error:"method"},405);
  if(!origins.has(origin))return send({error:"origin"},403);
  const bearer=request.headers.get("Authorization")||"";
  if(!/^Bearer [0-9a-f]{64}$/.test(bearer))return send({error:"device_key"},401);
  if(!request.headers.get("Content-Type")?.startsWith("application/json"))return send({error:"content_type"},415);
  if(Number(request.headers.get("Content-Length"))>768)return send({error:"too_large"},413);
  const body=await request.text();
  if(body.length>768)return send({error:"too_large"},413);
  let data;
  try{data=JSON.parse(body);}catch{return send({error:"invalid_json"},400);}
  if(!data||!validMeals.has(data.meal)||!kinds.has(data.kind))return send({error:"invalid_record"},400);
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(bearer.slice(7)));
  const device=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("");
  const {meal,kind}=data;
  if(request.method==="DELETE"){
    // The original date comes from the saved receipt, even if the Tokyo date rolled over.
    if(!/^\d{4}-\d{2}-\d{2}$/.test(data.day)||data.day>today||data.day<cutoff)return send({error:"invalid_day"},400);
    await db.prepare("DELETE FROM reports WHERE day=? AND device=? AND meal=? AND kind=?").bind(data.day,device,meal,kind).run();
    return send({saved:false,day:data.day});
  }
  if(!bands.has(data.band)||!genders.has(data.sex))return send({error:"invalid_group"},400);
  const bounds=await db.batch([
    db.prepare("DELETE FROM reports WHERE day<?").bind(cutoff),
    db.prepare("INSERT OR IGNORE INTO reports(day,device,meal,kind,band,sex) SELECT ?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM reports WHERE day=? AND device=? AND kind=?)<6").bind(today,device,meal,kind,data.band,data.sex,today,device,kind),
    db.prepare("SELECT 1 AS saved FROM reports WHERE day=? AND device=? AND meal=? AND kind=?").bind(today,device,meal,kind),
  ]);
  if(!bounds[2].results.length)return send({error:"daily_limit"},429);
  return send({saved:true,day:today});
}
