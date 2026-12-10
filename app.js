(function(){
"use strict";
const VIEWS=[["toi","KPI của tôi","dash"],["cvtoi","Công việc phòng tôi","check"],["tonghop","Tổng hợp KPI","dash"],["phongban","Theo phòng ban","building"],["dichvu","Theo dịch vụ","layers"],["nhap","Nhập KPI tháng","plus"],["congviec","Công việc tháng","check"],["baocaocv","Báo cáo công việc","pie"],["thongke","Báo cáo thống kê","stats"],["daotao","Đào tạo","grad"],["danhmuc","Danh mục","list"],["caidat","Cài đặt","sliders"],["taikhoan","Tài khoản","users"],["huongdan","Hướng dẫn","book"],["them","Thêm","more"]];
const TABS=[["tonghop","Tổng hợp","dash"],["congviec","Công việc","check"],["nhap","Nhập","plus"],["baocaocv","Báo cáo","pie"],["them","Thêm","more"]];
const ICONS={
  dash:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  warn:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  hist:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
  sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  building:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/>',
  stats:'<path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 6-7"/><circle cx="7" cy="14" r="1"/><circle cx="20" cy="6" r="1"/>',
  grad:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 10v6"/>',
  check:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  pie:'<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'
};
const TITLES=Object.fromEntries(VIEWS.map(v=>[v[0],v[1]]));
const DEFAULT_LABELS={b:"Cột B",c:"Cột C",d:"Cột D",e:"Cột E",f:"Cột F",j:"Cột J"};
const COLS=["b","c","d","e","f"];
const NSLOT=10; // số ô số tối đa mỗi người mỗi ngày (cần nâng cấp SQL để dùng quá 5)
const blankV=()=>Array(NSLOT).fill(null);
const padV=v=>(v||[]).slice(0,NSLOT).concat(blankV()).slice(0,NSLOT);
function activeCols(){const L=S.settings.labels;
  if(Array.isArray(L._cols)&&L._cols.length)return L._cols.filter(c=>Number.isInteger(c.slot)&&c.slot>=0&&c.slot<NSLOT);
  return COLS.map((k,i)=>({slot:i,name:L[k]||DEFAULT_LABELS[k]}));}
function maxSlots(){if(S.mode==="remote")return USE_SB&&S.schema>=2?NSLOT:5;return NSLOT;}
function defaultTarget(){const t=S.settings.labels._target;return typeof t==="number"&&isFinite(t)?t:null;}
const WD=["T2","T3","T4","T5","T6","T7","CN"];
const WDL=["Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy","Chủ nhật"];
const METRICS=[["avg","KPI TB/ngày"],["total","Tổng KPI"],["rate","Tỷ lệ đạt"]];
const thisYear=new Date().getFullYear();

const S={db:null,user:null,dl:null,uid:null,canWrite:null,status:"starting",err:"",
  days:new Map(),weeks:new Map(),weekKeys:[],emps:new Map(),cache:new Map(),
  settings:{labels:{...DEFAULT_LABELS}},roster:[],
  view:"tonghop",nhapMode:"tay",week:null,search:"",sort:{key:"avg",dir:-1},wkMetric:"avg",flash:null,
  cmp:{emp:"__team",metric:"avg",year:null},
  entry:null,preview:null,importYear:thisYear,pasteDate:"",importMsg:"",rosterEdit:null,
  charts:[],barChart:null,after:[],
  months:new Map(),monthKeys:[],month:null,lbMetric:"avg",alertCache:null,
  kpi:new Map(),kmonths:new Map(),kmKeys:[],nv:[],dv:[],pb:[],cong:{},year:null,ent:null,dm:null,imp:null,dmTab:"nv"};

/* ---------- helpers ---------- */
function h(tag,attrs,...kids){const el=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs||{})){if(v==null||v===false)continue;
    if(k==="class")el.className=v;else if(k==="text")el.textContent=v;
    else if(k.startsWith("on")&&typeof v==="function")el.addEventListener(k.slice(2),v);
    else if(k==="value")el.value=v;else if(k==="checked")el.checked=!!v;
    else el.setAttribute(k,v===true?"":v);}
  for(const kid of kids.flat()){if(kid==null||kid===false)continue;el.append(kid instanceof Node?kid:String(kid));}
  return el;}
const pad=n=>String(n).padStart(2,"0");
const iso=(y,m,d)=>`${y}-${pad(m)}-${pad(d)}`;
function parseISO(s){const [y,m,d]=s.split("-").map(Number);return new Date(Date.UTC(y,m-1,d));}
function toISO(d){return iso(d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate());}
function addDays(s,n){return toISO(new Date(parseISO(s).getTime()+n*864e5));}
function todayISO(){const t=new Date();return iso(t.getFullYear(),t.getMonth()+1,t.getDate());}
function fmtDM(s){const p=s.split("-");return `${p[2]}/${p[1]}`;}
function fmtFull(s){const p=s.split("-");return `${p[2]}/${p[1]}/${p[0]}`;}
function dow(s){return (parseISO(s).getUTCDay()+6)%7;}
function longDate(s){return `${WDL[dow(s)]}, ${fmtFull(s)}`;}
function isoWeek(s){const d=parseISO(s);const mon=new Date(d.getTime()-dow(s)*864e5);const thu=new Date(mon.getTime()+3*864e5);
  const y=thu.getUTCFullYear();const week=Math.floor((thu.getTime()-Date.UTC(y,0,1))/864e5/7)+1;
  return {key:`${y}-W${pad(week)}`,year:y,week,monday:toISO(mon)};}
function weekRange(W){return `${fmtDM(W.monday)} – ${fmtDM(addDays(W.monday,6))}`;}
function weekLabel(W){return `Tuần ${W.week}/${W.year}`;}
function fold(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[đĐ]/g,"d").toLowerCase().replace(/\s+/g," ").trim();}
function fmt(v,dec=1){if(v==null||!isFinite(v))return "—";return v.toLocaleString("vi-VN",{maximumFractionDigits:dec});}
function fmtM(v,m){if(v==null)return "—";return m==="rate"?fmt(v,0)+"%":fmt(v,m==="total"?0:1);}
function cv(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim();}
function toast(msg){document.querySelectorAll(".toast").forEach(t=>t.remove());const t=h("div",{class:"toast",role:"status"},msg);document.body.append(t);setTimeout(()=>t.remove(),3400);}
function avatar(name){const w=String(name||"?").replace(/\([^)]*\)/g," ").trim().split(/\s+/).filter(Boolean);
  const ini=((w.length>1?w[w.length-2][0]:"")+(w.length?w[w.length-1][0]:"?")).toUpperCase();
  let hsh=0;for(const ch of fold(name))hsh=(hsh*31+ch.charCodeAt(0))%360;
  return h("span",{class:"av",style:`--h:${hsh}`,"aria-hidden":"true"},ini);}
function who(name,prob){return h("span",{class:"who"},avatar(name),h("span",{class:"nm"},name),prob?h("span",{class:"tag"},"thử việc"):null);}
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function lsDel(k){try{localStorage.removeItem(k);}catch(e){}}

/* ---------- lưu trữ trên trình duyệt (khi chạy ngoài Claude) ----------
   Muốn dùng chung cho cả nhóm qua server riêng, thay phần thân của
   loadLocal / persistLocal / writeDay / deleteDay / saveSettings / saveRoster
   bằng lời gọi API của server. */
const LS={days:"kpi:days",settings:"kpi:settings",roster:"kpi:roster"};
const CFG=window.KPI_CONFIG||{};
const API=String(CFG.apiUrl||"").trim();
const SB_URL=String(CFG.supabaseUrl||"").trim().replace(/\/+$/,"");
const SB_KEY=String(CFG.supabaseKey||CFG.supabaseAnonKey||"").trim();
const CF_URL=String(CFG.apiUrl||"").trim().replace(/\/+$/,"");
const USE_CF=!!CF_URL;                       // máy chủ Cloudflare (Workers + D1), đăng nhập Google
const USE_SB=USE_CF||!!(SB_URL&&SB_KEY);

/* ---------- Đăng nhập (Supabase Auth) ---------- */
const AUTH={sess:null,refreshing:null};
function loadSess(){try{AUTH.sess=JSON.parse(lsGet("kpi:sess")||"null");}catch(e){AUTH.sess=null;}}
function saveSess(s){AUTH.sess=s;if(s)lsSet("kpi:sess",JSON.stringify(s));else lsDel("kpi:sess");}
function sessFrom(j){return {access_token:j.access_token,refresh_token:j.refresh_token,
  expires_at:j.expires_at||Math.floor(Date.now()/1000)+(+j.expires_in||3600),user:j.user||null};}
function siteURL(){return location.origin+location.pathname;}
async function authFetch(path,body,opts={}){
  const headers={apikey:SB_KEY,"Content-Type":"application/json"};if(opts.token)headers.Authorization="Bearer "+opts.token;
  let res;try{res=await fetch(SB_URL+"/auth/v1"+path,{method:opts.method||"POST",headers,body:body?JSON.stringify(body):undefined});}
  catch(e){throw {code:"network"};}
  const txt=await res.text();let j=null;try{j=txt?JSON.parse(txt):null;}catch(e){}
  if(!res.ok)throw {code:"auth",status:res.status,message:(j&&(j.error_description||j.msg||j.message||j.error))||("HTTP "+res.status)};
  return j;}
async function ensureToken(){const s=AUTH.sess;if(!s)return null;
  if(s.expires_at-Date.now()/1000>60)return s.access_token;
  if(!AUTH.refreshing)AUTH.refreshing=(async()=>{
    try{const j=await authFetch("/token?grant_type=refresh_token",{refresh_token:s.refresh_token});saveSess(sessFrom(j));}
    catch(e){if(e.code!=="network")saveSess(null);throw e.code==="network"?e:{code:"session_expired"};}
    finally{AUTH.refreshing=null;}})();
  await AUTH.refreshing;return AUTH.sess&&AUTH.sess.access_token;}
function authMsg(e){const m=String((e&&e.message)||"");
  if(e&&e.code==="network")return "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.";
  if(/invalid login credentials|invalid_grant/i.test(m))return "Email hoặc mật khẩu không đúng.";
  if(/email not confirmed/i.test(m))return "Email chưa được xác nhận. Mở hộp thư (cả mục Spam), bấm vào đường link xác nhận rồi đăng nhập lại.";
  if(/already (been )?registered|already exists/i.test(m))return "Email này đã có tài khoản. Hãy đăng nhập, hoặc bấm Quên mật khẩu.";
  if(/password/i.test(m)&&/(at least|characters|weak|short)/i.test(m))return "Mật khẩu quá yếu. Dùng ít nhất 8 ký tự, có cả chữ và số.";
  if(/same.*password|different from the old/i.test(m))return "Mật khẩu mới phải khác mật khẩu cũ.";
  if((e&&e.status===429)||/rate limit|too many/i.test(m))return "Thao tác quá nhiều lần. Đợi vài phút rồi thử lại.";
  if(/signups? not allowed|signup.*disabled/i.test(m))return "Web đang tắt đăng ký tài khoản mới. Nhờ Admin tạo tài khoản giúp.";
  if(/invalid.*email|unable to validate email/i.test(m))return "Email không hợp lệ.";
  if(e&&e.code==="session_expired")return "Phiên đăng nhập đã hết hạn. Đăng nhập lại nhé.";
  return "Có lỗi: "+(m||"không rõ")+".";}

/* ---------- Cloudflare ---------- */
async function cfFetch(path,opts={}){
  const tok=AUTH.sess&&AUTH.sess.access_token;const headers={"Content-Type":"application/json"};if(tok)headers.Authorization="Bearer "+tok;
  const url=path.startsWith("/rest/v1/rpc/")?CF_URL+"/rpc/"+path.slice(13):path.startsWith("/rest/v1/kpi_config")?CF_URL+"/version":CF_URL+path;
  let res;try{res=await fetch(url,{method:opts.method||(opts.body?"POST":"GET"),headers,body:opts.body,cache:"no-store"});}catch(e){throw {code:"network"};}
  const txt=await res.text();let body=null;try{body=txt?JSON.parse(txt):null;}catch(e){}
  if(!res.ok){const msg=(body&&(body.message||body.code))||("HTTP "+res.status);
    if(res.status===401){saveSess(null);throw {code:tok?"session_expired":"login_required"};}
    if(["login_required","khong_co_quyen","chi_quan_ly","last_admin"].includes(msg))throw {code:msg,message:msg};
    throw {code:"server",message:msg};}
  return body;}
function cfLoginURL(){return CF_URL+"/auth/google/start?return="+encodeURIComponent(siteURL());}
function cfErr(c){return c==="het_han"?"Phiên đăng nhập Google đã quá hạn, thử lại nhé.":c==="sai_ten_mien"?"Email này không thuộc tên miền được phép đăng nhập.":
  c==="access_denied"?"Bạn đã hủy đăng nhập Google.":"Đăng nhập Google chưa thành công ("+c+"). Thử lại nhé.";}

/* ---------- Supabase ---------- */
async function sbFetch(path,opts={},retry=true){
  if(USE_CF)return cfFetch(path,opts);
  const headers={apikey:SB_KEY,"Content-Type":"application/json",...(opts.headers||{})};
  const tok=AUTH.sess?await ensureToken():null;
  if(tok)headers.Authorization="Bearer "+tok;else if(SB_KEY.startsWith("eyJ"))headers.Authorization="Bearer "+SB_KEY; // khóa anon kiểu cũ (JWT)
  let res;try{res=await fetch(SB_URL+path,{...opts,headers,cache:"no-store"});}catch(e){throw {code:"network"};}
  const txt=await res.text();let body=null;try{body=txt?JSON.parse(txt):null;}catch(e){}
  if(!res.ok){const msg=(body&&(body.message||body.hint||body.error))||("HTTP "+res.status);
    if(res.status===401&&AUTH.sess&&retry){AUTH.sess.expires_at=0;await ensureToken();return sbFetch(path,opts,false);}
    if(body&&(body.message==="pin"||body.code==="28000"))throw {code:"pin"};
    if(["login_required","khong_co_quyen","chi_quan_ly","last_admin"].includes(msg))throw {code:msg};
    if(res.status===401)throw {code:"session_expired"};
    throw {code:"server",message:msg};}
  return body;}
const sbRpc=(fn,args)=>sbFetch("/rest/v1/rpc/"+fn,{method:"POST",body:JSON.stringify(args||{})});
async function sbCall(action,data){
  if(S.authMode){
    if(action==="writeDays")return sbRpc("kpi_save_days",{p_days:data.days});
    if(action==="deleteDay")return sbRpc("kpi_remove_day",{p_date:data.date});
    if(action==="saveCfg")return sbRpc("kpi_set_config",{p_key:data.key,p_value:data.value});}
  const pin=lsGet("kpi:pin")||"";
  if(action==="writeDays")return sbRpc("kpi_write_days",{p_pin:pin,p_days:data.days});
  if(action==="deleteDay")return sbRpc("kpi_delete_day",{p_pin:pin,p_date:data.date});
  if(action==="saveCfg")return sbRpc("kpi_save_config",{p_pin:pin,p_key:data.key,p_value:data.value});
  throw {code:"server",message:"thao tác lạ"};}

/* ---------- máy chủ chung (Google Apps Script) ---------- */
function fromServerDay(day){return {...day,rows:(day.rows||[]).map(r=>{const c=cleanName(r.name);
  return {name:c.name,key:c.key,probation:!!r.probation||c.probation,off:!!r.off,v:padV(r.v),
    total:r.total==null?0:r.total,target:r.target==null?null:r.target,pass:r.off?false:(r.pass==null?null:!!r.pass),j:r.j==null?null:r.j};})};}
async function loadRemote(){
  let j;
  if(USE_SB){j=await sbRpc("kpi_load",{});
    S.schema=+j.schema||1;S.authMode=S.schema>=3;S.me=j.me||null;
    if(j.blocked)throw {code:"blocked"};
    j.needPin=!S.authMode;S.version=j.version||null;
    if(S.authMode&&!USE_CF)await loadChot();
    if(S.schema>=5){applyKpiLoad(j);S.needUpgrade=false;S.needPin=false;S.lastSync=new Date();S.syncErr="";rebuild();return;}
    S.needUpgrade=true;}
  else{const res=await fetch(API+(API.includes("?")?"&":"?")+"action=load&t="+Date.now(),{cache:"no-store"});
    j=await res.json();if(!j.ok)throw new Error(j.error||"máy chủ báo lỗi");}
  const m=new Map();for(const [d,day] of Object.entries(j.days||{}))m.set(d,fromServerDay(day));
  S.days=m;S.settings.labels={...DEFAULT_LABELS,...(j.labels||{})};S.roster=Array.isArray(j.roster)?j.roster:[];
  S.needPin=!!j.needPin;S.lastSync=new Date();S.syncErr="";rebuild();}
async function apiCall(action,data){
  if(USE_SB)return sbCall(action,data);
  let res;try{res=await fetch(API,{method:"POST",body:JSON.stringify({action,pin:lsGet("kpi:pin")||"",...data})});}
  catch(e){throw {code:"network"};}
  let j;try{j=await res.json();}catch(e){throw {code:"server",message:"máy chủ trả về dữ liệu lạ"};}
  if(!j.ok)throw j.error==="pin"?{code:"pin"}:{code:"server",message:j.error};return j;}
async function apiWrite(action,data){
  if(S.needPin&&!lsGet("kpi:pin")){const p=await askPin(false);if(!p)throw {code:"pin_cancel"};lsSet("kpi:pin",p);}
  for(let i=0;i<3;i++){try{return await apiCall(action,data);}
    catch(e){if(e.code!=="pin")throw e;lsDel("kpi:pin");S.needPin=true;const p=await askPin(true);if(!p)throw {code:"pin_cancel"};lsSet("kpi:pin",p);}}
  throw {code:"pin"};}
function askPin(wrong){return new Promise(resolve=>{
  const inp=h("input",{type:"password",inputmode:"numeric",autocomplete:"off","aria-label":"Mã nhập liệu",style:"width:100%;font-size:18px;text-align:center;letter-spacing:.2em"});
  const done=v=>{ov.remove();resolve(v);};
  const ov=h("div",{class:"modal-bg",onclick:e=>{if(e.target===ov)done(null);}},
    h("div",{class:"modal",role:"dialog","aria-modal":"true","aria-label":"Nhập mã"},
      h("h3",{},"🔒 Nhập mã nhập liệu"),
      h("p",{class:"small muted",style:"margin:6px 0 14px"},wrong?"Mã chưa đúng, thử lại nhé. Hỏi trưởng nhóm nếu chưa có mã.":"Cần mã để lưu số liệu vào dữ liệu chung. Mã được nhớ trên máy này cho lần sau."),
      inp,
      h("div",{class:"row",style:"margin-top:16px;justify-content:flex-end"},
        h("button",{class:"ghost",type:"button",onclick:()=>done(null)},"Hủy"),
        h("button",{class:"btn",type:"button",onclick:()=>done(inp.value.trim()||null)},"Xác nhận"))));
  inp.addEventListener("keydown",e=>{if(e.key==="Enter")done(inp.value.trim()||null);if(e.key==="Escape")done(null);});
  document.body.append(ov);setTimeout(()=>inp.focus(),30);});}
async function refreshRemote(force){if(S.mode!=="remote"||S.busy)return;
  try{
    if(USE_SB&&!force&&S.status==="ready"){ // chỉ tải lại khi có thay đổi
      const v=await sbFetch("/rest/v1/kpi_config?select=value&key=eq.version");
      const ver=v&&v[0]?v[0].value:null;
      if(ver===S.version){S.lastSync=new Date();S.syncErr="";renderSync();return;}}
    await loadRemote();S.status="ready";}
  catch(e){
    if(e.code==="login_required"||e.code==="session_expired"){S.gate="login";S.authUI={msg:"Phiên đăng nhập đã hết hạn. Đăng nhập lại nhé."};render();return;}
    if(e.code==="blocked"){S.gate="pending";render();return;}
    S.syncErr="Không cập nhật được";}
  renderSync();softRender();}
function renderSync(){document.querySelectorAll(".sync-slot").forEach(el=>{
  if(S.mode!=="remote"){el.textContent=S.status==="local"?"Đang lưu trên máy này":"Theo dõi KPI theo ngày, tuần và năm";return;}
  const t=S.lastSync?S.lastSync.toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"}):"…";
  el.replaceChildren(h("span",{class:"dot"+(S.syncErr?" bad":"")}),S.syncErr?S.syncErr+" ":"Cập nhật "+t+" ",
    h("button",{class:"linkish sync",type:"button",onclick:async e=>{e.target.textContent="Đang tải…";await refreshRemote(true);}},"Làm mới"));});}
function storageOK(){try{localStorage.setItem("kpi:test","1");localStorage.removeItem("kpi:test");return true;}catch(e){return false;}}
function loadLocal(){
  try{S.days=new Map(Object.entries(JSON.parse(lsGet(LS.days)||"{}")));}catch(e){S.days=new Map();}
  try{const st=JSON.parse(lsGet(LS.settings)||"null");if(st&&st.labels)S.settings.labels={...DEFAULT_LABELS,...st.labels};}catch(e){}
  try{const r=JSON.parse(lsGet(LS.roster)||"null");if(r&&Array.isArray(r.people))S.roster=r.people;}catch(e){}
  rebuild();}
function persistLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));}
  catch(e){throw {code:"quota_exceeded",message:"bộ nhớ trình duyệt đã đầy"};}}
async function saveSettings(labels){if(S.mode==="remote")await apiWrite("saveCfg",{key:"labels",value:labels});else if(S.db)await S.db.doc("config/settings").set({labels});else persistLocal(LS.settings,{labels});S.settings.labels=labels;}
async function saveRoster(people){if(S.mode==="remote")await apiWrite("saveCfg",{key:"roster",value:people});else if(S.db)await S.db.doc("config/roster").set({people});else persistLocal(LS.roster,{people});S.roster=people;}
async function saveFile(filename,data,mime){
  if(S.dl){try{await S.dl.save({filename,data});}catch(e){if(e&&e.code!=="declined")toast("Không tải được tệp.");}return;}
  const url=URL.createObjectURL(new Blob([data],{type:mime||"application/octet-stream"}));
  const a=h("a",{href:url,download:filename,style:"display:none"});document.body.append(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},1000);}

/* ---------- writes ---------- */
function writable(){if(S.authMode)return !!S.me&&["nhan_vien","quan_ly","admin"].includes(S.me.vai_tro);return S.canWrite!==false;}
function isAdmin(){return S.authMode?!!(S.me&&S.me.vai_tro==="admin"):writable();}
const myRole=()=>S.me?S.me.vai_tro:null;
const isMgr=()=>myRole()==="quan_ly";
const isStaff=()=>myRole()==="nhan_vien";
const myMa=()=>S.me&&S.me.ma_nv?String(S.me.ma_nv).trim():"";
const myPbId=()=>S.me&&S.me.pb_id?S.me.pb_id:"";
function nvPbId(ma){const n=S.nv.find(x=>fold(x.ma)===fold(ma||""));return n?n.pb:null;}
function isMe(ma){return !!myMa()&&fold(myMa())===fold(ma||"");}
/* Quản lý được nhân viên này: Admin = tất cả; Quản lý = phòng mình */
function canManage(ma){if(!S.authMode)return isAdmin();if(isAdmin())return true;return isMgr()&&!!myPbId()&&nvPbId(ma)===myPbId();}
/* Được nhập KPI cho nhân viên này: thêm Nhân viên = chính mình */
function canEditKpi(ma,thang){if(kpiLock(ma,thang))return false;return canManage(ma)||(isStaff()&&isMe(ma));}
/* ---------- chốt sổ KPI tháng ---------- */
async function loadChot(){try{const rows=await sbFetch("/rest/v1/kpi_chot_so?select=*");const m={},p={};
    (rows||[]).forEach(r=>{if(r.pham_vi==="ALL")m[r.thang]=r;else p[r.thang+"|"+r.pham_vi]=r;});S.chot={m,p};S.chotOk=true;}
  catch(e){S.chot={m:{},p:{}};S.chotOk=false;}}
const monthLocked=th=>!!(S.chotOk&&S.chot.m[th]&&S.chot.m[th].trang_thai);
const pbConfirmed=(th,pb)=>!!(S.chotOk&&pb&&S.chot.p[th+"|"+pb]&&S.chot.p[th+"|"+pb].trang_thai);
function kpiLock(ma,thang){if(!S.chotOk)return null;const th=thang||(S.ent&&S.ent.thang)||S.month;
  if(monthLocked(th))return "thang";if(pbConfirmed(th,nvPbId(ma))&&!canManage(ma))return "pb";return null;}
const fmtWhen=t=>new Date(t).toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"});
function chotBar(th){
  if(!S.chotOk||!S.authMode)return null;
  const adm=isAdmin(),mgr=isMgr()&&!adm,myPb=myPbId(),L=monthLabel(th);
  const act=async(fn,msg)=>{try{S.busy=true;await fn();await loadChot();S.ent=null;toast(msg);render();}catch(e){toast(errMsg(e));}finally{S.busy=false;}};
  if(monthLocked(th)){const c=S.chot.m[th];
    return h("div",{class:"panel chot-bar locked"},h("div",{class:"cb-main"},h("span",{class:"cb-ic"},"🔒"),
      h("div",{},h("strong",{},`${L} đã chốt sổ`),h("div",{class:"small muted"},`Chốt bởi ${c.boi||"Admin"} lúc ${fmtWhen(c.luc)}. Số liệu chỉ xem, không sửa được.`))),
      adm?h("button",{class:"ghost",type:"button",onclick:()=>{const ly=prompt(`Lý do mở lại ${L.toLowerCase()} (bắt buộc, sẽ ghi vào nhật ký):`);if(ly===null)return;if(!ly.trim()){toast("Cần ghi lý do mở lại.");return;}
        act(()=>sbRpc("kpi_chot_thang",{p_thang:th,p_chot:false,p_ly_do:ly.trim()}),`Đã mở lại ${L.toLowerCase()}.`);}},"🔓 Mở lại tháng"):null);}
  const list=S.pb.map(p=>({p,ok:pbConfirmed(th,p.id),c:S.chot.p[th+"|"+p.id],has:[...S.kpi.values()].some(r=>r.thang===th&&nvPbId(r.ma)===p.id)}));
  const done=list.filter(x=>x.ok).length;
  const chips=h("div",{class:"cb-chips"},list.map(x=>h("span",{class:"chip "+(x.ok?"ok":x.has?"warn":""),title:x.ok?`Xác nhận bởi ${x.c.boi} lúc ${fmtWhen(x.c.luc)}`:x.has?"Chưa xác nhận":"Chưa có số liệu"},(x.ok?"✓ ":"○ ")+x.p.ten)));
  const acts=h("div",{class:"cb-acts"});
  if(mgr&&myPb){const ok=pbConfirmed(th,myPb);
    acts.append(h("button",{class:ok?"ghost":"btn",type:"button",onclick:()=>{
      if(!ok&&!confirm(`Xác nhận số liệu ${L.toLowerCase()} của phòng ${pbName(myPb)} là đúng? Sau khi xác nhận, nhân viên phòng không tự sửa được nữa.`))return;
      act(()=>sbRpc("kpi_xac_nhan_pb",{p_thang:th,p_pb:myPb,p_xac_nhan:!ok}),ok?"Đã hủy xác nhận, nhân viên sửa lại được.":"Đã xác nhận số liệu phòng.");}},ok?"Hủy xác nhận":"✅ Xác nhận số liệu phòng"));}
  if(adm){acts.append(h("button",{class:"btn",type:"button",onclick:()=>{
      const miss=list.filter(x=>!x.ok).map(x=>x.p.ten);
      if(!confirm(`Chốt sổ ${L.toLowerCase()}?`+(miss.length?`\n\nCòn ${miss.length} phòng chưa xác nhận: ${miss.join(", ")}.`:"\n\nTất cả phòng đã xác nhận.")+"\n\nSau khi chốt, không ai sửa được số liệu tháng này (kể cả Admin) cho tới khi mở lại."))return;
      act(()=>sbRpc("kpi_chot_thang",{p_thang:th,p_chot:true,p_ly_do:""}),`Đã chốt sổ ${L.toLowerCase()}.`);}},"🔒 Chốt tháng"));}
  const myLock=isStaff()&&myMa()&&pbConfirmed(th,nvPbId(myMa()));
  return h("div",{class:"panel chot-bar"},h("div",{class:"cb-main"},h("span",{class:"cb-ic"},"📝"),
      h("div",{},h("strong",{},`Xác nhận số liệu ${L.toLowerCase()}: ${done}/${list.length} phòng`),
        h("div",{class:"small muted"},myLock?"Phòng bạn đã xác nhận số liệu, bạn không tự sửa được nữa. Cần sửa thì nhờ Quản lý hủy xác nhận.":
          adm?"Quản lý xác nhận số liệu phòng mình, sau đó Admin chốt tháng để khóa số liệu.":"Nhập đủ rồi thì Quản lý bấm xác nhận; Admin sẽ chốt tháng sau đó."))),chips,acts);}
function meRoleText(){if(!S.me)return "";const r=roleLabel(S.me.vai_tro);if(isMgr())return r+(myPbId()?", "+(pbName(myPbId())||"?"):", chưa gán phòng");return r;}
function guard(e){if(e&&e.code==="invalid_argument")S.canWrite=false;}
async function writeDays(list){
  if(S.mode==="remote"){S.busy=true;try{await apiWrite("writeDays",{days:list});}finally{S.busy=false;}
    const who=S.me?(S.me.ho_ten||S.me.email):null;
    const next=new Map(S.days);list.forEach(x=>next.set(x.date,fromServerDay({...x.payload,updatedBy:who||x.payload.updatedBy,updatedAt:new Date().toISOString()})));S.days=next;return;}
  for(const x of list)await writeDay(x.date,x.payload);}
async function writeDay(date,payload){if(S.mode==="remote")return writeDays([{date,payload}]);
  if(!S.db){const next=new Map(S.days);next.set(date,payload);persistLocal(LS.days,Object.fromEntries(next));S.days=next;return;}
  try{await S.db.doc("kpi_days/"+date).set(payload);}catch(e){guard(e);throw e;}}
async function deleteDay(date){if(S.mode==="remote"){S.busy=true;try{await apiWrite("deleteDay",{date});}finally{S.busy=false;}
    const next=new Map(S.days);next.delete(date);S.days=next;return;}
  if(!S.db){const next=new Map(S.days);next.delete(date);persistLocal(LS.days,Object.fromEntries(next));S.days=next;return;}
  try{await S.db.doc("kpi_days/"+date).delete();}catch(e){guard(e);throw e;}}
function errMsg(e){
  const raw=String((e&&(e.message||e.msg||e.code))||"");
  const m=raw.match(/khong_co_quyen_nv:([^\s"]+)/);if(m)return `Bạn không có quyền sửa dữ liệu của nhân viên ${m[1]}.`;
  if(/chi_admin/.test(raw))return "Chỉ Admin mới làm được việc này.";
  if(/khong_duoc_sua_truong:(\w+)/.test(raw))return "Bạn không được sửa Mã NV, Phòng ban hoặc Chức vụ.";
  if(/khong_duoc_sua_ke_hoach/.test(raw))return "Chỉ Quản lý hoặc Admin mới sửa được nội dung kế hoạch của việc này.";
  if(/chi_quan_ly_danh_gia/.test(raw))return "Chỉ Quản lý phòng hoặc Admin mới đánh giá được.";
  if(/chi_nguoi_duoc_giao_tu_danh_gia/.test(raw))return "Chỉ người được giao việc mới tự đánh giá được.";
  if(/last_admin/.test(raw))return "Phải còn ít nhất 1 Admin, không hạ quyền Admin cuối cùng được.";
  {const mm=raw.match(/thang_da_chot:(\d{4})-(\d{2})/);if(mm)return `Tháng ${+mm[2]}/${mm[1]} đã chốt sổ, không sửa được. Cần sửa thì nhờ Admin mở lại tháng.`;}
  if(/phong_da_xac_nhan/.test(raw))return "Phòng bạn đã xác nhận số liệu tháng này. Cần sửa thì nhờ Quản lý hủy xác nhận.";
  if(/can_ly_do/.test(raw))return "Cần ghi lý do khi mở lại tháng đã chốt.";
  {const M={ky_thi_chua_mo:"Kỳ thi chưa tới giờ mở.",ky_thi_da_dong:"Kỳ thi đã hết hạn.",het_luot_thi:"Bạn đã dùng hết lượt thi.",ky_thi_du_nguoi:"Kỳ thi đã đủ số người tham gia.",
    chua_du_cau_hoi:"Chưa có đủ câu hỏi đã duyệt cho đề này.",khong_duoc_lam_bai:"Bạn không thuộc đối tượng của kỳ thi này.",chuong_chua_mo:"Có chương chưa mở cho bạn.",
    chua_chon_chuong:"Chọn ít nhất 1 chương.",chua_co_bo_phan_dao_tao:"Tài khoản chưa thuộc bộ phận đào tạo nào. Nhờ Admin gắn phòng ban của bạn vào một bộ phận (Đào tạo → Thiết lập).",thieu_ten_ky_thi:"Nhập tên kỳ thi.",ky_thi_chua_co_cau:"Kỳ thi cần ít nhất 1 câu.",diem_vuot_toi_da:"Điểm chấm vượt quá điểm tối đa của câu.",
    chua_cham_du_cau:"Chấm đủ điểm cho tất cả câu tự luận.",diem_kem_0_100:"Điểm người kèm từ 0 đến 100.",da_co_bai_thang:"Tháng này đã có bài kiểm tra tháng.",ket_luan_khong_hop_le:"Kết luận không hợp lệ.",bai_chua_nop:"Bài chưa nộp.",ky_thi_da_co_bai_lam:"Kỳ thi đã có người làm, chỉ Trưởng bộ phận hoặc Admin được xóa."};
   for(const [k,m] of Object.entries(M))if(raw.includes(k))return m;}
  if(/khong_co_quyen_dao_tao/.test(raw))return "Bạn không phụ trách đào tạo của bộ phận này.";
  if(/chi_truong_bo_phan_duyet/.test(raw))return "Chỉ Trưởng bộ phận hoặc Admin mới duyệt, cho hết hiệu lực hoặc xóa tài liệu đã duyệt.";
  if(/thieu_ten_tai_lieu/.test(raw))return "Nhập tên tài liệu.";
  if(/dap_an_khong_hop_le/.test(raw))return "Có câu hỏi ghi đáp án đúng không hợp lệ.";
  if(/can_it_nhat_2_lua_chon/.test(raw))return "Mỗi câu hỏi cần ít nhất 2 đáp án.";
  if(/thieu_noi_dung_cau_hoi/.test(raw))return "Có câu hỏi bị trống nội dung.";
  if(/Bucket not found/i.test(raw))return "Chưa có nơi lưu tài liệu. Admin chạy file dao_tao.sql trong Supabase.";
  if(/exceeded the maximum allowed size|Payload too large/i.test(raw))return "File lớn hơn 50 MB. Với video dài, hãy dán đường dẫn YouTube hoặc Drive.";
  if(/khong_phai_tai_khoan_bi_tu_choi/.test(raw))return "Tài khoản này do Admin khóa (không phải bị từ chối lúc đăng ký). Nhờ Admin mở trong mục Tài khoản.";
  if(/nhan_vien_chi_xem/.test(raw))return "Tài khoản Nhân viên chỉ xem được số liệu. Quản lý phòng bạn sẽ nhập KPI giúp.";
  if(/ma_nv_khong_thuoc_phong/.test(raw))return "Mã NV này không thuộc phòng bạn. Nhờ Admin kiểm tra.";
  if(/thieu_ma_nv/.test(raw))return "Người này chưa khai Mã NV.";
  if(/da_duoc_xu_ly/.test(raw))return "Tài khoản này đã được duyệt hoặc từ chối trước đó.";
  if(/thieu_tieu_de/.test(raw))return "Nhập tiêu đề thông báo.";
  if(/khong_co_quyen_pb/.test(raw))return "Bạn chỉ thao tác được dữ liệu và công việc của phòng ban mình phụ trách.";
  if(/chi_admin_cap_nhat_tien_do/.test(raw))return "Chỉ Admin mới cập nhật tiến độ và kết quả công việc.";
  {const mm=raw.match(/ma_nv_trung:(\S+)/);if(mm)return `Mã NV ${mm[1]} đã tồn tại trong Danh mục.`;}
  if(/chua_chon_phong/.test(raw))return "Bạn chưa chọn phòng phụ trách. Vào mục Tài khoản để chọn.";
  if(/thieu_thang_hoac_ma_nv|cv_generate.*p_pb|cv_set_plan.*p_pb|kpi_delete_kpi_pb|kpi_add_nv/.test(raw)&&/function|thieu_thang/.test(raw))return "Cơ sở dữ liệu chưa nâng cấp công việc theo phòng ban. Admin chạy file cong_viec_phong_ban.sql trong Supabase.";
  if(/chi_quan_ly_tu_chon/.test(raw))return "Chỉ tài khoản Quản lý mới tự chọn phòng phụ trách được.";
  if(/phong_ban_khong_ton_tai/.test(raw))return "Phòng ban này không còn trong Danh mục.";
  if(/ma_nv_da_gan/.test(raw))return "Mã NV này đã được gắn cho tài khoản khác. Nhờ Admin kiểm tra.";
  if(/ma_nv_khong_ton_tai/.test(raw))return "Mã NV không có trong Danh mục nhân viên.";
  if(/function public\.kpi_set_my_scope|kpi_set_my_scope.*does not exist|Could not find the function public\.kpi_set_my_scope/i.test(raw))return "Cơ sở dữ liệu chưa có chức năng này. Admin chạy file quan_ly_tu_chon_phong.sql trong Supabase.";
  if(e&&(e.code==="login_required"||e.code==="session_expired")){setTimeout(()=>{S.gate="login";S.authUI={msg:"Phiên đăng nhập đã hết hạn. Đăng nhập lại nhé."};render();},1500);return "Phiên đăng nhập đã hết hạn.";}
  if(e&&e.code==="blocked")return "Tài khoản chưa được duyệt hoặc đã bị khóa.";
  if(S.view==="daotao"&&(/khong_co_quyen(?![_a-z])/.test(raw)||(e&&e.code==="khong_co_quyen"&&!/khong_co_quyen_/.test(raw))))return "Bạn không có quyền thực hiện thao tác này trong mục Đào tạo.";
  if(e&&e.code==="khong_co_quyen")return "Tài khoản này chưa được cấp quyền nhập số liệu.";
  if(e&&e.code==="chi_quan_ly")return "Chỉ quản lý mới làm được việc này.";
  if(e&&e.code==="last_admin")return "Phải còn ít nhất một quản lý. Hãy cấp quyền quản lý cho người khác trước.";if(e&&e.code==="pin_cancel")return "Đã hủy, số liệu chưa được lưu.";
  if(e&&e.code==="pin")return "Sai mã nhập liệu.";
  if(e&&e.code==="network")return "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.";
  if(e&&e.code==="server")return "Máy chủ báo lỗi: "+(e.message||"không rõ")+".";if(e&&e.code==="invalid_argument"&&S.canWrite===false)return "Tài khoản này chỉ có quyền xem nên không lưu được.";
  if(e&&e.code==="quota_exceeded")return "Bộ nhớ đã đầy. Sao lưu rồi xóa bớt các ngày cũ, sau đó thử lại.";
  return "Không lưu được: "+((e&&e.message)||"lỗi không rõ")+".";}
function localRefresh(){if(!S.db)rebuild();}

/* ---------- charts ---------- */
function destroyCharts(){S.charts.forEach(c=>c.destroy());S.charts=[];if(S.barChart){S.barChart.destroy();S.barChart=null;}}
function chartDefaults(){if(!window.Chart)return;Chart.defaults.font.family='"Be Vietnam Pro",system-ui,sans-serif';
  Chart.defaults.color=cv("--muted");Chart.defaults.borderColor=cv("--line");
  Chart.defaults.animation=matchMedia("(prefers-reduced-motion: reduce)").matches?false:{duration:350};
  Chart.defaults.plugins.tooltip.backgroundColor=cv("--ink");Chart.defaults.plugins.tooltip.titleColor=cv("--surface");Chart.defaults.plugins.tooltip.bodyColor=cv("--surface");
  Chart.defaults.plugins.tooltip.padding=10;Chart.defaults.plugins.tooltip.cornerRadius=8;Chart.defaults.plugins.legend.labels.usePointStyle=true;}
function mkChart(canvas,cfg){if(!window.Chart){canvas.replaceWith(h("p",{class:"muted small"},"Không tải được thư viện biểu đồ. Kiểm tra mạng rồi tải lại trang."));return null;}
  return new Chart(canvas,cfg);}
const PALETTE=()=>[cv("--brand"),"#3CC48A","#1C86B8","#E0891B","#7A62C9","#B5487A","#5C8A2E","#C2543B"];

/* ---------- vai trò & tài khoản ---------- */
const ROLES=[["cho_duyet","Chờ duyệt","warn"],["nhan_vien","Nhân viên","info"],["quan_ly","Quản lý","ok"],["admin","Admin","admin"],["khoa","Đã khóa","bad"]];
function roleLabel(r){const x=ROLES.find(z=>z[0]===r);return x?x[1]:"Chưa rõ";}
function roleChip(r){const x=ROLES.find(z=>z[0]===r);return h("span",{class:"chip "+(x?x[2]:"none")},x?x[1]:"Chưa rõ");}
async function logout(){
  const tok=AUTH.sess&&AUTH.sess.access_token;
  if(tok&&USE_CF)fetch(CF_URL+"/auth/logout",{method:"POST",headers:{Authorization:"Bearer "+tok}}).catch(()=>{});
  else if(tok)authFetch("/logout",null,{token:tok}).catch(()=>{});
  saveSess(null);S.me=null;S.days=new Map();S.members=null;S.entry=null;S.preview=null;S.mapping=null;S.kpi=new Map();S.nv=[];S.dv=[];S.pb=[];S.cong={};S.ent=null;S.dm=null;S.imp=null;rebuild();
  S.gate="login";S.authUI={ok:"Đã đăng xuất."};render();}
async function enterApp(){
  S.gate=null;S.status="loading";S.authUI=null;render();
  try{await loadRemote();S.status="ready";startPolling();}
  catch(e){if(e.code==="blocked"){S.gate="pending";}
    else if(e.code==="login_required"||e.code==="session_expired"){S.gate="login";
      S.authUI=AUTH.sess||e.code==="session_expired"?{msg:"Phiên đăng nhập đã hết hạn. Đăng nhập lại nhé."}:{};saveSess(null);}
    else{S.status="error";S.err=e.code==="network"?"không kết nối được":(e.message||e.code||"lỗi không rõ");}}
  renderSync();render();}
function startPolling(){if(S.polling)return;S.polling=true;
  setInterval(()=>{if(!document.hidden&&!S.gate)refreshRemote();},USE_SB?30000:60000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!S.gate&&S.lastSync&&Date.now()-S.lastSync>20000)refreshRemote();});}
function handleAuthRedirect(){
  if(USE_CF){const hc=(location.hash||"").slice(1);if(!/(^|&)es_(token|error)=/.test(hc))return null;
    const q=new URLSearchParams(hc);history.replaceState(null,"",location.pathname+location.search);
    if(q.get("es_error")){S.gate="login";S.authUI={msg:cfErr(q.get("es_error"))};return "error";}
    saveSess({access_token:q.get("es_token"),refresh_token:null,expires_at:Math.floor(Date.now()/1000)+30*86400,user:null});return "ok";}
  const hs=(location.hash||"").slice(1);if(!/(^|&)(access_token|error|error_description)=/.test(hs))return null;
  const p=new URLSearchParams(hs);history.replaceState(null,"",location.pathname+location.search);
  if(p.get("error")||p.get("error_description")){S.gate="login";S.authUI={msg:"Đường link đã hết hạn hoặc đã được dùng. Hãy yêu cầu gửi lại."};return "error";}
  saveSess({access_token:p.get("access_token"),refresh_token:p.get("refresh_token"),
    expires_at:+p.get("expires_at")||Math.floor(Date.now()/1000)+(+p.get("expires_in")||3600),user:null});
  const t=p.get("type");
  if(t==="recovery"){S.gate="reset";S.authUI={};return "recovery";}
  if(t==="signup"||t==="email"||t==="invite")S.welcome="Đã xác nhận email.";
  return t||"ok";}
function cfLoginView(){const A=S.authUI||{};
  return h("div",{class:"auth-wrap"},h("div",{class:"auth-card"},
    h("div",{class:"auth-brand"},h("div",{class:"brand-full",role:"img","aria-label":"EasySupport"}),h("div",{class:"small muted"},"Báo cáo KPI Đội Hỗ trợ & CSKH")),
    h("h1",{class:"auth-title"},"Đăng nhập"),h("p",{class:"muted small"},"Dùng tài khoản Google của bạn, không cần nhớ mật khẩu."),
    A.msg?h("p",{class:"auth-msg bad",role:"alert"},A.msg):A.ok?h("p",{class:"auth-msg ok",role:"status"},A.ok):null,
    h("a",{class:"g-btn",href:cfLoginURL()},h("span",{class:"g-logo","aria-hidden":"true"},"G"),"Đăng nhập bằng Google"),
    h("p",{class:"auth-foot small muted"},"Lần đầu đăng nhập, tài khoản sẽ chờ Admin duyệt. Dùng đúng email đã đăng ký với Admin để giữ quyền cũ.")));}
function viewGate(){
  if(USE_CF&&S.gate!=="pending")return cfLoginView();
  const G=S.gate;const A=S.authUI||(S.authUI={});
  const card=h("div",{class:"auth-card"});const add=(...xs)=>card.append(...xs.filter(x=>x!=null&&x!==false));
  add(h("div",{class:"auth-brand"},h("div",{class:"brand-full",role:"img","aria-label":"EasySupport"}),h("div",{class:"small muted"},"Báo cáo KPI Đội Hỗ trợ & CSKH")));
  const go_=(s,keep)=>{S.gate=s;S.authUI=keep||{};render();};
  const msgEl=()=>A.msg?h("p",{class:"auth-msg bad",role:"alert"},A.msg):A.ok?h("p",{class:"auth-msg ok",role:"status"},A.ok):null;
  const field=(label,attrs)=>h("label",{class:"field"},label,h("input",attrs));
  const pw=(label,name,auto)=>{const inp=h("input",{type:"password",name,autocomplete:auto,required:true,minlength:auto==="new-password"?"8":null});
    const tg=h("button",{type:"button",class:"pw-tg","aria-label":"Hiện hoặc ẩn mật khẩu",onclick:()=>{inp.type=inp.type==="password"?"text":"password";tg.textContent=inp.type==="password"?"Hiện":"Ẩn";}},"Hiện");
    return h("label",{class:"field"},label,h("div",{class:"pw"},inp,tg));};
  const form=(fields,btnText,onSubmit)=>{const btn=h("button",{class:"btn",type:"submit"},btnText);
    const f=h("form",{novalidate:true,onsubmit:async e=>{e.preventDefault();if(btn.disabled)return;
      const data=Object.fromEntries(new FormData(f).entries());btn.disabled=true;const old=btn.textContent;btn.textContent="Đang xử lý…";
      try{await onSubmit(data);}catch(err){S.authUI={...S.authUI,msg:authMsg(err),ok:""};render();}
      finally{btn.disabled=false;btn.textContent=old;}}},fields,btn);return f;};
  const links=(...l)=>h("div",{class:"auth-links"},l);
  const lk=(t,fn)=>h("button",{type:"button",onclick:fn},t);
  const emailIn=()=>field("Email",{type:"email",name:"email",autocomplete:"username",required:true,value:A.email||lsGet("kpi:lastEmail")||"",inputmode:"email"});
  const need=(d,keys)=>{for(const k of keys)if(!String(d[k]||"").trim())throw {message:"Điền đủ các ô trước đã."};};

  if(G==="login"){
    add(h("h2",{},"Đăng nhập"),h("p",{class:"small muted"},"Đăng nhập để xem báo cáo KPI của nhóm."),msgEl(),
      form([emailIn(),pw("Mật khẩu","password","current-password")],"Đăng nhập",async d=>{
        need(d,["email","password"]);const email=d.email.trim().toLowerCase();
        const j=await authFetch("/token?grant_type=password",{email,password:d.password});
        saveSess(sessFrom(j));lsSet("kpi:lastEmail",email);await enterApp();}),
      links(lk("Quên mật khẩu?",()=>go_("forgot",{email:A.email})),lk("Chưa có tài khoản? Đăng ký",()=>go_("signup"))));
  }else if(G==="signup"){
    if(!S.pubPb&&!S.pubPbLoading&&USE_SB&&!USE_CF){S.pubPbLoading=true;
      fetch(SB_URL+"/rest/v1/rpc/kpi_public_pb",{method:"POST",headers:{apikey:SB_KEY,Authorization:"Bearer "+SB_KEY,"Content-Type":"application/json"},body:"{}"})
        .then(r=>r.ok?r.json():[]).then(l=>{S.pubPb=Array.isArray(l)?l:[];}).catch(()=>{S.pubPb=[];}).finally(()=>{S.pubPbLoading=false;if(S.gate==="signup")render();});}
    const pbs=S.pubPb||[];
    const pbField=pbs.length?h("label",{class:"field"},"Phòng ban của bạn",h("select",{name:"pb"},h("option",{value:""},"(chọn phòng ban)"),pbs.map(p=>h("option",{value:p.id},p.ten)))):null;
    const maField=pbs.length?field("Mã nhân viên (ví dụ NS0123)",{type:"text",name:"ma",autocomplete:"off"}):null;
    add(h("h2",{},"Tạo tài khoản"),h("p",{class:"small muted"},pbs.length?"Nhân viên chọn phòng ban và nhập Mã NV để Quản lý phòng duyệt nhanh. Để trống thì Admin sẽ duyệt.":"Sau khi tạo, tài khoản cần được duyệt mới xem được báo cáo."),msgEl(),
      form([field("Họ và tên",{type:"text",name:"name",autocomplete:"name",required:true}),emailIn(),pbField,maField].filter(Boolean).concat([
        pw("Mật khẩu (ít nhất 8 ký tự)","password","new-password"),pw("Nhập lại mật khẩu","password2","new-password")]),"Tạo tài khoản",async d=>{
        need(d,["name","email","password","password2"]);
        if(!!d.pb!==!!String(d.ma||"").trim())throw {message:"Chọn phòng ban và nhập Mã nhân viên cùng lúc (hoặc để trống cả hai nếu bạn không thuộc phòng nào)."};
        if(d.password.length<8)throw {message:"Mật khẩu cần ít nhất 8 ký tự."};
        if(d.password!==d.password2)throw {message:"Hai lần nhập mật khẩu chưa khớp."};
        const email=d.email.trim().toLowerCase();lsSet("kpi:lastEmail",email);
        const j=await authFetch("/signup?redirect_to="+encodeURIComponent(siteURL()),{email,password:d.password,data:{ho_ten:d.name.trim(),pb_id:d.pb||"",ma_nv:String(d.ma||"").trim().toUpperCase()}});
        if(j&&j.access_token){saveSess(sessFrom(j));await enterApp();return;}
        go_("login",{email,ok:`Đã gửi email xác nhận tới ${email}. Mở hộp thư (cả mục Spam), bấm vào đường link trong thư, rồi quay lại đây đăng nhập.`});}),
      links(lk("‹ Đã có tài khoản? Đăng nhập",()=>go_("login"))));
  }else if(G==="forgot"){
    add(h("h2",{},"Quên mật khẩu"),h("p",{class:"small muted"},"Nhập email đã đăng ký. Web sẽ gửi một đường link để đặt mật khẩu mới."),msgEl(),
      form([emailIn()],"Gửi link đặt lại mật khẩu",async d=>{need(d,["email"]);const email=d.email.trim().toLowerCase();
        await authFetch("/recover?redirect_to="+encodeURIComponent(siteURL()),{email});
        go_("login",{email,ok:`Nếu ${email} đã có tài khoản, một đường link đặt lại mật khẩu vừa được gửi tới. Mở hộp thư (cả mục Spam) và bấm vào link.`});}),
      links(lk("‹ Quay lại đăng nhập",()=>go_("login"))));
  }else if(G==="reset"){
    add(h("h2",{},"Đặt mật khẩu mới"),msgEl(),
      form([pw("Mật khẩu mới (ít nhất 8 ký tự)","password","new-password"),pw("Nhập lại mật khẩu mới","password2","new-password")],"Lưu mật khẩu mới",async d=>{
        if((d.password||"").length<8)throw {message:"Mật khẩu cần ít nhất 8 ký tự."};
        if(d.password!==d.password2)throw {message:"Hai lần nhập mật khẩu chưa khớp."};
        await authFetch("/user",{password:d.password},{method:"PUT",token:await ensureToken()});
        toast("Đã đổi mật khẩu.");await enterApp();}),
      links(lk("‹ Quay lại đăng nhập",()=>{saveSess(null);go_("login");})));
  }else{ // pending / khóa
    const r=S.me&&S.me.vai_tro;
    add(h("div",{class:"big-emoji","aria-hidden":"true"},r==="khoa"?"🔒":"⏳"),
      h("h2",{},r==="khoa"?"Tài khoản đã bị khóa":"Đang chờ duyệt"),
      h("p",{class:"muted"},r==="khoa"?"Tài khoản này không còn quyền xem báo cáo. Liên hệ Admin nếu cần mở lại.":
        "Tài khoản của bạn đã được tạo. Quản lý phòng bạn hoặc Admin sẽ kiểm tra Mã NV và duyệt. Được duyệt rồi thì bấm Kiểm tra lại."),
      S.me?h("p",{class:"small muted",style:"margin-top:8px"},"Đang đăng nhập: "+S.me.email):null,msgEl(),
      h("div",{class:"row",style:"margin-top:16px"},h("button",{class:"btn",type:"button",style:"flex:1",onclick:enterApp},"Kiểm tra lại"),
        h("button",{class:"ghost",type:"button",onclick:logout},"Đăng xuất")));
  }
  add(h("p",{class:"auth-foot"},"Chỉ thành viên Đội Hỗ trợ & CSKH được duyệt mới xem được báo cáo."));
  return h("div",{class:"auth-wrap"},card);}
function myAccountPanel(){
  const me=S.me||{};
  const nameIn=h("input",{type:"text",value:me.ho_ten||"",placeholder:"Tên hiển thị","aria-label":"Tên hiển thị",autocomplete:"name"});
  const p1=h("input",{type:"password",placeholder:"Mật khẩu mới (ít nhất 8 ký tự)",autocomplete:"new-password","aria-label":"Mật khẩu mới"});
  const p2=h("input",{type:"password",placeholder:"Nhập lại mật khẩu mới",autocomplete:"new-password","aria-label":"Nhập lại mật khẩu mới"});
  return h("div",{class:"panel"},
    h("div",{class:"panel-head"},h("h3",{},"Tài khoản của tôi"),roleChip(me.vai_tro)),
    h("div",{class:"row"},avatar(me.ho_ten||me.email||"?"),h("div",{style:"min-width:0"},h("strong",{},me.ho_ten||"(chưa đặt tên)"),h("div",{class:"small muted"},me.email||"")),
      h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:logout},icon("logout"),"Đăng xuất")),
    h("div",{class:"acc-forms"},
      h("div",{class:"row"},nameIn,h("button",{class:"ghost",type:"button",onclick:async()=>{const n=nameIn.value.trim();if(!n){toast("Nhập tên trước đã.");return;}
        try{await sbRpc("kpi_set_my_name",{p_ho_ten:n});S.me.ho_ten=n;toast("Đã đổi tên hiển thị.");render();}catch(e){toast(errMsg(e));}}},"Lưu tên")),
      USE_CF?h("p",{class:"small muted"},"🔐 Bạn đăng nhập bằng Google nên không cần mật khẩu riêng cho web này."):h("div",{class:"row"},p1,p2,h("button",{class:"ghost",type:"button",onclick:async()=>{
        if(p1.value.length<8){toast("Mật khẩu cần ít nhất 8 ký tự.");return;}if(p1.value!==p2.value){toast("Hai lần nhập mật khẩu chưa khớp.");return;}
        try{await authFetch("/user",{password:p1.value},{method:"PUT",token:await ensureToken()});p1.value="";p2.value="";toast("Đã đổi mật khẩu.");}
        catch(e){toast(e.code==="auth"||e.code==="network"?authMsg(e):errMsg(e));}}},"Đổi mật khẩu"))));}
function viewAccounts(){
  if(!S.authMode||!isAdmin())return h("p",{class:"banner"},"Chỉ quản lý mới xem được mục này.");
  if(!S.members&&!S.membersLoading){S.membersLoading=true;S.membersErr="";
    sbRpc("kpi_list_members",{}).then(l=>{S.members=(l||[]).map(m=>({...m,_role:m.vai_tro,_name:m.ho_ten}));})
      .catch(e=>{S.membersErr=errMsg(e);}).finally(()=>{S.membersLoading=false;if(S.view==="taikhoan"&&!S.gate)render();});}
  const out=h("div",{class:"stack"});
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Cách thêm người vào nhóm")),
    h("ol",{class:"steps"},h("li",{},"Gửi link web cho người đó. Họ mở web, bấm “Chưa có tài khoản? Đăng ký”."),
      h("li",{},"Tài khoản mới hiện ở danh sách dưới với nhãn Chờ duyệt."),
      h("li",{},"Chọn vai trò Nhân viên (hoặc Quản lý) rồi bấm Lưu. Người đó bấm “Kiểm tra lại” là vào được.")),
    h("p",{class:"hint",style:"margin-top:8px"},"Muốn chặn ai đó: chọn Đã khóa. Muốn xóa hẳn tài khoản: vào Supabase → Authentication → Users.")));
  if(S.membersErr)out.append(h("p",{class:"banner"},S.membersErr));
  if(!S.members){out.append(h("p",{class:"muted"},"Đang tải danh sách…"));return out;}
  const pend=S.members.filter(m=>m.vai_tro==="cho_duyet").length;
  const list=h("div",{class:"acc-list"});
  S.members.forEach(m=>{
    const sel=h("select",{"aria-label":"Vai trò của "+(m.ho_ten||m.email),onchange:e=>{m._role=e.target.value;upd();}},ROLES.map(([k,l])=>h("option",{value:k},l)));sel.value=m._role;
    const nm=h("input",{type:"text",value:m._name||"",placeholder:"Tên hiển thị","aria-label":"Tên của "+m.email,oninput:e=>{m._name=e.target.value;upd();}});
    const save=h("button",{class:"btn",type:"button",disabled:true,onclick:async()=>{save.disabled=true;save.textContent="Đang lưu…";
      try{await sbRpc("kpi_set_member",{p_user:m.id,p_vai_tro:m._role,p_ho_ten:m._name});
        toast(`Đã lưu ${m._name||m.email}: ${roleLabel(m._role)}.`);S.members=null;
        if(m.la_toi&&m._role!=="quan_ly"){await enterApp();return;}
        refreshRemote(true).then(()=>renderNav());render();}
      catch(e){toast(errMsg(e));save.disabled=false;save.textContent="Lưu";}}},"Lưu");
    function upd(){save.disabled=(m._role===m.vai_tro&&(m._name||"")===(m.ho_ten||""));}
    const d=m.tao_luc?new Date(m.tao_luc):null;
    list.append(h("div",{class:"acc-row"+(m.vai_tro==="cho_duyet"?" pending":"")},
      h("div",{class:"who"},avatar(m.ho_ten||m.email),h("div",{style:"min-width:0;flex:1"},nm,h("div",{class:"small muted acc-mail"},m.email,m.la_toi?h("span",{class:"tag"},"bạn"):null))),
      h("div",{class:"small muted"},d&&!isNaN(d)?"Tạo ngày "+d.toLocaleDateString("vi-VN"):""),
      sel,save));});
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Danh sách tài khoản"),
    h("span",{class:"small muted"},`${S.members.length} tài khoản`+(pend?`, ${pend} chờ duyệt`:""))),list));
  return out;}


/* =====================================================================
   KPI THÁNG: dữ liệu, công chuẩn, nhập liệu, danh mục, báo cáo
   ===================================================================== */
function num(v){if(v==null)return null;if(typeof v==="number")return isFinite(v)?v:null;
  let t=String(v).trim().replace(/\s/g,"");if(!t)return null;
  if(/^-?\d+([.,]\d+)?$/.test(t))return Number(t.replace(",","."));return null;}
function cellStr(v){return v==null?"":String(v).trim();}
function cleanName(raw){const s=String(raw||"").normalize("NFC").replace(/\s+/g," ").trim();const probation=/thu viec/.test(fold(s));
  const base=s.replace(/\s*\([^)]*\)\s*/g," ").replace(/\s+/g," ").trim()||s;return {name:base,probation,key:fold(base)};}
const thisMonth=()=>todayISO().slice(0,7);
function monthLabel(k){const p=k.split("-");return `Tháng ${+p[1]}/${p[0]}`;}
function monthShort(k){const p=k.split("-");return `T${+p[1]}/${p[0].slice(2)}`;}
function shiftMonth(k,n){let [y,m]=k.split("-").map(Number);m+=n;while(m<1){m+=12;y--;}while(m>12){m-=12;y++;}return `${y}-${pad(m)}`;}
function uid2(){return Math.random().toString(36).slice(2,9);}
function dateOrNull(s){return s&&/^\d{4}-\d{2}-\d{2}$/.test(s)?s:null;}
function parseAnyDate(v){if(v==null||v==="")return null;
  if(typeof v==="number"&&v>20000&&v<80000&&window.XLSX){const d=XLSX.SSF.parse_date_code(v);return d?iso(d.y,d.m,d.d):null;}
  const s=String(v).trim();let m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);if(m)return iso(+m[1],+m[2],+m[3]);
  m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/);if(m)return iso(+m[3],+m[2],+m[1]);return null;}
function toMonth(v,year){if(v==null||v==="")return null;
  if(typeof v==="number"){if(v>20000&&v<80000&&window.XLSX){const d=XLSX.SSF.parse_date_code(v);return d?`${d.y}-${pad(d.m)}`:null;}
    if(v>=1&&v<=12)return `${year}-${pad(v)}`;return null;}
  const s=fold(String(v)).replace(/^thang\s*|^t\s*/,"").trim();let m;
  if((m=s.match(/^(\d{4})[-\/.](\d{1,2})/)))return +m[2]>=1&&+m[2]<=12?`${m[1]}-${pad(+m[2])}`:null;
  if((m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/)))return +m[2]>=1&&+m[2]<=12?`${m[3]}-${pad(+m[2])}`:null;
  if((m=s.match(/^(\d{1,2})\s*[-\/.]\s*(\d{4})$/)))return +m[1]>=1&&+m[1]<=12?`${m[2]}-${pad(+m[1])}`:null;
  if((m=s.match(/^(\d{1,2})$/)))return +m[1]>=1&&+m[1]<=12?`${year}-${pad(+m[1])}`:null;
  return null;}
function seniority(d){ // Thâm niên = Ngày hiện tại − Ngày chính thức
  if(!d)return "Chưa chính thức";const t=todayISO();if(d>t)return "Chưa đến ngày";
  const a=parseISO(d),b=parseISO(t);let mo=(b.getUTCFullYear()-a.getUTCFullYear())*12+(b.getUTCMonth()-a.getUTCMonth());
  if(b.getUTCDate()<a.getUTCDate())mo--;
  if(mo<1)return Math.round((b-a)/864e5)+" ngày";
  const y=Math.floor(mo/12),r=mo%12;return [y?y+" năm":"",r?r+" tháng":""].filter(Boolean).join(" ");}

/* ---------- danh mục ---------- */
const CHUC_VU=["Trưởng phòng","Key","Chính thức","Thử việc","CTV","TTS"];
const KHU_VUC=["Hà Nội","Nam Định","Đà Nẵng","Sài Gòn"];
function kvMatch(s){const f=fold(s||"");if(!f)return null;if(/(ho chi minh|hcm|tphcm|sai gon|saigon)/.test(f))return "Sài Gòn";if(/(ha noi|hanoi|hn$)/.test(f))return "Hà Nội";
  return KHU_VUC.find(x=>fold(x)===f)||null;}
function cvOf(ma){const n=nvByMa(ma);return n&&n.cv?n.cv:"";}
function cvTag(ma){const c=cvOf(ma);return c?h("span",{class:"tag cv"},c):null;}
function dmy(d){return d&&/^\d{4}-\d{2}-\d{2}$/.test(d)?fmtFull(d):"";}
function parseDMY(s){s=String(s||"").trim();if(!s)return {ok:true,v:null};
  const m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);if(!m)return {ok:false};
  const d=+m[1],mo=+m[2],y=+m[3];const dt=new Date(Date.UTC(y,mo-1,d));
  if(y<1900||y>2100||dt.getUTCMonth()!==mo-1||dt.getUTCDate()!==d)return {ok:false};return {ok:true,v:iso(y,mo,d)};}
function dateBox(val,onSet,lab,ro){
  const inp=h("input",{type:"text",inputmode:"numeric",placeholder:"dd/mm/yyyy",maxlength:"10",value:dmy(val),disabled:ro,class:"dmy","aria-label":lab,autocomplete:"off",
    oninput:e=>{const t=e.target;t.classList.remove("bad");
      if(e.inputType&&!e.inputType.startsWith("insert"))return;           // đang xóa thì để yên
      const raw=t.value;if(/^\d\/|\/\d\//.test(raw))return;              // người dùng tự gõ dạng 1/2/2001
      let v=raw.replace(/\D/g,"").slice(0,8);
      if(v.length>=4)v=v.slice(0,2)+"/"+v.slice(2,4)+(v.length>4||raw.endsWith("/")?"/"+v.slice(4):"");
      else if(v.length>=2)v=v.slice(0,2)+(v.length>2||raw.endsWith("/")?"/"+v.slice(2):"");
      t.value=v;},
    onchange:e=>{const r=parseDMY(e.target.value);if(!r.ok){e.target.classList.add("bad");onSet(undefined);toast(lab+": ngày không hợp lệ, nhập dạng dd/mm/yyyy.");return;}
      e.target.classList.remove("bad");if(r.v)e.target.value=dmy(r.v);onSet(r.v);}});
  const btn=h("button",{type:"button",class:"dmy-btn",disabled:ro,"aria-label":"Chọn "+lab.toLowerCase()+" trên lịch",title:"Chọn trên lịch",
    onclick:e=>{e.preventDefault();if(calPop&&calPop._for===inp){closeCal();return;}const r=parseDMY(inp.value);
      openCal(inp,r.ok?r.v:null,v=>{inp.value=dmy(v);inp.classList.remove("bad");onSet(v);});}},
    h("svg",{}));
  btn.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/></svg>';
  return h("span",{class:"dmy-wrap"},inp,btn);}

/* ---------- lịch chọn ngày ---------- */
let calPop=null;
function closeCal(){if(!calPop)return;const f=calPop._for;calPop.remove();calPop=null;
  document.removeEventListener("mousedown",calOutside,true);document.removeEventListener("keydown",calKey,true);window.removeEventListener("scroll",calScroll,true);window.removeEventListener("resize",placeCal);
  if(f&&document.body.contains(f))f.focus();}
function calOutside(e){if(calPop&&!calPop.contains(e.target)&&!(e.target.closest&&e.target.closest(".dmy-btn")))closeCal();}
function calKey(e){if(e.key==="Escape"){e.preventDefault();closeCal();}}
function calScroll(e){if(calPop&&!calPop.contains(e.target))placeCal();}
function placeCal(){if(!calPop)return;const input=calPop._for;if(!input||!document.body.contains(input)){closeCal();return;}
  const r=input.getBoundingClientRect();if(r.bottom<0||r.top>window.innerHeight){closeCal();return;}   // ô ngày đã cuộn ra khỏi màn hình
  const pw=calPop.offsetWidth,ph=calPop.offsetHeight;let top=r.bottom+6;const left=Math.min(Math.max(8,r.left),window.innerWidth-pw-8);
  if(top+ph>window.innerHeight-8&&r.top-ph-6>8)top=r.top-ph-6;calPop.style.top=Math.max(8,top)+"px";calPop.style.left=Math.max(8,left)+"px";}
function openCal(input,cur,onPick){
  closeCal();
  const today=todayISO();const base=parseISO(cur||today);let y=base.getUTCFullYear(),m=base.getUTCMonth();
  const pop=h("div",{class:"cal-pop",role:"dialog","aria-label":"Chọn ngày"});pop._for=input;
  const MN=Array.from({length:12},(_,i)=>"Tháng "+(i+1));
  const draw=()=>{
    const ySel=h("select",{"aria-label":"Năm",onchange:e=>{y=+e.target.value;draw();}},
      Array.from({length:Math.max(2040,y+1)-1940+1},(_,i)=>1940+i).reverse().map(v=>h("option",{value:String(v)},String(v))));ySel.value=String(y);
    const mSel=h("select",{"aria-label":"Tháng",onchange:e=>{m=+e.target.value;draw();}},MN.map((t,i)=>h("option",{value:String(i)},t)));mSel.value=String(m);
    const step=n=>{m+=n;if(m<0){m=11;y--;}if(m>11){m=0;y++;}draw();};
    const first=new Date(Date.UTC(y,m,1));const off=(first.getUTCDay()+6)%7;const nd=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    const cells=[];for(let i=0;i<off;i++)cells.push(h("span",{class:"cd out"}));
    for(let d=1;d<=nd;d++){const v=iso(y,m+1,d);const w=(off+d-1)%7;
      cells.push(h("button",{type:"button",class:"cd"+(v===cur?" sel":"")+(v===today?" today":"")+(w>=5?" we":""),"aria-label":fmtFull(v),"aria-pressed":v===cur?"true":"false",
        onclick:()=>{onPick(v);closeCal();}},String(d)));}
    pop.replaceChildren(
      h("div",{class:"cal-head"},h("button",{type:"button",class:"cal-nav","aria-label":"Tháng trước",onclick:()=>step(-1)},"‹"),mSel,ySel,
        h("button",{type:"button",class:"cal-nav","aria-label":"Tháng sau",onclick:()=>step(1)},"›")),
      h("div",{class:"cal-grid"},["T2","T3","T4","T5","T6","T7","CN"].map(t=>h("span",{class:"cw"},t)),cells),
      h("div",{class:"cal-foot"},h("button",{type:"button",class:"linkish sync",onclick:()=>{onPick(today);closeCal();}},"Hôm nay"),
        h("button",{type:"button",class:"linkish",style:"color:var(--bad);font-weight:600",onclick:()=>{onPick(null);closeCal();}},"Xóa")));
    const f=pop.querySelector(".cd.sel")||pop.querySelector(".cd.today");if(f&&pop.isConnected)f.focus({preventScroll:true});};
  draw();document.body.append(pop);calPop=pop;placeCal();
  const f=pop.querySelector(".cd.sel")||pop.querySelector(".cd.today");if(f)f.focus({preventScroll:true});
  // cú bấm mở lịch đã qua (mousedown xảy ra trước click), nên gắn ngay được
  document.addEventListener("mousedown",calOutside,true);document.addEventListener("keydown",calKey,true);
  window.addEventListener("scroll",calScroll,true);window.addEventListener("resize",placeCal);}
const pbById=id=>S.pb.find(p=>p.id===id)||null;
const pbName=id=>(pbById(id)||{}).ten||"";
const pbOrder=()=>S.pb.map(p=>p.ten);
const nvByMa=ma=>S.nv.find(n=>fold(n.ma)===fold(ma))||null;

/* ---------- dịch vụ riêng của từng phòng ban ---------- */
function pbByName(name){const f=fold(name||"");return S.pb.find(p=>fold(p.ten)===f)||null;}
function dvFor(pbName){const p=pbByName(pbName);if(!p||!Array.isArray(p.dvs)||!p.dvs.length)return S.dv;const set=new Set(p.dvs);return S.dv.filter(d=>set.has(d.ma));}
function dvUnion(names){const set=new Set();for(const n of names)for(const d of dvFor(n))set.add(d.ma);return S.dv.filter(d=>set.has(d.ma));}
/* ---------- sắp xếp theo thâm niên ---------- */
const SORTS=[["","Mặc định"],["tn_desc","Thâm niên: lâu nhất trước"],["tn_asc","Thâm niên: mới nhất trước"],["ma","Mã NV"],["ten","Tên A → Z"]];
function nctOf(ma){const n=nvByMa(ma);return n&&n.nct?n.nct:null;}
function cmpBy(mode,getMa,getTen){return (a,b)=>{
  if(mode==="tn_desc"||mode==="tn_asc"){const x=nctOf(getMa(a)),y=nctOf(getMa(b));if(!x&&!y)return 0;if(!x)return 1;if(!y)return -1;return mode==="tn_desc"?x.localeCompare(y):y.localeCompare(x);}
  if(mode==="ten"){const ta=String(getTen(a)||"").trim().split(/\s+/).pop(),tb=String(getTen(b)||"").trim().split(/\s+/).pop();return ta.localeCompare(tb,"vi")||String(getTen(a)).localeCompare(String(getTen(b)),"vi");}
  if(mode==="ma")return String(getMa(a)).localeCompare(String(getMa(b)),"vi",{numeric:true});return 0;};}
function sortSelect(value,onPick){const s=h("select",{"aria-label":"Sắp xếp",class:"sort-sel",onchange:e=>onPick(e.target.value)},SORTS.map(([k,l])=>h("option",{value:k},"↕ "+l)));s.value=value||"";return s;}
/* ---------- sinh nhật ---------- */
function bdayToday(){const t=todayISO(),md=t.slice(5),y=+t.slice(0,4),leap=(y%4===0&&y%100!==0)||y%400===0;
  return S.nv.filter(n=>n.ns&&(n.ns.slice(5)===md||(!leap&&md==="02-28"&&n.ns.slice(5)==="02-29")));}
function bdayEl(){const list=bdayToday();if(!list.length)return null;const key="bday|"+todayISO();if(lsGet("kpi:bday-hide")===key)return null;
  const me=S.me&&S.me.ho_ten?fold(S.me.ho_ten):"";const mine=list.find(n=>me&&fold(n.ten)===me);
  const age=n=>{const a=+todayISO().slice(0,4)-+n.ns.slice(0,4);return a>0&&a<100?a:null;};
  const short=n=>n.ten.trim().split(/\s+/).pop();
  let txt;
  if(mine){const others=list.filter(n=>n!==mine);
    txt=[h("strong",{},`Chúc mừng sinh nhật ${short(mine)}! 🎉`)," Chúc bạn tuổi mới thật nhiều sức khỏe, niềm vui và thành công."+(others.length?` Hôm nay cũng là sinh nhật của ${others.map(n=>n.ten).join(", ")} nữa đó!`:"")];}
  else txt=[h("strong",{},"Hôm nay là sinh nhật của "),...list.flatMap((n,i)=>[i?(i===list.length-1?" và ":", "):"",h("strong",{class:"bd-name"},n.ten),pbName(n.pb)?h("span",{class:"bd-pb"},` (${pbName(n.pb)})`):""]),"! Cùng gửi lời chúc mừng nhé 🎉"];
  return h("div",{class:"bday",id:"bday",role:"status"},h("span",{class:"bd-ic","aria-hidden":"true"},"🎂"),h("div",{class:"bd-txt"},txt),
    h("span",{class:"bd-conf","aria-hidden":"true"},"🎈🎊"),
    h("button",{class:"g-x",type:"button","aria-label":"Ẩn lời chúc sinh nhật",title:"Ẩn trong hôm nay",onclick:()=>{lsSet("kpi:bday-hide",key);const el=document.getElementById("bday");if(el)el.remove();}},"×"));}
function bdayMonthPanel(k){const m=k.slice(5);const list=S.nv.filter(n=>n.ns&&n.ns.slice(5,7)===m).sort((a,b)=>a.ns.slice(8).localeCompare(b.ns.slice(8)));
  if(!list.length)return null;const today=todayISO();
  return h("div",{class:"panel bd-month"},h("div",{class:"panel-head"},h("h3",{},`🎂 Sinh nhật ${monthLabel(k).toLowerCase()} này`),h("span",{class:"small muted"},`${list.length} người`)),
    h("div",{class:"bd-chips"},list.map(n=>{const isT=today.slice(5)===n.ns.slice(5);const past=k===today.slice(0,7)&&n.ns.slice(8)<today.slice(8);
      return h("span",{class:"bd-chip"+(isT?" today":past?" past":"")},h("span",{class:"bd-day"},n.ns.slice(8)+"/"+m),avatar(n.ten),h("span",{},n.ten),isT?h("span",{class:"bd-now"},"Hôm nay 🎉"):null);})));}

/* ---------- công chuẩn: nhập tay ---------- */
const validNum=v=>v!=null&&v!==""&&isFinite(+v);
function congDefault(){const d=S.cong&&S.cong.macdinh;return validNum(d)?+d:24;}
function congSet(thang){const o=S.cong&&S.cong.override&&S.cong.override[thang];return validNum(o)?+o:null;}
function congChuan(thang){const o=congSet(thang);return o!=null?o:congDefault();}
/* ---------- tính toán ---------- */
function rowTotal(r){const sl=r.sl||{};
  if(!S.dv.length)return Object.values(sl).reduce((s,x)=>s+(+x||0),0);
  return S.dv.reduce((s,d)=>s+(+sl[d.ma]||0),0);}
function calc(r){const total=rowTotal(r);const cs=congSet(r.thang);const cong=cs!=null?cs:validNum(r.cong)?+r.cong:congDefault();
  const nghi=+r.nghi||0;const tt=Math.max(0,cong-nghi);const avg=tt>0?total/tt:null;
  const chuan=r.chuan!=null&&r.chuan!==""&&isFinite(+r.chuan)?+r.chuan:null;
  return {total,cong,nghi,tt,avg,chuan,pass:avg!=null&&chuan!=null?avg>=chuan:null,truc:+r.truc||0};}
function prevPct(r){const p=S.kpi.get(shiftMonth(r.thang,-1)+"|"+r.ma);if(!p)return null;const a=calc(p).total;return a>0?calc(r).total/a*100:null;}
function agg(rows){let total=0,tt=0,n=0,pass=0,judged=0,truc=0,chs=0,chw=0;
  for(const r of rows){const c=calc(r);total+=c.total;truc+=c.truc;
    if(c.tt>0){tt+=c.tt;n++;if(c.pass!=null){judged++;if(c.pass)pass++;}if(c.chuan!=null){chs+=c.chuan*c.tt;chw+=c.tt;}}}
  return {total,tt,n,pass,judged,truc,rows:rows.length,avg:tt>0?total/tt:null,rate:judged?pass/judged:null,chuan:chw?chs/chw:null};}
function monthRows(k,pb){return (S.kmonths.get(k)||[]).filter(r=>!pb||r.pb===pb);}
function yearRows(y,pb){const out=[];for(const [k,rs] of S.kmonths)if(k.startsWith(y+"-"))for(const r of rs)if(!pb||r.pb===pb)out.push(r);return out;}
function deptsIn(rows){const set=new Set(rows.map(r=>r.pb||""));const ord=pbOrder();
  return [...set].sort((a,b)=>{const ia=ord.indexOf(a),ib=ord.indexOf(b);return (ia<0?999:ia)-(ib<0?999:ib)||a.localeCompare(b,"vi");});}
function allDepts(){const s=new Set(pbOrder());for(const r of S.kpi.values())if(r.pb)s.add(r.pb);return [...s];}
function rebuild(){
  const byM=new Map();for(const r of S.kpi.values()){if(!byM.has(r.thang))byM.set(r.thang,[]);byM.get(r.thang).push(r);}
  S.kmonths=byM;S.kmKeys=[...byM.keys()].sort();
  if(!S.month)S.month=S.kmKeys[S.kmKeys.length-1]||thisMonth();
  const ys=[...new Set(S.kmKeys.map(k=>+k.slice(0,4)))];if(!S.year||!ys.includes(S.year))S.year=ys.length?Math.max(...ys):thisYear;}
function applyKpiLoad(j){
  S.kpi=new Map((j.kpi||[]).map(r=>[r.thang+"|"+r.ma,{...r,sl:r.sl||{}}]));
  S.nv=Array.isArray(j.nhanvien)?j.nhanvien:[];S.dv=Array.isArray(j.dichvu)?j.dichvu:[];
  S.pb=Array.isArray(j.phongban)?j.phongban:[];S.cong=j.cong&&typeof j.cong==="object"?j.cong:{};
  S.cvNhom=Array.isArray(j.cv_nhom)?j.cv_nhom:[];S.cvMau=Array.isArray(j.cv_mau)?j.cv_mau:[];S.cvStale=true;}

/* ---------- hiển thị nhỏ ---------- */
function pctEl(p){if(p==null||!isFinite(p))return h("span",{class:"delta none"},"—");
  const c=p>=100.05?"up":p<=99.95?"down":"flat";return h("span",{class:"delta "+c},(c==="up"?"▲ ":c==="down"?"▼ ":"")+fmt(p,0)+"%");}
function chg(cur,prev,kind){if(cur==null||prev==null||(kind!=="pp"&&!prev))return h("span",{class:"delta none"},"—");
  if(kind==="pp"){const d=cur-prev;const c=d>0.05?"up":d<-0.05?"down":"flat";return h("span",{class:"delta "+c},(c==="up"?"▲ +":c==="down"?"▼ −":"± ")+fmt(Math.abs(d),1)+" điểm");}
  return pctEl(cur/prev*100);}
function kqChip(c){return c.pass===true?h("span",{class:"chip ok"},"Đạt"):c.pass===false?h("span",{class:"chip bad"},"Không đạt"):h("span",{class:"chip none"},"—");}
function monthOptions(extra){const set=new Set([...S.kmKeys,thisMonth(),...(extra||[])]);
  for(let i=1;i<=3;i++)set.add(shiftMonth(thisMonth(),-i));
  return [...set].sort().reverse().map(k=>h("option",{value:k},monthLabel(k)+(S.kmonths.has(k)?"":" (chưa có số liệu)")));}
function monthBar(onPick){
  const sel=h("select",{"aria-label":"Chọn tháng",onchange:e=>onPick(e.target.value)},monthOptions([S.month]));sel.value=S.month;
  return h("div",{class:"mbar"},h("button",{class:"ghost icon",type:"button","aria-label":"Tháng trước",onclick:()=>onPick(shiftMonth(S.month,-1))},"‹"),sel,
    h("button",{class:"ghost icon",type:"button","aria-label":"Tháng sau",onclick:()=>onPick(shiftMonth(S.month,1))},"›"));}
function deptSelect(value,onPick,allLabel="Tất cả phòng ban"){const d=allDepts();
  const s=h("select",{"aria-label":"Phòng ban",onchange:e=>onPick(e.target.value)},h("option",{value:""},allLabel),d.map(x=>h("option",{value:x},x||"(chưa có phòng ban)")));s.value=value||"";return s;}
function yearSelect(onPick){const ys=[...new Set([...S.kmKeys.map(k=>+k.slice(0,4)),thisYear])].sort((a,b)=>b-a);
  const s=h("select",{"aria-label":"Năm",onchange:e=>onPick(+e.target.value)},ys.map(y=>h("option",{value:String(y)},"Năm "+y)));s.value=String(S.year);return s;}
function setupChecklist(){
  const items=[["Phòng ban và KPI chuẩn",S.pb.length>0,"pb"],["Danh sách dịch vụ",S.dv.length>0,"dv"],["Danh sách nhân viên",S.nv.length>0,"nv"],["Công chuẩn mặc định",validNum(S.cong&&S.cong.macdinh),"cong"]];
  if(items.every(x=>x[1]))return null;
  return h("div",{class:"panel setup"},h("div",{class:"panel-head"},h("h3",{},"🧭 Thiết lập ban đầu"),h("span",{class:"small muted"},isAdmin()?"Làm lần lượt các bước dưới":"Nhờ Quản lý hoàn tất các bước dưới")),
    h("ol",{class:"setup-list"},items.map(([t,ok,tab])=>h("li",{class:ok?"done":""},h("span",{class:"chip "+(ok?"ok":"warn")},ok?"Xong":"Chưa có"),
      h("span",{},t),isAdmin()&&!ok?h("button",{class:"linkish sync",type:"button",onclick:()=>{S.dmTab=tab;go("danhmuc");}},"Khai báo ›"):null))));}

/* =====================================================================
   BÁO CÁO 1: TỔNG HỢP KPI THEO PHÒNG BAN
   ===================================================================== */
function viewTongHop(){
  const out=h("div",{class:"stack"});const st=setupChecklist();if(st)out.append(st);
  const k=S.month,pb=S.thPb||"",q=fold(S.search||"");
  const rowsAll=monthRows(k,pb),rows=rowsAll.filter(r=>!q||fold(r.ten).includes(q)||fold(r.ma).includes(q));
  const T=agg(rowsAll),TP=agg(monthRows(shiftMonth(k,-1),pb)),TY=agg(monthRows(shiftMonth(k,-12),pb));
  if(S.chotOk&&rowsAll.length)out.append(monthLocked(k)?h("div",{class:"chot-tag ok"},`🔒 Số liệu ${monthLabel(k).toLowerCase()} đã chốt sổ (${S.chot.m[k].boi||"Admin"}, ${fmtWhen(S.chot.m[k].luc)})`)
    :h("div",{class:"chot-tag warn"},`✏️ Số liệu tạm: ${monthLabel(k).toLowerCase()} chưa chốt sổ, có thể còn thay đổi`));
  out.append(h("div",{class:"row"},monthBar(v=>{S.month=v;render();}),deptSelect(pb,v=>{S.thPb=v;render();}),h("span",{class:"spacer"}),
    h("button",{class:"ghost",type:"button",onclick:()=>exportTongHop(k,pb)},"⬇ Tải Excel")));
  if(!rowsAll.length){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"📭"),h("h2",{},monthLabel(k)+" chưa có số liệu"),
    h("p",{class:"muted"},"Vào Nhập KPI tháng để nhập tay hoặc tải file Excel."),h("button",{class:"btn",type:"button",onclick:()=>go("nhap")},"Nhập KPI tháng")));return out;}
  const cmp=(a,b,c,kind)=>h("div",{class:"cmp"},h("span",{},chg(a,b,kind)," tháng trước"),h("span",{},chg(a,c,kind)," cùng kỳ "+(+k.slice(0,4)-1)));
  out.append(heroCard(k,pb,T,TP));
  out.append(h("div",{class:"tiles tiles-4"},
    tile("Tổng KPI tháng (case)",fmt(T.total,0),`${T.rows} nhân viên`,cmp(T.total,TP.total||null,TY.total||null,"pct")),
    tile("TB case/ngày chung",fmt(T.avg),T.chuan!=null?"KPI chuẩn TB "+fmt(T.chuan):"\u00a0",cmp(T.avg,TP.avg,TY.avg,"pct")),
    tile("Tỷ lệ đạt",T.rate==null?"—":fmt(T.rate*100,0)+"%",`${T.pass}/${T.judged} người đạt`,cmp(T.rate==null?null:T.rate*100,TP.rate==null?null:TP.rate*100,TY.rate==null?null:TY.rate*100,"pp"),T.rate==null?null:T.rate*100),
    tile("Giờ trực",fmt(T.truc,1),`${fmt(T.tt,1)} công thực tế`,null)));
  out.append(topNeedPanels(rowsAll));
  const bdp=bdayMonthPanel(thisMonth());if(bdp)out.append(bdp);
  const showDv=!!S.showDv&&S.dv.length;
  const dvCols=showDv?(pb?dvFor(pb):S.dv):[];
  const head=h("tr",{},h("th",{class:"l"},"Mã NV"),h("th",{class:"l"},"Nhân viên"),dvCols.map(d=>h("th",{title:d.ten},d.ma)),
    h("th",{},"KPI tháng"),h("th",{},"Nghỉ"),h("th",{},"Công TT"),h("th",{},"TB/ngày"),h("th",{title:"KPI mục tiêu của từng người (case/ngày)"},"Mục tiêu"),h("th",{class:"c"},"Kết quả"),h("th",{},"So T.trước"),h("th",{},"Giờ trực"));
  const ncol=10+dvCols.length;const body=[];
  for(const dname of deptsIn(rows)){const rs=rows.filter(r=>(r.pb||"")===dname);const A=agg(rs);
    body.push(h("tr",{class:"grp"},h("td",{class:"l",colspan:String(2+dvCols.length)},h("strong",{},dname||"(chưa có phòng ban)"),h("span",{class:"muted small"},`  ${rs.length} người`)),
      h("td",{},h("strong",{},fmt(A.total,0))),h("td",{},""),h("td",{},fmt(A.tt,1)),h("td",{},h("strong",{},fmt(A.avg))),h("td",{},fmt(A.chuan)),
      h("td",{class:"c"},A.judged?h("span",{class:"small"},`${A.pass}/${A.judged} đạt`):""),h("td",{},""),h("td",{},fmt(A.truc,1))));
    rs.sort((a,b)=>(calc(b).avg||0)-(calc(a).avg||0)).forEach(r=>{const c=calc(r);
      body.push(h("tr",{},h("td",{class:"l mono"},r.ma),h("td",{class:"l"},h("div",{class:"who-cv"},who(r.ten||r.ma),cvTag(r.ma))),dvCols.map(d=>h("td",{},fmt(num((r.sl||{})[d.ma]),0))),
        h("td",{},h("strong",{},fmt(c.total,0))),h("td",{},fmt(c.nghi,1)),h("td",{},fmt(c.tt,1)),
        h("td",{class:"tb "+(c.pass===true?"ok":c.pass===false?"bad":"")},fmt(c.avg)),h("td",{},fmt(c.chuan)),h("td",{class:"c"},kqChip(c)),
        h("td",{},pctEl(prevPct(r))),h("td",{},fmt(c.truc,1))));});}
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Tổng hợp KPI nhân viên theo phòng ban, "+monthLabel(k).toLowerCase()),
      h("div",{class:"row"},h("input",{type:"search",placeholder:"Tìm mã hoặc tên…","aria-label":"Tìm nhân viên",value:S.search||"",
        oninput:e=>{S.search=e.target.value;clearTimeout(S._st);S._st=setTimeout(render,250);}}),
        S.dv.length?h("label",{class:"toggle"},h("input",{type:"checkbox",role:"switch",checked:showDv,onchange:e=>{S.showDv=e.target.checked;render();}}),"Chi tiết dịch vụ"):null)),
    h("div",{class:"scroll"},h("table",{class:"grid kt-report"},h("thead",{},head),h("tbody",{},body.length?body:[h("tr",{},h("td",{class:"l",colspan:String(ncol)},"Không có nhân viên nào khớp."))]))),
    h("p",{class:"hint",style:"margin-top:10px"},"Công thực tế = Công chuẩn − Ngày nghỉ. TB/ngày = KPI tháng ÷ Công thực tế. Đạt khi TB/ngày ≥ Mục tiêu của người đó. So T.trước = KPI tháng này ÷ KPI tháng trước × 100%.")));
  const s=document.querySelector("input[type=search]");
  S.after.push(()=>{const i=document.querySelector(".panel input[type=search]");if(i&&S.search&&document.activeElement!==i){i.focus();i.setSelectionRange(i.value.length,i.value.length);}});
  return out;}
function donut(rate){const r=46,c=2*Math.PI*r,v=rate==null?0:Math.max(0,Math.min(1,rate));
  const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 120 120");s.setAttribute("class","donut");s.setAttribute("aria-hidden","true");
  s.innerHTML=`<circle cx="60" cy="60" r="${r}" class="d-bg"/><circle cx="60" cy="60" r="${r}" class="d-fg" stroke-dasharray="${(c*v).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 60 60)"/>`;
  return h("div",{class:"donut-wrap"},s,h("div",{class:"donut-txt"},h("strong",{},rate==null?"—":fmt(rate*100,0)+"%"),h("span",{},"đạt mục tiêu")));}
function heroCard(k,pb,T,TP){
  const ch=T.avg!=null&&TP.avg?T.avg/TP.avg*100-100:null;
  const trend=ch==null?"":Math.abs(ch)<0.5?", giữ nguyên so với tháng trước":ch>0?`, tăng ${fmt(ch,1)}% so với tháng trước`:`, giảm ${fmt(-ch,1)}% so với tháng trước`;
  return h("div",{class:"hero-k"},h("div",{class:"hk-text"},
      h("div",{class:"hk-eyebrow"},pb||"Toàn bộ phòng ban"),h("div",{class:"hk-title"},monthLabel(k)),
      h("p",{class:"hk-sum"},h("strong",{},`${T.pass}/${T.judged} người`)," đạt mục tiêu. Trung bình ",h("strong",{},`${fmt(T.avg)} case/ngày`),trend+"."),
      h("div",{class:"hk-facts"},h("span",{},"📦 ",h("strong",{},fmt(T.total,0))," case"),h("span",{},"👥 ",h("strong",{},String(T.rows))," nhân viên"),h("span",{},"🕒 ",h("strong",{},fmt(T.truc,1))," giờ trực"))),
    donut(T.rate));}
function topNeedPanels(rows){
  const sc=rows.map(r=>{const c=calc(r);return {r,c,ratio:c.avg!=null&&c.chuan?c.avg/c.chuan:null,p:prevPct(r)};}).filter(x=>x.ratio!=null);
  if(!sc.length)return h("div");
  const top=[...sc].sort((a,b)=>b.ratio-a.ratio).slice(0,5);
  const need=sc.filter(x=>x.c.pass===false).sort((a,b)=>a.ratio-b.ratio).slice(0,5);
  const medal=["🥇","🥈","🥉"];
  const item=(x,i,kind)=>h("button",{type:"button",class:"tn-item",title:"Xem phòng "+(x.r.pb||""),onclick:()=>{S.pbDept=x.r.pb;go("phongban");}},
    h("span",{class:"tn-rank"+(kind==="top"&&i<3?" medal":"")},kind==="top"&&i<3?medal[i]:String(i+1)),
    avatar(x.r.ten||x.r.ma),
    h("span",{class:"tn-who"},h("span",{class:"tn-name"},x.r.ten||x.r.ma,cvTag(x.r.ma)),h("span",{class:"tn-sub"},(x.r.pb?x.r.pb+", ":"")+`TB ${fmt(x.c.avg)} / mục tiêu ${fmt(x.c.chuan)}`)),
    h("span",{class:"tn-val"},h("strong",{class:kind==="top"?"ok":"bad"},fmt(x.ratio*100,0)+"%"),
      h("span",{class:"tn-bar"},h("span",{class:kind,style:`width:${Math.min(100,x.ratio/1.5*100)}%`})),
      h("span",{class:"tn-prev"},x.p==null?"":(x.p>=100?"▲ ":"▼ ")+fmt(x.p,0)+"% T.trước")));
  return h("div",{class:"two-col tops"},
    h("div",{class:"panel tn top"},h("div",{class:"panel-head"},h("h3",{},"🏆 Xuất sắc tháng"),h("span",{class:"small muted"},"% so với mục tiêu")),
      h("div",{class:"tn-list"},top.map((x,i)=>item(x,i,"top")))),
    h("div",{class:"panel tn need"},h("div",{class:"panel-head"},h("h3",{},"🤝 Cần hỗ trợ"),h("span",{class:"small muted"},need.length?"Chưa đạt, thấp nhất trước":"")),
      need.length?h("div",{class:"tn-list"},need.map((x,i)=>item(x,i,"need"))):h("div",{class:"tn-empty"},h("div",{class:"big-emoji"},"🎉"),h("p",{},"Cả nhóm đều đạt mục tiêu tháng này!"))));}
function tile(lab,val,sub,cmpEl,meter){return h("div",{class:"tile"},h("div",{class:"lab"},lab),h("div",{class:"val"},val),
  meter!=null?h("div",{class:"meter"},h("span",{style:`width:${Math.max(0,Math.min(100,meter))}%`})):null,h("div",{class:"sub"},sub),cmpEl||null);}
function exportTongHop(k,pb){
  if(!window.XLSX){toast("Không tải được thư viện Excel.");return;}
  const rows=monthRows(k,pb);const aoa=[["BÁO CÁO TỔNG HỢP KPI "+monthLabel(k).toUpperCase()+(pb?" – "+pb:"")],[],
    ["Phòng ban","Mã NV","Nhân viên","Chức vụ",...S.dv.map(d=>d.ten),"KPI tháng","Ngày nghỉ","Công chuẩn","Công thực tế","TB case/ngày","Mục tiêu (case/ngày)","Kết quả","So tháng trước (%)","Giờ trực"]];
  for(const dname of deptsIn(rows)){const rs=rows.filter(r=>(r.pb||"")===dname);
    rs.forEach(r=>{const c=calc(r);const p=prevPct(r);
      aoa.push([dname,r.ma,r.ten,cvOf(r.ma),...S.dv.map(d=>num((r.sl||{})[d.ma])),c.total,c.nghi,c.cong,c.tt,c.avg==null?null:Math.round(c.avg*100)/100,c.chuan,
        c.pass===true?"Đạt":c.pass===false?"Không đạt":"",p==null?null:Math.round(p),c.truc]);});
    const A=agg(rs);aoa.push(["Cộng "+(dname||""),"","","",...S.dv.map(d=>rs.reduce((s,r)=>s+(+(r.sl||{})[d.ma]||0),0)),A.total,"","",A.tt,A.avg==null?null:Math.round(A.avg*100)/100,A.chuan==null?null:Math.round(A.chuan*100)/100,`${A.pass}/${A.judged} đạt`,"",A.truc]);}
  const ws=XLSX.utils.aoa_to_sheet(aoa);ws["!cols"]=[{wch:18},{wch:10},{wch:26},{wch:13},...S.dv.map(()=>({wch:12})),{wch:11},{wch:9},{wch:10},{wch:11},{wch:12},{wch:10},{wch:10},{wch:14},{wch:9}];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Tong hop");
  saveFile(`KPI_tong_hop_${k}${pb?"_"+fold(pb).replace(/\s+/g,"_"):""}.xlsx`,XLSX.write(wb,{bookType:"xlsx",type:"array"}),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");}

/* =====================================================================
   BÁO CÁO 2 + 3: THEO PHÒNG BAN
   ===================================================================== */
function viewPhongBan(){
  const out=h("div",{class:"stack"});const st=setupChecklist();if(st)out.append(st);
  if(!S.kpi.size){out.append(emptyState());return out;}
  const y=S.year,depts=allDepts().filter(d=>yearRows(y,d).length);
  // --- bảng TB chung theo tháng
  const months=Array.from({length:12},(_,i)=>`${y}-${pad(i+1)}`);
  const trs=depts.map(d=>h("tr",{},h("td",{class:"l"},h("strong",{},d||"(chưa có)")),months.map(m=>{const A=agg(monthRows(m,d));
      return h("td",{class:"hc "+(A.avg==null?"":A.chuan!=null?(A.avg>=A.chuan?"ok":"bad"):""),title:A.avg==null?"":`${monthLabel(m)}: ${fmt(A.avg)} case/ngày, ${A.pass}/${A.judged} đạt`},A.avg==null?"·":fmt(A.avg));}),
    (()=>{const A=agg(yearRows(y,d));return h("td",{class:"hc yr"},h("strong",{},fmt(A.avg)));})()));
  const all=h("tr",{class:"grp"},h("td",{class:"l"},h("strong",{},"Toàn bộ")),months.map(m=>{const A=agg(monthRows(m));return h("td",{},A.avg==null?"·":fmt(A.avg));}),h("td",{},h("strong",{},fmt(agg(yearRows(y)).avg))));
  const lineBox=h("div",{class:"chartbox",style:"height:300px"},h("canvas",{"aria-label":"KPI trung bình chung theo tháng"}));
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"KPI trung bình chung của từng phòng ban theo tháng"),yearSelect(v=>{S.year=v;render();})),
    h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},h("th",{class:"l"},"Phòng ban"),months.map(m=>h("th",{},"T"+(+m.slice(5)))),h("th",{},"Cả năm"))),h("tbody",{},trs,all))),
    h("p",{class:"hint",style:"margin:10px 0 14px"},"Đơn vị: case/ngày công. TB chung = tổng KPI cả phòng ÷ tổng công thực tế. Ô xanh là đạt KPI chuẩn của phòng, ô đỏ là chưa đạt."),lineBox));
  // --- so sánh nhân viên trong phòng
  const dsel=S.pbDept&&depts.includes(S.pbDept)?S.pbDept:depts[0];S.pbDept=dsel;
  const m=S.month,metric=S.pbMetric||"avg";
  const rs=monthRows(m,dsel).map(r=>({r,c:calc(r),p:prevPct(r)}));
  const val=x=>metric==="avg"?x.c.avg:metric==="total"?x.c.total:x.p;
  rs.sort((a,b)=>(val(b)??-1)-(val(a)??-1));
  const barBox=h("div",{class:"chartbox",style:`height:${Math.max(200,rs.length*34+60)}px`},h("canvas",{"aria-label":"So sánh nhân viên"}));
  const trendBox=h("div",{class:"chartbox",style:"height:300px"},h("canvas",{"aria-label":"Diễn biến nhân viên"}));
  const ds=deptSelect(dsel,v=>{S.pbDept=v;render();},"Chọn phòng ban");ds.firstChild.remove();
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"So sánh nhân viên trong phòng ban"),
      h("div",{class:"row"},ds,monthBar(v=>{S.month=v;render();}),seg([["avg","TB/ngày"],["total","KPI tháng"],["prev","So T.trước %"]],metric,v=>{S.pbMetric=v;render();},"Chỉ số"))),
    rs.length?barBox:h("p",{class:"muted"},`${dsel||"Phòng ban này"} chưa có số liệu ${monthLabel(m).toLowerCase()}.`),
    h("h3",{style:"margin:18px 0 8px"},`Diễn biến TB case/ngày từng người, năm ${y}`),trendBox));
  S.after.push(()=>{const pal=PALETTE();
    const c1=mkChart(lineBox.querySelector("canvas"),{type:"line",data:{labels:months.map(m=>"T"+(+m.slice(5))),datasets:depts.map((d,i)=>({label:d||"(chưa có)",
      data:months.map(mm=>agg(monthRows(mm,d)).avg),borderColor:pal[i%pal.length],backgroundColor:pal[i%pal.length],tension:.3,pointRadius:3,spanGaps:true}))},
      options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},plugins:{legend:{position:"bottom"},tooltip:{callbacks:{label:c=>` ${c.dataset.label}: ${fmt(c.parsed.y)}`}}},
        scales:{x:{grid:{display:false}},y:{beginAtZero:true,border:{display:false},title:{display:true,text:"case/ngày"}}}}});if(c1)S.charts.push(c1);
    if(rs.length){const ok=cv("--ok"),bad=cv("--bad"),brand=cv("--brand");
      const dsets=[{type:"bar",label:metric==="avg"?"TB case/ngày":metric==="total"?"KPI tháng":"So tháng trước (%)",data:rs.map(val),borderRadius:6,maxBarThickness:24,
        backgroundColor:rs.map(x=>metric==="avg"?(x.c.pass===true?ok:x.c.pass===false?bad:brand):metric==="prev"?((x.p||0)>=100?ok:bad):brand)}];
      if(metric==="avg")dsets.push({type:"line",label:"KPI chuẩn",data:rs.map(x=>x.c.chuan),showLine:false,pointStyle:"line",pointRadius:13,pointRotation:90,borderWidth:3,borderColor:cv("--ink"),backgroundColor:cv("--ink")});
      if(metric==="prev")dsets.push({type:"line",label:"100%",data:rs.map(()=>100),showLine:false,pointStyle:"line",pointRadius:13,pointRotation:90,borderWidth:2,borderColor:cv("--muted")});
      const c2=mkChart(barBox.querySelector("canvas"),{data:{labels:rs.map(x=>x.r.ten||x.r.ma),datasets:dsets},options:{indexAxis:"y",responsive:true,maintainAspectRatio:false,
        plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>` ${c.dataset.label}: ${fmt(c.parsed.x,metric==="total"?0:1)}${metric==="prev"?"%":""}`}}},
        scales:{x:{beginAtZero:true,border:{display:false}},y:{grid:{display:false},border:{display:false}}}}});if(c2)S.charts.push(c2);}
    const people=[...new Map(yearRows(y,dsel).map(r=>[r.ma,r.ten||r.ma])).entries()];
    const c3=mkChart(trendBox.querySelector("canvas"),{type:"line",data:{labels:months.map(m=>"T"+(+m.slice(5))),datasets:people.map(([ma,ten],i)=>({label:ten,
      data:months.map(mm=>{const r=S.kpi.get(mm+"|"+ma);return r?calc(r).avg:null;}),borderColor:pal[i%pal.length],backgroundColor:pal[i%pal.length],tension:.3,pointRadius:2.5,spanGaps:true}))},
      options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},plugins:{legend:{position:"bottom",labels:{boxWidth:10}},tooltip:{callbacks:{label:c=>` ${c.dataset.label}: ${fmt(c.parsed.y)}`}}},
        scales:{x:{grid:{display:false}},y:{beginAtZero:true,border:{display:false}}}}});if(c3)S.charts.push(c3);});
  return out;}

/* =====================================================================
   BÁO CÁO 4: THEO DỊCH VỤ
   ===================================================================== */
function viewDichVu(){
  const out=h("div",{class:"stack"});const st=setupChecklist();if(st)out.append(st);
  if(!S.kpi.size||!S.dv.length){out.append(S.kpi.size?h("p",{class:"banner"},"Chưa có danh sách dịch vụ. Quản lý vào Danh mục → Dịch vụ để khai báo."):emptyState());return out;}
  const y=S.year,pb=S.dvPb||"";const months=Array.from({length:12},(_,i)=>`${y}-${pad(i+1)}`);
  const sumSvc=(rows,ma)=>rows.reduce((s,r)=>s+(+(r.sl||{})[ma]||0),0);
  const years=[...new Set(S.kmKeys.map(k=>+k.slice(0,4)))].sort();
  out.append(h("div",{class:"row"},yearSelect(v=>{S.year=v;render();}),deptSelect(pb,v=>{S.dvPb=v;render();})));
  const trs=S.dv.map(d=>{const tot=sumSvc(yearRows(y,pb),d.ma);return h("tr",{},h("td",{class:"l"},h("strong",{},d.ten),h("span",{class:"muted small mono"}," "+d.ma)),
    months.map(m=>{const v=sumSvc(monthRows(m,pb),d.ma);return h("td",{},v?fmt(v,0):"·");}),h("td",{},h("strong",{},fmt(tot,0))));});
  const tot=h("tr",{class:"grp"},h("td",{class:"l"},h("strong",{},"Tổng")),months.map(m=>{const v=agg(monthRows(m,pb)).total;return h("td",{},v?fmt(v,0):"·");}),h("td",{},h("strong",{},fmt(agg(yearRows(y,pb)).total,0))));
  const mBox=h("div",{class:"chartbox",style:"height:320px"},h("canvas",{"aria-label":"KPI dịch vụ theo tháng"}));
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},`KPI theo dịch vụ từng tháng, năm ${y}`),h("span",{class:"small muted"},"Đơn vị: case")),mBox,
    h("div",{class:"scroll",style:"margin-top:16px"},h("table",{class:"grid"},h("thead",{},h("tr",{},h("th",{class:"l"},"Dịch vụ"),months.map(m=>h("th",{},"T"+(+m.slice(5)))),h("th",{},"Cả năm"))),h("tbody",{},trs,tot)))));
  const yBox=h("div",{class:"chartbox",style:"height:300px"},h("canvas",{"aria-label":"KPI dịch vụ theo năm"}));
  const yr=S.dv.map(d=>{const vals=years.map(yy=>sumSvc(yearRows(yy,pb),d.ma));const last=vals[vals.length-1],prev=vals[vals.length-2];
    return h("tr",{},h("td",{class:"l"},h("strong",{},d.ten)),vals.map(v=>h("td",{},fmt(v,0))),h("td",{},years.length>1&&prev?pctEl(last/prev*100):h("span",{class:"delta none"},"—")));});
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"So sánh KPI dịch vụ theo năm"),h("span",{class:"small muted"},"Tổng case cả năm")),yBox,
    h("div",{class:"scroll",style:"margin-top:16px"},h("table",{class:"grid"},h("thead",{},h("tr",{},h("th",{class:"l"},"Dịch vụ"),years.map(yy=>h("th",{},"Năm "+yy)),h("th",{},years.length>1?`${years[years.length-1]} so ${years[years.length-2]}`:"So năm trước"))),h("tbody",{},yr))),
    h("p",{class:"hint",style:"margin-top:10px"},"Năm đang chạy chưa đủ 12 tháng, nên so với năm trước chỉ mang tính tham khảo.")));
  S.after.push(()=>{const pal=PALETTE();
    const c1=mkChart(mBox.querySelector("canvas"),{type:"bar",data:{labels:months.map(m=>"T"+(+m.slice(5))),datasets:S.dv.map((d,i)=>({label:d.ten,data:months.map(m=>sumSvc(monthRows(m,pb),d.ma)),backgroundColor:pal[i%pal.length],borderRadius:4,maxBarThickness:22}))},
      options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,border:{display:false}}}}});if(c1)S.charts.push(c1);
    const c2=mkChart(yBox.querySelector("canvas"),{type:"bar",data:{labels:S.dv.map(d=>d.ten),datasets:years.map((yy,i)=>({label:"Năm "+yy,data:S.dv.map(d=>sumSvc(yearRows(yy,pb),d.ma)),backgroundColor:pal[i%pal.length],borderRadius:4,maxBarThickness:34}))},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,border:{display:false}}}}});if(c2)S.charts.push(c2);});
  return out;}

/* =====================================================================
   NHẬP KPI THÁNG
   ===================================================================== */
function defTarget(thang,ma,ex,p){
  if(ex&&validNum(ex.chuan))return +ex.chuan;
  const pv=S.kpi.get(shiftMonth(thang,-1)+"|"+ma);if(pv&&validNum(pv.chuan))return +pv.chuan;
  return p&&validNum(p.chuan)?+p.chuan:null;}
function openEnt(thang){
  const map=new Map();
  for(const n of S.nv){const ex=S.kpi.get(thang+"|"+n.ma);const p=pbById(n.pb);
    map.set(n.ma,{ma:n.ma,ten:n.ten,pb:p?p.ten:(ex?ex.pb:""),chuan:defTarget(thang,n.ma,ex,p),
      sl:{...(ex?ex.sl:{})},nghi:ex?ex.nghi:null,truc:ex?ex.truc:null,exists:!!ex,baseAt:ex?ex.at||null:null,_chg:new Set()});}
  for(const r of S.kpi.values())if(r.thang===thang&&!map.has(r.ma))map.set(r.ma,{ma:r.ma,ten:r.ten,pb:r.pb,chuan:r.chuan,sl:{...r.sl},nghi:r.nghi,truc:r.truc,exists:true,old:true,baseAt:r.at||null,_chg:new Set()});
  let rows=[...map.values()];const ord=pbOrder();
  sortEnt(rows);
  // bản nháp chỉ chứa những ô người dùng đã sửa, áp lên số mới nhất
  let draft=null;try{draft=JSON.parse(lsGet("kpi:draft3:"+thang)||"null");}catch(e){}
  let nd=0;
  if(draft&&draft.rows)rows.forEach(r=>{const d=draft.rows[r.ma];if(!d||!Array.isArray(d.chg))return;
    for(const k of d.chg){if(k.startsWith("sl:")){const dm=k.slice(3);const v=d.sl?d.sl[dm]:null;if(v==null||v==="")delete r.sl[dm];else r.sl[dm]=v;}
      else if(k==="nghi")r.nghi=d.nghi;else if(k==="truc")r.truc=d.truc;else if(k==="chuan")r.chuan=d.chuan;r._chg.add(k);}nd++;});
  S.ent={thang,rows,dirty:nd>0,draft:nd>0,saving:false,confirmDel:false};}
function sortEnt(rows){const ord=pbOrder(),m=S.entSort||"",c=cmpBy(m,r=>r.ma,r=>r.ten);
  rows.sort((a,b)=>{const ia=ord.indexOf(a.pb),ib=ord.indexOf(b.pb);return (ia<0?999:ia)-(ib<0?999:ib)||c(a,b)||String(a.ma).localeCompare(String(b.ma),"vi",{numeric:true});});}
function entFilled(r){return Object.values(r.sl||{}).some(v=>v!=null&&v!=="")||(r.nghi!=null&&r.nghi!=="")||(r.truc!=null&&r.truc!=="");}
let entTimer=null;
function entTouch(){const E=S.ent;E.dirty=true;clearTimeout(entTimer);
  entTimer=setTimeout(()=>{const d={};E.rows.forEach(r=>{if(r._chg&&r._chg.size){const sl={};for(const k of r._chg)if(k.startsWith("sl:"))sl[k.slice(3)]=r.sl[k.slice(3)]??null;
      d[r.ma]={chg:[...r._chg],sl,nghi:r.nghi,truc:r.truc,chuan:r.chuan};}});
    if(Object.keys(d).length)lsSet("kpi:draft3:"+E.thang,JSON.stringify({at:new Date().toISOString(),rows:d}));else lsDel("kpi:draft3:"+E.thang);},400);entSummary();}
function entSummary(){const E=S.ent,el=document.getElementById("ent-sum");if(!E||!el)return;
  const filled=E.rows.filter(entFilled);const cs=filled.map(r=>calc({...r,thang:E.thang,cong:null}));
  const ok=cs.filter(c=>c.pass===true).length,bad=cs.filter(c=>c.pass===false).length;
  el.replaceChildren(h("div",{class:"small"},h("strong",{},`Đã nhập ${filled.length}/${E.rows.length} người`)),
    h("div",{class:"meter"},h("span",{style:`width:${E.rows.length?filled.length/E.rows.length*100:0}%`})),
    h("div",{class:"legend"},h("span",{class:"chip ok"},ok+" đạt"),h("span",{class:"chip bad"},bad+" không đạt"),E.dirty?h("span",{class:"chip warn"},"Chưa lưu"):h("span",{class:"chip info"},"Đã lưu")));}
function viewNhap(){
  const out=h("div",{class:"stack"});
  out.append(h("div",{class:"row"},h("span",{class:"spacer"}),seg([["tay","Nhập tay"],["tep","Tải tệp Excel"],["dan","Dán từ Sheets"]],S.nhapMode,k=>{S.nhapMode=k;S.imp=null;render();},"Cách nhập")));
  if(!writable())out.append(h("p",{class:"banner"},"Tài khoản này chỉ có quyền xem."));
  if(!S.nv.length){out.append(setupChecklist()||h("div"));return out;}
  {const cb=chotBar(S.month);if(cb)out.append(cb);}
  if(S.nhapMode==="tay")out.append(viewEnt());else if(S.imp)out.append(viewImpPreview());else out.append(viewImport());
  return out;}
function viewEnt(){
  if(!S.ent||S.ent.thang!==S.month)openEnt(S.month);
  const E=S.ent,ro=!writable(),own=congSet(E.thang)!=null;
  if(S.entPb===undefined&&isMgr()&&myPbId())S.entPb=pbName(myPbId());
  const staffOnly=S.authMode&&isStaff();
  const visRows=staffOnly?E.rows.filter(r=>isMe(r.ma)):E.rows;
  const dv=S.entPb?dvFor(S.entPb):dvUnion([...new Set(E.rows.map(r=>r.pb))]);
  const snapC=(()=>{const c=new Map();for(const r of S.kmonths.get(E.thang)||[])if(validNum(r.cong))c.set(+r.cong,(c.get(+r.cong)||0)+1);let b=null,n=0;for(const [k,v] of c)if(v>n){b=k;n=v;}return b;})();
  const cc=own?congSet(E.thang):snapC!=null?snapC:congDefault();
  const out=h("div",{class:"stack"});
  const cIn=h("input",{type:"number",step:"0.5",min:"0",max:"31",value:String(cc),"aria-label":"Công chuẩn "+monthLabel(E.thang),class:"cong-in"});
  const congBox=h("div",{class:"cong-box"},h("div",{class:"lab small muted"},"Công chuẩn tháng"),
    isAdmin()?h("div",{class:"row cong-edit"},cIn,h("button",{class:"btn",type:"button",onclick:async e=>{const v=cIn.value.trim();
        if(!validNum(v)||+v<=0||+v>31){toast("Nhập công chuẩn từ 1 đến 31.");return;}
        const nc={...S.cong,override:{...(S.cong.override||{}),[E.thang]:+v}};e.target.disabled=true;
        try{await saveCfg2("cong",nc);S.dm=null;toast(`Đã đặt công chuẩn ${monthLabel(E.thang).toLowerCase()}: ${v}.`);render();}catch(err){toast(errMsg(err));e.target.disabled=false;}}},"Lưu"))
      :h("div",{class:"cong-v"},String(cc)),
    h("div",{class:"small muted"},own?"Đã đặt riêng cho tháng này":snapC!=null?"Theo số liệu đã lưu của tháng":`Đang dùng công chuẩn mặc định (${congDefault()})`));
  out.append(h("div",{class:"panel datebar"},monthBar(v=>{if(S.ent&&S.ent.dirty)toast("Bản nháp tháng "+S.ent.thang.slice(5)+" vẫn được giữ trên máy.");S.month=v;S.ent=null;render();}),
    h("div",{class:"dateinfo"},h("div",{class:"dname"},monthLabel(E.thang)),h("span",{class:"chip "+(E.draft?"warn":E.rows.some(r=>r.exists)?"info":"ok")},E.draft?"Đang dùng bản nháp chưa lưu":E.rows.some(r=>r.exists)?"Tháng đã có số liệu, đang sửa":"Tháng mới")),congBox));
  const q=fold(S.entQ||""),pbF=S.entPb||"";
  out.append(h("div",{class:"etools"},h("input",{type:"search",placeholder:"Lọc mã hoặc tên…","aria-label":"Lọc nhân viên",value:S.entQ||"",oninput:e=>{S.entQ=e.target.value;filterEnt();}}),
    deptSelect(pbF,v=>{S.entPb=v;render();}),sortSelect(S.entSort,v=>{S.entSort=v;sortEnt(E.rows);render();}),E.draft&&!ro?h("button",{class:"ghost",type:"button",onclick:()=>{lsDel("kpi:draft3:"+E.thang);S.ent=null;render();}},"Bỏ bản nháp"):null,
    h("span",{class:"spacer"}),h("span",{class:"small faint"},"Nhấn Enter để sang ô kế tiếp. Bản nháp tự giữ trên máy này.")));
  const head=h("tr",{},h("th",{class:"l"},"Mã"),h("th",{class:"l"},"Nhân viên"),h("th",{class:"tgt-h",title:"KPI mục tiêu của từng người (case/ngày)"},"Mục tiêu"),dv.map(d=>h("th",{title:d.ten},d.ten)),h("th",{},"KPI tháng"),h("th",{},"Ngày nghỉ"),h("th",{},"Công TT"),h("th",{},"TB/ngày"),h("th",{class:"c"},"Kết quả"),h("th",{},"So T.trước"),h("th",{},"Giờ trực"));
  const body=h("tbody",{});let lastPb=null;
  const inp=(get,set,lab,r,upd,key)=>h("input",{type:"number",step:"any",min:"0",inputmode:"decimal",class:"cell-in","data-nav":"",disabled:ro||!canEditKpi(r.ma)||(key==="chuan"&&!canManage(r.ma)),"aria-label":lab+" của "+r.ten,value:get()==null?"":String(get()),
    oninput:e=>{const v=e.target.value.trim();set(v===""?null:Number(v));r._chg.add(key);upd();entTouch();}});
  if(staffOnly&&!visRows.length)body.append(h("tr",{},h("td",{class:"l",colspan:"20"},h("span",{class:"muted"},myMa()?`Không tìm thấy Mã NV ${myMa()} trong Danh mục.`:"Tài khoản của bạn chưa được gắn Mã NV. Nhờ Admin gắn trong mục Tài khoản để nhập KPI của mình."))));
  visRows.forEach(r=>{
    const rw=!ro&&canEditKpi(r.ma);
    if(r.pb!==lastPb){lastPb=r.pb;body.append(h("tr",{class:"grp","data-pb":r.pb||""},h("td",{class:"l",colspan:String(10+dv.length)},h("strong",{},r.pb||"(chưa có phòng ban)"))));}
    const own=new Set(dvFor(r.pb).map(d=>d.ma));
    const cTot=h("td",{}),cTT=h("td",{}),cAvg=h("td",{class:"tb"}),cKq=h("td",{class:"c"}),cPct=h("td",{});
    const upd=()=>{const c=calc({...r,thang:E.thang,cong:null});const f=entFilled(r);cTot.textContent=f?fmt(c.total,0):"—";cTT.textContent=fmt(c.tt,1);
      cAvg.textContent=f?fmt(c.avg):"—";cAvg.className="tb "+(f&&c.pass===true?"ok":f&&c.pass===false?"bad":"");cKq.replaceChildren(f?kqChip(c):h("span",{class:"chip none"},"—"));
      const p=S.kpi.get(shiftMonth(E.thang,-1)+"|"+r.ma);const pt=p?calc(p).total:0;cPct.replaceChildren(f&&pt>0?pctEl(c.total/pt*100):h("span",{class:"delta none"},"—"));};
    upd();
    body.append(h("tr",{"data-ma":fold(r.ma),"data-ten":fold(r.ten),"data-pb":r.pb||""},h("td",{class:"l mono"},r.ma),h("td",{class:"l"},h("div",{class:"who-cv"},who(r.ten),cvTag(r.ma),r.old?h("span",{class:"tag"},"không còn trong danh sách"):null),
        (S.entSort||"").startsWith("tn")?h("div",{class:"sen"},"Thâm niên: "+seniority(nctOf(r.ma))):null),
      h("td",{class:"tgt-cell"},!ro&&canManage(r.ma)?inp(()=>r.chuan,v=>{r.chuan=v;},"Mục tiêu",r,upd,"chuan"):h("strong",{},fmt(r.chuan))),
      dv.map(d=>own.has(d.ma)||validNum(r.sl[d.ma])?h("td",{},inp(()=>r.sl[d.ma],v=>{if(v==null)delete r.sl[d.ma];else r.sl[d.ma]=v;},d.ten,r,upd,"sl:"+d.ma)):h("td",{class:"na",title:`Phòng ${r.pb||""} không phụ trách ${d.ten}`},"–")),
      cTot,h("td",{},inp(()=>r.nghi,v=>{r.nghi=v;},"Ngày nghỉ",r,upd,"nghi")),cTT,cAvg,cKq,cPct,h("td",{},inp(()=>r.truc,v=>{r.truc=v;},"Giờ trực",r,upd,"truc"))));});
  const table=h("table",{class:"grid kt-entry"},h("thead",{},head),body);
  table.addEventListener("keydown",e=>{if(e.key!=="Enter"||!e.target.matches("[data-nav]"))return;e.preventDefault();
    const all=[...table.querySelectorAll("tr:not([hidden]) input[data-nav]:not(:disabled)")];const i=all.indexOf(e.target);if(all[i+1]){all[i+1].focus();all[i+1].select();}});
  out.append(h("div",{class:"panel"},h("div",{class:"scroll"},table),
    h("p",{class:"hint",style:"margin-top:10px"},"Chỉ cần nhập số lượng từng dịch vụ, ngày nghỉ và giờ trực. KPI tháng, công thực tế, TB/ngày và kết quả tự tính. Mục tiêu (case/ngày) tự điền theo tháng trước của người đó, chưa có thì theo KPI chuẩn phòng ban; Quản lý sửa được từng người.")));
  if(!ro)out.append(h("div",{class:"savebar"},h("div",{class:"progress",id:"ent-sum"}),
    !monthLocked(E.thang)&&!isAdmin()&&isMgr()&&myPbId()&&E.rows.some(r=>r.exists&&nvPbId(r.ma)===myPbId())?h("button",{class:"ghost danger",type:"button",onclick:async()=>{
      if(!confirm(`Xóa toàn bộ số liệu ${monthLabel(E.thang).toLowerCase()} của phòng ${pbName(myPbId())}? Thao tác này không hoàn tác được (vẫn khôi phục được từ Nhật ký thay đổi trong Supabase).`))return;
      try{S.busy=true;const n=await sbRpc("kpi_delete_kpi_pb",{p_thang:E.thang,p_pb:myPbId()});
        for(const [k,r] of [...S.kpi.entries()])if(r.thang===E.thang&&nvPbId(r.ma)===myPbId())S.kpi.delete(k);
        lsDel("kpi:draft3:"+E.thang);rebuild();S.ent=null;toast(`Đã xóa ${n} dòng của phòng ${pbName(myPbId())}.`);render();}catch(e){toast(errMsg(e));}finally{S.busy=false;}}},"Xóa tháng của phòng"):null,
    !monthLocked(E.thang)&&isAdmin()&&E.rows.some(r=>r.exists)?h("button",{class:"ghost danger",type:"button",onclick:async()=>{if(!E.confirmDel){E.confirmDel=true;render();return;}
      try{S.busy=true;await sbRpc("kpi_delete_kpi",{p_thang:E.thang,p_ma_nv:null});for(const k of [...S.kpi.keys()])if(k.startsWith(E.thang+"|"))S.kpi.delete(k);
        lsDel("kpi:draft3:"+E.thang);rebuild();S.ent=null;toast("Đã xóa số liệu "+monthLabel(E.thang).toLowerCase()+".");render();}catch(e){toast(errMsg(e));}finally{S.busy=false;}}},E.confirmDel?"Bấm lần nữa để xóa cả tháng":"Xóa cả tháng"):null,
    h("button",{class:"btn",type:"button",disabled:E.saving,onclick:saveEnt},E.saving?"Đang lưu…":"Lưu "+monthLabel(E.thang).toLowerCase())));
  S.after.push(()=>{entSummary();filterEnt();});
  return out;}
function filterEnt(){const q=fold(S.entQ||""),pb=S.entPb||"";const t=document.querySelector(".kt-entry");if(!t)return;
  t.querySelectorAll("tbody tr").forEach(tr=>{const isG=tr.classList.contains("grp");const okPb=!pb||tr.dataset.pb===pb;
    tr.hidden=isG?!okPb:!(okPb&&(!q||tr.dataset.ma.includes(q)||tr.dataset.ten.includes(q)));});}
async function saveKpiRows(rows,dels){
  S.busy=true;try{
    if(rows.length)await sbRpc("kpi_save_kpi",{p_rows:rows});
    for(const [th,ma] of dels||[])await sbRpc("kpi_delete_kpi",{p_thang:th,p_ma_nv:ma});
  }finally{S.busy=false;}
  const by=S.me?(S.me.ho_ten||S.me.email):"";const at=new Date().toISOString();
  rows.forEach(r=>S.kpi.set(r.thang+"|"+r.ma,{...r,by,at}));(dels||[]).forEach(([th,ma])=>S.kpi.delete(th+"|"+ma));rebuild();}
async function loadLatest(){if(!USE_SB)return;const j=await sbRpc("kpi_load",{});if(j&&+j.schema>=5){applyKpiLoad(j);S.version=j.version||S.version;rebuild();}}
async function saveEnt(){
  const E=S.ent;const changed=E.rows.filter(r=>r._chg&&r._chg.size&&canEditKpi(r.ma));
  if(!changed.length){toast("Chưa có ô nào được sửa nên không có gì để lưu.");return;}
  E.saving=true;render();
  try{
    await loadLatest();                       // lấy số mới nhất, tránh ghi đè số người khác vừa nhập
    const cs=congSet(E.thang),rows=[],dels=[];let merged=0;
    for(const r of changed){const base=S.kpi.get(E.thang+"|"+r.ma);
      if(base&&(base.at||null)!==(r.baseAt||null))merged++;
      const m={thang:E.thang,ma:r.ma,ten:r.ten||(base?base.ten:""),pb:r.pb||(base?base.pb:""),sl:{...(base?base.sl:{})},
        nghi:base?+base.nghi||0:0,truc:base?+base.truc||0:0,
        cong:cs!=null?cs:base&&validNum(base.cong)?+base.cong:congDefault(),chuan:base&&base.chuan!=null?base.chuan:r.chuan};
      for(const k of r._chg){if(k.startsWith("sl:")){const dm=k.slice(3);const v=r.sl[dm];if(v==null||v==="")delete m.sl[dm];else m.sl[dm]=+v;}
        else if(k==="nghi")m.nghi=+r.nghi||0;else if(k==="truc")m.truc=+r.truc||0;else if(k==="chuan")m.chuan=validNum(r.chuan)?+r.chuan:null;}
      const onlyTarget=[...r._chg].every(k=>k==="chuan");
      const empty=!Object.keys(m.sl).length&&!m.nghi&&!m.truc&&!(onlyTarget&&base);
      if(empty){if(base)dels.push([E.thang,r.ma]);}else rows.push(m);}
    await saveKpiRows(rows,dels);clearTimeout(entTimer);lsDel("kpi:draft3:"+E.thang);S.ent=null;
    toast(`Đã lưu ${rows.length+dels.length} nhân viên cho ${monthLabel(E.thang).toLowerCase()}.`+(merged?` Có ${merged} người vừa được người khác cập nhật, web đã giữ số của họ và chỉ thay các ô bạn sửa.`:""));render();}
  catch(e){E.saving=false;toast(errMsg(e));render();}}

/* ----- nhập từ file / dán ----- */
const HDR2={ma:/^(ma( so)?( nv| nhan vien)?|msnv|ma so nhan vien|id)$/,ten:/^(ho( va)? ten|ten|ten nhan vien|nhan vien|ten nv|ho ten nv)$/,
  thang:/^(thang|ky|thang\/nam|thang nam|thoi gian|month)$/,nghi:/^(ngay nghi|so ngay nghi|nghi)$/,truc:/^(gio truc|thoi gian truc|truc|so gio truc)$/,chuan:/^(muc tieu|kpi muc tieu|muc tieu \(case\/ngay\)|chuan|kpi chuan|target)$/};
function findHeader2(grid){for(let r=0;r<Math.min(grid.length,15);r++){const row=grid[r]||[];
  if(row.some(v=>{const f=fold(cellStr(v));return HDR2.ma.test(f)||HDR2.ten.test(f);})&&row.filter(v=>cellStr(v)).length>=2)return {row:r,headers:row.map(v=>cellStr(v))};}return null;}
function guessMap2(H){const used=new Set(),m={};const take=(k,t)=>{const i=H.findIndex((x,c)=>!used.has(c)&&x&&t(fold(x)));if(i>=0){m[k]=H[i];used.add(i);}};
  take("ma",f=>HDR2.ma.test(f));take("ten",f=>HDR2.ten.test(f));take("thang",f=>HDR2.thang.test(f));take("nghi",f=>HDR2.nghi.test(f));take("truc",f=>HDR2.truc.test(f));take("chuan",f=>HDR2.chuan.test(f));
  S.dv.forEach(d=>take("dv:"+d.ma,f=>f===fold(d.ma)||f===fold(d.ten)));S.dv.forEach(d=>{if(!m["dv:"+d.ma])take("dv:"+d.ma,f=>f.length>=3&&(f.includes(fold(d.ten))||fold(d.ten).includes(f)));});return m;}
function impRows(I){const res=[],unknown=new Set(),noPerm=new Set();let noMonth=0;
  for(const sh of I.sheets){const H=sh.hdr.headers;const idx=k=>{const t=I.map[k];return t?H.findIndex(x=>fold(x)===fold(t)):-1;};
    const ci={ma:idx("ma"),ten:idx("ten"),thang:idx("thang"),nghi:idx("nghi"),truc:idx("truc"),chuan:idx("chuan")};const dvi=S.dv.map(d=>({ma:d.ma,i:idx("dv:"+d.ma)}));
    if(ci.ma<0&&ci.ten<0)continue;
    for(let r=sh.hdr.row+1;r<sh.grid.length;r++){const row=sh.grid[r]||[];const ma=ci.ma>=0?cellStr(row[ci.ma]):"",ten=ci.ten>=0?cellStr(row[ci.ten]):"";
      if(!ma&&!ten)continue;if(/^(tong|cong|total)/.test(fold(ma||ten)))continue;
      const nv=(ma&&nvByMa(ma))||(ten&&S.nv.find(n=>fold(n.ten)===fold(ten)))||null;if(!nv){unknown.add(ma||ten);continue;}
      if(!canEditKpi(nv.ma)){noPerm.add(nv.ma);continue;}
      const th=(ci.thang>=0?toMonth(row[ci.thang],I.year):null)||I.fallback;if(!th){noMonth++;continue;}
      const ex=S.kpi.get(th+"|"+nv.ma);const p=pbById(nv.pb);
      const sl={...(ex?ex.sl:{})};dvi.forEach(({ma:dm,i})=>{if(i<0)return;const v=num(row[i]);if(v==null)delete sl[dm];else sl[dm]=v;});
      res.push({thang:th,ma:nv.ma,ten:nv.ten,pb:p?p.ten:(ex?ex.pb:""),sl,nghi:ci.nghi>=0?(num(row[ci.nghi])||0):(ex?+ex.nghi||0:0),truc:ci.truc>=0?(num(row[ci.truc])||0):(ex?+ex.truc||0:0),
        cong:congChuan(th),chuan:(ci.chuan>=0&&num(row[ci.chuan])!=null)?num(row[ci.chuan]):defTarget(th,nv.ma,ex,p),exists:!!ex});}}
  const uniq=new Map();res.forEach(r=>uniq.set(r.thang+"|"+r.ma,r));return {rows:[...uniq.values()],unknown:[...unknown],noPerm:[...noPerm],noMonth,dup:res.length-uniq.size};}
function startImp(sheets,source){if(!sheets.length){toast("Không thấy dòng tiêu đề có cột Mã NV hoặc Tên nhân viên.");return;}
  const H=[];sheets.forEach(s=>s.hdr.headers.forEach(x=>{if(x&&!H.includes(x))H.push(x);}));
  const map=guessMap2(sheets[0].hdr.headers);let saved={};try{saved=JSON.parse(lsGet("kpi:map2")||"{}")||{};}catch(e){}
  for(const [k,t] of Object.entries(saved))if(t&&H.includes(t))map[k]=t;
  S.imp={sheets,source,headers:H,map,year:+S.month.slice(0,4),fallback:S.month,saving:false};render();}
function viewImport(){
  const file=h("input",{type:"file",accept:".xlsx,.xls,.ods,.csv","aria-label":"Chọn tệp"});
  const ta=h("textarea",{placeholder:"Dán vùng dữ liệu đã sao chép từ Google Sheets hoặc Excel, gồm cả dòng tiêu đề…","aria-label":"Dữ liệu dán"});
  const isFile=S.nhapMode==="tep";
  return h("div",{class:"panel stack-s"},h("div",{class:"panel-head"},h("h3",{},isFile?"Tải tệp Excel hoặc Google Sheets":"Dán từ Google Sheets hoặc Excel"),
      h("button",{class:"ghost",type:"button",onclick:downloadTemplate2},"⬇ Tải file mẫu")),
    h("p",{class:"hint"},"File cần có dòng tiêu đề. Mỗi dòng là 1 nhân viên trong 1 tháng. Cột bắt buộc: Mã NV (hoặc Tên nhân viên). Nên có: Tháng (ví dụ 11/2026), mỗi dịch vụ một cột, Ngày nghỉ, Giờ trực. Thứ tự cột tùy ý."),
    isFile?h("div",{class:"row"},file,h("button",{class:"btn",type:"button",onclick:async()=>{const f=file.files&&file.files[0];if(!f){toast("Chọn tệp trước đã.");return;}
      if(!window.XLSX){toast("Không tải được thư viện đọc Excel.");return;}
      try{const buf=await f.arrayBuffer();const wb=/\.csv$/i.test(f.name)?XLSX.read(new TextDecoder("utf-8").decode(buf),{type:"string",raw:true}):XLSX.read(buf,{type:"array"});
        const sheets=[];for(const n of wb.SheetNames){const grid=XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:null,blankrows:true});const hdr=findHeader2(grid);if(hdr)sheets.push({name:n,grid,hdr});}
        startImp(sheets,f.name);}catch(e){toast("Không đọc được tệp: "+(e.message||"định dạng lạ"));}}},"Đọc tệp"))
    :h("div",{class:"stack-s"},ta,h("button",{class:"btn",type:"button",onclick:()=>{const t=ta.value;if(!t.trim()){toast("Dán dữ liệu vào ô trước đã.");return;}
      const grid=t.replace(/\r/g,"").split("\n").map(l=>l.split("\t"));const hdr=findHeader2(grid);startImp(hdr?[{name:"",grid,hdr}]:[],"đoạn dán");}},"Đọc đoạn dán")),
    h("p",{class:"hint"},"Chỉ những cột được ghép mới ghi đè số liệu. Cột không ghép thì giữ nguyên số cũ trên web. Nhân viên không có trong Danh mục sẽ được bỏ qua và liệt kê ra."));}
function viewImpPreview(){
  const I=S.imp;const out=h("div",{class:"stack-s"});
  const fields=[["ma","Mã NV","Khớp với Danh mục nhân viên"],["ten","Tên nhân viên","Dùng khi không có Mã NV"],["thang","Tháng","Ví dụ 11/2026"],
    ...S.dv.map(d=>["dv:"+d.ma,d.ten,"Số lượng dịch vụ "+d.ma]),["nghi","Ngày nghỉ","Số ngày nghỉ trong tháng"],["truc","Giờ trực","Đơn vị: tiếng"],["chuan","Mục tiêu","case/ngày; bỏ trống thì giữ như cũ"]];
  const grid=h("div",{class:"panel mapgrid"});
  fields.forEach(([k,l,hint])=>{const sel=h("select",{"aria-label":"Cột cho "+l,onchange:e=>{I.map[k]=e.target.value||undefined;render();}},h("option",{value:""},"(bỏ qua)"),I.headers.map(x=>h("option",{value:x},x)));
    sel.value=I.map[k]||"";grid.append(h("div",{class:"maprow"+(I.map[k]?" on":"")},h("div",{class:"map-l"},h("strong",{},l),h("span",{class:"small faint"},hint)),h("span",{class:"map-arrow"},"←"),sel));});
  out.append(h("p",{},h("strong",{},`Ghép cột cho ${I.source}. `),h("span",{class:"muted"},"Trang đã đoán sẵn, chỉnh lại nếu chưa đúng.")),grid);
  const ysel=h("select",{"aria-label":"Năm",onchange:e=>{I.year=+e.target.value;render();}},Array.from({length:6},(_,i)=>thisYear-4+i).reverse().map(y=>h("option",{value:String(y)},String(y))));ysel.value=String(I.year);
  const msel=h("select",{"aria-label":"Tháng mặc định",onchange:e=>{I.fallback=e.target.value;render();}},monthOptions([I.fallback]));msel.value=I.fallback;
  out.append(h("div",{class:"row"},h("label",{class:"field"},"Tháng cho dòng không ghi tháng",msel),h("label",{class:"field"},"Năm, nếu cột Tháng chỉ ghi số tháng",ysel)));
  if(!I.map.ma&&!I.map.ten){out.append(h("p",{class:"banner"},"Chọn cột Mã NV hoặc Tên nhân viên để tiếp tục."));return out;}
  const R=impRows(I);const months=[...new Set(R.rows.map(r=>r.thang))].sort();
  out.append(h("p",{},h("strong",{},`Đọc được ${R.rows.length} dòng`),months.length?` thuộc ${months.map(monthLabel).join(", ").toLowerCase()}.`:".",
    R.rows.filter(r=>r.exists).length?h("span",{class:"chip warn",style:"margin-left:8px"},`${R.rows.filter(r=>r.exists).length} dòng sẽ cập nhật số đã có`):null));
  if(R.unknown.length)out.append(h("p",{class:"banner"},`Không tìm thấy trong Danh mục (bỏ qua): ${R.unknown.slice(0,12).join(", ")}${R.unknown.length>12?"…":""}. Thêm họ vào Danh mục nhân viên rồi đọc lại.`));
  if(R.noMonth)out.append(h("p",{class:"banner"},`${R.noMonth} dòng không xác định được tháng.`));
  if(R.noPerm&&R.noPerm.length)out.append(h("p",{class:"banner"},`Bỏ qua ${R.noPerm.length} nhân viên ngoài phạm vi quyền của bạn: ${R.noPerm.slice(0,10).join(", ")}${R.noPerm.length>10?"…":""}.`));
  const cols=S.dv;
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Xem thử"),h("span",{class:"small muted"},"10 dòng đầu")),h("div",{class:"scroll"},h("table",{class:"grid"},
    h("thead",{},h("tr",{},h("th",{class:"l"},"Tháng"),h("th",{class:"l"},"Mã"),h("th",{class:"l"},"Nhân viên"),cols.map(d=>h("th",{},d.ten)),h("th",{},"KPI tháng"),h("th",{},"Nghỉ"),h("th",{},"TB/ngày"),h("th",{class:"c"},"Kết quả"),h("th",{},"Giờ trực"))),
    h("tbody",{},R.rows.slice(0,10).map(r=>{const c=calc(r);return h("tr",{},h("td",{class:"l"},monthShort(r.thang)),h("td",{class:"l mono"},r.ma),h("td",{class:"l"},r.ten),cols.map(d=>h("td",{},fmt(num(r.sl[d.ma]),0))),
      h("td",{},fmt(c.total,0)),h("td",{},fmt(c.nghi,1)),h("td",{},fmt(c.avg)),h("td",{class:"c"},kqChip(c)),h("td",{},fmt(c.truc,1)));}))))));
  out.append(h("div",{class:"savebar"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>{S.imp=null;render();}},"Hủy"),
    h("button",{class:"btn",type:"button",disabled:!R.rows.length||I.saving||!writable(),onclick:async()=>{I.saving=true;render();lsSet("kpi:map2",JSON.stringify(I.map));
      try{await loadLatest();const R2=impRows(I);await saveKpiRows(R2.rows.map(({exists,...r})=>r),[]);S.imp=null;S.month=months[months.length-1]||S.month;S.ent=null;toast(`Đã lưu ${R.rows.length} dòng.`);go("tonghop");}
      catch(e){I.saving=false;toast(errMsg(e));render();}}},I.saving?"Đang lưu…":`Lưu ${R.rows.length} dòng`)));
  return out;}
function downloadTemplate2(){if(!window.XLSX){toast("Không tải được thư viện Excel.");return;}
  const head=["Tháng","Mã NV","Tên nhân viên","Phòng ban",...S.dv.map(d=>d.ten),"Ngày nghỉ","Giờ trực","Mục tiêu"];
  const m=S.month.split("-");const label=`${m[1]}/${m[0]}`;
  const rows=(S.nv.length?S.nv:[{ma:"NV001",ten:"Nguyễn Văn A",pb:null}]).map(n=>[label,n.ma,n.ten,pbName(n.pb),...S.dv.map(()=>null),null,null,defTarget(S.month,n.ma,S.kpi.get(S.month+"|"+n.ma),pbById(n.pb))]);
  const ws=XLSX.utils.aoa_to_sheet([head,...rows]);ws["!cols"]=[{wch:9},{wch:10},{wch:26},{wch:18},...S.dv.map(()=>({wch:13})),{wch:10},{wch:9}];
  const g=XLSX.utils.aoa_to_sheet([["Cách điền"],["1. Mỗi dòng là 1 nhân viên trong 1 tháng. Cột Tháng ghi dạng 11/2026."],["2. Mã NV phải trùng với Danh mục nhân viên trên web."],
    ["3. Các cột dịch vụ ghi số lượng case đạt được trong tháng. Bỏ trống nếu không có."],["4. Ngày nghỉ: số ngày nghỉ trong tháng. Giờ trực: tổng số tiếng trực."],
    ["5. Không cần ghi KPI tháng, công thực tế, TB/ngày: web tự tính."],["6. Đừng sửa chữ ở dòng tiêu đề."]]);g["!cols"]=[{wch:90}];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"KPI thang");XLSX.utils.book_append_sheet(wb,g,"Huong dan");
  saveFile(`Mau_KPI_thang_${S.month}.xlsx`,XLSX.write(wb,{bookType:"xlsx",type:"array"}),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");}

/* =====================================================================
   DANH MỤC: nhân viên, dịch vụ, phòng ban, công chuẩn
   ===================================================================== */
const ch=(o,f)=>{(o._chg||(o._chg=new Set())).add(f);};
const NV_F=["ma","ten","pb","cv","kv","ns","ntv","nct"],DV_F=["ma","ten"],PB_F=["id","ten","chuan","dvs"];
const clean=o=>Object.fromEntries(Object.entries(o).filter(([k])=>!k.startsWith("_")));
// Ghép thay đổi của mình vào danh sách MỚI NHẤT trên máy chủ: chỉ thay đúng ô đã sửa
function mergeList(latest,draft,dels,keyF,fields){let lost=0;
  const out=latest.map(x=>({...x}));const idx=k=>out.findIndex(x=>keyF(x)===k);
  for(const k of dels){const i=idx(k);if(i>=0)out.splice(i,1);}
  for(const d of draft){if(!d._chg||!d._chg.size)continue;
    const k0=d._k0!=null?d._k0:keyF(d);const i=idx(k0);
    if(i<0){if(d._k0!=null){lost++;continue;}              // người khác vừa xóa mục này
      const o={};fields.forEach(f=>{if(d[f]!==undefined)o[f]=d[f];});out.push(o);continue;}
    d._chg.forEach(f=>{out[i][f]=d[f];});}
  return {list:out,lost};}
function dmDirty(){return !!(S.dm&&Object.values(S.dm.dirty).some(Boolean));}
function dmInit(){if(S.dm)return;S.dm={nv:S.nv.map(n=>({...n,_id:uid2(),_k0:fold(n.ma),_chg:new Set()})),dv:S.dv.map(d=>({...d,_id:uid2(),_saved:true,_k0:d.ma,_chg:new Set()})),
  pb:S.pb.map(p=>({...p,dvs:Array.isArray(p.dvs)?[...p.dvs]:null,_k0:p.id,_chg:new Set()})),del:{nv:new Set(),dv:new Set(),pb:new Set()},dvOrder:false,
  cong:{macdinh:S.cong.macdinh??null,override:{...(S.cong.override||{})}},dirty:{}};}
function viewDanhMuc(){
  dmInit();const D=S.dm,ro=!isAdmin(),tab=S.dmTab||"nv";
  if(S.dmPb===undefined&&isMgr()&&myPbId())S.dmPb=myPbId();
  const out=h("div",{class:"stack"});
  out.append(h("div",{class:"row"},seg([["nv",`Nhân viên (${D.nv.length})`],["dv",`Dịch vụ (${D.dv.length})`],["pb",`Phòng ban (${D.pb.length})`],["cong","Công chuẩn"],["cvn",`Nhóm CV (${S.cvNhom.length})`],["cvm",`Việc cố định (${S.cvMau.length})`]],tab,v=>{S.dmTab=v;render();},"Danh mục"),
    tab==="nv"?(()=>{const s=h("select",{"aria-label":"Lọc theo phòng ban",class:"cv-filter",onchange:e=>{S.dmPb=e.target.value;render();}},
      h("option",{value:""},"Tất cả phòng ban"),D.pb.map(p=>h("option",{value:p.id},`${p.ten} (${D.nv.filter(n=>n.pb===p.id).length})`)),
      h("option",{value:"_none"},`Chưa chọn phòng ban (${D.nv.filter(n=>!n.pb).length})`));s.value=S.dmPb||"";return s;})():null,
    tab==="nv"?(()=>{const s=h("select",{"aria-label":"Lọc theo chức vụ",class:"cv-filter",onchange:e=>{S.dmCv=e.target.value;render();}},
      h("option",{value:""},"Tất cả chức vụ"),CHUC_VU.map(c=>h("option",{value:c},`${c} (${D.nv.filter(n=>n.cv===c).length})`)),
      h("option",{value:"_none"},`Chưa chọn chức vụ (${D.nv.filter(n=>!n.cv).length})`));s.value=S.dmCv||"";return s;})():null,
    tab==="nv"?(()=>{const s=h("select",{"aria-label":"Lọc theo khu vực",class:"cv-filter",onchange:e=>{S.dmKv=e.target.value;render();}},
      h("option",{value:""},"Tất cả khu vực"),KHU_VUC.map(c=>h("option",{value:c},`${c} (${D.nv.filter(n=>n.kv===c).length})`)),
      h("option",{value:"_none"},`Chưa chọn khu vực (${D.nv.filter(n=>!n.kv).length})`));s.value=S.dmKv||"";return s;})():null,
    h("span",{class:"spacer"}),ro?h("span",{class:"small muted"},isMgr()?"Quản lý chỉ sửa được thông tin nhân viên phòng mình.":"Chỉ Admin sửa được danh mục."):null));
  if(tab==="cvn"||tab==="cvm"){out.append(viewCvCatalog(tab));return out;}
  const mark=k=>{D.dirty[k]=true;const b=document.getElementById("dm-save");if(b)b.disabled=false;
    const s=document.getElementById("dm-state");if(s){s.textContent="⚠ Có thay đổi chưa lưu, nhớ bấm Lưu";s.className="small unsaved";}};
  const saveBtn=(k,fn,show)=>(show===undefined?ro:!show)?null:h("div",{class:"savebar"},h("span",{id:"dm-state",class:"small "+(D.dirty[k]?"unsaved":"muted"),style:"flex:1"},D.dirty[k]?"⚠ Có thay đổi chưa lưu, nhớ bấm Lưu":"Chưa có thay đổi"),
    h("button",{class:"ghost",type:"button",onclick:()=>{S.dm=null;render();}},"Hoàn tác"),h("button",{class:"btn",type:"button",id:"dm-save",disabled:!D.dirty[k],onclick:fn},"Lưu"));
  if(tab==="nv"){
    const q=fold(S.dmQ||""),cvF=S.dmCv||"",kvF=S.dmKv||"",pbF2=S.dmPb||"";const pbOpts=()=>[h("option",{value:""},"(chọn phòng ban)"),...D.pb.map(p=>h("option",{value:p.id},p.ten))];
    const cvOpts=()=>[h("option",{value:""},"(chọn)"),...CHUC_VU.map(c=>h("option",{value:c},c))];
    const kvOpts=()=>[h("option",{value:""},"(chọn)"),...KHU_VUC.map(c=>h("option",{value:c},c))];
    const rows=D.nv.filter(n=>(!q||fold(n.ma).includes(q)||fold(n.ten).includes(q))&&(!cvF||(cvF==="_none"?!n.cv:n.cv===cvF))&&(!kvF||(kvF==="_none"?!n.kv:n.kv===kvF))&&(!pbF2||(pbF2==="_none"?!n.pb:n.pb===pbF2)));
    if(S.dmSort)rows.sort(cmpBy(S.dmSort,n=>n.ma,n=>n.ten));
    const mgrMode=!isAdmin()&&isMgr();
    const tb=h("tbody",{},rows.map(n=>{
      const rro=ro&&!(mgrMode&&(n._k0==null||canManage(n._k0||n.ma)));   // Quản lý: sửa được dòng của phòng mình
      const sel=h("select",{disabled:ro,"aria-label":"Phòng ban của "+n.ten,onchange:e=>{n.pb=e.target.value||null;ch(n,"pb");mark("nv");}},pbOpts());sel.value=n.pb||"";
      const cv=h("select",{disabled:rro,"aria-label":"Chức vụ của "+n.ten,onchange:e=>{n.cv=e.target.value||null;ch(n,"cv");mark("nv");}},cvOpts());cv.value=n.cv||"";
      const kvSel=h("select",{disabled:rro,"aria-label":"Khu vực của "+n.ten,onchange:e=>{n.kv=e.target.value||null;ch(n,"kv");mark("nv");}},kvOpts());kvSel.value=n.kv||"";
      const sen=h("div",{class:"sen",title:"Thâm niên = Ngày hiện tại − Ngày chính thức"},seniority(n.nct));
      const setD=(k,lab)=>v=>{n._bad=n._bad||{};if(v===undefined){n._bad[k]=true;return;}delete n._bad[k];n[k]=v;ch(n,k);mark("nv");sen.textContent=seniority(n.nct);};
      return h("tr",{},h("td",{},h("input",{type:"text",value:n.ma,disabled:ro&&!(mgrMode&&n._k0==null),class:"mono",style:"width:100px","aria-label":"Mã NV",oninput:e=>{n.ma=e.target.value.trim();ch(n,"ma");mark("nv");}})),
        h("td",{},h("input",{type:"text",value:n.ten,disabled:rro,style:"min-width:190px;width:100%","aria-label":"Họ tên",oninput:e=>{n.ten=e.target.value;ch(n,"ten");mark("nv");}})),
        h("td",{},sel),h("td",{},cv),h("td",{},kvSel),
        h("td",{},dateBox(n.ns,setD("ns"),"Ngày sinh",rro)),
        h("td",{},dateBox(n.ntv,setD("ntv"),"Ngày thử việc",rro)),
        h("td",{},dateBox(n.nct,setD("nct"),"Ngày chính thức",rro),sen),
        h("td",{},ro&&!(mgrMode&&n._k0==null)?null:h("button",{class:"rm",type:"button","aria-label":"Xóa "+n.ten,onclick:()=>{if(n._k0!=null)D.del.nv.add(n._k0);D.nv.splice(D.nv.indexOf(n),1);mark("nv");render();}},"×")));}));
    const cnt=c=>D.nv.filter(n=>c==="_none"?!n.cv:n.cv===c).length;
    const paste=h("textarea",{placeholder:"Mã NV ⇥ Họ tên ⇥ Phòng ban ⇥ Chức vụ ⇥ Ngày sinh ⇥ Ngày thử việc ⇥ Ngày chính thức ⇥ Khu vực (mỗi người một dòng, copy thẳng từ Excel)","aria-label":"Dán danh sách nhân viên",style:"min-height:110px"});
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Danh sách nhân viên",h("span",{class:"small muted",style:"font-weight:400"},`  ${rows.length}/${D.nv.length} người`)),
        h("div",{class:"row"},sortSelect(S.dmSort,v=>{S.dmSort=v;render();}),h("input",{type:"search",placeholder:"Tìm mã hoặc tên…",value:S.dmQ||"","aria-label":"Tìm nhân viên",oninput:e=>{S.dmQ=e.target.value;clearTimeout(S._dq);S._dq=setTimeout(render,300);}}),
          ro&&!(mgrMode&&myPbId())?null:h("button",{class:"ghost",type:"button",onclick:()=>{D.nv.push({ma:"",ten:"",pb:mgrMode?myPbId():D.pb[0]?D.pb[0].id:null,cv:null,kv:null,ns:null,ntv:null,nct:null,_id:uid2(),_k0:null,_chg:new Set(NV_F)});S.dmQ="";S.dmCv="";S.dmKv="";S.dmPb="";S.dmSort="";mark("nv");render();
            setTimeout(()=>{const i=document.querySelectorAll(".dm-nv tbody tr:last-child input");i[0]&&i[0].focus();},0);}},"＋ Thêm nhân viên"))),
      h("div",{class:"scroll"},h("table",{class:"grid dm-nv dm-tbl"},h("thead",{},h("tr",{},h("th",{class:"l"},"Mã NV"),h("th",{class:"l"},"Họ tên"),h("th",{class:"l"},"Phòng ban"),h("th",{class:"l"},"Chức vụ"),h("th",{class:"l"},"Khu vực"),
        h("th",{class:"l"},"Ngày sinh"),h("th",{class:"l"},"Ngày thử việc"),h("th",{class:"l",title:"Dòng nhỏ bên dưới là thâm niên = Ngày hiện tại − Ngày chính thức"},"Ngày chính thức / Thâm niên"),h("th",{}))),
        h("tbody",{},rows.length?[...tb.childNodes]:[h("tr",{},h("td",{class:"l",colspan:"9"},h("span",{class:"muted"},"Không có nhân viên nào khớp bộ lọc.")))]))),
      h("p",{class:"hint",style:"margin-top:10px"},"Ngày nhập dạng dd/mm/yyyy, gõ liền 8 số (ví dụ 15031995) web tự thêm dấu /, hoặc bấm biểu tượng lịch để chọn. Thâm niên = Ngày hiện tại − Ngày chính thức."),
      ro?null:h("details",{class:"fmt-guide"},h("summary",{},"Dán nhanh danh sách từ Excel"),h("div",{class:"stack-s",style:"margin-top:10px"},paste,
        h("p",{class:"hint"},"Thứ tự cột: Mã NV, Họ tên, Phòng ban, Chức vụ, Ngày sinh, Ngày thử việc, Ngày chính thức, Khu vực (Hà Nội, Nam Định, Đà Nẵng, Sài Gòn). Ngày ghi dd/mm/yyyy. Có dòng tiêu đề cũng được. Trùng Mã NV thì cập nhật, phòng ban chưa có thì tự thêm."),
        h("button",{class:"btn",type:"button",onclick:()=>{let n=0,u=0,bad=0;for(const line of paste.value.replace(/\r/g,"").split("\n")){const c=line.split("\t").map(x=>x.trim());
            if(!c[0]||!c[1]||/^ma/.test(fold(c[0]))&&/ten/.test(fold(c[1])))continue;
            let pb=null;if(c[2]){let p=D.pb.find(x=>fold(x.ten)===fold(c[2]));if(!p){p={id:uid2(),ten:c[2],chuan:null,_k0:null,_chg:new Set(PB_F)};D.pb.push(p);D.dirty.pb=true;}pb=p.id;}
            const cvv=CHUC_VU.find(x=>fold(x)===fold(c[3]||""))||null;
            const dd=s=>{if(!s)return null;const r=parseDMY(s);if(r.ok)return r.v;const a=parseAnyDate(num(s)??s);if(!a)bad++;return a;};
            const rec={ma:c[0],ten:c[1],pb,cv:cvv,ns:dd(c[4]),ntv:dd(c[5]),nct:dd(c[6])};if(c[7])rec.kv=kvMatch(c[7]);
            const ex=D.nv.find(x=>fold(x.ma)===fold(c[0]));if(ex){Object.assign(ex,rec);Object.keys(rec).forEach(k=>ch(ex,k));u++;}else{D.nv.push({...rec,_id:uid2(),_k0:null,_chg:new Set(NV_F)});n++;}}
          if(!n&&!u){toast("Không đọc được dòng nào.");return;}mark("nv");
          toast(`Thêm ${n}, cập nhật ${u} nhân viên.`+(bad?` ${bad} ô ngày không đọc được.`:"")+" Bấm Lưu để ghi lại."+(D.dirty.pb?" Có phòng ban mới, nhớ lưu cả tab Phòng ban.":""));render();}},"Thêm vào danh sách")))));
    out.append(saveBtn("nv",async()=>{
      if(D.nv.some(n=>n._bad&&Object.keys(n._bad).length)){toast("Còn ô ngày nhập sai (viền đỏ). Sửa lại dạng dd/mm/yyyy rồi lưu.");return;}
      if(!isAdmin()){   // Quản lý: gửi từng người, chỉ các ô được phép, máy chủ kiểm tra lại quyền
        const ALLOW=["ten","cv","kv","ns","ntv","nct"];let n=0;
        try{for(const x of D.nv){if(x._k0==null&&x._chg&&x._chg.size){   // người mới: thêm vào phòng mình
              if(!(x.ma||"").trim()||!(x.ten||"").trim())throw new Error("Mỗi nhân viên mới cần có Mã NV và Họ tên.");
              S.busy=true;try{await sbRpc("kpi_add_nv",{p_nv:{ma:x.ma.trim(),ten:x.ten.trim(),cv:x.cv||"",kv:x.kv||"",ns:x.ns||"",ntv:x.ntv||"",nct:x.nct||""}});}finally{S.busy=false;}n++;continue;}
            if(!x._chg||!x._chg.size)continue;const patch={};x._chg.forEach(f=>{if(ALLOW.includes(f))patch[f]=f==="ten"?(x.ten||"").trim():x[f]??null;});
            if(!Object.keys(patch).length)continue;S.busy=true;try{await sbRpc("kpi_update_nv",{p_ma:x._k0?x.ma:x.ma,p_patch:patch});}finally{S.busy=false;}n++;}
          await loadLatest();S.dm=null;toast(`Đã lưu thông tin ${n} nhân viên.`);render();}catch(e){toast(errMsg(e));}
        return;}
      if(D.nv.some(n=>n._chg&&n._chg.size&&(!(n.ma||"").trim()||!(n.ten||"").trim()))){toast("Mỗi nhân viên cần có Mã NV và Họ tên.");return;}
      try{await loadLatest();                                         // lấy danh sách mới nhất trước khi ghép
        let lost=0;
        if(D.dirty.pb){const r=mergeList(S.pb,D.pb,D.del.pb,x=>x.id,PB_F);lost+=r.lost;await saveCfg2("phongban",r.list.map(clean));}
        const r=mergeList(S.nv,D.nv,D.del.nv,x=>fold(x.ma),NV_F);lost+=r.lost;
        const list=r.list.map(n=>({...clean(n),ma:(n.ma||"").trim(),ten:(n.ten||"").trim()}));
        const s=new Set();for(const n of list){const k=fold(n.ma);if(s.has(k)){toast("Mã NV “"+n.ma+"” bị trùng.");return;}s.add(k);}
        await saveCfg2("nhanvien",list);S.dm=null;toast("Đã lưu danh sách nhân viên."+(lost?` ${lost} người vừa bị người khác xóa nên không lưu thay đổi.`:""));render();}
      catch(e){toast(errMsg(e));}},isAdmin()||mgrMode));
    S.dmCvCount=cnt;}
  else if(tab==="dv"){
    const tb=h("tbody",{},D.dv.map((d,i)=>h("tr",{},
      h("td",{},h("input",{type:"text",value:d.ma,disabled:ro||d._saved,class:"mono",style:"width:120px","aria-label":"Mã DV",title:d._saved?"Mã dịch vụ đã lưu không đổi được, vì số liệu cũ gắn theo mã":"",oninput:e=>{d.ma=e.target.value.trim();ch(d,"ma");mark("dv");}})),
      h("td",{},h("input",{type:"text",value:d.ten,disabled:ro,style:"min-width:220px;width:100%","aria-label":"Tên dịch vụ",oninput:e=>{d.ten=e.target.value;ch(d,"ten");mark("dv");}})),
      h("td",{},ro?null:h("div",{class:"col-act"},h("button",{class:"ghost icon",type:"button","aria-label":"Đưa lên",disabled:i===0,onclick:()=>{[D.dv[i-1],D.dv[i]]=[D.dv[i],D.dv[i-1]];D.dvOrder=true;mark("dv");render();}},"↑"),
        h("button",{class:"ghost icon",type:"button","aria-label":"Đưa xuống",disabled:i===D.dv.length-1,onclick:()=>{[D.dv[i+1],D.dv[i]]=[D.dv[i],D.dv[i+1]];D.dvOrder=true;mark("dv");render();}},"↓"),
        h("button",{class:"rm",type:"button","aria-label":"Xóa "+d.ten,onclick:()=>{if(d._k0!=null)D.del.dv.add(d._k0);D.dv.splice(i,1);mark("dv");render();}},"×"))))));
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Danh sách dịch vụ"),ro?null:h("button",{class:"ghost",type:"button",onclick:()=>{D.dv.push({ma:"",ten:"",_id:uid2(),_k0:null,_chg:new Set(DV_F)});mark("dv");render();}},"＋ Thêm dịch vụ")),
      h("div",{class:"scroll"},h("table",{class:"grid dm-tbl dm-dv"},h("thead",{},h("tr",{},h("th",{class:"l"},"Mã DV"),h("th",{class:"l"},"Tên dịch vụ"),h("th",{}))),tb)),
      h("p",{class:"hint",style:"margin-top:10px"},"Thứ tự ở đây là thứ tự cột trên màn nhập và báo cáo. Xóa dịch vụ chỉ ẩn khỏi màn nhập và báo cáo, số liệu cũ vẫn được giữ. Mã dịch vụ đã lưu thì không đổi được.")));
    out.append(saveBtn("dv",async()=>{
      if(D.dv.some(d=>d._chg&&d._chg.size&&(!(d.ma||"").trim()||!(d.ten||"").trim()))){toast("Mỗi dịch vụ cần có Mã DV và Tên.");return;}
      try{await loadLatest();const r=mergeList(S.dv,D.dv,D.del.dv,x=>x.ma,DV_F);let list=r.list.map(d=>({ma:(d.ma||"").trim(),ten:(d.ten||"").trim()}));
        if(D.dvOrder){const rank=new Map(D.dv.map((d,i)=>[(d.ma||"").trim(),i]));list.sort((x,y)=>(rank.has(x.ma)?rank.get(x.ma):999)-(rank.has(y.ma)?rank.get(y.ma):999));}
        const s=new Set();for(const d of list){const k=fold(d.ma);if(s.has(k)){toast("Mã DV “"+d.ma+"” bị trùng.");return;}s.add(k);}
        await saveCfg2("dichvu",list);S.dm=null;S.ent=null;toast("Đã lưu danh sách dịch vụ.");render();}catch(e){toast(errMsg(e));}}));}
  else if(tab==="pb"){
    const cnt=id=>D.nv.filter(n=>n.pb===id).length;
    const tb=h("tbody",{},D.pb.map((p,i)=>h("tr",{},h("td",{},h("input",{type:"text",value:p.ten,disabled:ro,style:"min-width:220px;width:100%","aria-label":"Tên phòng ban",oninput:e=>{p.ten=e.target.value;ch(p,"ten");mark("pb");}})),
      h("td",{},h("input",{type:"number",step:"any",min:"0",value:p.chuan==null?"":String(p.chuan),disabled:ro,style:"width:120px","aria-label":"KPI chuẩn",oninput:e=>{const v=e.target.value.trim();p.chuan=v===""?null:Number(v);ch(p,"chuan");mark("pb");}})),
      h("td",{},h("div",{class:"dv-chips"},S.dv.map(d=>{const all=!Array.isArray(p.dvs)||!p.dvs.length;const on=all||p.dvs.includes(d.ma);
        return h("button",{type:"button",class:"dv-chip"+(on?" on":"")+(all?" all":""),disabled:ro,"aria-pressed":String(on),title:on?"Đang hiển thị, bấm để bỏ":"Bấm để hiển thị",
          onclick:()=>{let cur=all?S.dv.map(x=>x.ma):[...p.dvs];cur=on?cur.filter(x=>x!==d.ma):[...cur,d.ma];
            p.dvs=cur.length===S.dv.length||!cur.length?null:S.dv.map(x=>x.ma).filter(x=>cur.includes(x));ch(p,"dvs");mark("pb");render();}},d.ten);}),
        !Array.isArray(p.dvs)||!p.dvs.length?h("span",{class:"small faint"},"(tất cả)"):null)),
      h("td",{class:"small muted"},cnt(p.id)+" người"),
      h("td",{},ro?null:h("button",{class:"rm",type:"button","aria-label":"Xóa "+p.ten,onclick:()=>{if(cnt(p.id)&&!confirm(`Phòng ${p.ten} đang có ${cnt(p.id)} nhân viên. Vẫn xóa?`))return;if(p._k0!=null)D.del.pb.add(p._k0);D.pb.splice(i,1);D.nv.forEach(n=>{if(n.pb===p.id){n.pb=null;ch(n,"pb");}});D.dirty.nv=true;mark("pb");render();}},"×")))));
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Phòng ban và KPI chuẩn"),ro?null:h("button",{class:"ghost",type:"button",onclick:()=>{D.pb.push({id:uid2(),ten:"",chuan:null,_k0:null,_chg:new Set(PB_F)});mark("pb");render();}},"＋ Thêm phòng ban")),
      h("div",{class:"scroll"},h("table",{class:"grid dm-tbl dm-pb"},h("thead",{},h("tr",{},h("th",{class:"l"},"Tên phòng ban"),h("th",{class:"l"},"KPI chuẩn (case/ngày)"),h("th",{class:"l",title:"Dịch vụ hiện trên màn Nhập KPI tháng cho phòng này"},"Dịch vụ hiển thị"),h("th",{class:"l"},"Nhân viên"),h("th",{}))),tb)),
      h("p",{class:"hint",style:"margin-top:10px"},"KPI chuẩn áp dụng khi nhập tháng mới. Các tháng đã lưu giữ nguyên KPI chuẩn lúc lưu, để báo cáo cũ không bị đổi.")));
    if(!ro&&S.kmKeys.length){
      const months=[...S.kmKeys].reverse();
      const fromSel=h("select",{"aria-label":"Áp dụng từ tháng"},months.map(m=>h("option",{value:m},monthLabel(m))));
      const preview=h("p",{class:"small muted",style:"margin-top:8px"});
      const plan=from=>{const cur=new Map(S.pb.map(p=>[fold(p.ten),p.chuan]));
        return [...S.kpi.values()].filter(r=>r.thang>=from&&cur.has(fold(r.pb||""))&&validNum(cur.get(fold(r.pb||"")))&&!(validNum(r.chuan)&&+r.chuan===+cur.get(fold(r.pb||""))))
          .map(r=>({thang:r.thang,ma:r.ma,ten:r.ten,pb:r.pb,sl:{...(r.sl||{})},nghi:+r.nghi||0,truc:+r.truc||0,cong:validNum(r.cong)?+r.cong:congChuan(r.thang),chuan:+cur.get(fold(r.pb||""))}));};
      const showPlan=()=>{const n=plan(fromSel.value).length;preview.textContent=n?`Sẽ đổi KPI chuẩn cho ${n} dòng số liệu từ ${monthLabel(fromSel.value).toLowerCase()} trở đi.`:"Các tháng này đã dùng đúng KPI chuẩn hiện tại, không cần đổi.";};
      fromSel.addEventListener("change",showPlan);S.after.push(showPlan);
      out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Áp dụng KPI chuẩn mới cho số liệu đã lưu")),
        h("p",{class:"hint"},"Số liệu đã lưu giữ mục tiêu tại lúc nhập. Muốn các tháng đã nhập tính theo KPI chuẩn phòng ban đang đặt ở bảng trên, chọn tháng bắt đầu rồi bấm Áp dụng. Lưu ý: thao tác này GHI ĐÈ cả mục tiêu riêng đã sửa cho từng người trong các tháng được chọn. Không đổi số lượng. Mọi thay đổi đều được ghi vào nhật ký."),
        h("div",{class:"row",style:"margin-top:10px"},h("label",{class:"field"},"Áp dụng từ tháng",fromSel),
          h("button",{class:"btn",type:"button",style:"align-self:flex-end",onclick:async e=>{
            if(dmDirty()){toast("Bảng phòng ban còn thay đổi chưa lưu. Bấm Lưu trước rồi mới Áp dụng.");return;}
            const btn=e.currentTarget;btn.disabled=true;
            try{await loadLatest();const rows=plan(fromSel.value);
              if(!rows.length){toast("Không có dòng nào cần đổi.");btn.disabled=false;showPlan();return;}
              if(!confirm(`Đổi KPI chuẩn cho ${rows.length} dòng số liệu từ ${monthLabel(fromSel.value).toLowerCase()} trở đi?`)){btn.disabled=false;return;}
              for(let i=0;i<rows.length;i+=300)await saveKpiRows(rows.slice(i,i+300),[]);
              S.ent=null;toast(`Đã áp dụng KPI chuẩn mới cho ${rows.length} dòng.`);render();}
            catch(err){toast(errMsg(err));btn.disabled=false;}}},"Áp dụng")),preview));}
    out.append(saveBtn("pb",async()=>{if(D.pb.some(p=>!(p.ten||"").trim())){toast("Mỗi phòng ban cần có tên.");return;}
      try{await loadLatest();const r=mergeList(S.pb,D.pb,D.del.pb,x=>x.id,PB_F);await saveCfg2("phongban",r.list.map(p=>({...clean(p),ten:(p.ten||"").trim()})));
        if(D.dirty.nv){const rn=mergeList(S.nv,D.nv,D.del.nv,x=>fold(x.ma),NV_F);await saveCfg2("nhanvien",rn.list.map(clean));}S.dm=null;S.ent=null;toast("Đã lưu phòng ban.");render();}catch(e){toast(errMsg(e));}}));}
  else{
    const y=S.year||thisYear;const months=Array.from({length:12},(_,i)=>`${y}-${pad(i+1)}`);
    const def=validNum(D.cong.macdinh)?+D.cong.macdinh:24;
    const snap=m=>{const c=new Map();for(const r of S.kmonths.get(m)||[])if(validNum(r.cong))c.set(+r.cong,(c.get(+r.cong)||0)+1);let best=null,bn=0;for(const [k,v] of c)if(v>bn){best=k;bn=v;}return best;};
    const trs=months.map(m=>{const o=D.cong.override[m];const sv=snap(m);const used=validNum(o)?+o:sv!=null?sv:def;const n=(S.kmonths.get(m)||[]).length;
      return h("tr",{},h("td",{class:"l"},h("strong",{},monthLabel(m))),
        h("td",{},h("input",{type:"number",step:"0.5",min:"0",max:"31",value:validNum(o)?String(o):"",placeholder:String(def),disabled:ro,style:"width:100px","aria-label":"Công chuẩn "+monthLabel(m),
          oninput:e=>{const v=e.target.value.trim();if(v==="")delete D.cong.override[m];else D.cong.override[m]=Number(v);mark("cong");}})),
        h("td",{},h("strong",{},String(used)),validNum(o)?null:h("span",{class:"small faint"},sv!=null?" (theo số liệu đã lưu)":" (mặc định)")));});
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Công chuẩn"),yearSelect(v=>{S.year=v;render();})),
      h("p",{class:"hint"},"Nhập tay số công chuẩn của từng tháng. Tháng nào để trống thì dùng công chuẩn mặc định. Công thực tế của mỗi người = Công chuẩn − Ngày nghỉ. Có thể đặt nhanh ngay trên màn Nhập KPI tháng."),
      h("div",{class:"row",style:"margin:12px 0"},h("label",{class:"field"},"Công chuẩn mặc định",h("input",{type:"number",step:"0.5",min:"1",max:"31",value:validNum(D.cong.macdinh)?String(D.cong.macdinh):"",placeholder:"24",disabled:ro,style:"width:120px",
        oninput:e=>{const v=e.target.value.trim();D.cong.macdinh=v===""?null:Number(v);mark("cong");}}))),
      h("div",{class:"scroll"},h("table",{class:"grid dm-tbl dm-cong"},h("thead",{},h("tr",{},h("th",{class:"l"},"Tháng"),h("th",{},"Công chuẩn (nhập tay)"),h("th",{},"Đang dùng"))),h("tbody",{},trs)))));
    out.append(saveBtn("cong",async()=>{const bad=[D.cong.macdinh,...Object.values(D.cong.override)].some(v=>validNum(v)&&(+v<=0||+v>31));
      if(bad){toast("Công chuẩn phải từ 1 đến 31.");return;}
      try{await saveCfg2("cong",{macdinh:validNum(D.cong.macdinh)?+D.cong.macdinh:null,override:D.cong.override});S.dm=null;S.ent=null;toast("Đã lưu công chuẩn.");render();}catch(e){toast(errMsg(e));}}));}
  return out;}
async function saveCfg2(key,value){S.busy=true;try{await sbRpc("kpi_set_config",{p_key:key,p_value:value});}finally{S.busy=false;}
  if(key==="nhanvien")S.nv=value;else if(key==="dichvu")S.dv=value;else if(key==="phongban")S.pb=value;else if(key==="cong")S.cong=value;
  else if(key==="cv_nhom")S.cvNhom=value;else if(key==="cv_mau")S.cvMau=value;}

/* =====================================================================
   CÀI ĐẶT, SAO LƯU, THÊM (điện thoại)
   ===================================================================== */
function viewSettings(){const out=h("div",{class:"stack"});if(S.authMode)out.append(myAccountPanel());out.append(backupPanel2());if(S.authMode&&isAdmin())out.append(migrationPanel());return out;}
/* ---------- chuyển dữ liệu Supabase → Cloudflare (Admin) ---------- */
async function exportMigration(){
  const j=await sbRpc("kpi_load",{});let cvd={tasks:[],plans:[]},members=[],mlog=[];
  try{cvd=await sbRpc("cv_load",{p_tu:"2000-01",p_den:"2100-12"});}catch(e){}
  try{members=await sbRpc("kpi_list_members",{});}catch(e){}
  try{mlog=await sbRpc("kpi_member_log",{p_limit:500});}catch(e){}
  const data={app:"easysupport-migrate",version:1,at:new Date().toISOString(),
    config:{nhanvien:j.nhanvien||[],dichvu:j.dichvu||[],phongban:j.phongban||[],cong:j.cong||{},cv_nhom:j.cv_nhom||[],cv_mau:j.cv_mau||[]},
    kpi:j.kpi||[],tasks:cvd.tasks||[],plans:cvd.plans||[],member_log:mlog||[],
    members:(members||[]).map(m=>({email:m.email,ho_ten:m.ho_ten,vai_tro:m.vai_tro,ma_nv:m.ma_nv,pb_id:m.pb_id,tao_luc:m.tao_luc}))};
  saveFile(`EasySupport_chuyen_Cloudflare_${todayISO()}.json`,JSON.stringify(data),"application/json");
  return data;}
async function importMigration(file,onStep){
  let d;try{d=JSON.parse(await file.text());}catch(e){throw {code:"server",message:"File không đúng định dạng."};}
  if(!d||d.app!=="easysupport-migrate")throw {code:"server",message:"Đây không phải file xuất từ web Supabase (mục Chuyển dữ liệu)."};
  const post=b=>cfFetch("/admin/import",{method:"POST",body:JSON.stringify(b)});
  const chunks=(arr,n)=>{const o=[];for(let i=0;i<arr.length;i+=n)o.push(arr.slice(i,i+n));return o;};
  onStep("Đang xóa dữ liệu cũ trên Cloudflare và ghi danh mục…");await post({part:"start",config:d.config||{}});
  const steps=[["members",d.members||[],150,"tài khoản"],["kpi",d.kpi||[],250,"dòng KPI"],["tasks",d.tasks||[],100,"công việc"],["plans",d.plans||[],250,"kế hoạch"],["member_log",d.member_log||[],250,"nhật ký"]];
  for(const [part,list,n,lab] of steps){let done=0;for(const c of chunks(list,n)){await post({part,rows:c});done+=c.length;onStep(`Đang nhập ${lab}: ${done}/${list.length}…`);}}
  const res=await post({part:"end"});
  return {file:{kpi:(d.kpi||[]).length,tasks:(d.tasks||[]).length,plans:(d.plans||[]).length,members:(d.members||[]).length,nhanvien:((d.config||{}).nhanvien||[]).length},db:res};}
function migrationPanel(){
  const box=h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"☁️ Chuyển dữ liệu sang Cloudflare"),h("span",{class:"chip "+(USE_CF?"ok":"info")},USE_CF?"Đang chạy trên Cloudflare":"Đang chạy trên Supabase")));
  const status=h("p",{class:"small muted",style:"margin-top:8px"});
  if(!USE_CF){
    box.append(h("p",{class:"hint"},"Bước 1: tải file chứa toàn bộ KPI, danh mục, công việc, kế hoạch, tài khoản và nhật ký đổi quyền. Bước 2: mở web Cloudflare, đăng nhập Admin bằng Google, vào Cài đặt và nhập file này."),
      h("div",{class:"row",style:"margin-top:10px"},h("button",{class:"btn",type:"button",onclick:async e=>{const b=e.currentTarget;b.disabled=true;status.textContent="Đang gom dữ liệu…";
        try{const d=await exportMigration();status.textContent=`Đã tải file: ${d.kpi.length} dòng KPI, ${d.config.nhanvien.length} nhân viên, ${d.tasks.length} công việc, ${d.plans.length} kế hoạch, ${d.members.length} tài khoản.`;}
        catch(err){status.textContent=errMsg(err);}finally{b.disabled=false;}}},"⬇ Xuất dữ liệu để chuyển sang Cloudflare")),status);
    return box;}
  const file=h("input",{type:"file",accept:".json","aria-label":"File chuyển dữ liệu"});const result=h("div",{});
  const showRes=r=>result.replaceChildren(h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},h("th",{class:"l"},"Loại dữ liệu"),h("th",{},"Trong file"),h("th",{},"Trên Cloudflare"),h("th",{class:"c"},"Khớp"))),
    h("tbody",{},[["Dòng KPI","kpi"],["Nhân viên","nhanvien"],["Công việc","tasks"],["Kế hoạch tháng","plans"],["Tài khoản","members"]].map(([l,k])=>{const a=r.file[k],c=r.db[k];const ok=k==="members"?c>=a:a===c;
      return h("tr",{},h("td",{class:"l"},l),h("td",{},String(a)),h("td",{},String(c)),h("td",{class:"c"},h("span",{class:"chip "+(ok?"ok":"bad")},ok?"Khớp":"Lệch")));})))));
  if(S.migRes){status.textContent=`✅ Đã nhập xong lúc ${S.migRes.luc}. Đối chiếu số dòng:`;showRes(S.migRes);}
  box.append(h("p",{class:"hint"},"Chọn file đã xuất từ web Supabase. Việc nhập sẽ THAY TOÀN BỘ số liệu KPI, công việc, kế hoạch và danh mục trên Cloudflare bằng nội dung trong file. Tài khoản được ghép theo email; tài khoản của bạn luôn giữ quyền Admin."),
    h("div",{class:"row",style:"margin-top:10px"},file,h("button",{class:"btn",type:"button",onclick:async e=>{const f=file.files&&file.files[0];if(!f){toast("Chọn file trước đã.");return;}
      if(!confirm("Nhập file này sẽ thay toàn bộ số liệu đang có trên Cloudflare. Tiếp tục?"))return;
      const b=e.currentTarget;b.disabled=true;S.busy=true;
      try{const r=await importMigration(f,t=>{status.textContent=t;});
        S.migRes={...r,luc:new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})};
        S.month=null;S.year=null;S.cv.key="";S.cvStale=true;S.dm=null;S.ent=null;
        await loadRemote();render();toast("Đã chuyển dữ liệu sang Cloudflare.");}
      catch(err){status.textContent="❌ "+errMsg(err);}finally{S.busy=false;b.disabled=false;}}},"Nhập dữ liệu từ Supabase")),
    h("div",{class:"row",style:"margin-top:10px"},h("button",{class:"ghost",type:"button",onclick:async()=>{try{const d=await cfFetch("/admin/export");saveFile(`EasySupport_Cloudflare_sao_luu_${todayISO()}.json`,JSON.stringify(d),"application/json");}catch(err){toast(errMsg(err));}}},"⬇ Tải bản sao lưu toàn bộ (Cloudflare)")),
    status,result);
  return box;}
function backupPanel2(){const file=h("input",{type:"file",accept:".json","aria-label":"Chọn file sao lưu"});const ad=isAdmin();
  return h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Sao lưu và khôi phục"),h("span",{class:"small muted"},`${S.kpi.size} dòng KPI, ${S.nv.length} nhân viên`)),
    h("p",{class:"hint"},"Tải toàn bộ danh mục và số liệu KPI về một file .json để cất giữ. Nên làm mỗi tháng một lần."),autoBackupLine(),
    h("div",{class:"row",style:"margin-top:12px"},h("button",{class:"ghost",type:"button",onclick:()=>{
      const data={app:"easysupport-kpi",version:2,exportedAt:new Date().toISOString(),nhanvien:S.nv,dichvu:S.dv,phongban:S.pb,cong:S.cong,kpi:[...S.kpi.values()]};
      saveFile(`EasySupport_sao_luu_${todayISO()}.json`,JSON.stringify(data),"application/json");}},"Tải file sao lưu"),
      ad?h("span",{class:"spacer"}):null,ad?file:null,ad?h("button",{class:"btn",type:"button",onclick:async()=>{const f=file.files&&file.files[0];if(!f){toast("Chọn file sao lưu trước đã.");return;}
        let d;try{d=JSON.parse(await f.text());}catch(e){toast("File không đúng định dạng.");return;}
        if(!d||d.version!==2||!Array.isArray(d.kpi)){toast("File không phải bản sao lưu KPI tháng.");return;}
        try{for(const k of ["phongban","dichvu","nhanvien","cong"])if(d[k]!=null)await saveCfg2(k,d[k]);
          const rows=d.kpi.filter(r=>r&&r.thang&&r.ma).map(({by,at,...r})=>r);for(let i=0;i<rows.length;i+=300)await saveKpiRows(rows.slice(i,i+300),[]);
          toast(`Đã khôi phục ${rows.length} dòng KPI.`);S.dm=null;S.ent=null;render();}catch(e){toast(errMsg(e));}}},"Khôi phục từ file"):null));}
/* dòng "Sao lưu tự động gần nhất" (GitHub Actions ghi dấu vào kpi_config) */
function autoBackupLine(){
  const el=h("p",{class:"small auto-bk"},"🤖 Đang kiểm tra sao lưu tự động…");
  if(!USE_SB||USE_CF){el.textContent="";return el;}
  sbFetch("/rest/v1/kpi_config?select=value,updated_at&key=eq.sao_luu_tu_dong").then(r=>{const v=r&&r[0]&&r[0].value;
    if(!v){el.textContent="🤖 Chưa bật sao lưu tự động hằng tuần. Xem hướng dẫn trong file sao-luu/HUONG_DAN_SAO_LUU.md (khoảng 10 phút).";el.className="small auto-bk warn";return;}
    const t=new Date(v.luc),days=(Date.now()-t)/864e5;
    const when=t.toLocaleString("vi-VN",{weekday:"long",hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"});
    el.textContent=`🤖 Sao lưu tự động gần nhất: ${when}, gồm ${v.kpi} dòng KPI, ${v.nhan_vien} nhân viên, ${v.cong_viec} công việc.`+(days>9?" ⚠️ Đã quá 9 ngày chưa có bản mới, hãy kiểm tra tab Actions của kho sao lưu trên GitHub.":"");
    el.className="small auto-bk "+(days>9?"warn":"ok");})
  .catch(()=>{el.textContent="";});
  return el;}
function viewMore(){
  const items=[["daotao","Đào tạo","grad","Tài liệu, câu hỏi ôn tập theo bộ phận"],["thongke","Báo cáo thống kê","stats","Tổng hợp kỳ, hồ sơ nhân viên, phòng ban, nhân sự"],["phongban","Theo phòng ban","building","KPI trung bình, so sánh nhân viên"],["dichvu","Theo dịch vụ","layers","KPI từng dịch vụ theo tháng, năm"],
    ["danhmuc","Danh mục","list","Nhân viên, dịch vụ, phòng ban, công việc"],["caidat","Cài đặt","sliders","Tài khoản của tôi, sao lưu"]];
  if(S.authMode&&isAdmin())items.push(["taikhoan","Tài khoản","users","Duyệt và phân quyền"+(S.me&&+S.me.pending?` (${S.me.pending} chờ duyệt)`:"")]);
  else if(S.authMode&&isMgr())items.push(["taikhoan","Tài khoản","users","Chọn phòng ban phụ trách của bạn"]);
  items.push(["huongdan","Hướng dẫn sử dụng","book","Cách dùng từng chức năng, câu hỏi thường gặp"]);
  return h("div",{class:"stack"},
    S.authMode&&S.me?h("div",{class:"panel row"},avatar(S.me.ho_ten||S.me.email),h("div",{style:"min-width:0"},h("strong",{},S.me.ho_ten||S.me.email),h("div",{class:"small muted"},S.me.email+", "+meRoleText())),
      h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:logout},icon("logout"),"Đăng xuất")):null,
    h("div",{class:"more-grid"},items.map(([k,l,ic,d])=>h("button",{type:"button",class:"panel more-item",onclick:()=>go(k)},icon(ic),h("div",{},h("strong",{},l),h("div",{class:"small muted"},d)),h("span",{class:"spacer"}),h("span",{class:"faint"},"›")))),
    h("div",{class:"panel small muted sync-slot"}));}

/* =====================================================================
   KHUNG: menu, hiển thị
   ===================================================================== */
function icon(n){const s=h("span",{class:"ic","aria-hidden":"true"});s.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||""}</svg>`;return s;}
function seg(options,value,onPick,label){return h("div",{class:"seg",role:"group","aria-label":label},options.map(([k,l])=>h("button",{type:"button","aria-pressed":String(k===value),onclick:()=>onPick(k)},l)));}
function renderNav(){
  const nP=S.authMode&&(isAdmin()||isMgr())&&S.me?+S.me.pending||0:0;
  const cta=document.getElementById("cta");if(cta)cta.hidden=staffMode();
  const badge=k=>k==="taikhoan"&&nP?h("span",{class:"badge","aria-label":nP+" người chờ duyệt"},String(nP)):null;
  const ub=document.getElementById("user-box");
  if(ub)ub.replaceChildren(...(S.authMode&&S.me?[avatar(S.me.ho_ten||S.me.email),h("div",{style:"min-width:0"},h("div",{class:"u-n"},S.me.ho_ten||S.me.email),h("div",{class:"u-r"},meRoleText())),
    h("button",{class:"u-out",type:"button",title:"Đăng xuất","aria-label":"Đăng xuất",onclick:logout},icon("logout"))]:[]));
  document.getElementById("nav").replaceChildren(...VIEWS.filter(v=>staffMode()?STAFF_VIEWS.includes(v[0]):(v[0]!=="them"&&v[0]!=="toi"&&v[0]!=="cvtoi"&&(v[0]!=="taikhoan"||(S.authMode&&(isAdmin()||isMgr()))))).map(([k,l,ic])=>
    h("button",{type:"button",class:"nv","aria-current":S.view===k?"page":null,onclick:()=>go(k)},icon(ic),h("span",{class:"lb"},l),badge(k))));
  const tb=document.getElementById("tabbar");
  if(tb)tb.replaceChildren(...(staffMode()?STAFF_TABS:TABS).map(([k,l,ic])=>h("button",{type:"button",class:"tb"+(k==="nhap"?" tb-main":""),
    "aria-current":(S.view===k||(k==="them"&&["danhmuc","caidat","taikhoan","them","phongban","dichvu","huongdan","thongke","daotao"].includes(S.view)))?"page":null,onclick:()=>go(k)},icon(ic),h("span",{class:"lb"},l),badge(k))));
  const t=document.getElementById("page-title");if(t)t.textContent=TITLES[S.view]||"";
  const e=document.getElementById("eyebrow");if(e)e.textContent=longDate(todayISO());
  document.title=(TITLES[S.view]?TITLES[S.view]+" – ":"")+"EasySupport – Đội Hỗ trợ & CSKH";}
function go(v){if(S.view==="danhmuc"&&v!=="danhmuc"&&dmDirty())toast("Danh mục còn thay đổi chưa lưu. Quay lại Danh mục để bấm Lưu.");
  if(v==="danhmuc"&&S.dm&&!dmDirty())S.dm=null;
  if(v==="daotao"&&S.dt&&!S.dt.loading&&(!S.dt.at||Date.now()-S.dt.at>60000||(S.dt.data&&!S.dt.data.bp))){S.dt=null;S.dtEx=null;S.dtRep=null;}   // dữ liệu đào tạo cũ hơn 1 phút: tải lại
  S.view=v;render();window.scrollTo(0,0);
  if(v==="danhmuc"&&S.mode==="remote")refreshRemote(true);}
function render(){
  if(staffMode()&&!STAFF_VIEWS.includes(S.view))S.view="toi";
  setTimeout(()=>{const on=S.authMode&&S.me&&!S.gate&&writable();
    if(on&&(!staffMode()||S.bellStaffOn)){bellBtn();bellBadge();if(S._bellVer!==S.version){S._bellVer=S.version;bellSoon();}}
    else{const b=document.querySelector(".bell-btn");if(b)b.remove();if(on&&staffMode()&&S._bellVer!==S.version){S._bellVer=S.version;bellSoon();}}},0);
  closeCal();
  document.body.classList.toggle("gated",!!S.gate);
  if(S.gate){destroyCharts();document.getElementById("main").replaceChildren(viewGate());
    const f=document.querySelector(".auth-card input:not([type=hidden])");if(f&&!f.value)setTimeout(()=>f.focus(),30);return;}
  renderNav();destroyCharts();S.after=[];
  const wrap=h("div",{class:"stack"});const b=statusBanner();if(b)wrap.append(b);
  if(S.status==="ready"&&S.authMode!==undefined){const gr=greetEl();if(gr)wrap.append(gr);const bd=bdayEl();if(bd)wrap.append(bd);}
  if(S.status==="ready"){const fn={tonghop:viewTongHop,phongban:viewPhongBan,dichvu:viewDichVu,nhap:viewNhap,congviec:viewCongViec,baocaocv:viewBaoCaoCV,thongke:viewThongKe,danhmuc:viewDanhMuc,caidat:viewSettings,taikhoan:viewAccounts,huongdan:viewHuongDan,daotao:viewDaoTao,toi:viewToi,cvtoi:viewCvToi,them:viewMore}[S.view]||viewTongHop;wrap.append(fn());}
  document.getElementById("main").replaceChildren(wrap);chartDefaults();renderSync();
  S.after.forEach(f=>f());S.after=[];}
function softRender(){if(S.gate||S.view==="taikhoan"||S.cvModal)return;
  if(S.view==="danhmuc"&&S.dmCv&&S.dmCv.dirty)return;
  if(S.view==="danhmuc"&&S.dm&&Object.values(S.dm.dirty).some(Boolean))return;
  if(S.view==="nhap"&&((S.ent&&S.ent.dirty)||S.imp))return;
  if(S.view==="danhmuc")S.dm=null;if(S.view==="nhap")S.ent=null;render();}
function statusBanner(){
  if(S.needUpgrade)return h("div",{class:"banner"},"Cơ sở dữ liệu chưa được nâng cấp lên bản KPI tháng. Quản lý chạy file kpi_thang.sql trong Supabase → SQL Editor.");
  if(S.mode==="remote"&&S.status==="error")return h("div",{class:"banner"},"Không tải được dữ liệu ("+S.err+"). Kiểm tra mạng rồi tải lại trang.");
  if(S.mode!=="remote"&&S.status==="local")return h("div",{class:"banner"},"Chưa cấu hình kết nối Supabase (config.js).");
  if(S.status==="loading"||S.status==="starting")return h("p",{class:"muted"},"Đang tải dữ liệu…");
  return null;}
function emptyState(){return h("div",{class:"panel empty"},h("div",{class:"logo","aria-hidden":"true"}),h("h2",{},"Chưa có số liệu KPI"),
  h("p",{class:"muted"},"Nhập KPI tháng bằng tay, hoặc tải file Excel theo mẫu."),h("button",{class:"btn",type:"button",onclick:()=>go("nhap")},"Nhập KPI tháng"));}


/* =====================================================================
   TÀI KHOẢN (chỉ Admin): vai trò, gắn Mã NV, phòng ban phụ trách
   ===================================================================== */
function viewMyScope(){
  const d={pb:myPbId(),ma:myMa()};const out=h("div",{class:"stack"});if(myPbId())out.append(pendingPanel());
  const nvSel=h("select",{"aria-label":"Mã NV của bạn",onchange:e=>{d.ma=e.target.value;}});
  const fillNv=()=>{nvSel.replaceChildren(h("option",{value:""},"(chưa gắn)"),...S.nv.filter(n=>!d.pb||n.pb===d.pb||isMe(n.ma)).map(n=>h("option",{value:n.ma},`${n.ma}, ${n.ten}`)));nvSel.value=d.ma||"";};
  const pbSel=h("select",{"aria-label":"Phòng ban phụ trách",onchange:e=>{d.pb=e.target.value;fillNv();}},h("option",{value:""},"(chưa chọn)"),S.pb.map(p=>h("option",{value:p.id},p.ten)));pbSel.value=d.pb||"";fillNv();
  const save=h("button",{class:"btn",type:"button",onclick:async()=>{
    if(!d.pb){toast("Chọn phòng ban phụ trách trước đã.");return;}
    if(d.pb!==myPbId()&&myPbId()&&!confirm(`Đổi phòng phụ trách từ ${pbName(myPbId())} sang ${pbName(d.pb)}? Lần đổi này sẽ được ghi lại.`))return;
    save.disabled=true;save.textContent="Đang lưu…";
    try{await sbRpc("kpi_set_my_scope",{p_pb_id:d.pb,p_ma_nv:d.ma||""});S.entPb=undefined;S.cvPb=undefined;S.dmPb=undefined;S.ent=null;
      await enterApp();toast(`Đã chọn phụ trách ${pbName(d.pb)}.`);}
    catch(e){toast(errMsg(e));save.disabled=false;save.textContent="Lưu";}}},"Lưu");
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Phạm vi quản lý của bạn"),h("span",{class:"chip ok"},meRoleText())),
    h("p",{class:"hint"},"Chọn phòng ban bạn phụ trách. Bạn sẽ sửa được KPI, mục tiêu, thông tin nhân viên và công việc của phòng này; các phòng khác chỉ xem."),
    h("div",{class:"row",style:"margin-top:12px;gap:16px;align-items:flex-end"},h("label",{class:"field"},"Phòng ban phụ trách",pbSel),h("label",{class:"field"},"Bạn là nhân viên nào (Mã NV)",nvSel),save),
    h("p",{class:"small muted",style:"margin-top:12px"},"🛡️ Mỗi lần đổi phòng phụ trách hoặc Mã NV đều được ghi lại, Admin xem được lịch sử. Muốn đổi vai trò hay cấp quyền cho người khác, liên hệ Admin.")));
  return out;}
function memberLogPanel(){
  if(!S.memLog&&!S.memLogLoading){S.memLogLoading=true;sbRpc("kpi_member_log",{p_limit:60}).then(l=>{S.memLog=l||[];}).catch(e=>{S.memLog=[];S.memLogErr=errMsg(e);})
    .finally(()=>{S.memLogLoading=false;if(S.view==="taikhoan")render();});}
  const F={vai_tro:"Vai trò",pb_id:"Phòng phụ trách",ma_nv:"Mã NV"};
  const val=(f,v)=>v==null||v===""?"(trống)":f==="vai_tro"?roleLabel(v):f==="pb_id"?(pbName(v)||v):v;
  return h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"🛡️ Nhật ký đổi quyền"),h("span",{class:"small muted"},"60 lần gần nhất")),
    S.memLogErr?h("p",{class:"small muted"},S.memLogErr):!S.memLog?h("p",{class:"muted"},"Đang tải…"):!S.memLog.length?h("p",{class:"muted"},"Chưa có thay đổi nào."):
    h("div",{class:"scroll"},h("table",{class:"grid dm-tbl"},h("thead",{},h("tr",{},h("th",{class:"l"},"Thời gian"),h("th",{class:"l"},"Người đổi"),h("th",{class:"l"},"Tài khoản"),h("th",{class:"l"},"Thay đổi"))),
      h("tbody",{},S.memLog.map(x=>{const t=new Date(x.luc);const self=(x.boi||"")&&S.members&&S.members.some(m=>m.email===x.email&&(m.ho_ten||m.email)===x.boi);
        return h("tr",{},h("td",{class:"l small"},t.toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"})),
          h("td",{class:"l"},x.boi,self?h("span",{class:"tag"},"tự đổi"):null),h("td",{class:"l small muted"},x.email),
          h("td",{class:"l"},h("strong",{},F[x.truong]||x.truong),": ",val(x.truong,x.cu)," → ",h("strong",{},val(x.truong,x.moi))));})))));}
function viewAccounts(){
  if(S.authMode&&isMgr())return viewMyScope();
  if(!S.authMode||!isAdmin())return h("p",{class:"banner"},"Chỉ Admin mới xem được mục này.");
  if(!S.members&&!S.membersLoading){S.membersLoading=true;S.membersErr="";
    sbRpc("kpi_list_members",{}).then(l=>{S.members=(l||[]).map(m=>({...m,_d:{vai_tro:m.vai_tro,ho_ten:m.ho_ten||"",ma_nv:m.ma_nv||"",pb_id:m.pb_id||""}}));})
      .catch(e=>{S.membersErr=errMsg(e);}).finally(()=>{S.membersLoading=false;if(S.view==="taikhoan"&&!S.gate)render();});}
  const out=h("div",{class:"stack"});
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Phân quyền")),
    h("div",{class:"scroll"},h("table",{class:"grid perm-tbl"},
      h("colgroup",{},h("col",{class:"pc-viec"}),h("col",{}),h("col",{}),h("col",{})),
      h("thead",{},h("tr",{},h("th",{class:"l"},"Việc"),h("th",{class:"c"},"👑 Admin"),h("th",{class:"c"},"🧭 Quản lý"),h("th",{class:"c"},"👤 Nhân viên"))),
      h("tbody",{},[["Xem báo cáo KPI, công việc, thống kê","all","all","me|chỉ KPI của mình và công việc phòng mình"],
        ["Nhập, sửa KPI tháng","all","pb","-"],
        ["Duyệt người đăng ký","all","pb","-"],
        ["Đào tạo: tài liệu, câu hỏi","all","pb|duyệt tài liệu của bộ phận mình","-|trừ người được giao phụ trách đào tạo"],
        ["Sửa mục tiêu KPI","all","pb","-"],
        ["Thêm, sửa nhân viên","all","pb","-"],
        ["Xác nhận số liệu tháng","all","pb","-"],
        ["Xóa KPI cả tháng","all","pb","-"],
        ["Chốt sổ và mở lại tháng","yes","-","-"],
        ["Lập kế hoạch, giao việc, đánh giá công việc","all","pb","-"],
        ["Cập nhật tiến độ, kết quả công việc","yes","-","-"],
        ["Đăng thông báo chung","yes","-","-"],
        ["Tài khoản, danh mục, cấu hình","yes","pb|chỉ chọn phòng phụ trách của mình","-"]]
        .map(r=>h("tr",{},h("td",{class:"l perm-viec"},r[0]),r.slice(1).map(v=>{const [k,note]=v.split("|");
          const lab={all:"Toàn đội",pb:"Phòng mình",me:"Của mình",yes:"Có","-":"–"}[k];
          return h("td",{class:"c"},h("span",{class:"perm-v "+({"-":"no"}[k]||k)},lab),note?h("div",{class:"perm-note"},note):null);})))))),
    h("p",{class:"hint",style:"margin-top:10px"},"Mỗi tài khoản cần gắn đúng Mã NV. Quản lý tự chọn được phòng phụ trách của mình (mục Tài khoản), Admin cũng có thể chọn giúp ở bảng dưới. Mọi lần đổi đều ghi vào Nhật ký đổi quyền cuối trang. Người mới đăng ký hiện ở dòng màu vàng.")));
  if(S.membersErr)out.append(h("p",{class:"banner"},S.membersErr));
  {const pp=pendingPanel();if(pp&&(!S.pend||S.pend.length||S.pendErr||(S.rej&&S.rej.length)))out.append(pp);}
  if(!S.members){out.append(h("p",{class:"muted"},"Đang tải danh sách…"));return out;}
  const used=new Map(S.members.filter(m=>m.ma_nv).map(m=>[fold(m.ma_nv),m.id]));
  const nvOpts=()=>[h("option",{value:""},"(chưa gắn)"),...S.nv.map(n=>h("option",{value:n.ma},`${n.ma}, ${n.ten}`))];
  const tb=h("tbody",{});
  S.members.forEach(m=>{const d=m._d;
    const save=h("button",{class:"btn",type:"button",disabled:true,onclick:async()=>{
      const patch={};for(const k of ["vai_tro","ho_ten","ma_nv","pb_id"])if((d[k]||"")!==((m[k]??"")||""))patch[k]=d[k];
      if(patch.ma_nv&&used.has(fold(patch.ma_nv))&&used.get(fold(patch.ma_nv))!==m.id){toast(`Mã NV ${patch.ma_nv} đã gắn cho tài khoản khác.`);return;}
      save.disabled=true;save.textContent="Đang lưu…";
      try{await sbRpc("kpi_set_member2",{p_user:m.id,p_patch:patch});toast(`Đã lưu ${d.ho_ten||m.email}.`);S.members=null;S.memLog=null;S.pend=null;
        if(m.la_toi){await enterApp();return;}refreshRemote(true).then(()=>renderNav());render();}
      catch(e){toast(errMsg(e));save.disabled=false;save.textContent="Lưu";}}},"Lưu");
    const upd=()=>{save.disabled=["vai_tro","ho_ten","ma_nv","pb_id"].every(k=>(d[k]||"")===((m[k]??"")||""));pbSel.disabled=d.vai_tro!=="quan_ly";};
    const role=h("select",{"aria-label":"Vai trò","class":"acc-role",onchange:e=>{d.vai_tro=e.target.value;upd();}},ROLES.map(([k,l])=>h("option",{value:k},l)));role.value=d.vai_tro;
    const nvSel=h("select",{"aria-label":"Mã NV",class:"acc-nv",onchange:e=>{d.ma_nv=e.target.value;upd();}},nvOpts());nvSel.value=d.ma_nv;
    const pbSel=h("select",{"aria-label":"Phòng ban phụ trách",class:"acc-pb",onchange:e=>{d.pb_id=e.target.value;upd();}},h("option",{value:""},"(chọn phòng)"),S.pb.map(p=>h("option",{value:p.id},p.ten)));pbSel.value=d.pb_id;
    const nm=h("input",{type:"text",value:d.ho_ten,placeholder:"Tên hiển thị","aria-label":"Tên",oninput:e=>{d.ho_ten=e.target.value;upd();}});
    const sug=!d.ma_nv&&d.ho_ten?S.nv.find(n=>fold(n.ten)===fold(d.ho_ten)&&!used.has(fold(n.ma))):null;
    upd();
    tb.append(h("tr",{class:m.vai_tro==="cho_duyet"?"pending":""},
      h("td",{class:"l"},h("div",{class:"who"},avatar(m.ho_ten||m.email),h("div",{style:"min-width:0"},nm,h("div",{class:"small muted acc-mail"},m.email,m.la_toi?h("span",{class:"tag"},"bạn"):null)))),
      h("td",{},role),
      h("td",{},nvSel,sug?h("button",{class:"linkish sync",type:"button",onclick:()=>{d.ma_nv=sug.ma;nvSel.value=sug.ma;upd();}},`Gợi ý: ${sug.ma}`):null),
      h("td",{},pbSel,d.vai_tro==="quan_ly"&&!d.pb_id?h("div",{class:"small",style:"color:var(--warn)"},"Chưa chọn phòng: chỉ xem"):null),
      h("td",{},save)));});
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Tài khoản"),h("span",{class:"small muted"},`${S.members.length} tài khoản`)),
    h("div",{class:"scroll"},h("table",{class:"grid acc-tbl dm-tbl"},h("thead",{},h("tr",{},h("th",{class:"l"},"Tài khoản"),h("th",{class:"l"},"Vai trò"),h("th",{class:"l"},"Nhân viên (Mã NV)"),h("th",{class:"l"},"Phòng ban phụ trách"),h("th",{}))),tb))));
  out.append(memberLogPanel());
  return out;}

/* =====================================================================
   CÔNG VIỆC: dữ liệu, trạng thái, thống kê
   ===================================================================== */
S.cv={key:"",tasks:[],plans:new Map(),loading:false,err:""};
const CV_ST={xong:["Hoàn thành","ok"],dang:["Đang làm","info"],qua_han:["Quá hạn","bad"],chua:["Chưa bắt đầu","none"]};
const CV_LOAI={co_dinh:["Cố định","cd"],ke_hoach:["Kế hoạch","kh"],phat_sinh:["Phát sinh","ps"]};
function lastDayOf(th){const [y,m]=th.split("-").map(Number);return iso(y,m,new Date(Date.UTC(y,m,0)).getUTCDate());}
function cvStatus(t){if((+t.tien_do||0)>=100)return "xong";const due=t.han||lastDayOf(t.thang);if(due<todayISO())return "qua_han";return (+t.tien_do||0)>0?"dang":"chua";}
function cvOnTime(t){return cvStatus(t)==="xong"&&(!t.han||!t.hoan_thanh_luc||String(t.hoan_thanh_luc).slice(0,10)<=t.han);}
function cvAgg(ts){const a={tong:ts.length,co_dinh:0,ke_hoach:0,phat_sinh:0,xong:0,dang:0,qua_han:0,chua:0,tu:[],ql:[],kh:0,khXong:0,dungHan:0};
  for(const t of ts){a[t.loai]=(a[t.loai]||0)+1;a[cvStatus(t)]++;if(t.tu_danh_gia!=null)a.tu.push(+t.tu_danh_gia);if(t.ql_danh_gia!=null)a.ql.push(+t.ql_danh_gia);
    if(t.loai!=="phat_sinh"){a.kh++;if(cvStatus(t)==="xong")a.khXong++;}if(cvOnTime(t))a.dungHan++;}
  const avg=x=>x.length?x.reduce((s,v)=>s+v,0)/x.length:null;
  a.tuTB=avg(a.tu);a.qlTB=avg(a.ql);a.rate=a.tong?a.xong/a.tong:null;a.chuaHT=a.tong-a.xong;a.khRate=a.kh?a.khXong/a.kh:null;a.dhRate=a.xong?a.dungHan/a.xong:null;return a;}
const nhomName=id=>(S.cvNhom.find(g=>g.id===id)||{}).ten||"";
function cvNeedUpgrade(){return S.authMode&&(+S.schema||0)<6;}
function cvUpgradeBanner(){return h("div",{class:"banner"},"Cơ sở dữ liệu chưa có phân hệ Công việc. Admin chạy file nang_cap_admin_congviec.sql trong Supabase → SQL Editor rồi tải lại trang.");}
/* tải công việc theo khoảng tháng; trả về true khi dữ liệu đã sẵn sàng */
function cvReady(tu,den){const key=tu+"_"+den;
  if(S.cv.key===key&&!S.cvStale)return true;
  if(!S.cv.loading){S.cv.loading=true;
    sbRpc("cv_load",{p_tu:tu,p_den:den}).then(j=>{S.cv={key,tasks:j.tasks||[],plans:new Map((j.plans||[]).map(p=>[p.thang+"|"+fold(p.ma_nv),p])),loading:false,err:""};S.cvStale=false;})
      .catch(e=>{S.cv.loading=false;S.cv.err=errMsg(e);S.cv.key=key;S.cvStale=false;})
      .finally(()=>{if(["congviec","baocaocv","thongke","cvtoi"].includes(S.view)&&!S.cvModal)render();});}
  return S.cv.key===key&&!S.cvStale;}
function cvForce(){S.cvStale=true;}
function cvPct(x){return x==null?"—":fmt(x*100,0)+"%";}
function cvMonthBar(get,set){const v=get();const opts=new Set([thisMonth(),shiftMonth(thisMonth(),1),v]);for(let i=1;i<=12;i++)opts.add(shiftMonth(thisMonth(),-i));
  const sel=h("select",{"aria-label":"Chọn tháng",onchange:e=>set(e.target.value)},[...opts].sort().reverse().map(k=>h("option",{value:k},monthLabel(k))));sel.value=v;
  return h("div",{class:"mbar"},h("button",{class:"ghost icon",type:"button","aria-label":"Tháng trước",onclick:()=>set(shiftMonth(v,-1))},"‹"),sel,
    h("button",{class:"ghost icon",type:"button","aria-label":"Tháng sau",onclick:()=>set(shiftMonth(v,1))},"›"));}
function pbIdSelect(value,onPick,all="Tất cả phòng ban"){const s=h("select",{"aria-label":"Phòng ban",onchange:e=>onPick(e.target.value)},h("option",{value:""},all),S.pb.map(p=>h("option",{value:p.id},p.ten)));s.value=value||"";return s;}
function cvChip(st){const x=CV_ST[st];return h("span",{class:"chip "+x[1]},x[0]);}
function loaiTag(l){const x=CV_LOAI[l]||["?",""];return h("span",{class:"lt "+x[1]},x[0]);}
function pbar(p){return h("div",{class:"pbar",title:p+"%"},h("span",{style:`width:${Math.max(0,Math.min(100,p))}%`}),h("em",{},p+"%"));}

/* =====================================================================
   CÔNG VIỆC THÁNG (theo phòng ban)
   ===================================================================== */
function taskPb(t){const m=String(t.ma_nv||"");return m.startsWith("PB:")?m.slice(3):nvPbId(m);}
function canPlanPb(pb){if(!S.authMode)return isAdmin();return isAdmin()||(isMgr()&&!!myPbId()&&myPbId()===pb);}
const planKey=(th,pb)=>th+"|"+fold("PB:"+pb);
function viewCongViec(){
  const out=h("div",{class:"stack"});
  if(cvNeedUpgrade()){out.append(cvUpgradeBanner());return out;}
  const th=S.cvMonth||(S.cvMonth=thisMonth());
  if(!S.cvPbSel||!S.pb.some(p=>p.id===S.cvPbSel))S.cvPbSel=(isMgr()&&myPbId())||(isStaff()&&nvPbId(myMa()))||(S.pb[0]||{}).id||"";
  out.append(h("div",{class:"row"},cvMonthBar(()=>S.cvMonth,v=>{S.cvMonth=v;render();}),h("span",{class:"spacer"}),
    isAdmin()&&S.cvMau.length?h("button",{class:"ghost",type:"button",title:"Tạo các việc cố định trong Danh mục cho mọi phòng ban",onclick:async e=>{e.currentTarget.disabled=true;
      try{const n=await sbRpc("cv_generate",{p_thang:th,p_pb:null});toast(n?`Đã tạo ${n} việc cố định cho ${monthLabel(th).toLowerCase()}.`:"Các phòng đã có đủ việc cố định.");cvForce();render();}
      catch(err){toast(errMsg(err));e.currentTarget.disabled=false;}}},"⚙ Tạo việc cố định cho mọi phòng"):null));
  if(!cvReady(th,th)){out.append(h("p",{class:"muted"},S.cv.err||"Đang tải công việc…"));return out;}
  if(S.cv.err)out.append(h("p",{class:"banner"},S.cv.err));
  if(!S.pb.length){out.append(h("div",{class:"panel empty"},h("p",{class:"muted"},"Chưa có phòng ban. Admin khai báo trong Danh mục → Phòng ban.")));return out;}
  const tasksOf=pb=>S.cv.tasks.filter(t=>t.thang===th&&taskPb(t)===pb);
  const list=h("div",{class:"cv-people"},S.pb.map(p=>{const a=cvAgg(tasksOf(p.id));const pl=S.cv.plans.get(planKey(th,p.id));const ns=S.nv.filter(n=>n.pb===p.id).length;
    return h("button",{type:"button",class:"cv-person"+(p.id===S.cvPbSel?" on":""),onclick:()=>{S.cvPbSel=p.id;render();}},
      h("span",{class:"pb-ic","aria-hidden":"true"},"🏢"),h("span",{class:"cp-who"},h("span",{class:"cp-name"},p.ten,canPlanPb(p.id)&&!isAdmin()?h("span",{class:"tag"},"phòng bạn"):null),
        h("span",{class:"cp-sub"},`${ns} người, ${a.xong}/${a.tong} việc xong`+(a.qua_han?`, ${a.qua_han} quá hạn`:""))),
      h("span",{class:"cp-r"},pl&&pl.chot?h("span",{title:"Đã chốt kế hoạch"},"🔒"):null,h("span",{class:"cp-rate"},a.tong?cvPct(a.rate):"–")));}));
  out.append(h("div",{class:"cv-layout"},h("div",{class:"panel cv-left"},h("div",{class:"panel-head"},h("h3",{},"Phòng ban"),h("span",{class:"small muted"},S.pb.length+" phòng")),list),
    cvBoardPb(th,S.cvPbSel,tasksOf(S.cvPbSel))));
  return out;}
function cvBoardPb(th,pb,ts){
  const p=pbById(pb)||{ten:pb};const pl=S.cv.plans.get(planKey(th,pb))||{};const mg=canPlanPb(pb),adm=isAdmin();const a=cvAgg(ts);
  const order={co_dinh:0,ke_hoach:1,phat_sinh:2};ts=[...ts].sort((x,y)=>(order[x.loai]-order[y.loai])||String(x.han||"9").localeCompare(String(y.han||"9"))||String(x.tao_luc).localeCompare(String(y.tao_luc)));
  const box=h("div",{class:"stack cv-right"});
  const act=async(fn,okMsg)=>{try{const r=await fn();if(okMsg)toast(typeof okMsg==="function"?okMsg(r):okMsg);cvForce();render();}catch(e){toast(errMsg(e));}};
  const members=S.nv.filter(n=>n.pb===pb);
  box.append(h("div",{class:"panel cv-head"},
    h("div",{class:"who"},h("span",{class:"pb-big","aria-hidden":"true"},"🏢"),h("div",{},h("div",{class:"cv-name"},p.ten),h("div",{class:"small muted"},staffMode()?"Công việc chung của phòng, do Admin và Quản lý cập nhật":`${members.length} nhân viên`+(members.filter(n=>n.cv==="Key"||n.cv==="Trưởng phòng").length?`, phụ trách: ${members.filter(n=>n.cv==="Key"||n.cv==="Trưởng phòng").map(n=>n.ten).slice(0,3).join(", ")}`:"")))),
    h("div",{class:"cv-plan"},pl.chot?h("span",{class:"chip ok"},`🔒 Đã chốt kế hoạch ${pl.chot_luc?fmtFull(String(pl.chot_luc).slice(0,10)):""}`):h("span",{class:"chip warn"},"Kế hoạch chưa chốt"),
      pl.chot_boi?h("span",{class:"small muted"},"bởi "+pl.chot_boi):null),
    h("div",{class:"cv-acts"},
      mg&&S.cvMau.length?h("button",{class:"ghost",type:"button",onclick:()=>act(()=>sbRpc("cv_generate",{p_thang:th,p_pb:pb}),n=>n?`Đã tạo ${n} việc cố định.`:"Việc cố định đã có đủ.")},"⚙ Việc cố định"):null,
      mg?h("button",{class:"ghost",type:"button",onclick:()=>act(()=>sbRpc("cv_set_plan",{p_thang:th,p_pb:pb,p_patch:{chot:!pl.chot}}),pl.chot?"Đã mở lại kế hoạch.":"Đã chốt kế hoạch. Việc thêm sau sẽ tính là phát sinh.")},pl.chot?"🔓 Mở lại kế hoạch":"🔒 Chốt kế hoạch"):null,
      mg?h("button",{class:"btn",type:"button",onclick:()=>openTask(null,{thang:th,pb})},pl.chot?"＋ Việc phát sinh":"＋ Thêm việc"):null)));
  box.append(h("div",{class:"cv-stats"},
    [["Tổng việc",a.tong,`${a.co_dinh} cố định, ${a.ke_hoach} kế hoạch, ${a.phat_sinh} phát sinh`],["Hoàn thành",a.xong,cvPct(a.rate)+" tổng số việc"],
     ["Đang làm",a.dang,""],["Quá hạn",a.qua_han,""],["Chưa bắt đầu",a.chua,""],["Đánh giá TB",a.qlTB==null?"—":fmt(a.qlTB,0)+"%",""]]
    .map(([l,v,s],i)=>h("div",{class:"cv-stat s"+i},h("div",{class:"lab"},l),h("div",{class:"val"},String(v)),s?h("div",{class:"sub"},s):null))));
  box.append(h("div",{class:"panel cv-cmp"},h("strong",{},"📋 Kế hoạch so với thực tế: "),
    a.kh?`Kế hoạch ${a.kh} việc, hoàn thành ${a.khXong} (${cvPct(a.khRate)}). `:"Chưa có việc trong kế hoạch. ",
    a.phat_sinh?`Phát sinh ${a.phat_sinh} việc, hoàn thành ${ts.filter(t=>t.loai==="phat_sinh"&&cvStatus(t)==="xong").length}. `:"Không có việc phát sinh. ",
    a.xong?`Đúng hạn ${a.dungHan}/${a.xong} việc đã xong.`:""));
  const rows=ts.map(t=>{const st=cvStatus(t);const g=t.ke_hoach_goc;const hanDoi=g&&(g.han||null)!==(t.han||null);
    return h("tr",{class:"cv-row st-"+st,tabindex:"0",onclick:()=>openTask(t),onkeydown:e=>{if(e.key==="Enter")openTask(t);}},
      h("td",{},loaiTag(t.loai)),
      h("td",{class:"l"},h("div",{class:"cv-t"},t.ten),h("div",{class:"cv-meta"},nhomName(t.nhom)?h("span",{class:"tag"},nhomName(t.nhom)):null,t.ket_qua_mong_muon?h("span",{class:"small muted"},"🎯 "+t.ket_qua_mong_muon):null,
        t.ket_qua?h("span",{class:"small",style:"color:var(--ok)"},"✔ "+t.ket_qua):null)),
      h("td",{},t.han?fmtFull(t.han).slice(0,5):"—",hanDoi?h("div",{class:"small",style:"color:var(--warn)"},"gốc "+(g.han?fmtFull(g.han).slice(0,5):"—")):null),
      h("td",{style:"min-width:120px"},pbar(+t.tien_do||0)),h("td",{class:"c"},cvChip(st)),
      h("td",{},t.ql_danh_gia==null?"—":h("strong",{},t.ql_danh_gia+"%")),h("td",{class:"c"},h("span",{class:"faint"},"✎")));});
  box.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},`Công việc của phòng, ${monthLabel(th).toLowerCase()}`),h("span",{class:"small muted"},adm?"Bấm vào một việc để cập nhật tiến độ, kết quả":"Bấm vào một việc để xem chi tiết")),
    rows.length?h("div",{class:"scroll"},h("table",{class:"grid cv-tbl"},h("thead",{},h("tr",{},h("th",{},"Loại"),h("th",{class:"l"},"Công việc"),h("th",{},"Hạn"),h("th",{},"Tiến độ"),h("th",{class:"c"},"Trạng thái"),h("th",{},"Đánh giá"),h("th",{}))),h("tbody",{},rows)))
    :h("div",{class:"empty"},h("p",{class:"muted"},mg?"Chưa có việc nào. Bấm “⚙ Việc cố định” hoặc “＋ Thêm việc” để lập kế hoạch tháng của phòng.":"Phòng chưa có việc nào trong tháng này.")),
    h("p",{class:"hint",style:"margin-top:10px"},"Tiến độ và kết quả do Admin cập nhật. Admin và Quản lý của phòng lập kế hoạch và chấm đánh giá.")));
  const nx=h("textarea",{placeholder:mg?"Nhận xét chung về kết quả tháng của phòng…":"Chưa có nhận xét",disabled:!mg,"aria-label":"Nhận xét tháng",style:"min-height:80px"});nx.value=pl.nhan_xet||"";
  const dg=h("input",{type:"number",min:"0",max:"100",step:"1",disabled:!mg,"aria-label":"Đánh giá chung",style:"width:110px",value:pl.danh_gia==null?"":String(pl.danh_gia)});
  box.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"💬 Nhận xét và đánh giá tháng của phòng"),pl.danh_gia_boi?h("span",{class:"small muted"},`${pl.danh_gia_boi}, ${pl.danh_gia_luc?fmtFull(String(pl.danh_gia_luc).slice(0,10)):""}`):null),
    nx,h("div",{class:"row",style:"margin-top:10px"},h("label",{class:"field"},"Đánh giá chung (%)",dg),h("span",{class:"spacer"}),
      mg?h("button",{class:"btn",type:"button",onclick:()=>{const v=dg.value.trim();if(v!==""&&(+v<0||+v>100)){toast("Đánh giá từ 0 đến 100%.");return;}
        act(()=>sbRpc("cv_set_plan",{p_thang:th,p_pb:pb,p_patch:{nhan_xet:nx.value,danh_gia:v===""?null:+v}}),"Đã lưu nhận xét tháng.");}},"Lưu nhận xét"):null)));
  return box;}

/* ---------- khung sửa một việc của phòng ---------- */
function openTask(t,base){
  const isNew=!t;const pb=t?taskPb(t):base.pb;
  t=t||{thang:base.thang,ten:"",nhom:"",loai:"",mo_ta:"",bat_dau:null,han:null,gio_du_kien:null,ket_qua_mong_muon:"",tien_do:0,ket_qua:"",ql_danh_gia:null,ql_nhan_xet:""};
  const planOk=canPlanPb(pb),doOk=isAdmin(),evalOk=canPlanPb(pb);
  const d={...t};const bad={};
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)close();}});
  const close=()=>{back.remove();S.cvModal=false;document.removeEventListener("keydown",esc,true);};
  const esc=e=>{if(e.key==="Escape"&&!document.querySelector(".cal-pop")){e.preventDefault();close();}};
  const fld=(lab,el,wide)=>h("label",{class:"field"+(wide?" wide":"")},lab,el);
  const txt=(k,ok,ph,area)=>{const el=h(area?"textarea":"input",{type:area?undefined:"text",disabled:!ok,placeholder:ph||"",oninput:e=>{d[k]=e.target.value;}});el.value=d[k]||"";return el;};
  const numIn=(k,ok,max)=>h("input",{type:"number",min:"0",max:String(max||100),step:"1",disabled:!ok,value:d[k]==null?"":String(d[k]),oninput:e=>{const v=e.target.value.trim();d[k]=v===""?null:+v;}});
  const nhom=h("select",{disabled:!planOk,onchange:e=>{d.nhom=e.target.value;}},h("option",{value:""},"(chọn nhóm)"),S.cvNhom.map(g=>h("option",{value:g.id},g.ten)));nhom.value=d.nhom||"";
  const range=h("input",{type:"range",min:"0",max:"100",step:"5",disabled:!doOk,value:String(+d.tien_do||0)});
  const rnum=h("input",{type:"number",min:"0",max:"100",step:"1",disabled:!doOk,value:String(+d.tien_do||0),style:"width:84px"});
  range.addEventListener("input",()=>{d.tien_do=+range.value;rnum.value=range.value;});
  rnum.addEventListener("input",()=>{const v=Math.max(0,Math.min(100,+rnum.value||0));d.tien_do=v;range.value=String(v);});
  const g=t.ke_hoach_goc;
  const card=h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":isNew?"Thêm công việc":"Công việc"},
    h("div",{class:"cvm-head"},h("div",{},h("div",{class:"small muted"},"🏢 "+pbName(pb),", ",monthLabel(t.thang)),h("h3",{},isNew?"Thêm công việc cho phòng":t.ten),
      !isNew?h("div",{class:"row",style:"gap:6px;margin-top:4px"},loaiTag(t.loai),cvChip(cvStatus(t))):null),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>close()},"×")),
    h("div",{class:"cvm-body"},
      h("h4",{},"📝 Kế hoạch"),
      h("div",{class:"cvm-grid"},fld("Tên công việc *",txt("ten",planOk,"Ví dụ: Báo cáo tình hình hỗ trợ tuần"),true),fld("Nhóm công việc",nhom),
        fld("Bắt đầu",dateBox(d.bat_dau,v=>{if(v===undefined){bad.bat_dau=1;return;}delete bad.bat_dau;d.bat_dau=v;},"Ngày bắt đầu",!planOk)),
        fld("Hạn hoàn thành",dateBox(d.han,v=>{if(v===undefined){bad.han=1;return;}delete bad.han;d.han=v;},"Hạn hoàn thành",!planOk)),
        fld("Giờ dự kiến",numIn("gio_du_kien",planOk,999)),
        fld("Kết quả mong muốn",txt("ket_qua_mong_muon",planOk,"Kết quả cần đạt được",true),true),fld("Mô tả",txt("mo_ta",planOk,"",true),true)),
      g?h("div",{class:"cvm-goc"},h("strong",{},"Kế hoạch gốc lúc chốt: "),`${g.ten||""}`,g.han?`, hạn ${fmtFull(g.han)}`:"",g.ket_qua_mong_muon?`, mong muốn: ${g.ket_qua_mong_muon}`:""):null,
      h("h4",{},"⚙ Thực hiện ",h("span",{class:"small muted",style:"font-weight:400"},"(Admin cập nhật)")),
      h("div",{class:"cvm-grid"},fld("Tiến độ (%)",h("div",{class:"row",style:"gap:10px;flex-wrap:nowrap"},range,rnum),true),
        fld("Kết quả thực hiện",txt("ket_qua",doOk,doOk?"Đã làm được gì, số liệu, đường link…":"Chưa có kết quả",true),true)),
      h("h4",{},"⭐ Đánh giá ",h("span",{class:"small muted",style:"font-weight:400"},"(Admin, Quản lý phòng)")),
      h("div",{class:"cvm-grid"},fld("Đánh giá (%)",numIn("ql_danh_gia",evalOk)),fld("Nhận xét",txt("ql_nhan_xet",evalOk,evalOk?"Nhận xét về kết quả":"Chưa có nhận xét",true),true),
        t.ql_boi?h("div",{class:"small muted wide"},`Đánh giá bởi ${t.ql_boi}${t.ql_luc?", "+fmtFull(String(t.ql_luc).slice(0,10)):""}`):null)),
    h("div",{class:"cvm-foot"},
      !isNew&&planOk?h("button",{class:"ghost danger",type:"button",onclick:async()=>{if(!confirm("Xóa công việc này?"))return;
        try{await sbRpc("cv_delete_task",{p_id:t.id});S.cv.tasks=S.cv.tasks.filter(x=>x.id!==t.id);close();toast("Đã xóa công việc.");render();}catch(err){toast(errMsg(err));}}},"Xóa"):null,
      h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>close()},planOk||doOk?"Hủy":"Đóng"),
      planOk||doOk||evalOk?h("button",{class:"btn",type:"button",onclick:async e=>{
        if(Object.keys(bad).length){toast("Ngày nhập sai, sửa lại dạng dd/mm/yyyy.");return;}
        if(!(d.ten||"").trim()){toast("Nhập tên công việc.");return;}
        if(d.ql_danh_gia!=null&&(d.ql_danh_gia<0||d.ql_danh_gia>100)){toast("Đánh giá từ 0 đến 100%.");return;}
        const P=["ten","nhom","mo_ta","bat_dau","han","gio_du_kien","ket_qua_mong_muon"],DO=["tien_do","ket_qua"],EV=["ql_danh_gia","ql_nhan_xet"];
        const patch=isNew?{thang:t.thang,pb_id:pb,loai:"ke_hoach"}:{id:t.id};
        const diff=k=>isNew?(d[k]!=null&&d[k]!==""&&!(k==="tien_do"&&!d[k])):((d[k]??null)!==(t[k]??null));
        if(planOk)P.forEach(k=>{if(diff(k))patch[k]=d[k]??null;});
        if(doOk)DO.forEach(k=>{if(diff(k))patch[k]=d[k]??(k==="tien_do"?0:"");});
        if(evalOk)EV.forEach(k=>{if(diff(k))patch[k]=d[k]??(k==="ql_nhan_xet"?"":null);});
        if(!isNew&&Object.keys(patch).length===1){close();return;}
        const b=e.currentTarget;b.disabled=true;b.textContent="Đang lưu…";
        try{S.busy=true;const r=await sbRpc("cv_save_task",{p:patch});S.busy=false;
          const i=S.cv.tasks.findIndex(x=>x.id===r.id);if(i>=0)S.cv.tasks[i]=r;else S.cv.tasks.push(r);
          close();toast(isNew?(r.loai==="phat_sinh"?"Đã thêm việc phát sinh cho phòng.":"Đã thêm việc vào kế hoạch của phòng."):"Đã lưu công việc.");render();}
        catch(err){S.busy=false;toast(errMsg(err));b.disabled=false;b.textContent="Lưu";}}},"Lưu"):null));
  back.append(card);document.body.append(back);S.cvModal=true;document.addEventListener("keydown",esc,true);
  setTimeout(()=>{const f=card.querySelector("input:not([disabled]),textarea:not([disabled])");if(f)f.focus();},30);}

/* =====================================================================
   BÁO CÁO CÔNG VIỆC (theo phòng ban)
   ===================================================================== */
function viewBaoCaoCV(){
  const out=h("div",{class:"stack"});
  if(cvNeedUpgrade()){out.append(cvUpgradeBanner());return out;}
  const Y=S.rcY||(S.rcY=thisYear),M=S.rcM===undefined?(S.rcM=thisMonth().slice(5)):S.rcM;
  const ys=[...new Set([thisYear,thisYear-1,Y])].sort((a,b)=>b-a);
  const ySel=h("select",{"aria-label":"Năm",onchange:e=>{S.rcY=+e.target.value;render();}},ys.map(y=>h("option",{value:String(y)},"Năm "+y)));ySel.value=String(Y);
  const mSel=h("select",{"aria-label":"Tháng",onchange:e=>{S.rcM=e.target.value;render();}},h("option",{value:""},"Cả năm"),Array.from({length:12},(_,i)=>h("option",{value:pad(i+1)},"Tháng "+(i+1))));mSel.value=M;
  const gSel=h("select",{"aria-label":"Nhóm công việc",onchange:e=>{S.rcG=e.target.value;render();}},h("option",{value:""},"Tất cả nhóm việc"),S.cvNhom.map(g=>h("option",{value:g.id},g.ten)));gSel.value=S.rcG||"";
  out.append(h("div",{class:"row"},ySel,mSel,pbIdSelect(S.rcPb,v=>{S.rcPb=v;render();}),gSel,h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>exportCV()},"⬇ Tải Excel")));
  if(!cvReady(Y+"-01",Y+"-12")){out.append(h("p",{class:"muted"},S.cv.err||"Đang tải dữ liệu công việc…"));return out;}
  const F=cvFilter();const ts=F.ts;const A=cvAgg(ts);
  if(!ts.length){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"📭"),h("h2",{},"Chưa có công việc phù hợp bộ lọc"),h("p",{class:"muted"},"Lập kế hoạch ở mục Công việc tháng, hoặc đổi bộ lọc.")));return out;}
  out.append(h("div",{class:"tiles tiles-4"},
    tile("Tổng số công việc",String(A.tong),`${A.co_dinh} cố định, ${A.ke_hoach} kế hoạch, ${A.phat_sinh} phát sinh`,null),
    tile("Tỷ lệ hoàn thành",cvPct(A.rate),`${A.xong}/${A.tong} việc hoàn thành`,null,A.rate==null?null:A.rate*100),
    tile("Đang làm / Quá hạn / Chưa xong",`${A.dang} / ${A.qua_han} / ${A.chuaHT}`,`${A.chua} việc chưa bắt đầu`,null),
    tile("Đánh giá TB",A.qlTB==null?"—":fmt(A.qlTB,0)+"%",`Kế hoạch: xong ${A.khXong}/${A.kh} (${cvPct(A.khRate)}), đúng hạn ${cvPct(A.dhRate)}`,null)));
  const groups=S.pb.map(p=>({p,ts:ts.filter(t=>taskPb(t)===p.id)})).filter(x=>x.ts.length).map(x=>({...x,a:cvAgg(x.ts)}));
  groups.sort((x,y)=>(y.a.rate??-1)-(x.a.rate??-1)||y.a.tong-x.a.tong);
  const c1=h("div",{class:"chartbox",style:`height:${Math.max(220,groups.length*40+80)}px`},h("canvas",{"aria-label":"Trạng thái công việc theo phòng ban"}));
  const c2=h("div",{class:"chartbox",style:"height:300px"},h("canvas",{"aria-label":M?"Kế hoạch so với thực tế":"Theo tháng"}));
  out.append(h("div",{class:"two-col"},h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Trạng thái công việc theo phòng ban")),c1),
    h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},M?"Kế hoạch so với thực tế":"Số việc và tỷ lệ hoàn thành theo tháng")),c2)));
  const head=["Phòng ban","Tổng","Cố định","Kế hoạch","Phát sinh","Hoàn thành","Đang làm","Quá hạn","Chưa HT","Tỷ lệ HT","KH: xong/giao","Đúng hạn","Đánh giá TB"];
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Tổng hợp theo phòng ban"),h("span",{class:"small muted"},F.label)),
    h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},head.map((x,i)=>h("th",{class:i?"":"l"},x)))),
      h("tbody",{},groups.map(({p,a})=>h("tr",{},h("td",{class:"l"},h("strong",{},p.ten)),h("td",{},h("strong",{},String(a.tong))),h("td",{},String(a.co_dinh)),h("td",{},String(a.ke_hoach)),h("td",{},String(a.phat_sinh)),
        h("td",{},String(a.xong)),h("td",{},String(a.dang)),h("td",{class:a.qua_han?"tb bad":""},String(a.qua_han)),h("td",{},String(a.chuaHT)),
        h("td",{class:"tb "+(a.rate==null?"":a.rate>=.8?"ok":a.rate<.5?"bad":"")},cvPct(a.rate)),h("td",{},`${a.khXong}/${a.kh}`),h("td",{},cvPct(a.dhRate)),
        h("td",{},a.qlTB==null?"—":h("strong",{},fmt(a.qlTB,0)+"%")))),
        groups.length>1?h("tr",{class:"grp"},h("td",{class:"l"},h("strong",{},"Toàn đội")),h("td",{},h("strong",{},String(A.tong))),h("td",{},String(A.co_dinh)),h("td",{},String(A.ke_hoach)),h("td",{},String(A.phat_sinh)),
          h("td",{},String(A.xong)),h("td",{},String(A.dang)),h("td",{},String(A.qua_han)),h("td",{},String(A.chuaHT)),h("td",{},h("strong",{},cvPct(A.rate))),h("td",{},`${A.khXong}/${A.kh}`),h("td",{},cvPct(A.dhRate)),h("td",{},A.qlTB==null?"—":fmt(A.qlTB,0)+"%")):null)))));
  if(!M){const months=Array.from({length:12},(_,i)=>`${Y}-${pad(i+1)}`);
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},`So sánh tỷ lệ hoàn thành theo tháng, năm ${Y}`),h("span",{class:"small muted"},"Ô xanh ≥ 80%, đỏ < 50%")),
      h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},h("th",{class:"l"},"Phòng ban"),months.map(m=>h("th",{},"T"+(+m.slice(5)))),h("th",{},"Cả năm"))),
        h("tbody",{},groups.map(({p,ts:list,a})=>h("tr",{},h("td",{class:"l"},p.ten),months.map(m=>{const x=cvAgg(list.filter(t=>t.thang===m));
          return h("td",{class:"hc "+(x.rate==null?"":x.rate>=.8?"ok":x.rate<.5?"bad":""),title:x.tong?`${x.xong}/${x.tong} việc`:""},x.tong?cvPct(x.rate):"·");}),
          h("td",{class:"hc yr"},h("strong",{},cvPct(a.rate))))))))));}
  S.after.push(()=>{const ok=cv("--ok"),bad=cv("--bad"),info=cv("--brand"),none=cv("--faint");
    const ch1=mkChart(c1.querySelector("canvas"),{type:"bar",data:{labels:groups.map(x=>x.p.ten),datasets:[["Hoàn thành","xong",ok],["Đang làm","dang",info],["Quá hạn","qua_han",bad],["Chưa bắt đầu","chua",none]]
        .map(([l,k,c])=>({label:l,data:groups.map(x=>x.a[k]),backgroundColor:c,borderRadius:4,maxBarThickness:26}))},
      options:{indexAxis:"y",responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{stacked:true,beginAtZero:true,ticks:{precision:0}},y:{stacked:true,grid:{display:false}}}}});if(ch1)S.charts.push(ch1);
    let cfg;
    if(M)cfg={type:"bar",data:{labels:groups.map(x=>x.p.ten),datasets:[{label:"Việc trong kế hoạch",data:groups.map(x=>x.a.kh),backgroundColor:info,borderRadius:4},
        {label:"Kế hoạch đã xong",data:groups.map(x=>x.a.khXong),backgroundColor:ok,borderRadius:4},{label:"Phát sinh",data:groups.map(x=>x.a.phat_sinh),backgroundColor:"#F7A04B",borderRadius:4}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}}}}};
    else{const months=Array.from({length:12},(_,i)=>`${Y}-${pad(i+1)}`);const per=months.map(m=>cvAgg(ts.filter(t=>t.thang===m)));
      cfg={data:{labels:months.map(m=>"T"+(+m.slice(5))),datasets:[{type:"bar",label:"Số việc",data:per.map(a=>a.tong),backgroundColor:info,borderRadius:4,yAxisID:"y"},
        {type:"line",label:"Tỷ lệ hoàn thành (%)",data:per.map(a=>a.rate==null?null:Math.round(a.rate*100)),borderColor:ok,backgroundColor:ok,tension:.3,yAxisID:"y1",spanGaps:true}]},
        options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}},y1:{position:"right",min:0,max:100,grid:{display:false}}}}};}
    const ch2=mkChart(c2.querySelector("canvas"),cfg);if(ch2)S.charts.push(ch2);});
  return out;}
function cvFilter(){const Y=S.rcY,M=S.rcM;let ts=S.cv.tasks.filter(t=>t.thang.startsWith(Y+"-")&&(!M||t.thang===`${Y}-${M}`));
  if(S.rcPb)ts=ts.filter(t=>taskPb(t)===S.rcPb);if(S.rcG)ts=ts.filter(t=>t.nhom===S.rcG);
  const label=[M?`Tháng ${+M}/${Y}`:`Năm ${Y}`,S.rcPb?pbName(S.rcPb):"",S.rcG?nhomName(S.rcG):""].filter(Boolean).join(", ");return {ts,label};}
function exportCV(){if(!window.XLSX){toast("Không tải được thư viện Excel.");return;}
  const F=cvFilter();const ts=F.ts;if(!ts.length){toast("Không có dữ liệu để xuất.");return;}
  const r1x=x=>x==null?null:Math.round(x*10)/10;
  const sum=[["BÁO CÁO CÔNG VIỆC THEO PHÒNG BAN: "+F.label],[],["Phòng ban","Tổng","Cố định","Kế hoạch","Phát sinh","Hoàn thành","Đang làm","Quá hạn","Chưa hoàn thành","Tỷ lệ HT (%)","KH đã xong","KH được giao","Đúng hạn (%)","Đánh giá TB (%)"]];
  const groups=S.pb.map(p=>({p,ts:ts.filter(t=>taskPb(t)===p.id)})).filter(x=>x.ts.length);
  for(const {p,ts:list} of groups){const a=cvAgg(list);sum.push([p.ten,a.tong,a.co_dinh,a.ke_hoach,a.phat_sinh,a.xong,a.dang,a.qua_han,a.chuaHT,a.rate==null?null:r1x(a.rate*100),a.khXong,a.kh,a.dhRate==null?null:r1x(a.dhRate*100),r1x(a.qlTB)]);}
  const det=[["Tháng","Phòng ban","Loại","Nhóm","Công việc","Bắt đầu","Hạn","Hạn gốc","Kết quả mong muốn","Tiến độ (%)","Trạng thái","Kết quả thực hiện","Đánh giá (%)","Nhận xét","Hoàn thành lúc"]];
  ts.forEach(t=>det.push([t.thang,pbName(taskPb(t)),(CV_LOAI[t.loai]||[""])[0],nhomName(t.nhom),t.ten,t.bat_dau?fmtFull(t.bat_dau):"",t.han?fmtFull(t.han):"",
    t.ke_hoach_goc&&t.ke_hoach_goc.han?fmtFull(t.ke_hoach_goc.han):"",t.ket_qua_mong_muon,+t.tien_do||0,CV_ST[cvStatus(t)][0],t.ket_qua,t.ql_danh_gia,t.ql_nhan_xet,t.hoan_thanh_luc?fmtFull(String(t.hoan_thanh_luc).slice(0,10)):""]));
  const wb=XLSX.utils.book_new();const w1=XLSX.utils.aoa_to_sheet(sum);w1["!cols"]=[{wch:26},...Array(13).fill({wch:11})];
  const w2=XLSX.utils.aoa_to_sheet(det);w2["!cols"]=[{wch:9},{wch:22},{wch:10},{wch:16},{wch:36},{wch:11},{wch:11},{wch:11},{wch:30},{wch:10},{wch:13},{wch:36},{wch:10},{wch:30},{wch:13}];
  XLSX.utils.book_append_sheet(wb,w1,"Tong hop phong ban");XLSX.utils.book_append_sheet(wb,w2,"Chi tiet cong viec");
  if(!S.rcM){const Y=S.rcY,months=Array.from({length:12},(_,i)=>`${Y}-${pad(i+1)}`);const mm=[["Phòng ban",...months.map(m=>"T"+(+m.slice(5))),"Cả năm"]];
    for(const {p,ts:list} of groups)mm.push([p.ten,...months.map(m=>{const a=cvAgg(list.filter(t=>t.thang===m));return a.tong?r1x(a.rate*100):null;}),r1x(cvAgg(list).rate*100)]);
    const w3=XLSX.utils.aoa_to_sheet(mm);w3["!cols"]=[{wch:26},...Array(13).fill({wch:8})];XLSX.utils.book_append_sheet(wb,w3,"Theo thang (%)");}
  saveFile(`Bao_cao_cong_viec_${S.rcY}${S.rcM?"_"+S.rcM:""}.xlsx`,XLSX.write(wb,{bookType:"xlsx",type:"array"}),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");}

/* =====================================================================
   DANH MỤC CÔNG VIỆC: nhóm việc, việc cố định hằng tháng (Admin)
   ===================================================================== */
function viewCvCatalog(tab){
  const ro=!isAdmin();
  if(!S.dmCv)S.dmCv={nhom:S.cvNhom.map(x=>({...x})),mau:S.cvMau.map(x=>({...x,ap_pb:[...(x.ap_pb||[])],ap_nv:[...(x.ap_nv||[])]})),dirty:false};
  const C=S.dmCv;const mk=()=>{C.dirty=true;const b=document.getElementById("cvc-save");if(b)b.disabled=false;const s=document.getElementById("cvc-state");if(s){s.textContent="⚠ Có thay đổi chưa lưu, nhớ bấm Lưu";s.className="small unsaved";}};
  const out=h("div",{class:"stack"});
  if(cvNeedUpgrade()){out.append(cvUpgradeBanner());return out;}
  if(tab==="cvn"){
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Nhóm công việc"),ro?null:h("button",{class:"ghost",type:"button",onclick:()=>{C.nhom.push({id:uid2(),ten:""});mk();render();}},"＋ Thêm nhóm")),
      h("div",{class:"scroll"},h("table",{class:"grid dm-tbl"},h("thead",{},h("tr",{},h("th",{class:"l"},"Tên nhóm"),h("th",{class:"l"},"Số việc cố định"),h("th",{}))),
        h("tbody",{},C.nhom.map((g,i)=>h("tr",{},h("td",{},h("input",{type:"text",value:g.ten,disabled:ro,style:"min-width:260px;width:100%","aria-label":"Tên nhóm",oninput:e=>{g.ten=e.target.value;mk();}})),
          h("td",{class:"small muted"},C.mau.filter(m=>m.nhom===g.id).length+" việc"),
          h("td",{},ro?null:h("button",{class:"rm",type:"button","aria-label":"Xóa nhóm",onclick:()=>{C.nhom.splice(i,1);mk();render();}},"×"))))))),
      h("p",{class:"hint",style:"margin-top:10px"},"Ví dụ: Hỗ trợ khách hàng, Báo cáo, Đào tạo, Dự án, Hành chính. Nhóm dùng để lọc báo cáo công việc.")));}
  else{
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Việc cố định hằng tháng"),ro?null:h("button",{class:"ghost",type:"button",onclick:()=>{C.mau.push({id:uid2(),ten:"",nhom:"",han_ngay:null,kq:"",mo_ta:"",ap_pb:[],ap_nv:[],tat:false});mk();render();}},"＋ Thêm việc cố định")),
      h("p",{class:"hint"},"Đầu mỗi tháng, Admin hoặc Quản lý bấm “⚙ Việc cố định” ở mục Công việc tháng, web sẽ tạo các việc dưới đây cho đúng phòng ban. Không chọn phòng nào nghĩa là áp dụng cho tất cả các phòng."),
      h("div",{class:"cvm-list"},C.mau.map((m,i)=>{
        const ng=h("select",{disabled:ro,onchange:e=>{m.nhom=e.target.value;mk();}},h("option",{value:""},"(nhóm)"),C.nhom.map(g=>h("option",{value:g.id},g.ten||"(chưa đặt tên)")));ng.value=m.nhom||"";
        return h("div",{class:"cvm-item"+(m.tat?" off":"")},
          h("div",{class:"cvm-grid"},
            h("label",{class:"field wide"},"Tên công việc",h("input",{type:"text",value:m.ten,disabled:ro,oninput:e=>{m.ten=e.target.value;mk();}})),
            h("label",{class:"field"},"Nhóm",ng),
            h("label",{class:"field"},"Hạn: ngày trong tháng",h("input",{type:"number",min:"1",max:"31",value:m.han_ngay==null?"":String(m.han_ngay),disabled:ro,placeholder:"cuối tháng",oninput:e=>{const v=e.target.value.trim();m.han_ngay=v===""?null:Math.max(1,Math.min(31,+v));mk();}})),
            h("label",{class:"field wide"},"Kết quả mong muốn",h("input",{type:"text",value:m.kq||"",disabled:ro,oninput:e=>{m.kq=e.target.value;mk();}})),
            h("div",{class:"field wide"},"Áp dụng cho phòng ban",h("div",{class:"dv-chips"},S.pb.map(p=>{const on=m.ap_pb.includes(p.id);
              return h("button",{type:"button",class:"dv-chip"+(on?" on":""),disabled:ro,"aria-pressed":String(on),onclick:()=>{m.ap_pb=on?m.ap_pb.filter(x=>x!==p.id):[...m.ap_pb,p.id];mk();render();}},p.ten);}))),
            (m.ap_nv||[]).length?h("div",{class:"field wide small muted"},"Áp dụng thêm cho phòng của: "+m.ap_nv.join(", "),ro?null:h("button",{class:"linkish",type:"button",onclick:()=>{m.ap_nv=[];mk();render();}}," bỏ")):null),
          h("div",{class:"row",style:"margin-top:8px"},h("label",{class:"toggle"},h("input",{type:"checkbox",role:"switch",checked:!m.tat,disabled:ro,onchange:e=>{m.tat=!e.target.checked;mk();render();}}),m.tat?"Đang tạm dừng":"Đang dùng"),
            h("span",{class:"spacer"}),ro?null:h("button",{class:"ghost danger",type:"button",onclick:()=>{C.mau.splice(i,1);mk();render();}},"Xóa")));}),
        !C.mau.length?h("p",{class:"muted"},"Chưa có việc cố định nào."):null)));}
  if(!ro)out.append(h("div",{class:"savebar"},h("span",{id:"cvc-state",class:"small "+(C.dirty?"unsaved":"muted"),style:"flex:1"},C.dirty?"⚠ Có thay đổi chưa lưu, nhớ bấm Lưu":"Chưa có thay đổi"),
    h("button",{class:"ghost",type:"button",onclick:()=>{S.dmCv=null;render();}},"Hoàn tác"),
    h("button",{class:"btn",type:"button",id:"cvc-save",disabled:!C.dirty,onclick:async()=>{
      if(C.nhom.some(g=>!(g.ten||"").trim())){toast("Mỗi nhóm cần có tên.");return;}if(C.mau.some(m=>!(m.ten||"").trim())){toast("Mỗi việc cố định cần có tên.");return;}
      try{await saveCfg2("cv_nhom",C.nhom.map(g=>({id:g.id,ten:g.ten.trim()})));await saveCfg2("cv_mau",C.mau.map(m=>({...m,ten:m.ten.trim()})));S.dmCv=null;toast("Đã lưu danh mục công việc.");render();}
      catch(e){toast(errMsg(e));}}},"Lưu")));
  return out;}


/* =====================================================================
   HƯỚNG DẪN SỬ DỤNG (trong web)
   ===================================================================== */
const ALL=["admin","quan_ly","nhan_vien"],MGR=["admin","quan_ly"],ADM=["admin"];
const HELP=[
 {id:"batdau",ic:"🚀",t:"Bắt đầu sử dụng",r:ALL,b:[
  ["p","**EasySupport** là web báo cáo KPI tháng và quản lý công việc của **Đội Hỗ trợ & CSKH**. Địa chỉ: **easysupport.io.vn**."],
  ...(USE_CF?[["h","Đăng nhập bằng Google"],
    ["steps",["Bấm **Đăng nhập bằng Google**, chọn tài khoản Google của bạn.","Lần đầu đăng nhập, tài khoản sẽ **chờ Admin duyệt**. Nhắn Admin duyệt và gắn Mã NV, rồi bấm **Kiểm tra lại**.","Dùng đúng email đã dùng trước đây để giữ nguyên vai trò, Mã NV và phòng phụ trách."]],
    ["tip","Web không lưu mật khẩu. Muốn đổi tài khoản, bấm **Đăng xuất** rồi đăng nhập Google bằng tài khoản khác."]]
  :[["h","Tạo tài khoản lần đầu"],
    ["steps",["Ở màn đăng nhập, bấm **Chưa có tài khoản? Đăng ký**.","Điền họ tên, email, chọn **phòng ban**, nhập **Mã nhân viên** và mật khẩu (ít nhất 8 ký tự), bấm **Tạo tài khoản**.","Thấy màn **Đang chờ duyệt** thì nhắn **Quản lý phòng bạn** (hoặc Admin) duyệt, rồi bấm **Kiểm tra lại**."]],
    ["h","Quên mật khẩu"],
    ["steps",["Bấm **Quên mật khẩu?**, nhập email, bấm gửi.","Mở email (xem cả mục Spam), bấm đường link, đặt mật khẩu mới."]]]),
  ["h","Cài web như ứng dụng trên điện thoại"],
  ["ul",["**iPhone (Safari):** bấm nút Chia sẻ, chọn **Thêm vào MH chính**.","**Android (Chrome):** bấm **⋮**, chọn **Thêm vào màn hình chính**."]],
  ["tip","Web nhớ đăng nhập trên máy của bạn. Dùng máy chung thì nhớ **Đăng xuất** (biểu tượng cửa ra ở góc dưới menu)."]]},
 {id:"congnv",ic:"🙋",t:"Cổng nhân viên",r:["nhan_vien"],b:[
  ["p","Tài khoản **Nhân viên** dùng 2 mục riêng. Bạn chỉ xem được số liệu **của chính mình** và **công việc của phòng mình**; KPI do Quản lý phòng nhập giúp."],
  ["h","📊 KPI của tôi"],
  ["ul",["Chọn tháng ở thanh trên cùng (nút ‹ › để lùi, tới).","Các ô số: **KPI tháng**, **TB case/ngày** so với **mục tiêu**, **Kết quả** (Đạt hoặc Chưa đạt), ngày nghỉ và giờ trực.",
    "Thanh **Tiến độ so với mục tiêu** cho biết còn thiếu bao nhiêu case để đạt.","**Chi tiết theo dịch vụ** và **biểu đồ, bảng 12 tháng** để xem bạn tiến bộ ra sao.",
    "Nhãn **🔒 Số liệu đã chốt** nghĩa là số tháng đó là số chính thức; **✏️ Số liệu tạm** là còn có thể cập nhật."]],
  ["h","✅ Công việc phòng tôi"],
  ["p","Xem các việc của phòng trong tháng: tiến độ, hạn, kết quả và đánh giá. Bấm vào một việc để xem chi tiết."],
  ["tip","Thấy số liệu chưa đúng? Báo Quản lý phòng bạn để kiểm tra và sửa."]]},
 {id:"daotao",ic:"🎓",t:"Đào tạo",r:ALL,b:[
  ["p","Mục **Đào tạo** gồm thư viện tài liệu và câu hỏi ôn tập của 4 bộ phận, chia theo **8 tuần thử việc** và **từng tháng** cho nhân viên chính thức."],
  ["table",["Vai trò","Làm được gì"],[["Nhân viên thử việc","Xem tài liệu đã duyệt của các tuần đã mở (theo Ngày thử việc), ôn tập không giới hạn"],["Nhân viên chính thức","Xem thư viện và ôn tập của bộ phận mình"],
    ["Người phụ trách đào tạo","Thêm, sửa tài liệu; nhập, sửa, duyệt câu hỏi"],["Trưởng bộ phận (Quản lý)","Như người phụ trách, thêm duyệt tài liệu, cho tài liệu hết hiệu lực, sửa lộ trình 8 tuần"],
    ["Admin","Toàn quyền; gắn phòng ban vào bộ phận, chọn người phụ trách"]]],
  ["h","Soạn câu hỏi bằng Claude"],
  ["steps",["Ở một tuần hoặc tháng, bấm **📥 Nhập câu hỏi**, rồi **📋 Chép câu lệnh mẫu**.","Mở Claude, tải tài liệu lên, dán câu lệnh mẫu. Claude trả về bảng hoặc file Excel 11 cột.",
    "Quay lại web: chọn file Excel, hoặc sao chép bảng trong khung chat rồi dán vào ô **Hoặc dán bảng**. Kiểm tra bản xem trước rồi bấm **Nhập**.","Câu hỏi vào **Chờ duyệt**. Bấm **Duyệt câu hỏi** để xem đáp án, giải thích, sửa hoặc loại từng câu."]],
  ["h","Kỳ thi"],
  ["ul",["Tab **🏠 Kỳ thi**: lọc theo Đang mở, Đang làm / chờ chấm, Đã thi xong, Sắp diễn ra, Đã kết thúc. Bấm **Chi tiết** để xem luật thi rồi **Bắt đầu làm bài**.",
    "Đề rút ngẫu nhiên cho từng lượt, đáp án được xáo trộn. Bài tự lưu; hết giờ tự nộp; rời trang thi được ghi nhận.",
    "Bài kiểm tra tuần tự mở đúng tuần thử việc của bạn (tính theo Ngày thử việc). Điểm và **chủ đề cần ôn** biết ngay sau khi nộp; đáp án hiện sau khi hết hạn. Chưa đạt và còn lượt thì được **thi lại thêm 3 ngày** đầu tuần sau.",
    "Nhân viên chính thức có **bài kiểm tra tháng** mở tuần cuối tháng: 25 câu, 30 phút, 60% kiến thức mới trong tháng và 40% kiến thức nền, đạt từ 75%.",
    "Bài có **tự luận** chuyển sang **Chờ chấm**; người phụ trách chấm tay rồi bạn xem điểm ở tab **⭐ Kết quả của tôi**."]],
  ["h","Ôn tập của tôi"],
  ["p","Tab **🧪 Ôn tập**: chọn các chương muốn luyện, đặt số câu, thời gian, mức khó rồi bấm **✨ Tạo kỳ ôn tập**. Đáp án hiện ngay sau khi nộp; chỉ mình bạn thấy. Có **Xem lại**, **Làm lại**, **Xóa**."],
  ["h","Người phụ trách: tạo kỳ thi và chấm bài"],
  ["steps",["Tab **🛠 Quản lý kỳ thi** → **＋ Tạo kỳ thi**: chọn chương, số câu trắc nghiệm và tự luận, thời gian, điểm đạt, số lượt, hạn, đối tượng.","Hoặc bấm **⚡ Tạo 8 bài kiểm tra tuần tự động** theo lộ trình (15 câu, 20 phút, đạt 70%, 2 lượt; tuần 8 là bài tổng hợp 40 câu, đạt 75%).","Mỗi tháng bấm **📆 Tạo bài kiểm tra tháng** cho nhân viên chính thức. Thư viện tab Chính thức gợi ý các chủ đề yếu cần bổ sung trong tháng.",
    "Bài chờ chấm hiện ở cột **Chờ chấm**: mở **Chi tiết** → **✍️ Chấm**, nhập điểm từng câu tự luận (thang 0–10) và nhận xét."]],
  ["h","Thi nghiêm ngặt"],
  ["p","Kỳ thi bật **🛡 Thi nghiêm ngặt** chạy toàn màn hình, chặn sao chép, dán, chuột phải, in. Rời tab hoặc thoát toàn màn hình được tính là vi phạm; **lần thứ 3 bài tự nộp**. Mọi vi phạm được ghi lại cho người phụ trách."],
  ["h","Báo cáo và xét chuyển chính thức"],
  ["ul",["Tab **📊 Báo cáo** (Trưởng bộ phận, người phụ trách, Admin): cảnh báo sớm (trượt 2 bài tuần liên tiếp, quá hạn chưa làm, vi phạm), bảng xét chuyển chính thức, bản đồ chủ đề yếu, tổng hợp kỳ thi.",
    "**Điểm xét** = 40% trung bình bài tuần + 30% bài tổng hợp tuần 8 + 30% điểm người kèm. Bài tuần quá hạn không làm tính 0%.",
    "Đề xuất: **≥ 75** ký hợp đồng · **65–74** gia hạn kèm · **< 65** không đạt. Người kèm bấm **📝 Kèm** để nhập điểm và nhận xét; **Admin** bấm **✅ Duyệt** để phê duyệt.",
    "Bấm **⬇ Xuất hồ sơ Excel** để lưu hồ sơ đào tạo (xét chính thức, chủ đề yếu, kỳ thi)."]],
  ["p","**Bảo vệ tài liệu:** nhân viên mở **PDF** hoặc **ảnh** sẽ thấy **họ tên, Mã NV và giờ xem** đóng dấu mờ trên từng trang. Link mở file chỉ có hiệu lực ngắn (5 phút; video 1 giờ). Word, PowerPoint không đóng dấu được; nên chuyển sang PDF nếu tài liệu nhạy cảm."],
  ["tip","Tài liệu chuyển **Hết hiệu lực** thì các câu hỏi lấy từ tài liệu đó tự về Chờ duyệt để rà soát. File tải lên tối đa 50 MB; video dài nên dán đường dẫn YouTube hoặc Drive."]]},
 {id:"phanquyen",ic:"🛡️",t:"Phân quyền",r:ALL,b:[
  ["p","Có 3 vai trò. Quyền được kiểm tra ngay trên máy chủ, nên không ai sửa được dữ liệu ngoài phạm vi của mình."],
  ["table",["Việc","Admin","Quản lý","Nhân viên"],[["Xem báo cáo KPI và công việc","Toàn đội","Toàn đội","Toàn đội"],["Nhập, sửa KPI tháng","Toàn đội","Phòng mình","Của mình"],
   ["Sửa mục tiêu KPI","Toàn đội","Phòng mình","Không"],["Sửa thông tin nhân viên","Toàn đội","Phòng mình (kể cả chức vụ; trừ mã NV và phòng ban)","Không"],
   ["Thêm nhân viên","Mọi phòng","Vào phòng mình","Không"],["Xóa KPI cả tháng","Toàn đội","Phòng mình","Không"],["Lập kế hoạch, giao việc cho phòng","Toàn đội","Phòng mình","Không"],["Cập nhật tiến độ, kết quả công việc","Có","Không","Không"],["Đánh giá công việc của phòng","Toàn đội","Phòng mình","Không"],["Tài khoản, danh mục, cấu hình","Có","Không","Không"]]],
  ["tip","**Quản lý** tự chọn phòng phụ trách trong mục **Tài khoản**. Chưa chọn phòng thì chỉ xem được."]]},
 {id:"giaodien",ic:"🧭",t:"Làm quen giao diện",r:ALL,b:[
  ["ul",["**Menu trái** (điện thoại: thanh dưới đáy) dẫn tới các mục. Nút xanh **＋ Nhập KPI tháng này** luôn ở trên cùng.",
   "**Lời chào** đổi theo buổi sáng, trưa, chiều, tối. Đúng ngày sinh nhật của ai, đầu trang có lời chúc 🎂.",
   "Ô **thời tiết** ở góc trên (ví dụ ☁️ Hà Nội 24°C) tự cập nhật mỗi 30 phút theo khu vực của bạn (mặc định Hà Nội).",   "Chuông **🔔** ở góc trên: nhắc nhập KPI, việc sắp đến hạn hoặc quá hạn, tài khoản chờ duyệt, sao lưu, và **thông báo chung** do Admin đăng. Số đỏ là số mục chưa xem; bấm từng mục để đi thẳng tới chỗ cần xử lý. Trong **⚙ Tùy chỉnh** có thể tắt từng nhóm và bật **thông báo bật lên của trình duyệt**.",
   "Chấm xanh **Cập nhật** ở góc dưới menu: web tự làm mới mỗi 30 giây, bấm **Làm mới** để cập nhật ngay."]]]},
 {id:"nhapkpi",ic:"✏️",t:"Nhập KPI tháng",r:ALL,b:[
  ["p","Mỗi người mỗi tháng có 1 dòng: số lượng từng dịch vụ, ngày nghỉ, giờ trực. Web tự tính phần còn lại."],
  ["table",["Chỉ số","Cách tính"],[["KPI tháng","Cộng số lượng các dịch vụ"],["Công thực tế","Công chuẩn tháng − Ngày nghỉ"],["TB/ngày","KPI tháng ÷ Công thực tế"],
   ["Kết quả","**Đạt** khi TB/ngày ≥ Mục tiêu"],["So tháng trước","KPI tháng này ÷ KPI tháng trước × 100%"]]],
  ["h","Nhập tay"],
  ["steps",["Vào **Nhập KPI tháng**, chọn tháng.","Gõ số vào các ô, nhấn **Enter** để sang ô kế tiếp.","Bấm **Lưu tháng** ở thanh dưới cùng."]],
  ["ul",["**Nhân viên** chỉ thấy và nhập dòng của mình.","**Quản lý** mặc định lọc phòng mình; dòng phòng khác bị khóa.","Cột **Mục tiêu** (case/ngày): Quản lý, Admin sửa được; tháng mới tự lấy mục tiêu tháng trước.",
   "**Công chuẩn tháng** ở góc trên phải: Admin nhập tay rồi bấm Lưu.","**Xóa cả tháng**: Admin xóa toàn đội; Quản lý có nút **Xóa tháng của phòng**, chỉ xóa số liệu phòng mình.","Số đang gõ dở được giữ ở **bản nháp** trên máy, lỡ tắt trang vẫn còn.","Khi lưu, web chỉ ghi đúng những ô bạn đã sửa, không ghi đè số người khác."]],
  ["h","Tải file Excel hoặc dán từ Google Sheets"],
  ["steps",["Chọn **Tải tệp Excel** (hoặc **Dán từ Sheets**), bấm **⬇ Tải file mẫu** nếu cần.","Chọn file, bấm **Đọc tệp**, kiểm tra phần ghép cột.","Bấm **Lưu … dòng**. Cột không ghép thì giữ nguyên số cũ."]],
  ["tip","Mỗi dịch vụ chỉ hiện ở phòng ban phụ trách nó (Admin chọn trong Danh mục → Phòng ban). Ô có dấu “–” là dịch vụ phòng đó không làm."]]},
 {id:"chotso",ic:"🔒",t:"Chốt sổ KPI tháng",r:ALL,b:[
  ["table",["Bước","Ai làm","Điều gì xảy ra"],[["1. Nhập số liệu","Mọi người","Nhập, sửa bình thường"],["2. Xác nhận số liệu phòng","Quản lý","Nhân viên phòng đó không tự sửa được nữa; Quản lý vẫn sửa được và có thể hủy xác nhận"],
    ["3. Chốt tháng","Admin","Khóa toàn bộ số liệu tháng, kể cả Admin; báo cáo hiện nhãn **Đã chốt sổ**"],["Mở lại tháng","Admin","Bắt buộc ghi lý do; mọi lần chốt và mở lại đều được ghi nhật ký"]]],
  ["p","Thanh **Xác nhận số liệu** ở đầu màn Nhập KPI tháng cho biết bao nhiêu phòng đã xác nhận. Trang Tổng hợp ghi rõ **Đã chốt sổ** hay **Số liệu tạm**."],
  ["tip","Chuông 🔔 nhắc Quản lý xác nhận vào cuối tháng, và nhắc Admin chốt sổ tháng trước trong 10 ngày đầu tháng."]]},
 {id:"baocaokpi",ic:"📊",t:"Xem báo cáo KPI",r:ALL,b:[
  ["ul",["**Tổng hợp KPI:** khung tóm tắt tháng, các ô số liệu, **🏆 Xuất sắc** và **🤝 Cần hỗ trợ** (xếp theo % so với mục tiêu), sinh nhật trong tháng, bảng chi tiết theo phòng ban, nút **⬇ Tải Excel**.",
   "**Theo phòng ban:** KPI trung bình chung của từng phòng theo tháng, so sánh nhân viên trong phòng, diễn biến từng người.",
   "**Theo dịch vụ:** số lượng từng dịch vụ theo tháng và so sánh giữa các năm."]],
  ["tip","Bật **Chi tiết dịch vụ** trong bảng Tổng hợp để xem số lượng từng dịch vụ của mỗi người."]]},
 {id:"congviec",ic:"✅",t:"Công việc tháng",r:ALL,b:[
  ["p","Công việc được giao cho **cả phòng ban**, không giao từng người. Bên trái là danh sách phòng ban, bấm vào một phòng để xem việc của phòng đó."],
  ["table",["Loại việc","Là gì","Ai tạo"],[["🔵 Cố định","Việc tháng nào cũng có","Web tự tạo từ Danh mục"],["🟢 Kế hoạch","Việc dự kiến, thêm trước khi chốt","Admin, Quản lý phòng"],["🟠 Phát sinh","Việc ngoài kế hoạch, thêm sau khi chốt","Admin, Quản lý phòng"]]],
  ["table",["Việc","Ai làm"],[["Lập kế hoạch, thêm việc, chốt kế hoạch","Admin, Quản lý của phòng"],["Cập nhật tiến độ và kết quả","Chỉ Admin"],["Đánh giá (%) và nhận xét","Admin, Quản lý của phòng"],["Xem","Mọi người"]]],
  ["p","Trạng thái tự tính: **Chưa bắt đầu** (0%), **Đang làm**, **Hoàn thành** (100%), **Quá hạn** (qua hạn mà chưa xong)."],
  ["h","Đầu tháng: lập kế hoạch (Admin, Quản lý)"],
  ["steps",["Vào **Công việc tháng**, chọn tháng và bấm vào phòng ban.","Bấm **⚙ Việc cố định** để tạo việc lặp lại hằng tháng của phòng (Admin có nút tạo cho mọi phòng cùng lúc). Bấm lại không bị trùng.","Bấm **＋ Thêm việc**: tên, hạn, kết quả mong muốn, giờ dự kiến.","Bấm **🔒 Chốt kế hoạch**. Web lưu bản gốc để cuối tháng đối chiếu; việc thêm sau tự thành **Phát sinh**."]],
  ["h","Trong tháng: cập nhật (Admin)"],
  ["steps",["Bấm vào một việc, kéo **Tiến độ**, ghi **Kết quả thực hiện**.","Bấm **Lưu**. Đạt 100% là việc **Hoàn thành**, web ghi ngày xong để tính đúng hạn."]],
  ["h","Cuối tháng: đánh giá (Admin, Quản lý)"],
  ["steps",["Bấm từng việc, điền **Đánh giá (%)** và **Nhận xét**.","Ở khung **💬 Nhận xét và đánh giá tháng của phòng**, viết nhận xét chung và đánh giá cả tháng.","Xem dòng **📋 Kế hoạch so với thực tế**; việc bị đổi hạn sau khi chốt có dòng **“gốc dd/mm”**."]],
  ["tip","Lỡ chốt sớm thì bấm **🔓 Mở lại kế hoạch**, sửa xong chốt lại. Bản gốc của việc đã chốt trước vẫn được giữ."]]},
 {id:"baocaocv",ic:"📈",t:"Báo cáo công việc",r:ALL,b:[
  ["p","Lọc theo **năm, tháng (hoặc cả năm), phòng ban, nhóm việc**. Có ô tổng hợp, biểu đồ trạng thái theo phòng ban, kế hoạch so với thực tế, bảng theo từng phòng (kèm dòng Toàn đội), bảng so sánh 12 tháng."],
  ["tip","Bấm **⬇ Tải Excel** để có file gồm sheet tổng hợp, chi tiết từng việc và tỷ lệ hoàn thành theo tháng."]]},
 {id:"thongke",ic:"📉",t:"Báo cáo thống kê",r:ALL,b:[
  ["table",["Tab","Xem được gì"],[["Tổng hợp kỳ","Chọn tháng, quý hoặc năm và phòng ban: KPI và công việc của kỳ, so với kỳ trước và cùng kỳ năm trước, xu hướng từng tháng"],
   ["Hồ sơ nhân viên","Thông tin, thâm niên, KPI 12 tháng so với mục tiêu, số tháng đạt, hạng trong phòng, công việc của phòng người đó và nhận xét tháng của phòng"],
   ["So sánh phòng ban","Nhân sự, KPI TB so với mục tiêu, tỷ lệ đạt, công việc, quá hạn, đánh giá của từng phòng trong kỳ đã chọn"],
   ["Nhân sự","Cơ cấu theo chức vụ, khu vực, phòng ban, thâm niên, độ tuổi; bảng phòng ban × chức vụ"]]],
  ["tip","**Hạng trong phòng** xếp theo trung bình cả năm của tỷ lệ TB/ngày so với mục tiêu, nên công bằng giữa người có mục tiêu khác nhau."]]},
 {id:"danhmuc",ic:"🗂️",t:"Danh mục",r:MGR,b:[
  ["table",["Tab","Nội dung","Ai sửa"],[["Nhân viên","Mã, tên, phòng ban, chức vụ, khu vực, ngày sinh, ngày thử việc, ngày chính thức","Admin; Quản lý thêm người vào phòng mình và sửa thông tin nhân viên phòng mình, kể cả chức vụ (trừ mã NV và phòng ban)"],
   ["Dịch vụ","Mã và tên dịch vụ, thứ tự cột","Admin"],["Phòng ban","Tên, KPI chuẩn, dịch vụ hiển thị","Admin"],["Công chuẩn","Công chuẩn từng tháng và mặc định","Admin"],
   ["Nhóm CV","Nhóm công việc dùng để lọc báo cáo","Admin"],["Việc cố định","Việc lặp lại hằng tháng, hạn theo ngày, áp dụng cho phòng ban","Admin"]]],
  ["ul",["Ngày nhập dạng **dd/mm/yyyy** hoặc bấm biểu tượng lịch để chọn.","**Thâm niên** = Ngày hiện tại − Ngày chính thức.","**Dán nhanh danh sách từ Excel**: thứ tự cột Mã NV, Họ tên, Phòng ban, Chức vụ, Ngày sinh, Ngày thử việc, Ngày chính thức, Khu vực."]],
  ["warn","Danh mục **không tự lưu**. Sửa xong nhớ bấm **Lưu** ở thanh dưới cùng; web sẽ hỏi lại nếu bạn rời trang khi còn thay đổi."]]},
 {id:"taikhoan",ic:"👥",t:"Tài khoản và phân quyền",r:MGR,b:[
  ["h","Admin"],
  ["steps",["Vào **Tài khoản**. Người mới đăng ký nằm ở dòng màu vàng.","Chọn **Vai trò**, gắn **Mã NV** (có nút **Gợi ý** khi tên trùng), với Quản lý chọn **Phòng ban phụ trách**.","Bấm **Lưu** ở dòng đó."]],
  ["h","Quản lý"],
  ["steps",["Vào **Tài khoản**, chọn **Phòng ban phụ trách** và **Mã NV** của bạn.","Bấm **Lưu**. Từ lúc này bạn sửa được dữ liệu của phòng đã chọn."]],
  ["tip","Mọi lần đổi vai trò, phòng phụ trách, Mã NV đều ghi vào **🛡️ Nhật ký đổi quyền** (Admin xem cuối trang Tài khoản)."]]},
 {id:"saoluu",ic:"💾",t:"Cài đặt và sao lưu",r:ALL,b:[
  ["ul",["**Tài khoản của tôi** (mục Cài đặt): đổi tên hiển thị"+(USE_CF?".":", đổi mật khẩu."),"**Tải file sao lưu**: tải toàn bộ danh mục và KPI về file .json, nên làm mỗi tháng một lần.","**Sao lưu tự động**: mỗi sáng Chủ nhật hệ thống tự sao lưu vào kho GitHub riêng tư của Admin; mục Cài đặt hiện thời điểm sao lưu gần nhất.","**Khôi phục từ file** (Admin): những tháng có trong file sẽ ghi đè lên số hiện tại."]]]},
 {id:"hoidap",ic:"❓",t:"Câu hỏi thường gặp",r:ALL,b:[
  ["qa","Đăng ký rồi nhưng vẫn thấy “Đang chờ duyệt”?","Nhắn Admin duyệt và gắn Mã NV, rồi bấm **Kiểm tra lại**."],
  ["qa","Tôi không nhập được KPI, ô bị khóa?","Nhân viên: tài khoản chưa gắn Mã NV, nhờ Admin gắn. Quản lý: chưa chọn phòng phụ trách (mục Tài khoản), hoặc đang xem phòng khác."],
  ["qa","Số liệu người khác vừa nhập mà tôi chưa thấy?","Bấm **Làm mới** ở góc dưới menu, hoặc nhấn **Ctrl + F5**."],
  ["qa","Một nhân viên bị tách thành 2 người?","Mã NV hoặc tên bị gõ khác nhau. Sửa lại cho thống nhất trong Danh mục và trong file Excel."],
  ["qa","Kết quả Đạt/Không đạt tính theo mục tiêu nào?","Theo cột **Mục tiêu** của chính người đó trong tháng. Đổi KPI chuẩn phòng ban chỉ áp dụng cho tháng mới, trừ khi Admin bấm **Áp dụng KPI chuẩn mới cho số liệu đã lưu**."],
  ["qa","Hiệu ứng tuyết, nắng, mưa làm rối mắt?","Bấm nút ❄ / ☀ / 🌧 ở góc trên, chọn **Tắt hiệu ứng**."],
  ["qa","Web báo “Không tải được dữ liệu”?","Kiểm tra mạng rồi tải lại trang. Nếu vẫn lỗi, báo Admin kiểm tra hệ thống."]]}
];
function mdText(t){return String(t).split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(s=>s.startsWith("**")?h("strong",{},s.slice(2,-2)):s);}
function helpText(sec){return [sec.t,...sec.b.flat(3)].join(" ");}
function viewHuongDan(){
  const out=h("div",{class:"stack"});const q=fold(S.hdQ||"");const role=S.me?S.me.vai_tro:"";
  const base=staffMode()?HELP.filter(s=>["batdau","congnv","daotao","hoidap"].includes(s.id)):HELP.filter(s=>s.id!=="congnv");
  const secs=base.filter(s=>!q||fold(helpText(s)).includes(q));
  const roleName={admin:"Admin",quan_ly:"Quản lý",nhan_vien:"Nhân viên"};
  const head=h("div",{class:"panel hd-hero"},h("div",{},h("h2",{},"📖 Hướng dẫn sử dụng EasySupport"),
      h("p",{class:"muted"},role&&roleName[role]?`Bạn đang dùng tài khoản ${roleName[role]}. Các mục dành cho bạn có nhãn “Dành cho bạn”.`:"Chọn một mục ở mục lục, hoặc gõ từ khóa để tìm.")),
    h("input",{type:"search",placeholder:"Tìm trong hướng dẫn… (ví dụ: mục tiêu, chốt kế hoạch)","aria-label":"Tìm trong hướng dẫn",value:S.hdQ||"",class:"hd-search",
      oninput:e=>{S.hdQ=e.target.value;clearTimeout(S._hq);S._hq=setTimeout(()=>{render();const i=document.querySelector(".hd-search");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length);}},250);}}));
  out.append(head);
  const toc=h("nav",{class:"panel hd-toc","aria-label":"Mục lục"},h("div",{class:"hd-toc-h"},"Mục lục"),base.map(s=>h("a",{href:"#hd-"+s.id,class:"hd-link"+(secs.includes(s)?"":" dim"),
    onclick:e=>{e.preventDefault();const el=document.getElementById("hd-"+s.id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});}},h("span",{},s.ic),h("span",{},s.t))));
  const body=h("div",{class:"hd-body stack"});
  if(!secs.length)body.append(h("div",{class:"panel empty"},h("p",{class:"muted"},"Không tìm thấy nội dung phù hợp. Thử từ khóa khác.")));
  for(const s of secs){
    const forMe=s.r.includes(role);
    const card=h("section",{class:"panel hd-sec",id:"hd-"+s.id},h("div",{class:"hd-sec-h"},h("h3",{},s.ic+" "+s.t),
      h("div",{class:"hd-roles"},forMe&&s.r.length<3?h("span",{class:"chip ok"},"Dành cho bạn"):null,s.r.length<3?h("span",{class:"small muted"},"Dành cho: "+s.r.map(r=>roleName[r]).join(", ")):null)));
    for(const [k,a,c] of s.b){
      if(k==="p")card.append(h("p",{},mdText(a)));
      else if(k==="h")card.append(h("h4",{},a));
      else if(k==="steps")card.append(h("ol",{class:"hd-steps"},a.map(x=>h("li",{},mdText(x)))));
      else if(k==="ul")card.append(h("ul",{class:"hd-ul"},a.map(x=>h("li",{},mdText(x)))));
      else if(k==="tip"||k==="warn")card.append(h("div",{class:"hd-note "+k},h("span",{},k==="tip"?"💡":"⚠️"),h("div",{},mdText(a))));
      else if(k==="table")card.append(h("div",{class:"scroll"},h("table",{class:"grid hd-tbl"},h("thead",{},h("tr",{},a.map(x=>h("th",{class:"l"},x)))),h("tbody",{},c.map(r=>h("tr",{},r.map(x=>h("td",{class:"l"},mdText(x)))))))));
      else if(k==="qa")card.append(h("details",{class:"hd-qa",open:!!q},h("summary",{},a),h("p",{},mdText(c))));}
    body.append(card);}
  out.append(h("div",{class:"hd-layout"},toc,body));
  return out;}


/* =====================================================================
   BÁO CÁO THỐNG KÊ: tổng hợp kỳ, hồ sơ nhân viên, so sánh phòng ban, nhân sự
   ===================================================================== */
function tkInit(){if(S.tkY)return;const t=thisMonth();S.tkY=+t.slice(0,4);S.tkM=t.slice(5);S.tkQ=Math.ceil(+t.slice(5)/3);S.tkKind="month";S.tkTab="ky";}
function tkMonths(kind,Y,M,Q){if(kind==="month")return [`${Y}-${M}`];if(kind==="quarter")return [1,2,3].map(i=>`${Y}-${pad((Q-1)*3+i)}`);return Array.from({length:12},(_,i)=>`${Y}-${pad(i+1)}`);}
function tkLabel(kind,Y,M,Q){return kind==="month"?`Tháng ${+M}/${Y}`:kind==="quarter"?`Quý ${Q}/${Y}`:`Năm ${Y}`;}
function tkPrev(months,kind){const st=kind==="month"?1:kind==="quarter"?3:12;return months.map(m=>shiftMonth(m,-st));}
function tkYoY(months){return months.map(m=>shiftMonth(m,-12));}
function kpiIn(months,pbId){const set=new Set(months);return [...S.kpi.values()].filter(r=>set.has(r.thang)&&(!pbId||(pbByName(r.pb)||{}).id===pbId));}
function cvIn(months,pbId){const set=new Set(months);return S.cv.tasks.filter(t=>set.has(t.thang)&&(!pbId||taskPb(t)===pbId));}
function tkCvOK(Y){return !cvNeedUpgrade()&&cvReady(Y+"-01",Y+"-12");}
function tkPeriodBar(){const Y=S.tkY,ys=[...new Set([thisYear,thisYear-1,thisYear-2,Y,...S.kmKeys.map(k=>+k.slice(0,4))])].sort((a,b)=>b-a);
  const ySel=h("select",{"aria-label":"Năm",onchange:e=>{S.tkY=+e.target.value;render();}},ys.map(y=>h("option",{value:String(y)},"Năm "+y)));ySel.value=String(Y);
  const mSel=h("select",{"aria-label":"Tháng",onchange:e=>{S.tkM=e.target.value;render();}},Array.from({length:12},(_,i)=>h("option",{value:pad(i+1)},"Tháng "+(i+1))));mSel.value=S.tkM;
  const qSel=h("select",{"aria-label":"Quý",onchange:e=>{S.tkQ=+e.target.value;render();}},[1,2,3,4].map(q=>h("option",{value:String(q)},"Quý "+q)));qSel.value=String(S.tkQ);
  return h("div",{class:"row"},seg([["month","Tháng"],["quarter","Quý"],["year","Năm"]],S.tkKind,v=>{S.tkKind=v;render();},"Kỳ báo cáo"),
    S.tkKind==="month"?mSel:S.tkKind==="quarter"?qSel:null,ySel,pbIdSelect(S.tkPb,v=>{S.tkPb=v;render();}));}
function tkTile(lab,val,sub,cmps){return h("div",{class:"tile"},h("div",{class:"lab"},lab),h("div",{class:"val"},val),sub?h("div",{class:"sub"},sub):null,cmps?h("div",{class:"cmp"},cmps):null);}
function viewThongKe(){
  tkInit();const out=h("div",{class:"stack"});
  out.append(h("div",{class:"row"},seg([["ky","Tổng hợp kỳ"],["nv","Hồ sơ nhân viên"],["pb","So sánh phòng ban"],["ns","Nhân sự"]],S.tkTab,v=>{S.tkTab=v;render();},"Loại báo cáo")));
  const fn={ky:tkKy,nv:tkHoSo,pb:tkPhongBan,ns:tkNhanSu}[S.tkTab]||tkKy;out.append(fn());return out;}

/* ---------- 1. Tổng hợp kỳ ---------- */
function tkKy(){
  const out=h("div",{class:"stack"});out.append(tkPeriodBar());
  const Y=S.tkY,kind=S.tkKind,ms=tkMonths(kind,Y,S.tkM,S.tkQ),pv=tkPrev(ms,kind),yy=tkYoY(ms),pb=S.tkPb||"";
  const K=agg(kpiIn(ms,pb)),KP=agg(kpiIn(pv,pb)),KY=agg(kpiIn(yy,pb));
  const people=new Set(kpiIn(ms,pb).map(r=>fold(r.ma))).size;
  const cmp=(a,b,c,kind2)=>[h("span",{},chg(a,b,kind2)," kỳ trước"),h("span",{},chg(a,c,kind2)," cùng kỳ")];
  out.append(h("h3",{class:"tk-h"},`📊 KPI, ${tkLabel(kind,Y,S.tkM,S.tkQ)}${pb?", "+pbName(pb):""}`));
  out.append(h("div",{class:"tiles tiles-4"},
    tkTile("Tổng KPI (case)",fmt(K.total,0),`${people} nhân viên`,cmp(K.total,KP.total||null,KY.total||null,"pct")),
    tkTile("TB case/ngày",fmt(K.avg),K.chuan!=null?"Mục tiêu TB "+fmt(K.chuan):"",cmp(K.avg,KP.avg,KY.avg,"pct")),
    tkTile("Tỷ lệ đạt KPI",K.rate==null?"—":fmt(K.rate*100,0)+"%",`${K.pass}/${K.judged} lượt đạt`,cmp(K.rate==null?null:K.rate*100,KP.rate==null?null:KP.rate*100,KY.rate==null?null:KY.rate*100,"pp")),
    tkTile("Giờ trực",fmt(K.truc,1),`${fmt(K.tt,1)} công thực tế`,null)));
  const cvOk=tkCvOK(Y);let C=null,CP=null;
  if(cvNeedUpgrade())out.append(cvUpgradeBanner());
  else if(!cvOk)out.append(h("p",{class:"muted"},"Đang tải dữ liệu công việc…"));
  else{C=cvAgg(cvIn(ms,pb));const pvIn=pv.every(m=>m.startsWith(Y+"-"));CP=pvIn?cvAgg(cvIn(pv,pb)):null;
    out.append(h("h3",{class:"tk-h"},"✅ Công việc"));
    out.append(h("div",{class:"tiles tiles-4"},
      tkTile("Tổng số việc",String(C.tong),`${C.co_dinh} cố định, ${C.ke_hoach} kế hoạch, ${C.phat_sinh} phát sinh`,CP?[h("span",{},chg(C.tong,CP.tong||null,"pct")," kỳ trước")]:null),
      tkTile("Tỷ lệ hoàn thành",cvPct(C.rate),`${C.xong}/${C.tong} việc`,CP?[h("span",{},chg(C.rate==null?null:C.rate*100,CP.rate==null?null:CP.rate*100,"pp")," kỳ trước")]:null),
      tkTile("Quá hạn / Chưa xong",`${C.qua_han} / ${C.chuaHT}`,`Đúng hạn ${cvPct(C.dhRate)} việc đã xong`,null),
      tkTile("Đánh giá TB",`${C.qlTB==null?"—":fmt(C.qlTB,0)+"%"}`,`Tự đánh giá TB ${C.tuTB==null?"—":fmt(C.tuTB,0)+"%"}`,null)));}
  // xu hướng theo tháng trong kỳ (với tháng: 6 tháng gần nhất)
  const trend=kind==="month"?Array.from({length:6},(_,i)=>shiftMonth(ms[0],i-5)):ms;
  const rows=trend.map(m=>{const a=agg(kpiIn([m],pb));const c=cvOk&&m.startsWith(Y+"-")?cvAgg(cvIn([m],pb)):null;return {m,a,c};});
  const box=h("div",{class:"chartbox",style:"height:300px"},h("canvas",{"aria-label":"Xu hướng KPI và công việc"}));
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},kind==="month"?"Xu hướng 6 tháng gần nhất":"Diễn biến từng tháng trong kỳ"),h("span",{class:"small muted"},"Cột: TB case/ngày; đường: % đạt KPI và % hoàn thành việc")),box,
    h("div",{class:"scroll",style:"margin-top:14px"},h("table",{class:"grid"},h("thead",{},h("tr",{},["Tháng","Tổng KPI","TB/ngày","Mục tiêu TB","Tỷ lệ đạt","Số việc","Hoàn thành","Quá hạn","QL ĐG TB"].map((x,i)=>h("th",{class:i?"":"l"},x)))),
      h("tbody",{},rows.map(({m,a,c})=>h("tr",{},h("td",{class:"l"},h("strong",{},monthLabel(m))),h("td",{},a.rows?fmt(a.total,0):"·"),h("td",{class:"tb "+(a.avg!=null&&a.chuan!=null?(a.avg>=a.chuan?"ok":"bad"):"")},a.rows?fmt(a.avg):"·"),
        h("td",{},fmt(a.chuan)),h("td",{},a.rate==null?"·":fmt(a.rate*100,0)+"%"),h("td",{},c&&c.tong?String(c.tong):"·"),h("td",{},c&&c.tong?cvPct(c.rate):"·"),h("td",{},c&&c.qua_han?String(c.qua_han):"·"),h("td",{},c&&c.qlTB!=null?fmt(c.qlTB,0)+"%":"·"))))))));
  S.after.push(()=>{const ok=cv("--ok"),brand=cv("--brand");
    const ch=mkChart(box.querySelector("canvas"),{data:{labels:rows.map(x=>"T"+(+x.m.slice(5))+"/"+x.m.slice(2,4)),datasets:[
      {type:"bar",label:"TB case/ngày",data:rows.map(x=>x.a.avg),backgroundColor:brand,borderRadius:5,yAxisID:"y",maxBarThickness:40},
      {type:"line",label:"% đạt KPI",data:rows.map(x=>x.a.rate==null?null:Math.round(x.a.rate*100)),borderColor:ok,backgroundColor:ok,tension:.3,yAxisID:"y1",spanGaps:true},
      {type:"line",label:"% hoàn thành việc",data:rows.map(x=>x.c&&x.c.rate!=null?Math.round(x.c.rate*100):null),borderColor:"#F7A04B",backgroundColor:"#F7A04B",tension:.3,yAxisID:"y1",spanGaps:true,borderDash:[5,4]}]},
      options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},plugins:{legend:{position:"bottom"}},
        scales:{x:{grid:{display:false}},y:{beginAtZero:true,title:{display:true,text:"case/ngày"}},y1:{position:"right",min:0,max:100,grid:{display:false},title:{display:true,text:"%"}}}}});if(ch)S.charts.push(ch);});
  return out;}

/* ---------- 2. Hồ sơ nhân viên ---------- */
function tkHoSo(){
  const out=h("div",{class:"stack"});const Y=S.tkY;
  const emps=S.nv.filter(n=>!S.tkPb||n.pb===S.tkPb);
  if(!S.tkNv||!emps.some(n=>fold(n.ma)===fold(S.tkNv)))S.tkNv=(myMa()&&emps.some(n=>isMe(n.ma)))?myMa():(emps[0]||{}).ma||"";
  const ys=[...new Set([thisYear,thisYear-1,Y,...S.kmKeys.map(k=>+k.slice(0,4))])].sort((a,b)=>b-a);
  const ySel=h("select",{"aria-label":"Năm",onchange:e=>{S.tkY=+e.target.value;render();}},ys.map(y=>h("option",{value:String(y)},"Năm "+y)));ySel.value=String(Y);
  const nSel=h("select",{"aria-label":"Nhân viên",onchange:e=>{S.tkNv=e.target.value;render();}},emps.map(n=>h("option",{value:n.ma},`${n.ten} (${n.ma})`)));nSel.value=S.tkNv;
  out.append(h("div",{class:"row"},pbIdSelect(S.tkPb,v=>{S.tkPb=v;S.tkNv="";render();}),nSel,ySel));
  const n=nvByMa(S.tkNv);if(!n){out.append(h("div",{class:"panel empty"},h("p",{class:"muted"},"Chưa có nhân viên.")));return out;}
  const months=Array.from({length:12},(_,i)=>`${Y}-${pad(i+1)}`);
  const kr=months.map(m=>{const r=S.kpi.get(m+"|"+n.ma)||[...S.kpi.values()].find(x=>x.thang===m&&fold(x.ma)===fold(n.ma));return {m,r,c:r?calc(r):null};});
  const have=kr.filter(x=>x.c&&x.c.tt>0),passN=have.filter(x=>x.c.pass===true).length;
  const A=agg(have.map(x=>x.r));
  // hạng trong phòng: TB tỷ lệ (TB/ngày ÷ mục tiêu) cả năm
  const ratioOf=ma=>{const v=months.map(m=>S.kpi.get(m+"|"+ma)).filter(Boolean).map(calc).filter(c=>c.avg!=null&&c.chuan).map(c=>c.avg/c.chuan);return v.length?v.reduce((s,x)=>s+x,0)/v.length:null;};
  const peers=S.nv.filter(x=>x.pb===n.pb).map(x=>({ma:x.ma,v:ratioOf(x.ma)})).filter(x=>x.v!=null).sort((a,b)=>b.v-a.v);
  const rank=peers.findIndex(x=>fold(x.ma)===fold(n.ma))+1;
  const cvOk=tkCvOK(Y);const ts=cvOk?S.cv.tasks.filter(t=>t.thang.startsWith(Y+"-")&&taskPb(t)===n.pb):[];const C=cvAgg(ts);
  const age=n.ns?Math.floor((parseISO(todayISO())-parseISO(n.ns))/(365.25*864e5)):null;
  out.append(h("div",{class:"panel tk-profile"},avatar(n.ten),
    h("div",{class:"tkp-main"},h("div",{class:"tkp-name"},n.ten,cvTag(n.ma)),
      h("div",{class:"tkp-facts"},[["Mã NV",n.ma],["Phòng ban",pbName(n.pb)||"—"],["Khu vực",n.kv||"—"],["Ngày chính thức",n.nct?fmtFull(n.nct):"—"],["Thâm niên",seniority(n.nct)],["Tuổi",age!=null?age+" tuổi":"—"]]
        .map(([k,v])=>h("span",{},h("em",{},k),h("strong",{},v))))),
    peers.length&&rank?h("div",{class:"tkp-rank"},h("div",{class:"small muted"},`Hạng trong phòng, năm ${Y}`),h("div",{class:"tkp-rk"},`#${rank}`),h("div",{class:"small muted"},`trên ${peers.length} người`)):null));
  out.append(h("div",{class:"tiles tiles-4"},
    tkTile("KPI TB/ngày cả năm",fmt(A.avg),A.chuan!=null?"Mục tiêu TB "+fmt(A.chuan):"",null),
    tkTile("Số tháng đạt KPI",have.length?`${passN}/${have.length}`:"—",have.length?fmt(passN/have.length*100,0)+"% số tháng":"Chưa có số liệu",null),
    tkTile("Công việc của phòng",cvOk?cvPct(C.rate):"—",cvOk?`${C.xong}/${C.tong} việc xong, ${C.qua_han} quá hạn`:"",null),
    tkTile("Đánh giá việc của phòng",cvOk&&C.qlTB!=null?fmt(C.qlTB,0)+"%":"—",cvOk?"Trung bình các việc đã chấm":"",null)));
  const b1=h("div",{class:"chartbox",style:"height:280px"},h("canvas",{"aria-label":"KPI 12 tháng"}));
  const b2=h("div",{class:"chartbox",style:"height:280px"},h("canvas",{"aria-label":"Công việc 12 tháng"}));
  out.append(h("div",{class:"two-col"},h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},`KPI 12 tháng, năm ${Y}`)),b1),
    h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Công việc của phòng và đánh giá theo tháng")),cvOk?b2:h("p",{class:"muted"},cvNeedUpgrade()?"Chưa có phân hệ Công việc.":"Đang tải…"))));
  const per=months.map(m=>{const t=ts.filter(x=>x.thang===m);const a=cvAgg(t);const pl=cvOk?S.cv.plans.get(planKey(m,n.pb)):null;return {m,a,pl};});
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Chi tiết từng tháng")),h("div",{class:"scroll"},h("table",{class:"grid"},
    h("thead",{},h("tr",{},["Tháng","KPI tháng","Công TT","TB/ngày","Mục tiêu","Kết quả","Việc phòng xong/tổng","—","Đánh giá việc","ĐG tháng của phòng","Nhận xét tháng của phòng"].map((x,i)=>h("th",{class:i===0||i===10?"l":""},x)))),
    h("tbody",{},months.map((m,i)=>{const k=kr[i],c=k.c,p=per[i];return h("tr",{},h("td",{class:"l"},h("strong",{},"T"+(+m.slice(5)))),
      h("td",{},c?fmt(c.total,0):"·"),h("td",{},c?fmt(c.tt,1):"·"),h("td",{class:"tb "+(c&&c.pass===true?"ok":c&&c.pass===false?"bad":"")},c?fmt(c.avg):"·"),h("td",{},c?fmt(c.chuan):"·"),
      h("td",{class:"c"},c?kqChip(c):"·"),h("td",{},p.a.tong?`${p.a.xong}/${p.a.tong}`:"·"),h("td",{},p.a.tuTB!=null?fmt(p.a.tuTB,0)+"%":"·"),h("td",{},p.a.qlTB!=null?fmt(p.a.qlTB,0)+"%":"·"),
      h("td",{},p.pl&&p.pl.danh_gia!=null?h("strong",{},p.pl.danh_gia+"%"):"·"),h("td",{class:"l small"},p.pl&&p.pl.nhan_xet?p.pl.nhan_xet:""));}))))));
  S.after.push(()=>{const ok=cv("--ok"),bad=cv("--bad"),brand=cv("--brand"),ink=cv("--ink");
    const c1=mkChart(b1.querySelector("canvas"),{data:{labels:months.map(m=>"T"+(+m.slice(5))),datasets:[
      {type:"bar",label:"TB case/ngày",data:kr.map(x=>x.c?x.c.avg:null),backgroundColor:kr.map(x=>x.c&&x.c.pass===true?ok:x.c&&x.c.pass===false?bad:brand),borderRadius:5,maxBarThickness:34},
      {type:"line",label:"Mục tiêu",data:kr.map(x=>x.c?x.c.chuan:null),borderColor:ink,backgroundColor:ink,borderDash:[6,4],pointRadius:2,spanGaps:true}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true}}}});if(c1)S.charts.push(c1);
    if(cvOk){const c2=mkChart(b2.querySelector("canvas"),{data:{labels:months.map(m=>"T"+(+m.slice(5))),datasets:[
      {type:"bar",label:"Số việc",data:per.map(p=>p.a.tong||null),backgroundColor:brand,borderRadius:5,yAxisID:"y",maxBarThickness:30},
      {type:"line",label:"% hoàn thành",data:per.map(p=>p.a.rate==null?null:Math.round(p.a.rate*100)),borderColor:ok,backgroundColor:ok,tension:.3,yAxisID:"y1",spanGaps:true},
      {type:"line",label:"QL đánh giá (%)",data:per.map(p=>p.a.qlTB==null?null:Math.round(p.a.qlTB)),borderColor:"#F7A04B",backgroundColor:"#F7A04B",tension:.3,yAxisID:"y1",spanGaps:true,borderDash:[5,4]}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}},y1:{position:"right",min:0,max:100,grid:{display:false}}}}});if(c2)S.charts.push(c2);}});
  return out;}

/* ---------- 3. So sánh phòng ban ---------- */
function tkPhongBan(){
  const out=h("div",{class:"stack"});out.append(tkPeriodBar());
  const Y=S.tkY,kind=S.tkKind,ms=tkMonths(kind,Y,S.tkM,S.tkQ);const cvOk=tkCvOK(Y);
  const list=S.pb.filter(p=>!S.tkPb||p.id===S.tkPb).map(p=>{const K=agg(kpiIn(ms,p.id));const C=cvOk?cvAgg(cvIn(ms,p.id)):null;return {p,K,C,ns:S.nv.filter(n=>n.pb===p.id).length};});
  const b1=h("div",{class:"chartbox",style:"height:300px"},h("canvas",{"aria-label":"KPI theo phòng ban"}));
  const b2=h("div",{class:"chartbox",style:"height:300px"},h("canvas",{"aria-label":"Tỷ lệ theo phòng ban"}));
  out.append(h("div",{class:"two-col"},h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"TB case/ngày so với mục tiêu")),b1),
    h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Tỷ lệ đạt KPI và hoàn thành việc")),b2)));
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"So sánh phòng ban, "+tkLabel(kind,Y,S.tkM,S.tkQ))),h("div",{class:"scroll"},h("table",{class:"grid"},
    h("thead",{},h("tr",{},["Phòng ban","Nhân sự","Tổng KPI","TB/ngày","Mục tiêu TB","Tỷ lệ đạt","Số việc","Hoàn thành","Quá hạn","QL ĐG TB"].map((x,i)=>h("th",{class:i?"":"l"},x)))),
    h("tbody",{},list.map(({p,K,C,ns})=>h("tr",{},h("td",{class:"l"},h("strong",{},p.ten)),h("td",{},String(ns)),h("td",{},K.rows?fmt(K.total,0):"·"),
      h("td",{class:"tb "+(K.avg!=null&&K.chuan!=null?(K.avg>=K.chuan?"ok":"bad"):"")},K.rows?fmt(K.avg):"·"),h("td",{},fmt(K.chuan)),h("td",{},K.rate==null?"·":fmt(K.rate*100,0)+"%"),
      h("td",{},C&&C.tong?String(C.tong):"·"),h("td",{class:"tb "+(C&&C.rate!=null?(C.rate>=.8?"ok":C.rate<.5?"bad":""):"")},C&&C.tong?cvPct(C.rate):"·"),h("td",{},C&&C.qua_han?String(C.qua_han):"·"),
      h("td",{},C&&C.qlTB!=null?fmt(C.qlTB,0)+"%":"·")))))),
    h("p",{class:"hint",style:"margin-top:10px"},"Nhân sự tính theo Danh mục hiện tại. KPI tính theo phòng ban ghi kèm số liệu lúc nhập.")));
  S.after.push(()=>{const ok=cv("--ok"),brand=cv("--brand"),ink=cv("--ink");const L=list.map(x=>x.p.ten);
    const c1=mkChart(b1.querySelector("canvas"),{data:{labels:L,datasets:[{type:"bar",label:"TB case/ngày",data:list.map(x=>x.K.avg),backgroundColor:brand,borderRadius:5,maxBarThickness:42},
      {type:"line",label:"Mục tiêu TB",data:list.map(x=>x.K.chuan),showLine:false,pointStyle:"line",pointRadius:18,borderWidth:3,borderColor:ink,backgroundColor:ink}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true}}}});if(c1)S.charts.push(c1);
    const c2=mkChart(b2.querySelector("canvas"),{type:"bar",data:{labels:L,datasets:[{label:"% đạt KPI",data:list.map(x=>x.K.rate==null?null:Math.round(x.K.rate*100)),backgroundColor:ok,borderRadius:5,maxBarThickness:30},
      {label:"% hoàn thành việc",data:list.map(x=>x.C&&x.C.rate!=null?Math.round(x.C.rate*100):null),backgroundColor:"#F7A04B",borderRadius:5,maxBarThickness:30}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{min:0,max:100}}}});if(c2)S.charts.push(c2);});
  return out;}

/* ---------- 4. Nhân sự ---------- */
function tkNhanSu(){
  const out=h("div",{class:"stack"});
  out.append(h("div",{class:"row"},pbIdSelect(S.tkPb,v=>{S.tkPb=v;render();})));
  const L=S.nv.filter(n=>!S.tkPb||n.pb===S.tkPb);const today=parseISO(todayISO());
  const yrs=d=>d?(today-parseISO(d))/(365.25*864e5):null;
  const cnt=(arr,key,order)=>{const m=new Map();arr.forEach(x=>{const k=key(x)||"(chưa có)";m.set(k,(m.get(k)||0)+1);});const ks=[...m.keys()].sort((a,b)=>{const ia=order?order.indexOf(a):-1,ib=order?order.indexOf(b):-1;return (ia<0?99:ia)-(ib<0?99:ib)||m.get(b)-m.get(a);});return ks.map(k=>[k,m.get(k)]);};
  const tn=x=>{const y=yrs(x.nct);if(y==null)return "Chưa chính thức";if(y<0)return "Chưa chính thức";return y<1?"Dưới 1 năm":y<3?"1–3 năm":y<5?"3–5 năm":"Từ 5 năm";};
  const tuoi=x=>{const y=yrs(x.ns);if(y==null)return "(chưa có)";return y<25?"Dưới 25":y<30?"25–29":y<35?"30–34":y<40?"35–39":"Từ 40";};
  const byCv=cnt(L,x=>x.cv,CHUC_VU),byKv=cnt(L,x=>x.kv,KHU_VUC),byPb=cnt(L,x=>pbName(x.pb),S.pb.map(p=>p.ten)),
    byTn=cnt(L,tn,["Dưới 1 năm","1–3 năm","3–5 năm","Từ 5 năm","Chưa chính thức"]),byAge=cnt(L,tuoi,["Dưới 25","25–29","30–34","35–39","Từ 40","(chưa có)"]);
  const sen=L.map(x=>yrs(x.nct)).filter(v=>v!=null&&v>=0),ages=L.map(x=>yrs(x.ns)).filter(v=>v!=null);
  const avg=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
  out.append(h("div",{class:"tiles tiles-4"},tkTile("Tổng nhân sự",String(L.length),S.tkPb?pbName(S.tkPb):`${S.pb.length} phòng ban`,null),
    tkTile("Thâm niên TB",avg(sen)==null?"—":fmt(avg(sen),1)+" năm",`${L.length-sen.length} người chưa có ngày chính thức`,null),
    tkTile("Tuổi TB",avg(ages)==null?"—":fmt(avg(ages),0)+" tuổi",`${L.length-ages.length} người chưa có ngày sinh`,null),
    tkTile("Sinh nhật tháng này",String(L.filter(x=>x.ns&&x.ns.slice(5,7)===thisMonth().slice(5)).length),"người",null)));
  const pie=(t,id,data)=>{const box=h("div",{class:"chartbox",style:"height:260px"},h("canvas",{"aria-label":t}));
    S.after.push(()=>{const pal=PALETTE();const c=mkChart(box.querySelector("canvas"),{type:"doughnut",data:{labels:data.map(x=>x[0]),datasets:[{data:data.map(x=>x[1]),backgroundColor:data.map((_,i)=>pal[i%pal.length]),borderWidth:2,borderColor:cv("--surface")}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:"58%",plugins:{legend:{position:"right",labels:{boxWidth:12}}}}});if(c)S.charts.push(c);});
    return h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},t)),box);};
  const bars=(t,data)=>{const box=h("div",{class:"chartbox",style:"height:260px"},h("canvas",{"aria-label":t}));
    S.after.push(()=>{const c=mkChart(box.querySelector("canvas"),{type:"bar",data:{labels:data.map(x=>x[0]),datasets:[{label:"Số người",data:data.map(x=>x[1]),backgroundColor:cv("--brand"),borderRadius:6,maxBarThickness:46}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{beginAtZero:true,ticks:{precision:0}}}}});if(c)S.charts.push(c);});
    return h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},t)),box);};
  out.append(h("div",{class:"two-col"},pie("Theo chức vụ","cv",byCv),pie("Theo khu vực","kv",byKv)));
  out.append(h("div",{class:"two-col"},bars("Theo thâm niên",byTn),bars("Theo độ tuổi",byAge)));
  if(!S.tkPb)out.append(bars("Theo phòng ban",byPb));
  const cvs=[...CHUC_VU,"(chưa có)"].filter(c=>L.some(x=>(x.cv||"(chưa có)")===c));
  const pbs=S.pb.filter(p=>!S.tkPb||p.id===S.tkPb);
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Phòng ban × Chức vụ")),h("div",{class:"scroll"},h("table",{class:"grid"},
    h("thead",{},h("tr",{},h("th",{class:"l"},"Phòng ban"),cvs.map(c=>h("th",{},c)),h("th",{},"Tổng"))),
    h("tbody",{},pbs.map(p=>{const r=L.filter(x=>x.pb===p.id);return h("tr",{},h("td",{class:"l"},h("strong",{},p.ten)),cvs.map(c=>{const v=r.filter(x=>(x.cv||"(chưa có)")===c).length;return h("td",{},v?String(v):"·");}),h("td",{},h("strong",{},String(r.length))));}),
      h("tr",{class:"grp"},h("td",{class:"l"},h("strong",{},"Tổng")),cvs.map(c=>h("td",{},h("strong",{},String(L.filter(x=>(x.cv||"(chưa có)")===c).length)))),h("td",{},h("strong",{},String(L.length)))))))));
  return out;}

/* =====================================================================
   CHUÔNG THÔNG BÁO 🔔: nhắc KPI, nhắc công việc, tài khoản và hệ thống, thông báo chung
   ===================================================================== */
const BELL_GROUPS=[["tb","📢","Thông báo chung"],["kpi","📊","Nhắc KPI"],["cv","✅","Nhắc công việc"],["dt","🎓","Đào tạo"],["ht","🛡️","Tài khoản và hệ thống"]];
const bellLS=(k,d)=>{try{return JSON.parse(lsGet(k)||"null")??d;}catch(e){return d;}};
const bellKey=k=>`kpi:bell:${k}:${(S.me&&S.me.email)||""}`;
function bellRead(){return new Set(bellLS(bellKey("read"),[]));}
function bellMarkRead(ids){const r=bellRead();ids.forEach(i=>r.add(i));lsSet(bellKey("read"),JSON.stringify([...r].slice(-400)));}
function bellOff(){return new Set(bellLS(bellKey("off"),[]));}
const dLeft=iso=>Math.round((parseISO(iso)-parseISO(todayISO()))/864e5);
function bellSoon(){clearTimeout(S._bellT);S._bellT=setTimeout(()=>bellCompute().catch(()=>{}),400);}
async function bellCompute(){
  if(!S.authMode||!S.me||S.gate||!writable())return;
  if(staffMode()){const items=[];await dtBell((g,id,ic,lv,title,body,go,ts)=>items.push({g,id,ic,lv,title,body,go,ts:ts||""}));
    S.bellStaffOn=items.length>0;const off=bellOff(),read=bellRead();S.bell=items.filter(i=>!off.has(i.g)).map(i=>({...i,unread:!read.has(i.id)}));
    if(S.bellStaffOn){bellBtn();bellBadge();bellPush();}else{const b=document.querySelector(".bell-btn");if(b)b.remove();}return;}
  const items=[];const add=(g,id,ic,lv,title,body,go,ts)=>items.push({g,id,ic,lv,title,body,go,ts:ts||""});
  const today=todayISO(),th=thisMonth(),pv=shiftMonth(th,-1),day=+today.slice(8),last=new Date(+th.slice(0,4),+th.slice(5),0).getDate(),endSoon=day>last-5,early=day<=7;
  const adm=isAdmin(),mgr=isMgr()&&!adm,myPb=myPbId(),ma=myMa();
  const has=(m,code)=>S.kpi.has(m+"|"+code)||[...S.kpi.values()].some(r=>r.thang===m&&fold(r.ma)===fold(code));
  const goEntry=m=>()=>{S.month=m;S.year=+m.slice(0,4);S.ent=null;go("nhap");};
  /* ---------- 📊 Nhắc KPI ---------- */
  if(ma&&!adm){
    if(endSoon&&!has(th,ma))add("kpi",`kpi-me-${th}`,"✏️","warn",`Bạn chưa nhập KPI ${monthLabel(th).toLowerCase()}`,`Còn ${last-day+1} ngày nữa là hết tháng.`,goEntry(th));
    if(early&&!has(pv,ma))add("kpi",`kpi-me-${pv}`,"✏️","bad",`Bạn chưa nhập KPI ${monthLabel(pv).toLowerCase()}`,"Tháng trước đã kết thúc, hãy nhập bổ sung.",goEntry(pv));
  }
  const scopePbs=adm?S.pb.map(p=>p.id):(mgr&&myPb?[myPb]:[]);
  for(const pb of scopePbs){
    const list=S.nv.filter(n=>n.pb===pb);if(!list.length)continue;
    for(const [m,cond,lv] of [[th,endSoon,"warn"],[pv,early,"bad"]]){if(!cond)continue;
      const miss=list.filter(n=>!has(m,n.ma));if(!miss.length)continue;
      if(adm&&miss.length<list.length&&m===th)continue;   // Admin: chỉ nhắc phòng chưa nhập gì hoặc tháng trước còn thiếu
      add("kpi",`kpi-pb-${pb}-${m}-${miss.length}`,"👥",lv,adm?`${pbName(pb)}: còn ${miss.length}/${list.length} người chưa có KPI ${monthLabel(m).toLowerCase()}`:`Phòng bạn còn ${miss.length}/${list.length} người chưa nhập KPI ${monthLabel(m).toLowerCase()}`,
        miss.slice(0,6).map(n=>n.ten).join(", ")+(miss.length>6?"…":""),goEntry(m));}
  }
  if(mgr&&myPb){   // dưới mục tiêu 2 tháng có số liệu gần nhất
    const ms=S.kmKeys.filter(k=>k<=th).slice(-2);
    if(ms.length===2){const low=S.nv.filter(n=>n.pb===myPb).filter(n=>ms.every(m=>{const r=S.kpi.get(m+"|"+n.ma);const c=r&&calc(r);return c&&c.pass===false;}));
      if(low.length)add("kpi",`kpi-low-${ms.join("-")}-${low.length}`,"📉","warn",`${low.length} người phòng bạn dưới mục tiêu 2 tháng liền`,low.slice(0,6).map(n=>n.ten).join(", "),()=>{S.tkTab="nv";S.tkNv=low[0].ma;go("thongke");});}
  }
  if((adm||mgr)&&early&&!(S.cong&&S.cong.override&&S.cong.override[th]!=null))
    add("kpi",`kpi-cong-${th}`,"📅","info",`${monthLabel(th)} chưa nhập công chuẩn`,`Đang dùng mặc định ${(S.cong&&S.cong.macdinh)||24} công. ${adm?"Bấm để nhập.":"Nhắc Admin nhập."}`,goEntry(th));
  if(S.chotOk){
    const cm=day>=last-2?th:(day<=10?pv:null);
    if(cm&&!monthLocked(cm)){
      if(mgr&&myPb&&!pbConfirmed(cm,myPb)&&[...S.kpi.values()].some(r=>r.thang===cm&&nvPbId(r.ma)===myPb))
        add("kpi",`chot-xn-${myPb}-${cm}`,"📝","warn",`Phòng bạn chưa xác nhận số liệu ${monthLabel(cm).toLowerCase()}`,"Kiểm tra lại rồi bấm Xác nhận số liệu phòng.",goEntry(cm));
      if(adm&&cm===pv){const n=S.pb.filter(p=>pbConfirmed(pv,p.id)).length;
        add("kpi",`chot-thang-${pv}-${n}`,"🔒",n===S.pb.length?"info":"warn",n===S.pb.length?`Tất cả phòng đã xác nhận ${monthLabel(pv).toLowerCase()}, có thể chốt sổ`:`${monthLabel(pv)} chưa chốt sổ (${n}/${S.pb.length} phòng đã xác nhận)`,
          "Bấm để mở màn Nhập KPI và chốt tháng.",goEntry(pv));}}}
  /* ---------- ✅ Nhắc công việc ---------- */
  if((adm||mgr)&&!cvNeedUpgrade()){
    try{
      const ck=th+"|"+(S.version||"");
      if(!S.bellCv||S.bellCv.k!==ck||Date.now()-S.bellCv.at>5*60e3){const r=await sbRpc("cv_load",{p_tu:pv,p_den:th});S.bellCv={k:ck,at:Date.now(),tasks:r.tasks||[],plans:r.plans||[]};}
      const tasks=S.bellCv.tasks.filter(t=>adm||taskPb(t)===myPb),plans=S.bellCv.plans;
      const soon=tasks.filter(t=>t.thang===th&&t.han&&cvStatus(t)!=="xong"&&dLeft(t.han)>=0&&dLeft(t.han)<=2);
      soon.slice(0,8).forEach(t=>add("cv",`cv-soon-${t.id}`,"⏰","warn",`“${t.ten}” còn ${dLeft(t.han)===0?"hôm nay":dLeft(t.han)+" ngày"} đến hạn`,`${pbName(taskPb(t))}, tiến độ ${+t.tien_do||0}%`,()=>{S.cvMonth=t.thang;S.cvPbSel=taskPb(t);go("congviec");}));
      const od=new Map();tasks.filter(t=>cvStatus(t)==="qua_han").forEach(t=>{const p=taskPb(t);od.set(p,(od.get(p)||0)+1);});
      for(const [p,n] of od)add("cv",`cv-od-${p}-${n}`,"🚨","bad",adm?`${pbName(p)} có ${n} việc quá hạn`:`Phòng bạn có ${n} việc quá hạn`,"Bấm để xem và cập nhật.",()=>{S.cvMonth=th;S.cvPbSel=p;go("congviec");});
      if(early)for(const p of scopePbs){const pl=plans.find(x=>x.thang===th&&x.ma_nv==="PB:"+p);
        if(!(pl&&pl.chot))add("cv",`cv-plan-${p}-${th}`,"🔒","info",adm?`${pbName(p)} chưa chốt kế hoạch ${monthLabel(th).toLowerCase()}`:`Kế hoạch ${monthLabel(th).toLowerCase()} của phòng chưa chốt`,"Chốt kế hoạch để theo dõi việc phát sinh.",()=>{S.cvMonth=th;S.cvPbSel=p;go("congviec");});}
      if(mgr&&myPb){   // so giờ máy chủ với giờ máy chủ, không phụ thuộc đồng hồ máy người dùng
        const mine=tasks.filter(t=>taskPb(t)===myPb);const ms=t=>Date.parse(t.cap_nhat_luc)||0;
        const maxTs=mine.reduce((m,t)=>Math.max(m,ms(t)),0);S.bellCvMax=maxTs;
        const seen=+(lsGet(bellKey("cvseen"))||0);const myName=(S.me.ho_ten||S.me.email);
        const upd=mine.filter(t=>ms(t)>seen&&t.cap_nhat_boi&&t.cap_nhat_boi!==myName&&t.tao_luc!==t.cap_nhat_luc);
        if(upd.length&&seen)add("cv",`cv-upd-${maxTs}`,"🔄","info",`Admin vừa cập nhật ${upd.length} việc của phòng bạn`,upd.slice(0,4).map(t=>`${t.ten}: ${+t.tien_do||0}%`).join("; "),()=>{lsSet(bellKey("cvseen"),String(maxTs));S.cvMonth=th;S.cvPbSel=myPb;go("congviec");});
        if(!seen&&maxTs)lsSet(bellKey("cvseen"),String(maxTs));}
      if(adm){const ne=tasks.filter(t=>cvStatus(t)==="xong"&&t.ql_danh_gia==null);
        if(ne.length)add("cv",`cv-ne-${ne.length}`,"⭐","info",`${ne.length} việc đã xong nhưng chưa được đánh giá`,[...new Set(ne.map(t=>pbName(taskPb(t))))].join(", "),()=>{S.cvMonth=ne[0].thang;S.cvPbSel=taskPb(ne[0]);go("congviec");});}
    }catch(e){}
  }
  /* ---------- 🛡️ Tài khoản và hệ thống ---------- */
  if(adm){
    if(S.me&&+S.me.pending)add("ht",`ht-pending-${S.me.pending}`,"👤","warn",`${S.me.pending} tài khoản đang chờ duyệt`,"Duyệt và gắn Mã NV cho người mới.",()=>go("taikhoan"));
    try{const r=await sbFetch("/rest/v1/kpi_config?select=value&key=eq.sao_luu_tu_dong");const v=r&&r[0]&&r[0].value;
      if(!v)add("ht","ht-bk-none","💾","info","Chưa bật sao lưu tự động hằng tuần","Xem hướng dẫn trong file sao-luu/HUONG_DAN_SAO_LUU.md.",()=>go("caidat"));
      else{const d=(Date.now()-new Date(v.luc))/864e5;if(d>9)add("ht",`ht-bk-old-${String(v.luc).slice(0,10)}`,"💾","bad",`Đã ${Math.floor(d)} ngày chưa có bản sao lưu mới`,"Kiểm tra tab Actions của kho sao lưu trên GitHub.",()=>go("caidat"));}}catch(e){}
    try{const myName=S.me.ho_ten||S.me.email;const log=(await sbRpc("kpi_member_log",{p_limit:20}))||[];const since=Date.now()-7*864e5;
      log.filter(x=>x.boi&&x.boi!==myName&&x.boi!=="Hệ thống"&&new Date(x.luc)>since).slice(0,5).forEach(x=>{const F={vai_tro:"vai trò",pb_id:"phòng phụ trách",ma_nv:"Mã NV"};
        add("ht",`ht-log-${x.id||x.luc}`,"🔁","info",`${x.boi} vừa đổi ${F[x.truong]||x.truong}`,`${x.truong==="pb_id"?(pbName(x.cu)||"(trống)"):(x.cu||"(trống)")} → ${x.truong==="pb_id"?(pbName(x.moi)||"(trống)"):(x.moi||"(trống)")}`,()=>go("taikhoan"),x.luc);});}catch(e){}
  }
  if(mgr&&+S.me.pending)add("ht",`ht-pend-pb-${S.me.pending}`,"👤","warn",`${S.me.pending} người đăng ký chờ bạn duyệt`,"Kiểm tra Mã NV rồi duyệt trong mục Tài khoản.",()=>go("taikhoan"));
  if(mgr&&!myPb)add("ht","ht-nopb","🏢","warn","Bạn chưa chọn phòng phụ trách","Chưa chọn thì bạn chỉ xem được, chưa sửa được dữ liệu.",()=>go("taikhoan"));
  if(!adm&&!ma)add("ht","ht-noma","🪪","warn","Tài khoản chưa gắn Mã NV","Nhắn Admin gắn Mã NV để nhập được KPI của bạn.",null);
  await dtBell(add);
  /* ---------- 📢 Thông báo chung ---------- */
  try{S.notices=(await sbRpc("tb_list",{}))||[];S.noticesOk=true;}catch(e){S.noticesOk=false;S.notices=[];}
  S.notices.forEach(n=>add("tb",`tb-${n.id}-${n.sua_luc}`,n.ghim?"📌":"📢",n.ghim?"warn":"info",n.tieu_de,n.noi_dung,()=>openNotice(n),n.tao_luc));
  /* ---------- tổng hợp ---------- */
  const off=bellOff(),read=bellRead();
  S.bell=items.filter(i=>!off.has(i.g)).map(i=>({...i,unread:!read.has(i.id)}));
  bellBadge();bellPush();
  if(document.querySelector(".bell-pop"))bellPanel(true);}
function bellBadge(){const btn=bellBtn();if(!btn)return;const n=(S.bell||[]).filter(i=>i.unread).length;
  const b=btn.querySelector(".bell-n");b.textContent=n>99?"99+":String(n);b.hidden=!n;btn.setAttribute("aria-label",n?`Thông báo, ${n} mục chưa xem`:"Thông báo");}
function bellBtn(){let el=document.querySelector(".bell-btn");const anchor=document.querySelector(".wx-chip")||document.querySelector(".snow-tg");
  if(!el&&anchor){el=h("button",{type:"button",class:"bell-btn","aria-label":"Thông báo",onclick:()=>bellPanel()},h("span",{"aria-hidden":"true"},"🔔"),h("span",{class:"bell-n",hidden:true},"0"));anchor.before(el);}
  return el;}
/* thông báo bật lên của trình duyệt (khi đang mở web) */
function bellPush(){
  if(!("Notification" in window)||Notification.permission!=="granted")return;
  const done=new Set(bellLS(bellKey("pushed"),[]));const first=!lsGet(bellKey("pushed"));
  const fresh=(S.bell||[]).filter(i=>i.unread&&!done.has(i.id));
  fresh.forEach(i=>done.add(i.id));lsSet(bellKey("pushed"),JSON.stringify([...done].slice(-400)));
  if(first)return;   // lần đầu bật: không dội cả loạt thông báo cũ
  fresh.slice(0,3).forEach(i=>{try{const n=new Notification(i.title,{body:(i.body||"").slice(0,160),icon:"icon-192.png",tag:i.id});
    n.onclick=()=>{window.focus();bellMarkRead([i.id]);if(i.go)i.go();bellSoon();n.close();};}catch(e){}});
  if(fresh.length>3){try{new Notification(`EasySupport: ${fresh.length} thông báo mới`,{body:"Mở chuông 🔔 để xem tất cả.",icon:"icon-192.png",tag:"bell-many"});}catch(e){}}}
function bellPanel(refresh){
  let pop=document.querySelector(".bell-pop");if(pop&&!refresh){pop.remove();return;}
  const btn=bellBtn();if(!btn)return;
  const items=S.bell||[];const off=bellOff();
  const close=()=>{const p=document.querySelector(".bell-pop");if(p)p.remove();document.removeEventListener("mousedown",out,true);document.removeEventListener("keydown",key,true);};
  const out=e=>{const p=document.querySelector(".bell-pop");if(p&&!p.contains(e.target)&&!btn.contains(e.target)&&!(e.target.closest&&e.target.closest(".cv-modal-back")))close();};
  const key=e=>{if(e.key==="Escape"&&!document.querySelector(".cv-modal-back"))close();};
  const row=i=>h("button",{type:"button",class:"bell-item lv-"+i.lv+(i.unread?" unread":""),onclick:()=>{bellMarkRead([i.id]);close();if(i.go)i.go();bellSoon();}},
    h("span",{class:"bi-ic"},i.ic),h("span",{class:"bi-t"},h("strong",{},i.title),i.body?h("span",{},i.body.length>140?i.body.slice(0,140)+"…":i.body):null),
    i.unread?h("span",{class:"bi-dot","aria-label":"chưa xem"}):null);
  const groups=BELL_GROUPS.map(([g,ic,lab])=>{const list=items.filter(i=>i.g===g);if(!list.length)return null;
    return h("div",{class:"bell-g"},h("div",{class:"bell-gh"},ic+" "+lab,h("span",{class:"small muted"},String(list.length))),list.map(row));}).filter(Boolean);
  const perm="Notification" in window?Notification.permission:"unsupported";
  const settings=h("details",{class:"bell-set"},h("summary",{},"⚙ Tùy chỉnh"),
    BELL_GROUPS.map(([g,ic,lab])=>h("label",{class:"bell-chk"},h("input",{type:"checkbox",checked:!off.has(g),onchange:e=>{const o=bellOff();e.target.checked?o.delete(g):o.add(g);lsSet(bellKey("off"),JSON.stringify([...o]));bellCompute();}}),ic+" "+lab)),
    perm==="unsupported"?h("p",{class:"small muted"},"Trình duyệt này không hỗ trợ thông báo bật lên."):
    perm==="granted"?h("p",{class:"small muted"},"✅ Đã bật thông báo bật lên của trình duyệt (khi đang mở web)."):
    perm==="denied"?h("p",{class:"small muted"},"Thông báo bật lên đang bị chặn. Bấm biểu tượng ổ khóa cạnh thanh địa chỉ để cho phép."):
    h("button",{class:"ghost",type:"button",onclick:async()=>{const r=await Notification.requestPermission();if(r==="granted"){lsDel(bellKey("pushed"));bellPush();toast("Đã bật thông báo bật lên.");}bellPanel(true);}},"🔔 Bật thông báo bật lên của trình duyệt"));
  const box=h("div",{class:"bell-pop",role:"dialog","aria-label":"Thông báo"},
    h("div",{class:"bell-head"},h("strong",{},"Thông báo"),h("span",{class:"spacer"}),
      isAdmin()?h("button",{class:"btn sm",type:"button",onclick:()=>{close();openNoticeEditor();}},"＋ Đăng thông báo"):null,
      items.some(i=>i.unread)?h("button",{class:"linkish",type:"button",onclick:()=>{bellMarkRead(items.map(i=>i.id));if(S.bellCvMax)lsSet(bellKey("cvseen"),String(S.bellCvMax));bellSoon();S.bell=items.map(i=>({...i,unread:false}));bellBadge();bellPanel(true);}},"Đánh dấu đã xem"):null),
    S.noticesOk===false&&isAdmin()?h("p",{class:"small bell-warn"},"Chưa có bảng thông báo chung. Admin chạy file thong_bao.sql trong Supabase."):null,
    groups.length?h("div",{class:"bell-list"},groups):h("div",{class:"bell-empty"},h("div",{style:"font-size:30px"},"🎉"),h("p",{class:"muted"},"Không có gì cần chú ý. Mọi việc đang ổn!")),settings);
  if(pop)pop.replaceWith(box);else document.body.append(box);
  const r=btn.getBoundingClientRect();box.style.top=(r.bottom+8)+"px";box.style.left=Math.max(8,Math.min(innerWidth-box.offsetWidth-8,r.right-box.offsetWidth))+"px";
  if(!pop)setTimeout(()=>{document.addEventListener("mousedown",out,true);document.addEventListener("keydown",key,true);},0);}
/* xem một thông báo chung */
function openNotice(n){
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const when=new Date(n.tao_luc).toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"});
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":n.tieu_de,style:"max-width:560px"},
    h("div",{class:"cvm-head"},h("div",{},h("div",{class:"small muted"},`${n.ghim?"📌 Ghim, ":""}${n.pham_vi==="all"?"Cả đội":pbName(n.pham_vi)}, ${n.tao_boi||"Admin"}, ${when}`),h("h3",{},n.tieu_de)),
      h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("p",{class:"notice-body"},n.noi_dung||"(không có nội dung)"),n.het_han?h("p",{class:"small muted"},"Tự ẩn sau ngày "+fmtFull(n.het_han)):null),
    h("div",{class:"cvm-foot"},isAdmin()?h("button",{class:"ghost danger",type:"button",onclick:async()=>{if(!confirm("Xóa thông báo này?"))return;
        try{await sbRpc("tb_delete",{p_id:n.id});back.remove();toast("Đã xóa thông báo.");bellSoon();}catch(e){toast(errMsg(e));}}},"Xóa"):null,
      isAdmin()?h("button",{class:"ghost",type:"button",onclick:()=>{back.remove();openNoticeEditor(n);}},"Sửa"):null,
      h("span",{class:"spacer"}),h("button",{class:"btn",type:"button",onclick:()=>back.remove()},"Đã đọc"))));
  document.body.append(back);}
/* Admin đăng hoặc sửa thông báo */
function openNoticeEditor(n){
  n=n||{tieu_de:"",noi_dung:"",pham_vi:"all",ghim:false,het_han:null};const d={...n};
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const tt=h("input",{type:"text",value:d.tieu_de,maxlength:"120",placeholder:"Ví dụ: Hạn chốt KPI tháng 11 là thứ 6, 28/11",oninput:e=>{d.tieu_de=e.target.value;}});
  const nd=h("textarea",{placeholder:"Nội dung chi tiết (không bắt buộc)",style:"min-height:110px",oninput:e=>{d.noi_dung=e.target.value;}});nd.value=d.noi_dung||"";
  const pv=h("select",{onchange:e=>{d.pham_vi=e.target.value;}},h("option",{value:"all"},"Cả đội"),S.pb.map(p=>h("option",{value:p.id},"Riêng "+p.ten)));pv.value=d.pham_vi||"all";
  const gh=h("input",{type:"checkbox",checked:!!d.ghim,onchange:e=>{d.ghim=e.target.checked;}});let bad=false;
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Đăng thông báo",style:"max-width:600px"},
    h("div",{class:"cvm-head"},h("h3",{},n.id?"Sửa thông báo":"📢 Đăng thông báo"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("div",{class:"cvm-grid"},
      h("label",{class:"field wide"},"Tiêu đề *",tt),h("label",{class:"field wide"},"Nội dung",nd),h("label",{class:"field"},"Gửi tới",pv),
      h("label",{class:"field"},"Tự ẩn sau ngày (không bắt buộc)",dateBox(d.het_han,v=>{if(v===undefined){bad=true;return;}bad=false;d.het_han=v;},"Ngày hết hạn",false)),
      h("label",{class:"bell-chk wide"},gh,"📌 Ghim lên đầu (luôn hiện nổi bật)"))),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),
      h("button",{class:"btn",type:"button",onclick:async e=>{if(!d.tieu_de.trim()){toast("Nhập tiêu đề thông báo.");return;}if(bad){toast("Ngày hết hạn chưa đúng dạng dd/mm/yyyy.");return;}
        const b=e.currentTarget;b.disabled=true;
        try{await sbRpc("tb_save",{p:{id:n.id||null,tieu_de:d.tieu_de,noi_dung:d.noi_dung||"",pham_vi:d.pham_vi||"all",ghim:!!d.ghim,het_han:d.het_han||null}});
          back.remove();toast(n.id?"Đã sửa thông báo.":`Đã đăng thông báo tới ${d.pham_vi==="all"?"cả đội":pbName(d.pham_vi)}.`);bellSoon();}
        catch(err){b.disabled=false;toast(/tb_save|kpi_thong_bao/.test(String(err.message||""))?"Chưa có bảng thông báo. Admin chạy file thong_bao.sql trong Supabase.":errMsg(err));}}},n.id?"Lưu":"Đăng thông báo"))));
  document.body.append(back);setTimeout(()=>tt.focus(),30);}

/* =====================================================================
   CỔNG NHÂN VIÊN: KPI của tôi, Công việc phòng tôi (chỉ xem)
   ===================================================================== */
const STAFF_VIEWS=["toi","cvtoi","daotao","caidat","huongdan"];
const STAFF_TABS=[["toi","KPI của tôi","dash"],["cvtoi","Công việc","check"],["daotao","Đào tạo","grad"],["caidat","Cài đặt","sliders"],["huongdan","Hướng dẫn","book"]];
const staffMode=()=>!!(S.authMode&&S.me&&S.me.vai_tro==="nhan_vien");
function viewToi(){
  const out=h("div",{class:"stack"});const ma=myMa();const n=ma&&nvByMa(ma);
  if(!ma||!n){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"🪪"),h("h2",{},"Tài khoản chưa gắn Mã NV"),
    h("p",{class:"muted"},"Nhờ Quản lý phòng bạn hoặc Admin kiểm tra lại Mã NV trong mục Tài khoản.")));return out;}
  const mine=[...S.kpi.values()].filter(r=>fold(r.ma)===fold(n.ma)).sort((a,b)=>a.thang.localeCompare(b.thang));
  const months=[...new Set([...mine.map(r=>r.thang),thisMonth()])].sort();
  if(!S.toiM||!months.includes(S.toiM))S.toiM=mine.length?mine[mine.length-1].thang:thisMonth();
  const th=S.toiM,idx=months.indexOf(th);
  const sel=h("select",{"aria-label":"Tháng",onchange:e=>{S.toiM=e.target.value;render();}},[...months].reverse().map(m=>h("option",{value:m},monthLabel(m))));sel.value=th;
  out.append(h("div",{class:"row mbar"},h("button",{class:"ghost icon-btn",type:"button","aria-label":"Tháng trước",disabled:idx<=0,onclick:()=>{S.toiM=months[idx-1];render();}},"‹"),sel,
    h("button",{class:"ghost icon-btn",type:"button","aria-label":"Tháng sau",disabled:idx>=months.length-1,onclick:()=>{S.toiM=months[idx+1];render();}},"›")));
  const r=mine.find(x=>x.thang===th),c=r?calc(r):null;
  const p=pbById(n.pb);const locked=typeof monthLocked==="function"&&monthLocked(th);
  out.append(h("div",{class:"panel tk-profile toi-head"},avatar(n.ten),
    h("div",{class:"tkp-main"},h("div",{class:"tkp-name"},n.ten,cvTag(n.ma)),
      h("div",{class:"tkp-facts"},[["Mã NV",n.ma],["Phòng ban",p?p.ten:"—"],["Ngày chính thức",n.nct?fmtFull(n.nct):"—"],["Thâm niên",seniority(n.nct)]]
        .map(([k,v])=>h("span",{},h("em",{},k),h("strong",{},v))))),
    S.chotOk&&r?h("span",{class:"chot-tag "+(locked?"ok":"warn")},locked?"🔒 Số liệu đã chốt":"✏️ Số liệu tạm, có thể còn cập nhật"):null));
  if(!c){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"🕒"),h("h2",{},`Chưa có số liệu ${monthLabel(th).toLowerCase()}`),
    h("p",{class:"muted"},"Quản lý phòng bạn sẽ nhập KPI tháng này. Quay lại sau nhé.")));}
  else{
    const prev=mine.find(x=>x.thang===shiftMonth(th,-1)),cp=prev?calc(prev):null;
    const pct=c.avg!=null&&c.chuan?c.avg/c.chuan*100:null;
    out.append(h("div",{class:"tiles tiles-4"},
      tkTile("KPI tháng (case)",fmt(c.total,0),`${fmt(c.tt,1)} công thực tế`,cp?[h("span",{},chg(c.total,cp.total||null,"pct")," so tháng trước")]:null),
      tkTile("TB case/ngày",fmt(c.avg),c.chuan!=null?`Mục tiêu ${fmt(c.chuan)} case/ngày`:"Chưa có mục tiêu",cp?[h("span",{},chg(c.avg,cp.avg,"pct")," so tháng trước")]:null),
      tkTile("Kết quả",c.pass==null?"—":c.pass?"Đạt ✅":"Chưa đạt",pct!=null?`Bằng ${fmt(pct,0)}% mục tiêu`:"",null),
      tkTile("Ngày nghỉ / Giờ trực",`${fmt(c.nghi,1)} / ${fmt(c.truc,1)}`,`Công chuẩn ${fmt(c.cong,1)}`,null)));
    if(pct!=null){const miss=c.chuan*c.tt-c.total;
      out.append(h("div",{class:"panel toi-goal"},h("div",{class:"row",style:"justify-content:space-between"},h("strong",{},"Tiến độ so với mục tiêu"),h("strong",{class:c.pass?"ok-t":"warn-t"},fmt(pct,0)+"%")),
        h("div",{class:"toi-bar"},h("span",{style:`width:${Math.min(100,pct)}%`,class:c.pass?"ok":"warn"})),
        h("p",{class:"small muted",style:"margin-top:8px"},c.pass?`🎉 Bạn đã vượt mục tiêu ${fmt(c.total-c.chuan*c.tt,0)} case. Giỏi lắm!`:
          `Cần thêm khoảng ${fmt(Math.ceil(miss),0)} case (tương đương ${fmt(miss/Math.max(1,c.tt),1)} case/ngày công) để đạt mục tiêu.`)));}
    const dvs=dvFor(r.pb||(p&&p.ten)||"");const mx=Math.max(1,...dvs.map(d=>+((r.sl||{})[d.ma])||0));
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"Chi tiết theo dịch vụ"),h("span",{class:"small muted"},monthLabel(th))),
      h("div",{class:"toi-svc"},dvs.map(d=>{const v=+((r.sl||{})[d.ma])||0;
        return h("div",{class:"ts-row"},h("span",{class:"ts-name"},d.ten||d.ma),h("span",{class:"ts-bar"},h("span",{style:`width:${v/mx*100}%`})),h("strong",{},fmt(v,0)));}))));}
  // 12 tháng gần nhất tính tới tháng đang xem
  const last12=Array.from({length:12},(_,i)=>shiftMonth(th,i-11));
  const rows=last12.map(m=>{const x=mine.find(y=>y.thang===m);return {m,c:x?calc(x):null};});
  const box=h("div",{class:"chartbox",style:"height:280px"},h("canvas",{"aria-label":"KPI 12 tháng"}));
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"KPI 12 tháng gần nhất"),h("span",{class:"small muted"},`Đạt ${rows.filter(x=>x.c&&x.c.pass===true).length}/${rows.filter(x=>x.c&&x.c.pass!=null).length} tháng`)),box,
    h("div",{class:"scroll",style:"margin-top:14px"},h("table",{class:"grid"},h("thead",{},h("tr",{},["Tháng","KPI tháng","Công TT","TB/ngày","Mục tiêu","Kết quả"].map((x,i)=>h("th",{class:i?"":"l"},x)))),
      h("tbody",{},[...rows].reverse().filter(x=>x.c).map(({m,c})=>h("tr",{},h("td",{class:"l"},h("strong",{},monthLabel(m))),h("td",{},fmt(c.total,0)),h("td",{},fmt(c.tt,1)),
        h("td",{class:"tb "+(c.pass===true?"ok":c.pass===false?"bad":"")},fmt(c.avg)),h("td",{},fmt(c.chuan)),h("td",{class:"c"},kqChip(c)))))))));
  S.after.push(()=>{const ok=cv("--ok"),bad=cv("--bad"),brand=cv("--brand"),ink=cv("--ink");
    const ch=mkChart(box.querySelector("canvas"),{data:{labels:rows.map(x=>"T"+(+x.m.slice(5))+"/"+x.m.slice(2,4)),datasets:[
      {type:"bar",label:"TB case/ngày",data:rows.map(x=>x.c?x.c.avg:null),backgroundColor:rows.map(x=>x.c&&x.c.pass===true?ok:x.c&&x.c.pass===false?bad:brand),borderRadius:5,maxBarThickness:34},
      {type:"line",label:"Mục tiêu",data:rows.map(x=>x.c?x.c.chuan:null),borderColor:ink,backgroundColor:ink,borderDash:[6,4],pointRadius:2,spanGaps:true}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{x:{grid:{display:false}},y:{beginAtZero:true}}}});if(ch)S.charts.push(ch);});
  return out;}
function viewCvToi(){
  const out=h("div",{class:"stack"});
  if(cvNeedUpgrade()){out.append(h("p",{class:"muted"},"Chưa có phân hệ công việc."));return out;}
  const pb=nvPbId(myMa());
  if(!pb){out.append(h("div",{class:"panel empty"},h("p",{class:"muted"},"Tài khoản chưa gắn Mã NV nên chưa xác định được phòng của bạn.")));return out;}
  const th=S.cvMonth||(S.cvMonth=thisMonth());
  out.append(h("div",{class:"row"},cvMonthBar(()=>S.cvMonth,v=>{S.cvMonth=v;render();})));
  if(!cvReady(th,th)){out.append(h("p",{class:"muted"},S.cv.err||"Đang tải công việc…"));return out;}
  out.append(cvBoardPb(th,pb,S.cv.tasks.filter(t=>t.thang===th&&taskPb(t)===pb)));
  return out;}

/* ---------- duyệt người đăng ký (Admin: mọi phòng; Quản lý: phòng mình) ---------- */
function pendingPanelBase(){
  if(!S.pend&&!S.pendLoading){S.pendLoading=true;
    sbRpc("kpi_pending_list",{}).then(l=>{S.pend=l||[];S.pendErr=null;}).catch(e=>{S.pend=[];S.pendErr=errMsg(e);})
      .finally(()=>{S.pendLoading=false;if(S.view==="taikhoan")render();});}
  if(!S.pend)return h("div",{class:"panel"},h("p",{class:"muted"},"Đang tải danh sách chờ duyệt…"));
  if(S.pendErr&&/kpi_pending_list|function/.test(S.pendErr))return h("p",{class:"banner"},"Chưa có chức năng duyệt theo phòng. Admin chạy file cong_nhan_vien.sql trong Supabase.");
  const adm=isAdmin();const list=S.pend;
  const act=async(m,ok)=>{
    if(!ok&&!confirm(`Từ chối tài khoản ${m.email}? Tài khoản sẽ bị khóa (nếu nhầm, mở lại được ở mục “Đã từ chối”).`))return;
    try{S.busy=true;await sbRpc("kpi_duyet_nv",{p_user:m.id,p_ok:ok});S.pend=null;S.rej=null;S.members=null;await loadRemote();
      toast(ok?`Đã duyệt ${m.ho_ten||m.email}.`:`Đã từ chối ${m.email}.`);render();}catch(e){toast(errMsg(e));}finally{S.busy=false;}};
  return h("div",{class:"panel pend-panel"},h("div",{class:"panel-head"},h("h3",{},`👤 Người đăng ký chờ duyệt${adm?"":" vào phòng bạn"}`),h("span",{class:"chip "+(list.length?"warn":"ok")},list.length?`${list.length} người`:"Không có ai")),
    !list.length?h("p",{class:"small muted"},"Khi có người đăng ký chọn "+(adm?"một phòng ban":"phòng của bạn")+", họ sẽ hiện ở đây để bạn kiểm tra Mã NV và duyệt."):
    h("div",{class:"pend-list"},list.map(m=>{
      const okMa=!!m.nv_ten,samePb=m.nv_pb&&m.nv_pb===m.pb_dang_ky;const canOk=okMa&&!m.da_gan&&(adm||samePb);
      const check=!m.ma_nv_dang_ky?h("span",{class:"pc bad"},"✗ Chưa khai Mã NV"):!okMa?h("span",{class:"pc bad"},`✗ Mã ${m.ma_nv_dang_ky} không có trong Danh mục`):
        m.da_gan?h("span",{class:"pc bad"},`✗ Mã ${m.ma_nv_dang_ky} đã gắn cho tài khoản khác`):
        !samePb?h("span",{class:"pc warn"},`⚠ Mã ${m.ma_nv_dang_ky} (${m.nv_ten}) thuộc ${pbName(m.nv_pb)||"phòng khác"}`):
        h("span",{class:"pc ok"},`✓ Mã ${m.ma_nv_dang_ky} khớp: ${m.nv_ten}`);
      return h("div",{class:"pend-item"},avatar(m.ho_ten||m.email),
        h("div",{class:"pi-main"},h("div",{},h("strong",{},m.ho_ten||"(chưa ghi tên)"),h("span",{class:"small muted"}," · "+m.email)),
          h("div",{class:"small muted"},`Đăng ký vào ${pbName(m.pb_dang_ky)||"(không chọn phòng)"} lúc ${new Date(m.tao_luc).toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit"})}`),check),
        h("div",{class:"pi-acts"},h("button",{class:"btn",type:"button",disabled:!canOk,title:canOk?"Duyệt thành Nhân viên":"Mã NV chưa hợp lệ, không duyệt được",onclick:()=>act(m,true)},"Duyệt"),
          h("button",{class:"ghost danger",type:"button",onclick:()=>act(m,false)},"Từ chối")));})),
    list.length&&!adm?h("p",{class:"hint",style:"margin-top:10px"},"Duyệt xong, người đó trở thành Nhân viên, chỉ xem được KPI của mình và công việc của phòng. Mã NV sai hoặc thuộc phòng khác thì nhờ Admin xử lý."):null);}

/* =====================================================================
   🎓 ĐÀO TẠO (đợt 1): thư viện tài liệu, ngân hàng câu hỏi, ôn tập
   ===================================================================== */
const DT_TT={nhap:["Nháp","warn"],da_duyet:["Đã duyệt","ok"],het_hieu_luc:["Hết hiệu lực",""]};
const DT_KHO={1:"Dễ",2:"Vừa",3:"Khó",4:"Rất khó"};
const fmtBytes=n=>n==null?"":n<1024*1024?Math.max(1,Math.round(n/1024))+" KB":(n/1048576).toFixed(1)+" MB";
function dtLoad(bp){S.dt=S.dt||{};if(S.dt.loading)return;S.dt.loading=true;
  sbRpc("dt_load",{p_bp:bp||S.dtBp||null}).then(d=>{S.dt={data:d,at:Date.now()};S.dtBp=d.bp;})
    .catch(e=>{S.dt={err:/dt_load|function/.test(String(e.message||""))?"Chưa có mục Đào tạo trong cơ sở dữ liệu. Admin chạy file dao_tao.sql trong Supabase.":errMsg(e)};})
    .finally(()=>{if(S.dt)S.dt.loading=false;if(S.view==="daotao")render();});}
const dtReload=()=>{S.dt=null;S.dtBpsDraft=null;dtLoad(S.dtBp);};
/* ---------- Storage (bucket riêng tư "dao-tao") ---------- */
async function stCall(method,path,body,headers={}){const tok=await ensureToken();
  const r=await fetch(SB_URL+"/storage/v1/"+path,{method,headers:{apikey:SB_KEY,Authorization:"Bearer "+(tok||SB_KEY),...headers},body});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw {code:"server",message:j.message||j.error||("Lỗi lưu file "+r.status)};return j;}
const stPath=p=>p.split("/").map(encodeURIComponent).join("/");
const stUpload=(path,file)=>stCall("POST","object/dao-tao/"+stPath(path),file,{"Content-Type":file.type||"application/octet-stream","x-upsert":"false"});
async function stOpen(path){const j=await stCall("POST","object/sign/dao-tao/"+stPath(path),JSON.stringify({expiresIn:3600}),{"Content-Type":"application/json"});
  const u=j.signedURL||j.signedUrl;window.open(/^https?:/.test(u)?u:SB_URL+"/storage/v1"+u,"_blank","noopener");}
const stRemove=path=>stCall("DELETE","object/dao-tao",JSON.stringify({prefixes:[path]}),{"Content-Type":"application/json"});
const slug=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").replace(/[^A-Za-z0-9._-]+/g,"-").replace(/-+/g,"-").slice(-80)||"tai-lieu";

function dtLibView(D){
  const out=h("div",{class:"stack"});
  const staff=staffMode(),role=D.role,canEdit=!!role,canApprove=role==="admin"||role==="truong";const tr=D.track||{};
  const tabs=[["thu_viec","Thử việc"],["chinh_thuc","Chính thức"]];if(staff&&tr.thu_viec)tabs.splice(1,1);
  if(!S.dtTab||!tabs.some(t=>t[0]===S.dtTab))S.dtTab=staff&&!tr.thu_viec&&!canEdit?"chinh_thuc":"thu_viec";
  if(canEdit&&S.dtTab==="chinh_thuc"){const W=S.dtWeak&&S.dtWeak.bp===D.bp?S.dtWeak.l:null;
    if(!W&&!S.dtWeakL){S.dtWeakL=true;sbRpc("dt_weak",{p_bp:D.bp,p_ngay:60}).then(l=>{S.dtWeak={bp:D.bp,l:l||[]};}).catch(()=>{S.dtWeak={bp:D.bp,l:[]};}).finally(()=>{S.dtWeakL=false;render();});}
    if(W&&W.length)out.append(h("div",{class:"panel dt-suggest"},h("strong",{},"📌 Gợi ý nội dung tháng này: chủ đề yếu trong 60 ngày qua (dưới 65% trả lời đúng)"),
      h("div",{class:"dt-chips",style:"margin-top:8px"},W.slice(0,12).map(c=>h("span",{class:"chip warn"},`${c.chu_de} · ${c.ky} · ${fmtDiem(c.pct)}% đúng`))),
      h("p",{class:"small muted",style:"margin-top:6px"},"Bổ sung tài liệu và câu hỏi cho các chủ đề này trong tháng; bài kiểm tra tháng lấy 40% kiến thức nền nên sẽ nhắc lại.")));}
  out.append(h("div",{class:"row"},seg(tabs,S.dtTab,v=>{S.dtTab=v;S.dtKy=null;render();},"Thư viện"),
    canEdit?h("span",{class:"chip info"},{admin:"Bạn là Admin",truong:"Bạn là Trưởng bộ phận",phutrach:"Bạn phụ trách đào tạo"}[role]):null,
    staff&&tr.thu_viec?h("span",{class:"chip ok"},`Bạn đang ở tuần ${tr.tuan}/8 thử việc`):null));
  const gd=S.dtTab;
  const LT=(D.lotrinh||{})[D.bp]||(D.lotrinh||{})._mau||[];
  let kys;
  if(gd==="thu_viec")kys=Array.from({length:8},(_,i)=>{const t=LT.find(x=>+x.tuan===i+1)||{};return {ky:"T"+(i+1),nhan:"T"+(i+1),ten:t.ten||`Tuần ${i+1}`,mo_ta:t.mo_ta||"",khoa:staff&&tr.thu_viec&&i+1>(+tr.tuan||1)};});
  else{const ms=new Set([thisMonth(),...D.tailieu.filter(x=>x.giai_doan==="chinh_thuc").map(x=>x.ky),...D.cauhoi.filter(x=>x.giai_doan==="chinh_thuc").map(x=>x.ky),...(S.dtExtraM||[])]);
    if(canEdit)ms.add(shiftMonth(thisMonth(),1));
    kys=[...ms].sort().reverse().map(m=>({ky:m,nhan:"T"+(+m.slice(5)),ten:monthLabel(m),mo_ta:"Kiến thức cập nhật trong tháng",khoa:false}));}
  if(!S.dtKy||!kys.some(k=>k.ky===S.dtKy))S.dtKy=(gd==="thu_viec"&&staff&&tr.thu_viec)?"T"+(tr.tuan||1):gd==="chinh_thuc"?thisMonth():kys[0].ky;
  const inKy=(arr,k)=>arr.filter(x=>x.giai_doan===gd&&x.ky===k);
  const left=h("div",{class:"panel dt-weeks"},kys.map(k=>{const tl=inKy(D.tailieu,k.ky),ch=inKy(D.cauhoi,k.ky).filter(q=>q.trang_thai==="da_duyet");
      return h("button",{type:"button",class:"dt-week"+(k.ky===S.dtKy?" on":"")+(k.khoa?" locked":""),disabled:k.khoa,title:k.khoa?"Tuần này chưa mở":"",onclick:()=>{S.dtKy=k.ky;render();}},
        h("span",{class:"dw-n"},k.nhan),h("span",{class:"dw-t"},k.ten),h("span",{class:"dw-c"},k.khoa?"🔒":`${tl.length} tl · ${ch.length} câu`));}),
    gd==="chinh_thuc"&&canEdit?h("button",{class:"ghost",type:"button",style:"margin-top:8px",onclick:()=>{const v=prompt("Thêm tháng (dạng yyyy-mm, ví dụ 2027-01):",shiftMonth(thisMonth(),2));
      if(v&&/^\d{4}-\d{2}$/.test(v.trim())){S.dtExtraM=[...(S.dtExtraM||[]),v.trim()];S.dtKy=v.trim();render();}}},"＋ Thêm tháng"):null);
  const K=kys.find(k=>k.ky===S.dtKy);
  out.append(h("div",{class:"dt-layout"},left,dtWeekPanel(D,gd,K,{canEdit,canApprove,staff})));
  return out;}

function dtWeekPanel(D,gd,K,P){
  const box=h("div",{class:"stack"});
  const docs=D.tailieu.filter(x=>x.giai_doan===gd&&x.ky===K.ky);const qs=D.cauhoi.filter(x=>x.giai_doan===gd&&x.ky===K.ky);
  const ok=qs.filter(q=>q.trang_thai==="da_duyet"),wait=qs.filter(q=>q.trang_thai==="cho_duyet"),bad=qs.filter(q=>q.bao_sai>0&&q.trang_thai!=="loai");
  box.append(h("div",{},h("h2",{class:"dt-title"},gd==="thu_viec"?`Tuần ${K.ky.slice(1)} · ${K.ten}`:K.ten),
    h("p",{class:"muted"},K.mo_ta||"",gd==="thu_viec"?" Học tài liệu trong tuần, ôn tập không giới hạn, làm bài kiểm tra vào cuối tuần.":"")));
  const act=async(fn,msg)=>{try{S.busy=true;await fn();toast(msg);dtReload();}catch(e){toast(errMsg(e));}finally{S.busy=false;}};
  // tài liệu
  box.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"📚 Tài liệu ",h("span",{class:"small muted"},`${docs.length} tài liệu`)),
      P.canEdit?h("button",{class:"btn",type:"button",onclick:()=>dtDocEditor(D,gd,K.ky)},"＋ Thêm tài liệu"):null),
    !docs.length?h("p",{class:"muted"},P.canEdit?"Chưa có tài liệu. Thêm file PDF, Word, PowerPoint, ảnh, video (tối đa 50 MB), hoặc dán đường dẫn Google Drive, SharePoint, YouTube. Nhân viên mở PDF và ảnh sẽ thấy tên mình đóng dấu trên tài liệu; nên chuyển Word, PowerPoint sang PDF nếu cần đóng dấu.":"Chưa có tài liệu cho phần này."):
    h("div",{class:"dt-docs"},docs.map(d=>{const st=DT_TT[d.trang_thai]||["",""];
      return h("div",{class:"dt-doc"},h("span",{class:"dd-ic"},d.loai==="link"?"🔗":/pdf/.test(d.mime)?"📕":/word|docx?$/.test(d.mime+d.ten_file)?"📘":/sheet|xlsx?$/.test(d.mime+d.ten_file)?"📗":/presentation|pptx?$/.test(d.mime+d.ten_file)?"📙":/video/.test(d.mime)?"🎬":/image/.test(d.mime)?"🖼️":"📄"),
        h("div",{class:"dd-main"},h("button",{class:"linkish dd-name",type:"button",onclick:()=>dtOpenDoc(d,D)},d.ten),
          h("div",{class:"small muted"},[d.chu_de,d.loai==="file"?`${d.ten_file} · ${fmtBytes(d.kich_thuoc)}`:"Đường dẫn ngoài",d.phien_ban>1?`phiên bản ${d.phien_ban}`:"",`${d.tao_boi}`].filter(Boolean).join(" · ")),
          d.ghi_chu?h("div",{class:"small"},d.ghi_chu):null),
        P.canEdit?h("span",{class:"chip "+st[1]},st[0]):null,
        P.canEdit?h("div",{class:"dd-acts"},
          P.canApprove&&d.trang_thai!=="da_duyet"?h("button",{class:"ghost sm",type:"button",onclick:()=>act(()=>sbRpc("dt_save_doc",{p:{id:d.id,trang_thai:"da_duyet"}}),"Đã duyệt tài liệu. Nhân viên thấy được từ bây giờ.")},"✓ Duyệt"):null,
          P.canApprove&&d.trang_thai==="da_duyet"?h("button",{class:"ghost sm",type:"button",onclick:()=>{if(confirm("Chuyển tài liệu sang Hết hiệu lực? Các câu hỏi lấy từ tài liệu này sẽ về Chờ duyệt để rà soát."))act(()=>sbRpc("dt_save_doc",{p:{id:d.id,trang_thai:"het_hieu_luc"}}),"Đã chuyển sang Hết hiệu lực.");}},"Hết hiệu lực"):null,
          h("button",{class:"ghost sm",type:"button",onclick:()=>dtDocEditor(D,gd,K.ky,d)},"Sửa"),
          h("button",{class:"ghost sm danger",type:"button",onclick:()=>{if(!confirm(`Xóa tài liệu “${d.ten}”?`))return;
            act(async()=>{const p=await sbRpc("dt_delete_doc",{p_id:d.id});if(p)await stRemove(p).catch(()=>{});},"Đã xóa tài liệu.");}},"Xóa")):null);}))));
  // câu hỏi
  box.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"❓ Câu hỏi ôn tập"),
      h("div",{class:"row",style:"gap:8px"},
        P.canEdit?h("button",{class:"ghost",type:"button",onclick:()=>dtImport(D,gd,K.ky,docs)},"📥 Nhập câu hỏi"):null,
        P.canEdit&&(wait.length||bad.length)?h("button",{class:"ghost",type:"button",onclick:()=>dtReview(D,qs)},`Duyệt câu hỏi (${wait.length+bad.length})`):null,
        P.canEdit&&ok.length?h("button",{class:"ghost",type:"button",onclick:()=>dtReview(D,qs,true)},"Xem ngân hàng"):null,
        (()=>{const na=ok.filter(q=>q.loai!=="tu_luan").length;return h("button",{class:"btn",type:"button",disabled:!na,onclick:()=>dtTake(()=>sbRpc("dt_pr_create",{p:{bp:D.bp,chuong:[{gd,ky:K.ky}],so_cau:Math.min(na,30),thoi_gian:Math.max(10,Math.min(na,30)),ten:"Ôn tập "+K.ten}}),"Ôn tập "+K.ten)},`▶ Ôn tập (${na} câu)`);})())),
    h("div",{class:"dt-qstats"},[[ok.length,"câu đã duyệt"],...(P.canEdit?[[wait.length,"câu chờ duyệt"],[bad.length,"câu bị báo sai"]]:[]),[ok.filter(q=>q.loai==="tinh_huong").length,"câu tình huống"],
      ...(!P.canEdit?[[ok.filter(q=>D.ontap[q.id]&&D.ontap[q.id].cuoi_dung).length,"câu bạn đã làm đúng"]]:[])]
      .map(([n,l])=>h("div",{},h("strong",{},String(n)),h("span",{},l)))),
    P.canEdit&&!qs.length?h("p",{class:"small muted"},"Dùng Claude soạn câu hỏi từ tài liệu (bấm “📥 Nhập câu hỏi” để lấy câu lệnh mẫu), rồi nhập file Excel hoặc dán bảng vào đây. Câu hỏi nhập vào ở trạng thái Chờ duyệt."):null));
  box.append(h("div",{class:"panel dt-exam"},h("div",{class:"panel-head"},h("h3",{},"📝 Bài kiểm tra "+(gd==="thu_viec"?"tuần":"tháng")),h("button",{class:"ghost sm",type:"button",onclick:()=>{S.dtMain="kythi";S.dtExam=null;render();}},"Xem ở tab Kỳ thi ›")),
    h("p",{class:"small muted"},gd==="thu_viec"?"15 câu · 20 phút · đạt từ 70% · tối đa 2 lượt (tuần 8: bài tổng hợp 40 câu, đạt 75%). Đề rút ngẫu nhiên: khoảng 70% kiến thức tuần này, còn lại từ các tuần trước.":"25 câu · 30 phút · đạt từ 75% · 1 lượt. 60% kiến thức mới trong tháng, 40% kiến thức nền nhắc lại.")));
  return box;}

/* ---------- thêm / sửa tài liệu ---------- */
function dtDocEditor(D,gd,ky,d){
  const isNew=!d;d=d||{ten:"",chu_de:"",ghi_chu:"",loai:"file",duong_dan:""};const v={...d};let file=null;
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const tt=h("input",{type:"text",value:v.ten,placeholder:"Ví dụ: Quy trình xử lý ticket",oninput:e=>{v.ten=e.target.value;}});
  const cd=h("input",{type:"text",value:v.chu_de,placeholder:"Ví dụ: Ticket, SLA",oninput:e=>{v.chu_de=e.target.value;}});
  const gc=h("textarea",{placeholder:"Ghi chú cho người học (không bắt buộc)",oninput:e=>{v.ghi_chu=e.target.value;}});gc.value=v.ghi_chu||"";
  const fi=h("input",{type:"file",accept:".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.png,.jpg,.jpeg,.mp4,.webm,.txt",onchange:e=>{file=e.target.files[0]||null;
    if(file&&file.size>50*1048576){toast("File lớn hơn 50 MB. Với video dài, hãy dán đường dẫn YouTube hoặc Drive.");e.target.value="";file=null;return;}
    if(file&&!v.ten.trim()){v.ten=file.name.replace(/\.[^.]+$/,"");tt.value=v.ten;}}});
  const li=h("input",{type:"url",value:v.loai==="link"?v.duong_dan:"",placeholder:"https://drive.google.com/…",oninput:e=>{v.link=e.target.value;}});
  const fileBox=h("label",{class:"field wide"},isNew?"Chọn file (tối đa 50 MB)":"Thay file mới (không bắt buộc)",fi);const linkBox=h("label",{class:"field wide"},"Đường dẫn",li);
  const sync=()=>{fileBox.hidden=v.loai!=="file";linkBox.hidden=v.loai!=="link";};
  const kind=seg([["file","📎 Tải file lên"],["link","🔗 Dán đường dẫn"]],v.loai,x=>{v.loai=x;kind.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===x)));sync();},"Loại tài liệu");
  kind.querySelectorAll("button").forEach((b,i)=>{b.dataset.v=i?"link":"file";});
  const save=h("button",{class:"btn",type:"button",onclick:async()=>{
    if(!v.ten.trim()){toast("Nhập tên tài liệu.");return;}
    const p={ten:v.ten.trim(),chu_de:v.chu_de||"",ghi_chu:v.ghi_chu||"",loai:v.loai};
    if(isNew){p.bp=D.bp;p.giai_doan=gd;p.ky=ky;p.new_id=crypto.randomUUID();}else p.id=d.id;
    if(v.loai==="link"){const u=(v.link??(d.loai==="link"?d.duong_dan:"")).trim();if(!/^https?:\/\//.test(u)){toast("Dán đường dẫn bắt đầu bằng https://");return;}
      Object.assign(p,{duong_dan:u,ten_file:"",kich_thuoc:null,mime:""});}
    else if(file){const id=p.new_id||d.id;const path=`${D.bp}/${id}/${Date.now().toString(36)}-${slug(file.name)}`;
      save.disabled=true;save.textContent="Đang tải file lên…";
      try{await stUpload(path,file);}catch(e){save.disabled=false;save.textContent="Lưu";toast(errMsg(e));return;}
      Object.assign(p,{duong_dan:path,ten_file:file.name,kich_thuoc:file.size,mime:file.type||""});}
    else if(isNew||d.loai!=="file"){toast("Chọn file để tải lên.");return;}
    save.disabled=true;save.textContent="Đang lưu…";
    try{await sbRpc("dt_save_doc",{p});if(!isNew&&file&&d.loai==="file"&&d.duong_dan)stRemove(d.duong_dan).catch(()=>{});
      back.remove();toast(isNew?"Đã thêm tài liệu (trạng thái Nháp, chờ Trưởng bộ phận duyệt).":"Đã lưu tài liệu.");dtReload();}
    catch(e){save.disabled=false;save.textContent="Lưu";toast(errMsg(e));}}},"Lưu");
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Tài liệu",style:"max-width:620px"},
    h("div",{class:"cvm-head"},h("h3",{},isNew?"＋ Thêm tài liệu":"Sửa tài liệu"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("div",{class:"cvm-grid"},h("label",{class:"field wide"},"Tên tài liệu *",tt),h("label",{class:"field"},"Chủ đề",cd),
      h("div",{class:"field wide"},kind),fileBox,linkBox,h("label",{class:"field wide"},"Ghi chú",gc))),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),save)));
  document.body.append(back);sync();setTimeout(()=>tt.focus(),30);}

/* ---------- nhập câu hỏi: file Excel hoặc dán bảng ---------- */
const DT_COLS=["Loại (Trắc nghiệm/Tình huống/Tự luận)","Câu hỏi","Đáp án A","Đáp án B","Đáp án C","Đáp án D","Đáp án đúng (A-D)","Giải thích","Nguồn (mục trong tài liệu)","Độ khó (Dễ/Vừa/Khó/Rất khó)","Chủ đề","Điểm (không bắt buộc)"];
function dtPrompt(n){return `Bạn là người phụ trách đào tạo nhân viên Hỗ trợ khách hàng. Dựa DUY NHẤT vào tài liệu đính kèm, hãy soạn ${n} câu hỏi ôn tập bằng tiếng Việt.

Yêu cầu:
- Mỗi câu có đúng 4 đáp án A, B, C, D và chỉ 1 đáp án đúng; các đáp án sai phải hợp lý, dễ nhầm.
- Khoảng 30% là câu tình huống (khách hàng gặp vấn đề, nhân viên xử lý thế nào); còn lại là trắc nghiệm kiến thức.
- Thêm 1–2 câu Tự luận: để trống 4 cột đáp án và cột "Đáp án đúng", ghi đáp án gợi ý để chấm vào cột "Giải thích".
- Trộn độ khó: khoảng 25% Dễ, 40% Vừa, 25% Khó, 10% Rất khó.
- Cột "Nguồn" ghi rõ mục hoặc trang trong tài liệu mà câu hỏi dựa vào.
- Cột "Giải thích" nói ngắn gọn vì sao đáp án đúng.
- Không bịa thông tin không có trong tài liệu.

Trả về một bảng (hoặc file Excel) gồm đúng 12 cột theo thứ tự (cột Điểm có thể để trống):
${DT_COLS.join(" | ")}

Cột "Đáp án đúng" chỉ ghi một chữ cái A, B, C hoặc D (để trống với câu Tự luận).`;}
function dtTemplate(){if(!window.XLSX){toast("Không tải được thư viện Excel.");return;}
  const ws=XLSX.utils.aoa_to_sheet([DT_COLS,["Trắc nghiệm","Hóa đơn điện tử có mã của cơ quan thuế được cấp khi nào?","Trước khi gửi cho người mua","Sau khi người mua nhận","Cuối tháng","Khi kê khai thuế","A","Theo quy định, hóa đơn có mã phải được cơ quan thuế cấp mã trước khi gửi người mua.","Mục 2.1, trang 5","Vừa","Hóa đơn có mã",""],["Tự luận","Trình bày các bước xử lý khi khách báo không phát hành được hóa đơn.","","","","","","Gợi ý chấm: tiếp nhận, xác minh, hỏi mã lỗi, kiểm tra chữ ký số, chuyển cấp 2 nếu cần.","Mục 3","Khó","Xử lý lỗi","5"]]);
  ws["!cols"]=[{wch:16},{wch:50},{wch:26},{wch:26},{wch:26},{wch:26},{wch:10},{wch:40},{wch:22},{wch:12},{wch:18},{wch:10}];
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Cau hoi");
  saveFile("Mau_cau_hoi_dao_tao.xlsx",XLSX.write(wb,{bookType:"xlsx",type:"array"}),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");}
function dtParseRows(rows){
  rows=rows.filter(r=>r&&r.some(c=>String(c??"").trim()));if(!rows.length)return [];
  const isHead=r=>r.some(c=>/câu hỏi/i.test(String(c)))&&r.some(c=>/đáp án/i.test(String(c)));
  if(isHead(rows[0]))rows=rows.slice(1);
  return rows.map((r,i)=>{const c=k=>String(r[k]??"").trim();
    const opts=[c(2),c(3),c(4),c(5)].filter(Boolean);const L=c(6).toUpperCase().replace(/[^A-D]/g,"");const idx=L?"ABCD".indexOf(L[0]):-1;
    const kho=/rất khó|rat kho|^4$/i.test(c(9))?4:/dễ|de|^1$/i.test(c(9))?1:/khó|kho|^3$/i.test(c(9))?3:2;
    const essay=/tự luận|tu luan/i.test(c(0));
    const q={loai:essay?"tu_luan":/tình huống|tinh huong/i.test(c(0))?"tinh_huong":"trac_nghiem",diem:c(11)&&isFinite(+c(11).replace(",","."))?+c(11).replace(",","."):null,noi_dung:c(1),lua_chon:[c(2),c(3),c(4),c(5)].slice(0,Math.max(2,[c(2),c(3),c(4),c(5)].map(Boolean).lastIndexOf(true)+1)),
      dap_an:idx,giai_thich:c(7),nguon:c(8),do_kho:kho,chu_de:c(10)};
    if(essay){q.lua_chon=[];q.dap_an=0;q.loi=!q.noi_dung?"Thiếu câu hỏi":"";q.dong=i+1;return q;}
    q.loi=!q.noi_dung?"Thiếu câu hỏi":opts.length<2?"Cần ít nhất 2 đáp án":idx<0?"Chưa ghi đáp án đúng (A-D)":!q.lua_chon[idx]?"Đáp án đúng trỏ vào ô trống":"";
    q.dong=i+1;return q;});}
function dtImport(D,gd,ky,docs){
  let rows=[];const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const tl=h("select",{},h("option",{value:""},"(không gắn tài liệu)"),docs.map(d=>h("option",{value:d.id},d.ten)));if(docs.length===1)tl.value=docs[0].id;
  const preview=h("div",{});const n=h("input",{type:"number",min:"5",max:"60",value:"20",style:"width:80px"});
  const show=()=>{const okR=rows.filter(r=>!r.loi);
    preview.replaceChildren(!rows.length?h("p",{class:"small muted"},"Chưa có câu hỏi nào được đọc."):h("div",{},
      h("p",{},h("strong",{},`${okR.length} câu hợp lệ`),rows.length>okR.length?h("span",{class:"pc bad"},` · ${rows.length-okR.length} dòng lỗi (sẽ bỏ qua)`):null),
      h("div",{class:"scroll dt-prev"},h("table",{class:"grid"},h("thead",{},h("tr",{},["#","Loại","Câu hỏi","Đáp án đúng","Độ khó","Kiểm tra"].map((x,i)=>h("th",{class:i===2?"l":""},x)))),
        h("tbody",{},rows.slice(0,200).map(r=>h("tr",{},h("td",{},String(r.dong)),h("td",{},{tinh_huong:"Tình huống",tu_luan:"Tự luận"}[r.loai]||"Trắc nghiệm"),h("td",{class:"l"},r.noi_dung.slice(0,120)),
          h("td",{},r.loai==="tu_luan"?"(chấm tay)":r.dap_an>=0?"ABCD"[r.dap_an]+". "+String(r.lua_chon[r.dap_an]||"").slice(0,40):"—"),h("td",{},DT_KHO[r.do_kho]),h("td",{},r.loi?h("span",{class:"pc bad"},r.loi):h("span",{class:"pc ok"},"✓")))))))));
    imp.disabled=!okR.length;imp.textContent=`Nhập ${okR.length} câu vào Chờ duyệt`;};
  const fi=h("input",{type:"file",accept:".xlsx,.xls,.csv",onchange:async e=>{const f=e.target.files[0];if(!f)return;
    try{const wb=XLSX.read(await f.arrayBuffer(),{type:"array"});const ws=wb.Sheets[wb.SheetNames[0]];rows=dtParseRows(XLSX.utils.sheet_to_json(ws,{header:1,defval:""}));show();}
    catch(err){toast("Không đọc được file: "+err.message);}}});
  const ta=h("textarea",{placeholder:"Dán bảng câu hỏi (sao chép từ Claude hoặc Excel, gồm 12 cột như mẫu)…",style:"min-height:110px",oninput:e=>{
    rows=dtParseRows(e.target.value.split(/\r?\n/).map(l=>l.split("\t")));show();}});
  const imp=h("button",{class:"btn",type:"button",disabled:true,onclick:async()=>{const okR=rows.filter(r=>!r.loi).map(({loi,dong,...r})=>r);
    imp.disabled=true;imp.textContent="Đang nhập…";
    try{let c=0;for(let i=0;i<okR.length;i+=100)c+=await sbRpc("dt_import_q",{p_bp:D.bp,p_gd:gd,p_ky:ky,p_tai_lieu:tl.value||null,p_rows:okR.slice(i,i+100)});
      back.remove();toast(`Đã nhập ${c} câu vào Chờ duyệt.`);dtReload();}catch(e){imp.disabled=false;show();toast(errMsg(e));}}},"Nhập");
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Nhập câu hỏi",style:"max-width:820px"},
    h("div",{class:"cvm-head"},h("h3",{},"📥 Nhập câu hỏi"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},
      h("div",{class:"dt-steps"},
        h("div",{},h("strong",{},"Bước 1. Soạn câu hỏi bằng Claude"),h("p",{class:"small muted"},"Mở Claude, tải tài liệu lên, dán câu lệnh mẫu dưới đây."),
          h("div",{class:"row"},h("label",{class:"field"},"Số câu",n),h("button",{class:"ghost",type:"button",onclick:()=>{navigator.clipboard&&navigator.clipboard.writeText(dtPrompt(+n.value||20)).then(()=>toast("Đã chép câu lệnh mẫu. Dán vào Claude cùng tài liệu."));}},"📋 Chép câu lệnh mẫu"),
            h("button",{class:"ghost",type:"button",onclick:dtTemplate},"⬇ Tải file Excel mẫu"))),
        h("div",{},h("strong",{},"Bước 2. Đưa câu hỏi vào web"),h("p",{class:"small muted"},"Chọn file Excel Claude tạo ra, hoặc sao chép bảng trong khung chat rồi dán vào ô bên dưới."),
          h("div",{class:"cvm-grid"},h("label",{class:"field"},"Gắn với tài liệu (ghi nguồn)",tl),h("label",{class:"field"},"File Excel",fi),h("label",{class:"field wide"},"Hoặc dán bảng",ta)))),
      preview),
    h("div",{class:"cvm-foot"},h("span",{class:"small muted"},"Câu hỏi nhập vào ở trạng thái Chờ duyệt, nhân viên chưa thấy cho tới khi được duyệt."),h("span",{class:"spacer"}),
      h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Đóng"),imp)));
  document.body.append(back);show();}

/* ---------- duyệt / xem ngân hàng câu hỏi ---------- */
function dtReview(D,qs,all){
  let list=all?qs.filter(q=>q.trang_thai==="da_duyet"):qs.filter(q=>q.trang_thai==="cho_duyet"||(q.bao_sai>0&&q.trang_thai!=="loai"));
  const sel=new Set();const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)close();}});let changed=false;
  const close=()=>{back.remove();if(changed)dtReload();};
  const body=h("div",{class:"cvm-body dt-rev"});
  const doc=id=>(D.tailieu.find(d=>d.id===id)||{}).ten;
  const act=async(st,ids)=>{if(!ids.length){toast("Chọn câu hỏi trước.");return;}
    try{S.busy=true;const n=st==="xoa"?await sbRpc("dt_delete_q",{p_ids:ids}):await sbRpc("dt_review_q",{p_ids:ids,p_trang_thai:st});changed=true;
      toast(`${st==="da_duyet"?"Đã duyệt":st==="loai"?"Đã loại":st==="xoa"?"Đã xóa":"Đã chuyển về chờ duyệt"} ${n} câu.`);
      list=list.filter(q=>!ids.includes(q.id));ids.forEach(i=>sel.delete(i));draw();}catch(e){toast(errMsg(e));}finally{S.busy=false;}};
  const draw=()=>{body.replaceChildren(!list.length?h("div",{class:"empty"},h("p",{class:"muted"},all?"Chưa có câu nào trong ngân hàng.":"Đã xử lý hết câu chờ duyệt. 🎉")):null,
    ...list.map((q,i)=>{const cb=h("input",{type:"checkbox",checked:sel.has(q.id),onchange:e=>{e.target.checked?sel.add(q.id):sel.delete(q.id);}});
      return h("div",{class:"dt-q"+(q.bao_sai>0?" reported":"")},h("div",{class:"dq-top"},cb,h("strong",{},`${i+1}. `,q.loai==="tinh_huong"?h("span",{class:"tag"},"Tình huống"):null," ",q.noi_dung),
          h("span",{class:"small muted"},DT_KHO[q.do_kho])),
        h("ol",{class:"dq-opts",type:"A"},q.lua_chon.map((o,k)=>h("li",{class:k===q.dap_an?"right":""},o,k===q.dap_an?" ✓":""))),
        q.giai_thich?h("p",{class:"small"},"💡 ",q.giai_thich):null,
        h("p",{class:"small muted"},[q.nguon?"Nguồn: "+q.nguon:"",doc(q.tai_lieu_id)?"Tài liệu: "+doc(q.tai_lieu_id):"",q.chu_de].filter(Boolean).join(" · "),
          q.bao_sai>0?h("span",{class:"pc bad"},` · ⚠ ${q.bao_sai} lượt báo sai`):null),
        h("div",{class:"row",style:"gap:6px"},
          q.trang_thai!=="da_duyet"||q.bao_sai>0?h("button",{class:"ghost sm",type:"button",onclick:()=>act("da_duyet",[q.id])},"✓ Duyệt"):null,
          h("button",{class:"ghost sm",type:"button",onclick:()=>dtQEdit(q,()=>{changed=true;draw();})},"Sửa"),
          all?h("button",{class:"ghost sm",type:"button",onclick:()=>act("cho_duyet",[q.id])},"Đưa về chờ duyệt"):h("button",{class:"ghost sm",type:"button",onclick:()=>act("loai",[q.id])},"Loại"),
          h("button",{class:"ghost sm danger",type:"button",onclick:()=>{if(confirm("Xóa hẳn câu hỏi này?"))act("xoa",[q.id]);}},"Xóa")));}));};
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Duyệt câu hỏi",style:"max-width:860px"},
    h("div",{class:"cvm-head"},h("h3",{},all?"Ngân hàng câu hỏi đã duyệt":"Duyệt câu hỏi"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:close},"×")),body,
    all?h("div",{class:"cvm-foot"},h("button",{class:"ghost",type:"button",onclick:()=>{const allOn=list.length&&list.every(q=>sel.has(q.id));list.forEach(q=>allOn?sel.delete(q.id):sel.add(q.id));draw();}},"Chọn / bỏ chọn tất cả"),h("span",{class:"spacer"}),
      h("button",{class:"ghost",type:"button",onclick:()=>act("cho_duyet",[...sel])},"Đưa về chờ duyệt"),h("button",{class:"ghost",type:"button",onclick:()=>act("loai",[...sel])},"Loại"),
      h("button",{class:"btn danger-btn",type:"button",onclick:()=>{if(!sel.size){toast("Chọn câu hỏi trước.");return;}
        if(!confirm(`Xóa hẳn ${sel.size} câu hỏi đã chọn?\n\nĐiểm các bài thi, ôn tập cũ vẫn giữ nguyên, nhưng khi xem lại bài sẽ không còn các câu này. Nếu chỉ muốn ngừng dùng, hãy chọn “Loại” hoặc “Đưa về chờ duyệt”.`))return;act("xoa",[...sel]);}},"🗑 Xóa các câu đã chọn")):
    h("div",{class:"cvm-foot"},h("button",{class:"ghost",type:"button",onclick:()=>{list.forEach(q=>sel.add(q.id));draw();}},"Chọn tất cả"),h("span",{class:"spacer"}),
      h("button",{class:"ghost",type:"button",onclick:()=>act("loai",[...sel])},"Loại các câu đã chọn"),h("button",{class:"btn",type:"button",onclick:()=>act("da_duyet",[...sel])},"✓ Duyệt các câu đã chọn"))));
  document.body.append(back);draw();}
function dtQEdit(q,done){
  const v={...q,lua_chon:[...q.lua_chon]};while(v.lua_chon.length<4)v.lua_chon.push("");
  const back=h("div",{class:"cv-modal-back",style:"z-index:80"});
  const inp=(k,ph)=>{const e=h("input",{type:"text",value:v[k]||"",placeholder:ph||"",oninput:x=>{v[k]=x.target.value;}});return e;};
  const nd=h("textarea",{oninput:e=>{v.noi_dung=e.target.value;}});nd.value=v.noi_dung;
  const opts=v.lua_chon.map((o,i)=>h("label",{class:"field"},"Đáp án "+"ABCD"[i],h("input",{type:"text",value:o,oninput:e=>{v.lua_chon[i]=e.target.value;}})));
  const da=h("select",{onchange:e=>{v.dap_an=+e.target.value;}},[0,1,2,3].map(i=>h("option",{value:String(i)},"ABCD"[i])));da.value=String(v.dap_an);
  const kho=h("select",{onchange:e=>{v.do_kho=+e.target.value;}},[1,2,3,4].map(i=>h("option",{value:String(i)},DT_KHO[i])));kho.value=String(v.do_kho);
  const lo=h("select",{onchange:e=>{v.loai=e.target.value;}},h("option",{value:"trac_nghiem"},"Trắc nghiệm"),h("option",{value:"tinh_huong"},"Tình huống"),h("option",{value:"tu_luan"},"Tự luận (để trống đáp án)"));lo.value=v.loai;
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Sửa câu hỏi",style:"max-width:680px"},
    h("div",{class:"cvm-head"},h("h3",{},"Sửa câu hỏi"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("div",{class:"cvm-grid"},h("label",{class:"field wide"},"Câu hỏi",nd),...opts,h("label",{class:"field"},"Đáp án đúng",da),h("label",{class:"field"},"Loại",lo),
      h("label",{class:"field"},"Độ khó",kho),h("label",{class:"field"},"Điểm (trống = theo độ khó)",inp("diem")),h("label",{class:"field"},"Chủ đề",inp("chu_de")),h("label",{class:"field wide"},"Giải thích",inp("giai_thich")),h("label",{class:"field wide"},"Nguồn",inp("nguon")))),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),h("button",{class:"btn",type:"button",onclick:async()=>{
      const lc=v.lua_chon.map(s=>s.trim());let last=lc.length;while(last>2&&!lc[last-1])last--;const p={...v,lua_chon:v.loai==="tu_luan"?[]:lc.slice(0,last),diem:v.diem===""||v.diem==null?null:+String(v.diem).replace(",",".")};
      try{const r=await sbRpc("dt_save_q",{p});Object.assign(q,r);back.remove();toast("Đã lưu câu hỏi.");done&&done();}catch(e){toast(errMsg(e));}}},"Lưu"))));
  document.body.append(back);}

/* ---------- ôn tập ---------- */
function dtPractice(D,qs,K){
  const st=D.ontap||{};const rnd=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const g1=rnd(qs.filter(q=>st[q.id]&&st[q.id].cuoi_dung===false)),g2=rnd(qs.filter(q=>!st[q.id])),g3=rnd(qs.filter(q=>st[q.id]&&st[q.id].cuoi_dung));
  const queue=[...g1,...g2,...g3];let i=0,right=0;const log=[];let answered=false;
  const back=h("div",{class:"cv-modal-back"});const body=h("div",{class:"cvm-body"});
  const finish=async()=>{if(log.length){try{await sbRpc("dt_practice_log",{p_rows:log});}catch(e){}}back.remove();dtReload();};
  const draw=()=>{answered=false;
    if(i>=queue.length){body.replaceChildren(h("div",{class:"empty"},h("div",{class:"big-emoji"},right/queue.length>=.8?"🎉":right/queue.length>=.5?"👍":"💪"),
      h("h2",{},`Bạn trả lời đúng ${right}/${queue.length} câu (${Math.round(right/queue.length*100)}%)`),
      h("p",{class:"muted"},"Lần ôn sau, các câu bạn làm sai sẽ được hỏi lại trước."),h("button",{class:"btn",type:"button",onclick:finish},"Xong")));return;}
    const q=queue[i];const order=rnd(q.lua_chon.map((o,k)=>k));
    const fb=h("div",{});
    const btns=order.map(k=>h("button",{type:"button",class:"dt-opt",onclick:()=>{if(answered)return;answered=true;const ok=k===q.dap_an;if(ok)right++;log.push({q:q.id,dung:ok});
      btns.forEach((b,j)=>{const kk=order[j];b.classList.add(kk===q.dap_an?"right":kk===k?"wrong":"dim");b.disabled=true;});
      fb.replaceChildren(h("div",{class:"dt-fb "+(ok?"ok":"bad")},h("strong",{},ok?"✅ Chính xác!":"❌ Chưa đúng. Đáp án đúng: "+q.lua_chon[q.dap_an]),
          q.giai_thich?h("p",{},"💡 "+q.giai_thich):null,q.nguon?h("p",{class:"small muted"},"Nguồn: "+q.nguon):null),
        h("div",{class:"row",style:"margin-top:10px"},h("button",{class:"linkish small",type:"button",onclick:async()=>{const ly=prompt("Câu hỏi này sai ở đâu? (ví dụ: đáp án chưa đúng, nội dung đã cũ)");
            if(ly===null)return;try{await sbRpc("dt_report_q",{p_id:q.id,p_ly_do:ly});toast("Cảm ơn bạn! Người phụ trách sẽ kiểm tra câu này.");}catch(e){toast(errMsg(e));}}},"⚠ Báo câu hỏi sai"),
          h("span",{class:"spacer"}),h("button",{class:"btn",type:"button",onclick:()=>{i++;draw();}},i+1<queue.length?"Câu tiếp ›":"Xem kết quả")));}},
      h("span",{class:"do-l"},"ABCD"[order.indexOf(k)]),q.lua_chon[k]));
    body.replaceChildren(h("div",{class:"dt-prog"},h("span",{style:`width:${i/queue.length*100}%`})),
      h("p",{class:"small muted"},`Câu ${i+1}/${queue.length}`,q.loai==="tinh_huong"?" · Tình huống":"",st[q.id]&&st[q.id].cuoi_dung===false?" · Lần trước bạn làm sai câu này":""),
      h("h3",{class:"dt-qtext"},q.noi_dung),h("div",{class:"dt-opts"},btns),fb);};
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Ôn tập",style:"max-width:720px"},
    h("div",{class:"cvm-head"},h("div",{},h("div",{class:"small muted"},"Ôn tập"),h("h3",{},K.ky.startsWith("T")?`Tuần ${K.ky.slice(1)} · ${K.ten}`:K.ten)),
      h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>{if(log.length&&i<queue.length&&!confirm("Dừng ôn tập? Kết quả các câu đã làm vẫn được lưu."))return;finish();}},"×")),body));
  document.body.append(back);draw();}

/* ---------- thiết lập: bộ phận, lộ trình, người phụ trách ---------- */
function dtSettings(D){
  const out=h("div",{class:"stack"});const adm=isAdmin();
  if(adm){if(!S.dtBpsDraft)S.dtBpsDraft=JSON.parse(JSON.stringify(D.bophan||[]));const bps=S.dtBpsDraft;
    const used=pb=>bps.find(b=>(b.pbs||[]).includes(pb));
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"🏢 Bộ phận đào tạo và phòng ban"),h("span",{class:"small muted"},"Nhân viên thuộc phòng nào thì học theo bộ phận đó")),
      h("div",{class:"dt-set-bps"},bps.map(b=>h("div",{class:"dt-set-bp",style:`--bpc:${b.mau}`},
        h("div",{class:"row",style:"gap:8px"},h("input",{type:"text",value:b.ten,style:"font-weight:700;max-width:160px",oninput:e=>{b.ten=e.target.value;}}),
          h("input",{type:"text",value:b.mo_ta||"",placeholder:"Mô tả",oninput:e=>{b.mo_ta=e.target.value;}})),
        h("div",{class:"dt-pbs"},S.pb.map(p=>{const o=used(p.id);return h("label",{class:"bell-chk"},h("input",{type:"checkbox",checked:(b.pbs||[]).includes(p.id),onchange:e=>{
            bps.forEach(x=>{x.pbs=(x.pbs||[]).filter(y=>y!==p.id);});if(e.target.checked)b.pbs.push(p.id);render();}}),p.ten,o&&o!==b?h("span",{class:"small muted"}," (đang ở "+o.ten+")"):null);}))))),
      h("div",{class:"row",style:"margin-top:12px"},h("span",{class:"spacer"}),h("button",{class:"btn",type:"button",onclick:async()=>{
        try{await sbRpc("dt_set_bophan",{p:bps});toast("Đã lưu bộ phận.");dtReload();}catch(e){toast(errMsg(e));}}},"Lưu bộ phận"))));
  }
  // lộ trình 8 tuần của bộ phận đang chọn
  const LT=JSON.parse(JSON.stringify((D.lotrinh||{})[D.bp]||(D.lotrinh||{})._mau||[]));
  for(let t=1;t<=8;t++)if(!LT.find(x=>+x.tuan===t))LT.push({tuan:t,ten:"",mo_ta:""});LT.sort((a,b)=>a.tuan-b.tuan);
  const bpName=(D.bophan.find(b=>b.id===D.bp)||{}).ten||D.bp;
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},`🗓️ Lộ trình 8 tuần thử việc · ${bpName}`),h("span",{class:"small muted"},(D.lotrinh||{})[D.bp]?"Đã tùy chỉnh":"Đang dùng lộ trình mẫu")),
    h("div",{class:"scroll"},h("table",{class:"grid dt-lt"},h("thead",{},h("tr",{},h("th",{},"Tuần"),h("th",{class:"l"},"Chủ đề"),h("th",{class:"l"},"Tài liệu / hoạt động chính"))),
      h("tbody",{},LT.map(t=>h("tr",{},h("td",{},h("strong",{},"T"+t.tuan)),h("td",{class:"l"},h("input",{type:"text",value:t.ten,oninput:e=>{t.ten=e.target.value;}})),
        h("td",{class:"l"},h("input",{type:"text",value:t.mo_ta||"",oninput:e=>{t.mo_ta=e.target.value;}}))))))),
    h("div",{class:"row",style:"margin-top:12px"},h("span",{class:"spacer"}),h("button",{class:"btn",type:"button",onclick:async()=>{
      try{await sbRpc("dt_set_lotrinh",{p_bp:D.bp,p:LT});toast("Đã lưu lộ trình.");dtReload();}catch(e){toast(errMsg(e));}}},"Lưu lộ trình"))));
  // người phụ trách đào tạo
  if(adm){if(!S.members&&!S.membersLoading){S.membersLoading=true;sbRpc("kpi_list_members",{}).then(l=>{S.members=(l||[]).map(m=>({...m,_d:{vai_tro:m.vai_tro,ho_ten:m.ho_ten||"",ma_nv:m.ma_nv||"",pb_id:m.pb_id||""}}));}).catch(()=>{S.members=[];}).finally(()=>{S.membersLoading=false;render();});}
    const cur=(D.phu_trach||[]).filter(x=>x.bp===D.bp);
    const pick=h("select",{},h("option",{value:""},"(chọn tài khoản)"),(S.members||[]).filter(m=>["nhan_vien","quan_ly","admin"].includes(m.vai_tro)&&!cur.some(c=>c.user_id===m.id)).map(m=>h("option",{value:m.id},`${m.ho_ten||m.email} (${m.email})`)));
    out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},`🧑‍🏫 Người phụ trách đào tạo · ${bpName}`),h("span",{class:"small muted"},"Thêm, sửa tài liệu; nhập và duyệt câu hỏi")),
      cur.length?h("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},cur.map(c=>h("span",{class:"chip info"},c.ten," ",h("button",{class:"linkish",type:"button","aria-label":"Bỏ "+c.ten,onclick:async()=>{
        try{await sbRpc("dt_set_phutrach",{p_user:c.user_id,p_bp:D.bp,p_on:false});toast("Đã bỏ người phụ trách.");dtReload();}catch(e){toast(errMsg(e));}}},"×")))):h("p",{class:"small muted"},"Chưa có ai."),
      h("div",{class:"row",style:"margin-top:10px"},pick,h("button",{class:"ghost",type:"button",onclick:async()=>{if(!pick.value){toast("Chọn tài khoản.");return;}
        try{await sbRpc("dt_set_phutrach",{p_user:pick.value,p_bp:D.bp,p_on:true});toast("Đã thêm người phụ trách.");dtReload();}catch(e){toast(errMsg(e));}}},"＋ Thêm"))));}
  return out;}

/* =====================================================================
   🎓 ĐÀO TẠO ĐỢT 2: Kỳ thi, Kết quả của tôi, Ôn tập của tôi, Quản lý kỳ thi, chấm tự luận
   ===================================================================== */
const DT_KHO4={1:"Dễ",2:"Vừa",3:"Khó",4:"Rất khó"};
const fmtDT=t=>{if(!t)return "—";const d=new Date(t);return d.toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"2-digit"});};
const fmtD=t=>t?new Date(t).toLocaleDateString("vi-VN"):"—";
function xepLoai(p){return p==null?["Chưa có","",""]:p>=90?["Xuất sắc","🏆","ok"]:p>=80?["Giỏi","🌟","ok"]:p>=65?["Khá","😊","ok"]:p>=50?["Trung bình","🙂","warn"]:["Yếu","💪","bad"];}
const pctOf=(a,b)=>a==null||!b?null:a/b*100;
const fmtDiem=n=>n==null?"—":(Math.round(n*10)/10).toLocaleString("vi-VN");
function xlChip(p){const [l,ic,c]=xepLoai(p);return h("span",{class:"chip "+c},`${ic} ${l}`);}


/* ---------- mở tài liệu: link ngắn hạn, đóng dấu tên người xem cho PDF và ảnh ---------- */
async function stSign(path,sec){const j=await stCall("POST","object/sign/dao-tao/"+stPath(path),JSON.stringify({expiresIn:sec}),{"Content-Type":"application/json"});
  const u=j.signedURL||j.signedUrl;return /^https?:/.test(u)?u:SB_URL+"/storage/v1"+u;}
const unaccent=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D");
function wmText(){const me=S.me||{};const n=(me.ma_nv&&nvByMa(me.ma_nv))||{};const t=new Date();
  const ts=`${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}/${t.getFullYear()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`;
  return {raw:`${n.ten||me.ho_ten||me.email||""} · ${me.ma_nv||me.email||""} · ${ts}`,ascii:unaccent(`${n.ten||me.ho_ten||me.email||""} - ${me.ma_nv||me.email||""} - ${ts}`)};}
let pdfLibP=null;
function loadPdfLib(){return pdfLibP||(pdfLibP=new Promise((res,rej)=>{if(window.PDFLib)return res(window.PDFLib);
  const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js";
  s.onload=()=>window.PDFLib?res(window.PDFLib):rej({message:"Không tải được công cụ đóng dấu."});s.onerror=()=>{pdfLibP=null;rej({message:"Không tải được công cụ đóng dấu. Kiểm tra mạng rồi thử lại."});};document.head.append(s);}));}
async function wmPdf(buf){const L=await loadPdfLib();const pdf=await L.PDFDocument.load(buf,{ignoreEncryption:true});
  const font=await pdf.embedFont(L.StandardFonts.HelveticaBold);const t=wmText().ascii;const foot="EasySupport - Tai lieu noi bo - Nguoi xem: "+t;
  for(const pg of pdf.getPages()){const {width:w,height:h}=pg.getSize();const diag=Math.sqrt(w*w+h*h);
    const size=Math.max(9,Math.min(26,(diag*0.5)/font.widthOfTextAtSize(t,1)));const ang=Math.atan2(h,w);const off=Math.min(w,h)*0.26;
    for(let i=-1;i<=1;i++){const cx=w/2+i*Math.sin(ang)*off,cy=h/2-i*Math.cos(ang)*off;const half=font.widthOfTextAtSize(t,size)/2;
      pg.drawText(t,{x:cx-half*Math.cos(ang),y:cy-half*Math.sin(ang),size,font,color:L.rgb(0.72,0.12,0.12),opacity:0.17,rotate:L.radians(ang)});}
    const fs=Math.min(8,(w-24)/font.widthOfTextAtSize(foot,1));pg.drawText(foot,{x:12,y:10,size:fs,font,color:L.rgb(0.35,0.35,0.35),opacity:0.85});}
  return new Blob([await pdf.save()],{type:"application/pdf"});}
async function wmImg(buf,mime){const bmp=await createImageBitmap(new Blob([buf],{type:mime}));const c=document.createElement("canvas");c.width=bmp.width;c.height=bmp.height;
  const g=c.getContext("2d");g.drawImage(bmp,0,0);const t=wmText().raw;const size=Math.max(14,Math.round(Math.min(c.width,c.height)/22));
  g.font=`700 ${size}px "Be Vietnam Pro", Arial, sans-serif`;g.fillStyle="rgba(185,30,30,.2)";g.textAlign="center";
  g.save();g.translate(c.width/2,c.height/2);g.rotate(-Math.atan2(c.height,c.width));const step=size*4;
  for(let y=-c.height;y<=c.height;y+=step)g.fillText(t,0,y);g.restore();
  g.font=`600 ${Math.max(10,Math.round(size*.45))}px Arial, sans-serif`;g.fillStyle="rgba(60,60,60,.85)";g.textAlign="left";g.fillText("EasySupport · Tài liệu nội bộ · Người xem: "+t,10,c.height-10);
  return await new Promise(r=>c.toBlob(r,"image/png"));}
async function dtOpenDoc(d,D){
  if(d.loai==="link"){window.open(d.duong_dan,"_blank","noopener");return;}
  const name=(d.ten_file||"")+" "+(d.mime||"");const isPdf=/pdf/i.test(name),isImg=/^image\//.test(d.mime||""),isVid=/^video\//.test(d.mime||"");
  const editor=!!(D&&D.role);const wm=(isPdf||isImg)&&!editor;
  const w=window.open("","_blank");
  if(w){try{w.document.title="Đang mở tài liệu…";w.document.body.innerHTML='<p style="font-family:Arial,sans-serif;padding:24px;color:#334">Đang chuẩn bị tài liệu…</p>';}catch(e){}}
  try{
    if(!wm){const u=await stSign(d.duong_dan,isVid?3600:300);if(w)w.location.href=u;else window.open(u,"_blank");return;}
    const u=await stSign(d.duong_dan,60);const r=await fetch(u);if(!r.ok)throw {message:`Không tải được tài liệu (mã ${r.status}).`};
    const blob=isPdf?await wmPdf(await r.arrayBuffer()):await wmImg(await r.arrayBuffer(),d.mime);const url=URL.createObjectURL(blob);
    if(w)w.location.href=url;else window.open(url,"_blank");setTimeout(()=>URL.revokeObjectURL(url),30*60*1000);}
  catch(e){if(w)w.close();toast(e&&e.message&&!e.code?e.message:errMsg(e));}}

function viewDaoTao(){
  const out=h("div",{class:"stack"});
  if(!S.dt||(!S.dt.data&&!S.dt.err)){dtLoad();out.append(h("p",{class:"muted"},"Đang tải dữ liệu đào tạo…"));return out;}
  if(S.dt.err){out.append(h("p",{class:"banner"},S.dt.err));return out;}
  const D=S.dt.data,staff=staffMode(),role=D.role;
  if(staff&&!D.bp){const me=S.me||{};const n=me.ma_nv&&nvByMa(me.ma_nv);
    const why=!me.ma_nv?"Tài khoản của bạn chưa được gắn Mã NV. Nhờ Quản lý phòng hoặc Admin gắn Mã NV trong mục Tài khoản."
      :!n||!n.pb?`Mã NV ${me.ma_nv} chưa có phòng ban trong Danh mục nhân viên. Nhờ Admin cập nhật phòng ban cho bạn.`
      :`Phòng của bạn (${pbName(n.pb)||n.pb}) chưa được gắn vào bộ phận đào tạo nào. Nhờ Admin vào Đào tạo → ⚙ Thiết lập, tích phòng này ở đúng bộ phận rồi bấm “Lưu bộ phận”.`;
    out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"🎓"),h("h2",{},"Chưa xác định được bộ phận đào tạo của bạn"),
      h("p",{class:"muted"},why),h("button",{class:"btn",type:"button",style:"margin-top:12px",onclick:()=>{S.dt=null;S.dtEx=null;render();}},"🔄 Kiểm tra lại")));return out;}
  if(!staff)out.append(h("div",{class:"dt-bps"},(D.bophan||[]).map(b=>h("button",{type:"button",class:"dt-bp"+(b.id===D.bp?" on":""),style:`--bpc:${b.mau||"#3B82F6"}`,
    onclick:()=>{if(b.id!==D.bp){S.dtBp=b.id;S.dt=null;S.dtKy=null;S.dtBpsDraft=null;S.dtEx=null;S.dtExam=null;render();}}},h("strong",{},b.ten),h("span",{},b.mo_ta||"")))));
  const tabs=[["kythi","🏠 Kỳ thi"],["ketqua","⭐ Kết quả của tôi"],["ontap","🧪 Ôn tập"],["thuvien","📚 Thư viện"]];
  if(role){tabs.push(["quanly","🛠 Quản lý kỳ thi"]);tabs.push(["baocao","📊 Báo cáo"]);}if(isAdmin()||role==="truong")tabs.push(["thiet_lap","⚙ Thiết lập"]);
  if(!S.dtMain||!tabs.some(t=>t[0]===S.dtMain))S.dtMain=role&&!staff?"quanly":"kythi";
  out.append(h("div",{class:"dt-tabs"},tabs.map(([k,l])=>h("button",{type:"button",class:"dt-tab"+(S.dtMain===k?" on":""),onclick:()=>{S.dtMain=k;S.dtExam=null;render();}},l))));
  const fn={kythi:dtExamsView,ketqua:dtResultsView,ontap:dtPracticeView,thuvien:dtLibView,quanly:dtManageView,baocao:dtReportView,thiet_lap:dtSettings}[S.dtMain];
  out.append(fn(D));return out;}

/* ---------- dữ liệu kỳ thi ---------- */
function dtExLoad(D){if(S.dtExLoading)return;S.dtExLoading=true;
  sbRpc("dt_exam_list",{p_bp:D.bp}).then(async l=>{S.dtEx={bp:D.bp,list:l||[]};
      // bài hết giờ mà bỏ dở: tự nộp với phần đã lưu
      const late=(l||[]).flatMap(x=>x.cua_toi||[]).filter(b=>b.trang_thai==="dang_lam"&&Date.now()>new Date(b.han_nop).getTime()+120000);
      if(late.length){for(const b of late){try{await sbRpc("dt_exam_submit",{p_bai:b.id,p_tra_loi:null,p_roi_tab:0});}catch(e){}}S.dtEx=null;}})
    .catch(e=>{S.dtEx={bp:D.bp,list:[],err:/dt_exam_list|function/.test(String(e.message||""))?"Chưa có phần Kỳ thi. Admin chạy file dao_tao_dot2.sql trong Supabase.":errMsg(e)};})
    .finally(()=>{S.dtExLoading=false;if(S.view==="daotao")render();});}
const dtExReload=()=>{S.dtEx=null;S.dtRes=null;S.dtPr=null;render();};
function dtExStatus(x,editor){const k=x.k,w=x.win||{},now=Date.now(),mine=x.cua_toi||[],last=mine[mine.length-1];
  const mo=w.mo?new Date(w.mo).getTime():null,han=w.han?new Date(w.han).getTime():null;
  if(k.trang_thai==="nhap")return "nhap";
  if(!editor||x.for_me){if(last&&(last.trang_thai==="dang_lam"||last.trang_thai==="cho_cham"))return "dang_lam";
    if(han&&now>han)return "ket_thuc";if(mo&&now<mo)return "sap";if(mine.length&&mine.length>=k.so_luot)return "da_thi";return "dang_mo";}
  if(han&&now>han)return "ket_thuc";if(mo&&now<mo)return "sap";return "dang_mo";}
const DT_ST={dang_mo:["🟢","Đang mở"],dang_lam:["✍️","Đang làm / chờ chấm"],da_thi:["🏅","Đã thi xong"],sap:["⏳","Sắp diễn ra"],ket_thuc:["🏁","Đã kết thúc"],nhap:["📝","Nháp"]};

/* ---------- 🏠 Kỳ thi ---------- */
function dtExamsView(D){
  const out=h("div",{class:"stack"});
  if(!S.dtEx||S.dtEx.bp!==D.bp){dtExLoad(D);out.append(h("p",{class:"muted"},"Đang tải kỳ thi…"));return out;}
  if(S.dtEx.err){out.append(h("p",{class:"banner"},S.dtEx.err));return out;}
  if(S.dtExam){const x=S.dtEx.list.find(y=>y.k.id===S.dtExam);if(x)return dtExamDetail(D,x);S.dtExam=null;}
  const editor=!!D.role,name=(S.me&&(S.me.ho_ten||"").split(" ").slice(-1)[0])||"bạn";
  out.append(h("div",{class:"panel dt-hello"},h("h2",{},`Chào ${name}! 👋`),h("p",{class:"muted"},"Chọn kỳ thi và chiến thôi. Sai cũng không sao, sai ở đây để đúng với khách hàng 💪")));
  const list=S.dtEx.list.filter(x=>editor?true:x.for_me).map(x=>({x,st:dtExStatus(x,editor)}));
  const order=editor?["dang_mo","dang_lam","da_thi","sap","ket_thuc","nhap"]:["dang_mo","dang_lam","da_thi","sap","ket_thuc"];
  const cnt=k=>list.filter(y=>y.st===k).length;
  if(!S.dtExF||!order.includes(S.dtExF))S.dtExF=order.find(k=>cnt(k))||"dang_mo";
  out.append(h("div",{class:"dt-filters"},order.map(k=>h("button",{type:"button",class:"dt-f"+(S.dtExF===k?" on":""),onclick:()=>{S.dtExF=k;render();}},`${DT_ST[k][0]} ${DT_ST[k][1]} (${cnt(k)})`))));
  const shown=list.filter(y=>y.st===S.dtExF);
  if(!shown.length){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"🌤️"),h("p",{class:"muted"},S.dtExF==="dang_mo"?"Hiện chưa có kỳ thi nào đang mở cho bạn.":"Không có kỳ thi nào ở mục này.")));return out;}
  out.append(h("div",{class:"dt-cards"},shown.map(({x,st})=>{const k=x.k,w=x.win||{},mine=x.cua_toi||[];const best=mine.filter(b=>b.trang_thai==="da_cham").map(b=>pctOf(b.tong_diem,b.diem_toi_da)).sort((a,b)=>b-a)[0];
    return h("div",{class:"panel dt-card"},h("div",{class:"dc-top"},h("h3",{},k.ten),h("span",{class:"chip"},DT_ST[st][0]+" "+DT_ST[st][1].replace(" / chờ chấm",""))),
      h("div",{class:"dc-badges"},h("span",{},`📝 ${k.so_cau+k.so_tu_luan} câu`),h("span",{},`⏱ ${k.thoi_gian} phút`),h("span",{},`🎯 Đạt từ ${k.diem_dat}%`),
        k.so_tu_luan?h("span",{class:"tl"},"✍️ Có tự luận"):null,k.loai==="tuan"?h("span",{},`📅 Tuần ${k.tuan}`):k.loai==="thang"?h("span",{},`📆 ${dtLoaiTen(k)}`):k.doi_tuong==="tat_ca"?h("span",{},"🌐 Công khai"):null,h("span",{},`🔁 ${k.so_luot} lượt`)),
      h("p",{class:"small muted"},`Người tạo: ${k.tao_boi||"Quản trị"} · Hạn: ${w.han?fmtDT(w.han):"không giới hạn"} · ${x.so_nguoi}${k.gioi_han?"/"+k.gioi_han:""} người`),
      best!=null?h("p",{class:"small"},"Điểm cao nhất của bạn: ",h("strong",{},fmtDiem(best)+"%")," ",xlChip(best)):null,
      h("div",{class:"dc-foot"},editor&&x.cho_cham?h("span",{class:"chip warn"},`${x.cho_cham} bài chờ chấm`):h("span"),
        h("button",{class:"ghost",type:"button",onclick:()=>{S.dtExam=k.id;render();}},"Chi tiết")));})));
  return out;}

/* ---------- chi tiết một kỳ thi ---------- */
function dtAttemptTable(list,k,editor){
  const stT={dang_lam:["Đang làm","warn"],cho_cham:["Chờ chấm","warn"],da_cham:["Đã chấm","ok"]};
  return h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},[editor?"Nhân viên":null,"Lượt","Nộp lúc","Điểm","%","Xếp loại",editor?"Rời tab":null,"Trạng thái",""].filter(x=>x!==null).map((t,i)=>h("th",{class:i===0&&editor?"l":""},t)))),
    h("tbody",{},list.map(b=>{const p=b.trang_thai==="da_cham"?pctOf(b.tong_diem,b.diem_toi_da):null;const s=stT[b.trang_thai]||["",""];
      return h("tr",{},editor?h("td",{class:"l"},h("strong",{},b.ten_nv||b.ma_nv||"—"),h("div",{class:"small muted"},b.ma_nv||"")):null,h("td",{},String(b.lan)),h("td",{},b.nop_luc?fmtDT(b.nop_luc):"—"),
        h("td",{},b.trang_thai==="da_cham"?`${fmtDiem(b.tong_diem)}/${fmtDiem(b.diem_toi_da)}`:b.trang_thai==="cho_cham"?`${fmtDiem(b.diem_tn)} + ?`:"—"),
        h("td",{class:p!=null?(p>=k.diem_dat?"tb ok":"tb bad"):""},p!=null?fmtDiem(p)+"%":"—"),h("td",{},p!=null?xlChip(p):"—"),
        editor?h("td",{class:b.roi_tab>2?"tb bad":""},String(b.roi_tab||0)):null,h("td",{},h("span",{class:"chip "+s[1]},s[0])),
        h("td",{},b.trang_thai==="dang_lam"?null:h("button",{class:"ghost sm",type:"button",onclick:()=>dtReviewAttempt(b.id,editor&&b.trang_thai==="cho_cham")},editor&&b.trang_thai==="cho_cham"?"✍️ Chấm":"Xem lại")));}))));}

/* ---------- kết quả và xem lại ---------- */
function dtShowResult(r,justDone,grading){
  const b=r.bai,k=r.ky,Q=r.cau||[],show=r.xem_dap_an;const p=b.trang_thai==="da_cham"?pctOf(b.tong_diem,b.diem_toi_da):null;const ta=b.tra_loi||{},dc=b.diem_cau||{};
  const pts={};const back=h("div",{class:"cv-modal-back"});
  const head=b.trang_thai==="cho_cham"?h("div",{class:"dt-score"},h("div",{class:"big-emoji"},"⏳"),h("h2",{},`Phần trắc nghiệm: ${fmtDiem(b.diem_tn)} điểm`),h("p",{class:"muted"},"Bài có câu tự luận, đang chờ người phụ trách chấm."))
    :h("div",{class:"dt-score"},h("div",{class:"big-emoji"},xepLoai(p)[1]),h("h2",{},`${fmtDiem(b.tong_diem)}/${fmtDiem(b.diem_toi_da)} điểm · ${fmtDiem(p)}%`),
      h("p",{},xlChip(p)," ",k&&!b.la_on_tap?h("span",{class:"chip "+(p>=k.diem_dat?"ok":"bad")},p>=k.diem_dat?"✅ Đạt":"Chưa đạt, cố lên nhé"):null),b.nhan_xet?h("p",{class:"small"},"💬 "+b.nhan_xet):null);
  const items=Q.map((q,i)=>{const a=ta[q.id];
    if(q.loai==="tu_luan")return h("div",{class:"dt-q"},h("strong",{},`${i+1}. `,h("span",{class:"tag"},"Tự luận")," ",q.noi_dung,h("span",{class:"small muted"},` (${fmtDiem(q.diem)} điểm)`)),
      h("div",{class:"dt-essay-ans"},a||h("em",{class:"muted"},"(không trả lời)")),show&&q.giai_thich?h("p",{class:"small"},"💡 Gợi ý chấm: "+q.giai_thich):null,
      grading?h("label",{class:"field",style:"max-width:220px"},`Điểm (tối đa ${fmtDiem(q.diem)})`,h("input",{type:"number",min:"0",max:String(q.diem),step:"0.25",oninput:e=>{pts[q.id]=e.target.value;}})):
        dc[q.id]!=null?h("p",{class:"small"},"Điểm: ",h("strong",{},fmtDiem(dc[q.id]))):null);
    const pick=a==null||a===""?null:+a;
    return h("div",{class:"dt-q"},h("strong",{},`${i+1}. `,q.loai==="tinh_huong"?h("span",{class:"tag"},"Tình huống"):null," ",q.noi_dung),
      h("ol",{class:"dq-opts",type:"A"},q.lua_chon.map((o,j)=>h("li",{class:show&&j===q.dap_an?"right":pick===j&&show?"wrong":pick===j?"mine":""},o,pick===j?" ← bạn chọn":"",show&&j===q.dap_an?" ✓":""))),
      show&&q.giai_thich?h("p",{class:"small"},"💡 "+q.giai_thich+(q.nguon?" · Nguồn: "+q.nguon:"")):null);});
  const nx=h("textarea",{placeholder:"Nhận xét cho nhân viên (không bắt buộc)"});
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Kết quả",style:"max-width:820px"},
    h("div",{class:"cvm-head"},h("div",{},h("div",{class:"small muted"},b.la_on_tap?"Ôn tập của tôi":`${k?k.ten:""} · lượt ${b.lan}`),h("h3",{},grading?`Chấm bài: ${b.ten_nv||b.ma_nv||""}`:justDone?"Đã nộp bài 🎉":"Xem lại bài làm")),
      h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body dt-rev"},grading?null:head,grading?null:dtWeakBox(r),show||grading?null:h("p",{class:"banner"},"🔒 Đáp án và giải thích sẽ hiện sau khi kỳ thi kết thúc."),...items,
      grading?h("label",{class:"field"},"Nhận xét",nx):null),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),grading?h("button",{class:"btn",type:"button",onclick:async()=>{
        try{const r2=await sbRpc("dt_grade",{p_bai:b.id,p_diem:pts,p_nhan_xet:nx.value});back.remove();toast(`Đã chấm: ${fmtDiem(r2.bai.tong_diem)}/${fmtDiem(r2.bai.diem_toi_da)} điểm.`);dtExReload();}
        catch(e){toast(errMsg(e));}}},"Lưu điểm"):h("button",{class:"btn",type:"button",onclick:()=>back.remove()},"Đóng"))));
  document.body.append(back);}
async function dtReviewAttempt(id,grading){try{const r=await sbRpc("dt_bai_view",{p_bai:id});dtShowResult(r,false,grading);}catch(e){toast(errMsg(e));}}

/* ---------- ⭐ Kết quả của tôi ---------- */
function dtResultsView(D){
  const out=h("div",{class:"stack"});
  if(!S.dtRes){if(!S.dtResL){S.dtResL=true;sbRpc("dt_my_results",{}).then(l=>{S.dtRes=l||[];}).catch(e=>{S.dtRes=[];toast(errMsg(e));}).finally(()=>{S.dtResL=false;render();});}
    out.append(h("p",{class:"muted"},"Đang tải kết quả…"));return out;}
  const L=S.dtRes,done=L.filter(b=>b.trang_thai==="da_cham");const ps=done.map(b=>pctOf(b.tong_diem,b.diem_toi_da));
  const pass=done.filter(b=>pctOf(b.tong_diem,b.diem_toi_da)>=b.ky.diem_dat).length;const avg=ps.length?ps.reduce((a,b)=>a+b,0)/ps.length:null;
  out.append(h("div",{class:"tiles tiles-4"},tkTile("Số lượt đã thi",String(L.length),"",null),tkTile("Điểm trung bình",avg==null?"—":fmtDiem(avg)+"%",avg==null?"":xepLoai(avg).slice(0,2).reverse().join(" "),null),
    tkTile("Số bài đạt",`${pass}/${done.length}`,"",null),tkTile("Chờ chấm",String(L.filter(b=>b.trang_thai==="cho_cham").length),"bài có tự luận",null)));
  if(!L.length){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"⭐"),h("p",{class:"muted"},"Bạn chưa làm kỳ thi nào. Vào tab Kỳ thi để bắt đầu nhé!")));return out;}
  out.append(h("div",{class:"panel"},h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},["Kỳ thi","Lượt","Ngày","Điểm","%","Xếp loại","Trạng thái",""].map((t,i)=>h("th",{class:i?"":"l"},t)))),
    h("tbody",{},L.map(b=>{const p=b.trang_thai==="da_cham"?pctOf(b.tong_diem,b.diem_toi_da):null;
      return h("tr",{},h("td",{class:"l"},h("strong",{},b.ky.ten)),h("td",{},String(b.lan)),h("td",{},fmtD(b.nop_luc||b.bat_dau)),
        h("td",{},p!=null?`${fmtDiem(b.tong_diem)}/${fmtDiem(b.diem_toi_da)}`:b.trang_thai==="cho_cham"?`${fmtDiem(b.diem_tn)} + ?`:"—"),
        h("td",{class:p!=null?(p>=b.ky.diem_dat?"tb ok":"tb bad"):""},p!=null?fmtDiem(p)+"%":"—"),h("td",{},p!=null?xlChip(p):"—"),
        h("td",{},h("span",{class:"chip "+(b.trang_thai==="da_cham"?"ok":"warn")},{dang_lam:"Đang làm",cho_cham:"Chờ chấm",da_cham:"Đã chấm"}[b.trang_thai])),
        h("td",{},b.trang_thai==="dang_lam"?null:h("button",{class:"ghost sm",type:"button",onclick:()=>dtReviewAttempt(b.id)},"Xem lại")));}))))));
  return out;}

/* ---------- 🧪 Ôn tập của tôi ---------- */
function dtChapters(D,forPractice){
  const tr=D.track||{},staff=staffMode(),LT=(D.lotrinh||{})[D.bp]||(D.lotrinh||{})._mau||[];
  const auto=D.cauhoi.filter(q=>q.trang_thai==="da_duyet"&&(forPractice?q.loai!=="tu_luan":true));
  const cnt=(gd,ky,tl)=>auto.filter(q=>q.giai_doan===gd&&q.ky===ky&&(tl==null||(tl?q.loai==="tu_luan":q.loai!=="tu_luan"))).length;
  const g1={id:"thu_viec",ten:"Thử việc",ic:"🧭",ch:Array.from({length:8},(_,i)=>{const t=LT.find(x=>+x.tuan===i+1)||{};return {gd:"thu_viec",ky:"T"+(i+1),ten:`T${i+1} · ${t.ten||"Tuần "+(i+1)}`,n:cnt("thu_viec","T"+(i+1),forPractice?false:null),tl:cnt("thu_viec","T"+(i+1),true),
    khoa:staff&&tr.thu_viec&&i+1>(+tr.tuan||1)};}).filter(c=>!c.khoa)};
  const ms=[...new Set(auto.filter(q=>q.giai_doan==="chinh_thuc").map(q=>q.ky))].sort().reverse();
  const g2={id:"chinh_thuc",ten:"Chính thức",ic:"📆",ch:ms.map(m=>({gd:"chinh_thuc",ky:m,ten:monthLabel(m),n:cnt("chinh_thuc",m,forPractice?false:null),tl:cnt("chinh_thuc",m,true)}))};
  return [g1,g2].filter(g=>g.ch.length&&(!(staff&&tr.thu_viec)||g.id==="thu_viec"));}
function chapterPicker(D,sel,forPractice,onChange){
  const groups=dtChapters(D,forPractice);const key=c=>c.gd+"|"+c.ky;
  return h("div",{class:"dt-chs"},groups.map(g=>h("div",{class:"dt-chg"},h("div",{class:"dt-chg-h"},h("strong",{},`${g.ic} ${g.ten}`),
      h("span",{class:"small muted"},` ${g.ch.length} chương · ${g.ch.reduce((a,c)=>a+c.n,0)} câu`),h("span",{class:"spacer"}),
      h("button",{class:"ghost sm",type:"button",onclick:()=>{const all=g.ch.filter(c=>c.n).every(c=>sel.has(key(c)));g.ch.filter(c=>c.n).forEach(c=>all?sel.delete(key(c)):sel.add(key(c)));onChange();}},"Chọn cả chủ đề")),
    h("div",{class:"dt-chips"},g.ch.map(c=>h("button",{type:"button",class:"dt-ch"+(sel.has(key(c))?" on":""),disabled:!c.n,onclick:()=>{sel.has(key(c))?sel.delete(key(c)):sel.add(key(c));onChange();}},
      c.ten," ",h("span",{class:"small muted"},`${c.n} câu`+(!forPractice&&c.tl?` · ${c.tl} tự luận`:"")))))))) ;}
function dtPracticeView(D){
  const out=h("div",{class:"stack"});S.prSel=S.prSel||new Set();
  if(!S.dtPr&&!S.dtPrL){S.dtPrL=true;sbRpc("dt_pr_list",{}).then(l=>{S.dtPr=l||[];}).catch(()=>{S.dtPr=[];}).finally(()=>{S.dtPrL=false;render();});}
  const f=S.prForm||(S.prForm={so_cau:10,thoi_gian:12,muc_kho:"",ten:""});
  const picker=chapterPicker(D,S.prSel,true,()=>render());
  const inp=(k,lab,type)=>h("label",{class:"field"},lab,h("input",{type:type||"number",min:"1",value:f[k],placeholder:type==="text"?"Không bắt buộc":"",oninput:e=>{f[k]=e.target.value;}}));
  const kho=h("select",{onchange:e=>{f.muc_kho=e.target.value;}},h("option",{value:""},"Trộn đủ 4 mức"),[1,2,3,4].map(i=>h("option",{value:String(i)},DT_KHO4[i])));kho.value=f.muc_kho;
  out.append(h("div",{class:"panel"},h("h2",{class:"dt-title"},"🧪 Ôn tập của tôi"),
    h("p",{class:"muted"},"Tự tạo đề trắc nghiệm theo chương bạn muốn luyện. Đáp án hiện ngay sau khi nộp. Chỉ mình bạn thấy, kết quả không vào bảng thống kê chung 🔒"),
    picker,(()=>{const st=D.ontap||{};const m=new Map();D.cauhoi.forEach(q=>{const s=st[q.id];if(s&&s.cuoi_dung===false&&q.loai!=="tu_luan"){const k=q.giai_doan+"|"+q.ky;m.set(k,(m.get(k)||0)+1);}});
      const top=[...m.entries()].sort((a,b)=>b[1]-a[1]).slice(0,3);if(!top.length)return null;
      return h("div",{class:"dt-weak"},h("strong",{},"💡 Gợi ý ôn lại: "),top.map(([k,n])=>{const [gd,ky]=k.split("|");return h("button",{type:"button",class:"dt-ch"+(S.prSel.has(k)?" on":""),onclick:()=>{S.prSel.add(k);render();}},`${dtChapterName(D,gd,ky)} · ${n} câu bạn đang sai`);}));})(),
    h("div",{class:"dt-prform"},inp("so_cau","Số câu"),inp("thoi_gian","Thời gian (phút)"),h("label",{class:"field"},"Mức khó",kho),inp("ten","Tên kỳ ôn tập","text"),
      h("button",{class:"btn dt-go",type:"button",onclick:()=>{const ch=[...S.prSel].map(s=>{const [gd,ky]=s.split("|");return {gd,ky};});
        if(!ch.length){toast("Chọn ít nhất 1 chương.");return;}
        dtTake(()=>sbRpc("dt_pr_create",{p:{bp:D.bp,chuong:ch,so_cau:+f.so_cau||10,thoi_gian:+f.thoi_gian||12,muc_kho:f.muc_kho||null,ten:f.ten||""}}),f.ten||"Ôn tập");}},"✨ Tạo kỳ ôn tập"))));
  if(!S.dtPr){out.append(h("p",{class:"muted"},"Đang tải lịch sử ôn tập…"));return out;}
  S.dtPr.forEach(b=>{const p=b.trang_thai==="da_cham"?pctOf(b.tong_diem,b.diem_toi_da):null;
    out.append(h("div",{class:"panel dt-prh"},h("h3",{},b.ten+(b.lan>1?` (lần ${b.lan})`:"")),
      h("div",{class:"dc-badges"},h("span",{},`📝 ${b.so_cau} câu`),h("span",{},`⏱ ${(b.cau_hinh||{}).thoi_gian||"?"} phút`),b.diem_toi_da?h("span",{},`💯 ${fmtDiem(b.diem_toi_da)} điểm`):null,h("span",{},"🔒 Chỉ mình tôi"),h("span",{},"📅 "+fmtD(b.bat_dau))),
      h("div",{class:"row"},p!=null?xlChip(p):h("span",{class:"chip warn"},"Đang làm dở"),p!=null?h("strong",{},fmtDiem(p)+"%"):null,h("span",{class:"spacer"}),
        b.trang_thai==="dang_lam"?h("button",{class:"btn sm",type:"button",onclick:()=>dtTake(async()=>{const r=await sbRpc("dt_bai_view",{p_bai:b.id});return {bai:{...r.bai,tra_loi:r.bai.tra_loi},cau:r.cau};},b.ten)},"▶ Làm tiếp")
          :h("button",{class:"btn sm",type:"button",onclick:()=>dtReviewAttempt(b.id)},"👀 Xem lại"),
        h("button",{class:"ghost sm",type:"button",onclick:()=>dtTake(()=>sbRpc("dt_pr_retry",{p_id:b.id}),b.ten)},"🔁 Làm lại"),
        h("button",{class:"ghost sm",type:"button","aria-label":"Xóa",onclick:async()=>{if(!confirm("Xóa kỳ ôn tập này?"))return;try{await sbRpc("dt_pr_delete",{p_id:b.id});S.dtPr=null;render();}catch(e){toast(errMsg(e));}}},"🗑"))));});
  return out;}

/* ---------- 🛠 Quản lý kỳ thi ---------- */
function dtManageView(D){
  const out=h("div",{class:"stack"});
  if(!S.dtEx||S.dtEx.bp!==D.bp){dtExLoad(D);out.append(h("p",{class:"muted"},"Đang tải kỳ thi…"));return out;}
  if(S.dtEx.err){out.append(h("p",{class:"banner"},S.dtEx.err));return out;}
  if(S.dtExam){const x=S.dtEx.list.find(y=>y.k.id===S.dtExam);if(x)return dtExamDetail(D,x);S.dtExam=null;}
  const L=S.dtEx.list,weeks=L.filter(x=>x.k.loai==="tuan").length,wait=L.reduce((a,x)=>a+(x.cho_cham||0),0);
  out.append(h("div",{class:"row"},h("button",{class:"btn",type:"button",onclick:()=>dtExamEditor(D,null)},"＋ Tạo kỳ thi"),
    h("button",{class:"ghost",type:"button",onclick:async()=>{const m=prompt("Tạo bài kiểm tra tháng (yyyy-mm) cho nhân viên chính thức: 25 câu, 30 phút, 60% kiến thức mới + 40% kiến thức nền, đạt 75%, mở tuần cuối tháng.",thisMonth());
      if(!m)return;if(!/^\d{4}-\d{2}$/.test(m.trim())){toast("Nhập tháng dạng yyyy-mm, ví dụ 2026-12.");return;}
      try{const k=await sbRpc("dt_exam_gen_monthly",{p_bp:D.bp,p_thang:m.trim()});toast(`Đã tạo ${k.ten}.`);dtExReload();}catch(e){toast(errMsg(e));}}},"📆 Tạo bài kiểm tra tháng"),
    weeks<8?h("button",{class:"ghost",type:"button",onclick:async()=>{try{const n=await sbRpc("dt_exam_gen_weekly",{p_bp:D.bp});toast(`Đã tạo ${n} bài kiểm tra tuần theo lộ trình.`);dtExReload();}catch(e){toast(errMsg(e));}}},"⚡ Tạo 8 bài kiểm tra tuần tự động"):null,
    h("span",{class:"spacer"}),wait?h("span",{class:"chip warn"},`✍️ ${wait} bài chờ chấm`):null));
  if(!L.length){out.append(h("div",{class:"panel empty"},h("p",{class:"muted"},"Chưa có kỳ thi. Tạo kỳ thi mới, hoặc tạo nhanh 8 bài kiểm tra tuần theo lộ trình.")));return out;}
  out.append(h("div",{class:"panel"},h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},["Kỳ thi","Loại","Trạng thái","Câu","Thời gian","Hạn","Người làm","Chờ chấm","Điểm TB",""].map((t,i)=>h("th",{class:i?"":"l"},t)))),
    h("tbody",{},L.map(x=>{const k=x.k,st=dtExStatus(x,true);
      return h("tr",{},h("td",{class:"l"},h("strong",{},k.ten)),h("td",{},dtLoaiTen(k)),h("td",{},h("span",{class:"chip"},DT_ST[st].join(" "))),
        h("td",{},`${k.so_cau}${k.so_tu_luan?"+"+k.so_tu_luan+" TL":""}`),h("td",{},`${k.thoi_gian}′`),h("td",{},k.loai==="tuan"?"theo từng người":k.han_luc?fmtDT(k.han_luc):"—"),
        h("td",{},String(x.so_nguoi)),h("td",{class:x.cho_cham?"tb bad":""},String(x.cho_cham||0)),h("td",{},x.diem_tb!=null?fmtDiem(x.diem_tb)+"%":"—"),
        h("td",{},h("div",{class:"row",style:"gap:4px;flex-wrap:nowrap"},h("button",{class:"ghost sm",type:"button",onclick:()=>{S.dtExam=k.id;render();}},"Chi tiết"),
          h("button",{class:"ghost sm",type:"button",onclick:()=>dtExamEditor(D,k)},"Sửa"),
          h("button",{class:"ghost sm danger",type:"button",onclick:async()=>{if(!confirm(`Xóa kỳ thi “${k.ten}”?`+(x.so_nguoi?` Có ${x.so_nguoi} người đã làm bài, bài làm cũng bị xóa.`:"")))return;
            try{await sbRpc("dt_exam_delete",{p_id:k.id});toast("Đã xóa kỳ thi.");dtExReload();}catch(e){toast(errMsg(e));}}},"Xóa"))));}))))));
  return out;}
function dtExamEditor(D,k){
  const isNew=!k;const v=k?{...k}:{ten:"",mo_ta:"",chuong:[],so_cau:15,so_tu_luan:0,muc_kho:"",thoi_gian:20,diem_dat:70,so_luot:1,mo_luc:null,han_luc:null,doi_tuong:"tat_ca",ds_nv:[],gioi_han:"",xem_dap_an:"sau_han",trang_thai:"mo",nghiem_ngat:true};
  const sel=new Set((v.chuong||[]).map(c=>c.gd+"|"+c.ky));const weekly=v.loai==="tuan"||v.loai==="thang";
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const pk=h("div",{});const redraw=()=>pk.replaceChildren(weekly?h("p",{class:"small muted"},v.loai==="thang"?`Bài tháng: đề tự rút 60% từ câu hỏi ${monthLabel(v.thang).toLowerCase()}, 40% kiến thức nền.`:`Bài tuần ${v.tuan}: đề tự rút từ tuần ${v.tuan} và các tuần trước theo lộ trình.`):chapterPicker(D,sel,false,redraw));redraw();
  const num=(key,lab,min,max)=>h("label",{class:"field"},lab,h("input",{type:"number",min:String(min),max:String(max),value:v[key]??"",oninput:e=>{v[key]=e.target.value;}}));
  const txt=(key,lab,ph)=>h("label",{class:"field wide"},lab,h("input",{type:"text",value:v[key]||"",placeholder:ph||"",oninput:e=>{v[key]=e.target.value;}}));
  const dtl=(key,lab)=>{const val=v[key]?new Date(new Date(v[key]).getTime()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16):"";
    return h("label",{class:"field"},lab,h("input",{type:"datetime-local",value:val,disabled:v.loai==="tuan",oninput:e=>{v[key]=e.target.value?new Date(e.target.value).toISOString():null;}}));};
  const sl=(key,lab,opts)=>{const s=h("select",{disabled:weekly&&key==="doi_tuong",onchange:e=>{v[key]=e.target.value;dsBox.hidden=v.doi_tuong!=="chon";}},opts.map(([a,b])=>h("option",{value:a},b)));s.value=v[key]??"";return h("label",{class:"field"},lab,s);};
  const dsBox=h("label",{class:"field wide"},"Mã NV được làm bài (cách nhau dấu phẩy)",h("input",{type:"text",value:(v.ds_nv||[]).join(", "),oninput:e=>{v.ds_nv=e.target.value.split(/[,;\s]+/).filter(Boolean);}}));dsBox.hidden=v.doi_tuong!=="chon";
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Kỳ thi",style:"max-width:900px"},
    h("div",{class:"cvm-head"},h("h3",{},isNew?"＋ Tạo kỳ thi":"Sửa kỳ thi"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body dt-rev"},h("div",{class:"cvm-grid"},txt("ten","Tên kỳ thi *","Ví dụ: Chân dung PO tuần 1"),txt("mo_ta","Mô tả","Không bắt buộc")),
      h("h4",{},"Chương lấy câu hỏi"),pk,
      h("div",{class:"cvm-grid"},num("so_cau","Số câu trắc nghiệm",0,200),num("so_tu_luan","Số câu tự luận",0,20),
        sl("muc_kho","Mức khó (trắc nghiệm)",[["","Trộn đủ 4 mức"],["1","Dễ"],["2","Vừa"],["3","Khó"],["4","Rất khó"]]),num("thoi_gian","Thời gian (phút)",1,300),
        num("diem_dat","Điểm đạt (%)",0,100),num("so_luot","Số lượt thi",1,10),dtl("mo_luc","Mở lúc (để trống = ngay)"),dtl("han_luc","Hạn (để trống = không giới hạn)"),
        sl("doi_tuong","Đối tượng",[["tat_ca","Cả bộ phận (công khai)"],["thu_viec","Chỉ nhân viên thử việc"],["chinh_thuc","Chỉ nhân viên chính thức"],["chon","Chọn người"]]),num("gioi_han","Giới hạn số người (trống = không)",1,1000),
        sl("xem_dap_an","Cho xem đáp án",[["sau_han","Sau khi hết hạn"],["ngay","Ngay sau khi nộp"]]),
        sl("nghiem_ngat","🛡 Thi nghiêm ngặt",[["true","Bật: toàn màn hình, chặn copy, 3 lần vi phạm tự nộp"],["false","Tắt"]]),sl("trang_thai","Trạng thái",[["mo","Mở cho nhân viên"],["nhap","Nháp (chưa hiện)"]]),dsBox)),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),h("button",{class:"btn",type:"button",onclick:async()=>{
      if(!String(v.ten||"").trim()){toast("Nhập tên kỳ thi.");return;}
      const p={ten:v.ten,mo_ta:v.mo_ta||"",so_cau:+v.so_cau||0,so_tu_luan:+v.so_tu_luan||0,muc_kho:v.muc_kho||null,thoi_gian:+v.thoi_gian||20,diem_dat:+v.diem_dat||70,so_luot:+v.so_luot||1,
        doi_tuong:v.doi_tuong,ds_nv:v.ds_nv||[],gioi_han:v.gioi_han||null,xem_dap_an:v.xem_dap_an,trang_thai:v.trang_thai,nghiem_ngat:String(v.nghiem_ngat)!=="false"};
      if(!weekly)p.chuong=[...sel].map(s=>{const [gd,ky]=s.split("|");return {gd,ky};});
      if(v.loai!=="tuan"){p.mo_luc=v.mo_luc||null;p.han_luc=v.han_luc||null;}
      if(isNew)p.bp=D.bp;else p.id=k.id;
      try{await sbRpc("dt_exam_save2",{p});back.remove();toast(isNew?"Đã tạo kỳ thi.":"Đã lưu kỳ thi.");dtExReload();}catch(e){toast(errMsg(e));}}},isNew?"Tạo kỳ thi":"Lưu"))));
  document.body.append(back);}

/* =====================================================================
   🎓 ĐÀO TẠO ĐỢT 3: chi tiết kỳ thi (theo mẫu), thi nghiêm ngặt, báo cáo và xét chuyển chính thức
   ===================================================================== */
const dtLoaiTen=k=>k.loai==="tuan"?`Tuần ${k.tuan}`:k.loai==="thang"?`Tháng ${+String(k.thang).slice(5)}/${String(k.thang).slice(0,4)}`:"Tự tạo";
async function dtBell(add){try{const al=(await sbRpc("dt_alerts",{}))||[];const bpn=id=>{const d=S.dt&&S.dt.data;return (((d&&d.bophan)||[]).find(b=>b.id===id)||{}).ten||id;};
  const to=(bp,tab)=>()=>{S.dtBp=bp;S.dt=null;S.dtMain=tab;S.dtExam=null;go("daotao");};
  al.forEach(a=>{const B=bpn(a.bp);
    if(a.loai==="truot")add("dt",`dt-truot-${a.ma}-${a.tuan}`,"🚨","bad",`${a.ten||a.ma} trượt bài tuần ${a.tuan} và ${a.tuan+1} liên tiếp`,`${B} · cần kế hoạch kèm bổ sung.`,to(a.bp,"baocao"));
    else if(a.loai==="cho_cham")add("dt",`dt-cham-${a.bp}-${a.n}`,"✍️","warn",`${a.n} bài thi chờ chấm tự luận`,B,to(a.bp,"quanly"));
    else if(a.loai==="cau_cho_duyet")add("dt",`dt-cd-${a.bp}-${a.n}`,"❓","info",`${a.n} câu hỏi chờ duyệt`,B,to(a.bp,"thuvien"));
    else if(a.loai==="bao_sai")add("dt",`dt-bs-${a.bp}-${a.n}`,"⚠","warn",`${a.n} câu hỏi bị nhân viên báo sai`,B,to(a.bp,"thuvien"));
    else if(a.loai==="tl_nhap")add("dt",`dt-tl-${a.bp}-${a.n}`,"📚","info",`${a.n} tài liệu chờ duyệt`,B,to(a.bp,"thuvien"));});}catch(e){}}
const VP_TEN={roi_tab:"Rời tab",thoat_toan_man_hinh:"Thoát toàn màn hình",chuot_phai:"Chuột phải",sao_chep:"Sao chép / dán",in:"In trang",tu_nop_do_vi_pham:"Tự nộp do vi phạm"};
function dtChapterName(D,gd,ky){if(gd==="thu_viec"){const LT=(D.lotrinh||{})[D.bp]||(D.lotrinh||{})._mau||[];const t=LT.find(x=>"T"+x.tuan===ky)||{};return `${ky} · ${t.ten||"Tuần "+ky.slice(1)}`;}return monthLabel(ky);}

/* ---------- chi tiết kỳ thi (theo ảnh mẫu) ---------- */
function dtExamDetail(D,x){
  const out=h("div",{class:"stack"});const k=x.k,w=x.win||{},mine=x.cua_toi||[],editor=!!D.role,st=dtExStatus(x,editor);
  const last=mine[mine.length-1],left=k.so_luot-mine.length;const bp=(D.bophan||[]).find(b=>b.id===k.bp)||{ten:k.bp};
  let can=false,label="🚀 Bắt đầu làm bài";
  if(x.for_me){if(last&&last.trang_thai==="dang_lam"){can=true;label="▶ Làm tiếp bài đang dở";}
    else if(st!=="sap"&&st!=="ket_thuc"&&left>0){can=true;if(mine.length)label=`🔁 Thi lại (lượt ${mine.length+1}/${k.so_luot})`;}}
  const chips=k.loai==="thang"?[`Kiến thức mới ${monthLabel(k.thang).toLowerCase()} (60%)`,"Kiến thức nền (40%)"]:k.loai==="tuan"?(k.tuan>=8?["Toàn bộ 8 tuần thử việc"]:[dtChapterName(D,"thu_viec","T"+k.tuan)+" (70%)",`Các tuần trước (30%)`])
    :(k.chuong||[]).map(c=>dtChapterName(D,c.gd,c.ky));
  const rules=[h("li",{},"Mỗi người có một đề riêng được trộn ngẫu nhiên (thứ tự câu và đáp án). Bạn được quay lại các câu trước để rà soát và sửa đáp án."),
    k.nghiem_ngat!==false?h("li",{},"🛡 ",h("strong",{},"Thi nghiêm ngặt:")," bài chạy toàn màn hình; chặn copy/dán/chuột phải/in; rời tab hoặc thoát toàn màn hình 3 lần sẽ tự nộp bài; mọi vi phạm đều được ghi lại cho người phụ trách."):null,
    k.so_tu_luan?h("li",{},"Phần tự luận: người phụ trách đọc và chấm điểm 0–10."):null,
    h("li",{},"Bài tự lưu khi bạn chọn đáp án. Hết giờ hệ thống tự nộp."),
    h("li",{},k.xem_dap_an==="ngay"?"Đáp án và giải thích chi tiết hiện ngay sau khi nộp.":"Đáp án và giải thích chi tiết mở khi kỳ thi kết thúc."),
    h("li",{},k.so_luot<=1?"Mỗi kỳ thi chỉ làm một lần, bình tĩnh nha 🧘":`Bạn có ${k.so_luot} lượt thi; điểm cao nhất được tính.`+(k.loai==="tuan"?" Chưa đạt thì học lại và thi lượt sau.":""))];
  const retake=x.win&&x.win.thi_lai&&x.for_me;
  const banner=retake&&st!=="ket_thuc"?`🔁 Bạn chưa đạt bài này, được thi lại tới ${fmtDT(w.han)} (đã cộng thêm 3 ngày đầu tuần sau)`:st==="sap"?`⏰ Kỳ thi mở lúc ${fmtDT(w.mo)}`:st==="ket_thuc"?`🏁 Kỳ thi đã đóng lúc ${fmtDT(w.han)}`:w.han?`⏰ Kỳ thi đóng lúc ${fmtDT(w.han)}`:"⏰ Kỳ thi không giới hạn thời hạn";
  out.append(h("div",{class:"panel dt-detail2"},h("div",{class:"dd-head"},h("h2",{},k.ten),h("span",{class:"chip"},DT_ST[st].join(" "))),
    k.mo_ta?h("p",{class:"muted"},k.mo_ta):null,
    h("div",{class:"dd-stats"},[[k.so_cau+k.so_tu_luan,"câu hỏi"],[k.thoi_gian,"phút"],[x.diem_max!=null?fmtDiem(x.diem_max):"—","điểm tối đa"+(k.so_tu_luan||1?"":"")],
      [`${x.so_nguoi}${k.gioi_han?"/"+k.gioi_han:""}`,"người tham gia"]].map(([n,l])=>h("div",{},h("strong",{},String(n)),h("span",{},l)))),
    h("div",{class:"dd-content"},h("strong",{},"Nội dung thi: "),chips.map(c=>h("span",{class:"dd-chip"},`🎯 ${bp.ten} · ${c}`))),
    h("ul",{class:"dd-rules2"},rules),
    h("div",{class:"dd-banner"+(st==="ket_thuc"?" end":"")},banner),
    h("div",{class:"row"},x.for_me?h("button",{class:"btn dt-go",type:"button",disabled:!can,onclick:()=>{
        if(k.nghiem_ngat!==false&&document.documentElement.requestFullscreen&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});
        dtTake(()=>sbRpc("dt_exam_start",{p_kythi:k.id}),k.ten);}},label):null,
      h("button",{class:"ghost",type:"button",onclick:()=>{S.dtExam=null;render();}},"← Quay lại"),
      x.diem_max!=null?h("span",{class:"small muted"},"Điểm tối đa ước tính theo kho câu hỏi, mỗi đề có thể chênh nhẹ."):null)));
  if(mine.length)out.append(h("div",{class:"panel"},h("h3",{},"Bài làm của bạn"),dtAttemptTable(mine,k,false)));
  if(editor){const box=h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},`📋 Bài làm của nhân viên (${x.so_nguoi} người)`),
      h("div",{class:"row",style:"gap:6px"},h("button",{class:"ghost sm",type:"button",onclick:()=>dtExamEditor(D,k)},"Sửa kỳ thi"),
        h("button",{class:"ghost sm",type:"button",onclick:async()=>{try{await sbRpc("dt_exam_save",{p:{id:k.id,trang_thai:k.trang_thai==="mo"?"nhap":"mo"}});toast(k.trang_thai==="mo"?"Đã ẩn kỳ thi (Nháp).":"Đã mở kỳ thi.");dtExReload();}catch(e){toast(errMsg(e));}}},k.trang_thai==="mo"?"Ẩn (về Nháp)":"Mở kỳ thi"))),
      h("p",{class:"muted"},"Đang tải…"));out.append(box);
    sbRpc("dt_exam_attempts",{p_kythi:k.id}).then(l=>{box.lastChild.replaceWith(l.length?dtAttemptTable(l,k,true):h("p",{class:"muted"},"Chưa có ai làm bài."));}).catch(e=>{box.lastChild.replaceWith(h("p",{class:"banner"},errMsg(e)));});}
  return out;}

/* ---------- màn làm bài (có thi nghiêm ngặt) ---------- */
async function dtTake(starter,title){
  let data;try{S.busy=true;data=await starter();}catch(e){toast(errMsg(e));if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});return;}finally{S.busy=false;}
  const B=data.bai,Q=data.cau||[],K=data.ky,strict=!!(K&&K.nghiem_ngat!==false);const ans={...(B.tra_loi||{})};let cur=0,leave=+B.roi_tab||0,done=false,saveT=null,lastSoft=0;
  const end=new Date(B.han_nop).getTime();const fsOK=!!document.documentElement.requestFullscreen;
  const back=h("div",{class:"cv-modal-back dt-take-back"});const timer=h("strong",{class:"dt-timer"});const vpEl=h("span",{class:"chip warn",hidden:!strict||!leave},`⚠ Vi phạm ${leave}/3`);
  const nav=h("div",{class:"dt-nav"});const body=h("div",{class:"dt-take-body"});
  const cover=h("div",{class:"dt-fs-cover",hidden:true},h("div",{},h("div",{class:"big-emoji"},"🛡"),h("h3",{},"Bài thi nghiêm ngặt chạy toàn màn hình"),
    h("p",{class:"muted"},"Bấm nút dưới đây để vào chế độ toàn màn hình và làm bài. Thoát toàn màn hình hoặc rời tab 3 lần sẽ tự nộp bài."),
    h("button",{class:"btn",type:"button",onclick:()=>document.documentElement.requestFullscreen().then(()=>{cover.hidden=true;}).catch(()=>{cover.hidden=true;})},"⛶ Vào toàn màn hình")));
  const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{sbRpc("dt_exam_save_ans",{p_bai:B.id,p_tra_loi:ans,p_roi_tab:null}).catch(()=>{});},800);};
  const cleanup=()=>{done=true;clearInterval(tick);clearTimeout(saveT);document.body.classList.remove("dt-strict");
    ["visibilitychange","fullscreenchange","copy","cut","paste","contextmenu","keydown","beforeprint"].forEach(ev=>document.removeEventListener(ev,H[ev],true));window.removeEventListener("beforeprint",H.beforeprint);
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});};
  const forced=async()=>{cleanup();back.remove();try{const r=await sbRpc("dt_bai_view",{p_bai:B.id});dtShowResult(r,true);}catch(e){}
    toast("⚠ Bài đã tự nộp do vi phạm quy chế thi 3 lần.");dtExReload();};
  const vp=async(loai,severe)=>{if(done||!strict)return;
    if(!severe){const t=Date.now();if(t-lastSoft<3000)return;lastSoft=t;}
    try{const r=await sbRpc("dt_exam_violation",{p_bai:B.id,p_loai:loai});leave=r.so_lan;vpEl.hidden=!leave;vpEl.textContent=`⚠ Vi phạm ${leave}/3`;
      if(r.da_nop){forced();return;}
      if(severe)setTimeout(()=>toast(`⚠ ${VP_TEN[loai]||loai}: vi phạm ${leave}/3. Lần thứ 3 bài sẽ tự nộp.`),300);else toast(`🚫 ${VP_TEN[loai]||"Thao tác"} bị chặn trong bài thi nghiêm ngặt.`);}catch(e){}};
  const H={visibilitychange:()=>{if(document.hidden&&!done){if(strict)vp("roi_tab",true);else{leave++;sbRpc("dt_exam_save_ans",{p_bai:B.id,p_tra_loi:ans,p_roi_tab:leave}).catch(()=>{});}}},
    fullscreenchange:()=>{if(document.fullscreenElement){cover.hidden=true;return;}if(strict&&!done&&fsOK){vp("thoat_toan_man_hinh",true);cover.hidden=false;}},
    copy:e=>{if(strict&&!done){e.preventDefault();vp("sao_chep");}},cut:e=>{if(strict&&!done){e.preventDefault();vp("sao_chep");}},paste:e=>{if(strict&&!done){e.preventDefault();vp("sao_chep");}},
    contextmenu:e=>{if(strict&&!done){e.preventDefault();vp("chuot_phai");}},
    keydown:e=>{if(!strict||done)return;const k=(e.key||"").toLowerCase();if((e.ctrlKey||e.metaKey)&&["c","v","x","p","s","u","a"].includes(k)){e.preventDefault();vp(k==="p"?"in":"sao_chep");}},
    beforeprint:()=>{if(strict&&!done)vp("in");}};
  if(strict){document.body.classList.add("dt-strict");["visibilitychange","fullscreenchange","copy","cut","paste","contextmenu","keydown"].forEach(ev=>document.addEventListener(ev,H[ev],true));window.addEventListener("beforeprint",H.beforeprint);
    if(fsOK&&!document.fullscreenElement)setTimeout(()=>{if(!document.fullscreenElement&&!done)cover.hidden=false;},700);}
  else document.addEventListener("visibilitychange",H.visibilitychange,true);
  const submit=async(auto)=>{if(done)return;
    const miss=Q.filter(q=>ans[q.id]==null||ans[q.id]==="").length;
    if(!auto&&!confirm(miss?`Còn ${miss} câu chưa trả lời. Nộp bài?`:"Nộp bài?"))return;
    cleanup();body.replaceChildren(h("p",{class:"muted"},auto?"Hết giờ, đang nộp bài…":"Đang nộp bài…"));
    try{const r=await sbRpc("dt_exam_submit",{p_bai:B.id,p_tra_loi:ans,p_roi_tab:strict?null:leave});back.remove();dtShowResult(r,true);dtExReload();}
    catch(e){toast(errMsg(e));back.remove();dtExReload();}};
  const tick=setInterval(()=>{const s=Math.max(0,Math.round((end-Date.now())/1000));timer.textContent=`⏱ ${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
    timer.classList.toggle("low",s<=60);if(s<=0)submit(true);},500);
  const draw=()=>{const q=Q[cur];
    nav.replaceChildren(...Q.map((qq,i)=>h("button",{type:"button",class:"dn"+(i===cur?" on":"")+(ans[qq.id]!=null&&ans[qq.id]!==""?" done":""),onclick:()=>{cur=i;draw();}},String(i+1))));
    const opts=q.loai==="tu_luan"?(()=>{const ta=h("textarea",{class:"dt-essay",placeholder:"Nhập câu trả lời của bạn…",oninput:e=>{ans[q.id]=e.target.value;save();}});ta.value=ans[q.id]||"";return ta;})():
      h("div",{class:"dt-opts"},q.lua_chon.map((o,i)=>h("button",{type:"button",class:"dt-opt"+(String(ans[q.id])===String(i)?" picked":""),onclick:()=>{ans[q.id]=String(i);save();draw();}},h("span",{class:"do-l"},"ABCD"[i]||i+1),o)));
    body.replaceChildren(h("p",{class:"small muted"},`Câu ${cur+1}/${Q.length} · ${q.loai==="tu_luan"?"Tự luận":q.loai==="tinh_huong"?"Tình huống":"Trắc nghiệm"} · ${fmtDiem(q.diem)} điểm`),
      h("h3",{class:"dt-qtext"},q.noi_dung),opts,
      h("div",{class:"row",style:"margin-top:16px"},h("button",{class:"ghost",type:"button",disabled:cur===0,onclick:()=>{cur--;draw();}},"‹ Câu trước"),h("span",{class:"spacer"}),
        cur<Q.length-1?h("button",{class:"btn",type:"button",onclick:()=>{cur++;draw();}},"Câu tiếp ›"):h("button",{class:"btn",type:"button",onclick:()=>submit(false)},"Nộp bài")));};
  back.append(h("div",{class:"cv-modal dt-take",role:"dialog","aria-modal":"true","aria-label":"Làm bài"},
    h("div",{class:"cvm-head"},h("div",{},h("div",{class:"small muted"},K?`Lượt ${B.lan}`+(strict?" · 🛡 Thi nghiêm ngặt":""):"Ôn tập của tôi"),h("h3",{},title||B.ten||"")),vpEl,timer,
      h("button",{class:"ghost sm",type:"button",onclick:()=>submit(false)},"Nộp bài")),
    h("div",{class:"cvm-body"},nav,body),
    h("div",{class:"cvm-foot"},h("span",{class:"small muted"},strict?"Bài tự lưu. Không rời trang hay thoát toàn màn hình khi đang thi.":"Bài được lưu tự động. Đóng trang vẫn làm tiếp được trong thời gian còn lại."),h("span",{class:"spacer"}),
      strict?null:h("button",{class:"ghost",type:"button",onclick:()=>{if(confirm("Tạm rời màn làm bài? Đồng hồ vẫn chạy, bạn có thể vào lại để làm tiếp.")){cleanup();
        sbRpc("dt_exam_save_ans",{p_bai:B.id,p_tra_loi:ans,p_roi_tab:leave}).catch(()=>{});back.remove();dtExReload();}}},"Tạm rời"))),cover);
  document.body.append(back);draw();}

/* ---------- chủ đề cần ôn sau khi xem lại bài ---------- */
function dtWeakBox(r){const Q=r.cau||[],ta=(r.bai||{}).tra_loi||{};
  if(Array.isArray(r.chu_de_yeu)){if(!r.chu_de_yeu.length)return null;
    return h("div",{class:"dt-weak"},h("strong",{},"🎯 Chủ đề cần ôn lại: "),r.chu_de_yeu.map(c=>h("span",{class:"chip warn"},`${c.chu_de||"Chưa ghi chủ đề"}${c.ky?" ("+c.ky+")":""}: sai ${c.sai}`)),
      r.xem_dap_an?null:h("span",{class:"small muted"},"Đáp án chi tiết sẽ mở khi kỳ thi kết thúc."));}
  if(!r.xem_dap_an)return null;
  const wrong=Q.filter(q=>q.loai!=="tu_luan"&&String(ta[q.id])!==String(q.dap_an));if(!wrong.length)return null;
  const m=new Map();wrong.forEach(q=>{const k=(q.chu_de||"")+"|"+(q.ky||"");m.set(k,(m.get(k)||0)+1);});
  return h("div",{class:"dt-weak"},h("strong",{},"🎯 Chủ đề cần ôn lại: "),[...m.entries()].sort((a,b)=>b[1]-a[1]).map(([k,n])=>{const [cd,ky]=k.split("|");
    return h("span",{class:"chip warn"},`${cd||"Chưa ghi chủ đề"}${ky?" ("+ky+")":""}: sai ${n}`);}));}

/* ---------- 📊 Báo cáo đào tạo ---------- */
function dtReportView(D){
  const out=h("div",{class:"stack"});const per=S.dtRepPer||"all";
  const key=D.bp+"|"+per;
  if(!S.dtRep||S.dtRep.key!==key){if(!S.dtRepL){S.dtRepL=true;const tu=per==="all"?null:new Date(Date.now()-(+per)*864e5).toISOString().slice(0,10);
      sbRpc("dt_report",{p_bp:D.bp,p_tu:tu}).then(r=>{S.dtRep={key,r};S.dtOv=null;}).catch(e=>{S.dtRep={key,err:errMsg(e)};}).finally(()=>{S.dtRepL=false;render();});}
    out.append(h("p",{class:"muted"},"Đang tổng hợp báo cáo…"));return out;}
  if(S.dtRep.err){out.append(h("p",{class:"banner"},/dt_report|function/.test(S.dtRep.err)?"Chưa có phần báo cáo. Admin chạy file dao_tao_dot3.sql trong Supabase.":S.dtRep.err));return out;}
  const R=S.dtRep.r,NV=R.nhan_vien||[],now=Date.now();
  if(isAdmin()){if(!S.dtOv&&!S.dtOvL){S.dtOvL=true;sbRpc("dt_overview",{}).then(l=>{S.dtOv=l||[];}).catch(()=>{S.dtOv=[];}).finally(()=>{S.dtOvL=false;render();});}
    if(S.dtOv&&S.dtOv.length)out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"🏢 Tổng quan 4 bộ phận"),h("span",{class:"small muted"},"Bấm vào một bộ phận để xem chi tiết")),
      h("div",{class:"dt-ov"},S.dtOv.map(o=>h("button",{type:"button",class:"dt-ovc"+(o.id===D.bp?" on":""),style:`--bpc:${o.mau||"#3B82F6"}`,onclick:()=>{if(o.id!==D.bp){S.dtBp=o.id;S.dt=null;S.dtRep=null;S.dtEx=null;render();}}},
        h("strong",{},o.ten),h("div",{class:"ov-g"},[["Thử việc",o.so_tv],["Chính thức",o.so_ct],["Tài liệu",o.tai_lieu],["Câu hỏi",o.cau_hoi]].map(([a,b])=>h("span",{},h("em",{},a),h("b",{},String(b))))),
        h("div",{class:"ov-g"},[["Đạt bài tuần",o.bai_tuan?`${o.dat_tuan}/${o.bai_tuan}`:"—"],["Điểm TB",o.tb!=null?fmtDiem(o.tb)+"%":"—"],["Chờ chấm",o.cho_cham],["Chờ xét CT",o.cho_xet]].map(([a,b])=>h("span",{},h("em",{},a),h("b",{class:(a==="Chờ chấm"||a==="Chờ xét CT")&&+b?"warn-t":""},String(b))))))))));}
  const tv=NV.filter(n=>n.thu_viec),ct=NV.filter(n=>!n.thu_viec);
  // tính kết quả thử việc từng người
  const rows=tv.map(n=>{const wk=[];for(let t=1;t<=7;t++){const b=(n.bai||{})["T"+t];const passed=n.tuan!=null&&n.tuan>t;
      const v=b&&b.best!=null?b.best:b&&b.cho_cham?null:passed?0:null;wk.push({t,b,v,missed:!b&&passed,pending:b&&b.cho_cham&&b.best==null});}
    const T8=(n.bai||{}).T8;const counted=wk.filter(x=>x.v!=null);const avg=counted.length?counted.reduce((a,x)=>a+x.v,0)/counted.length:null;
    const kem=n.xet&&n.xet.diem_kem!=null?+n.xet.diem_kem:null,th=T8&&T8.best!=null?T8.best:null;
    const xet=avg!=null&&th!=null&&kem!=null?0.4*avg+0.3*th+0.3*kem:null;
    const fails=[];for(let i=0;i<wk.length-1;i++){const a=wk[i],b=wk[i+1];if(a.b&&a.b.best!=null&&a.b.best<a.b.dat&&b.b&&b.b.best!=null&&b.b.best<b.b.dat)fails.push(a.t);}
    const vp=Object.values(n.bai||{}).reduce((a,b)=>a+(+b.vi_pham||0),0);
    return {n,wk,T8,avg,kem,th,xet,fails,missed:wk.filter(x=>x.missed).map(x=>x.t),vp};});
  const deXuat=x=>x==null?["Chưa đủ dữ liệu",""]:x>=75?["Đề xuất ký HĐ","ok"]:x>=65?["Gia hạn kèm","warn"]:["Không đạt","bad"];
  const alerts=[];rows.forEach(r=>{r.fails.forEach(t=>alerts.push(["bad",`${r.n.ten} trượt bài tuần ${t} và ${t+1} liên tiếp`,"Cần kế hoạch kèm bổ sung."]));
    if(r.missed.length)alerts.push(["warn",`${r.n.ten} quá hạn chưa làm bài tuần ${r.missed.join(", ")}`,"Bài quá hạn tính 0% vào điểm trung bình."]);
    if(r.vp>=3)alerts.push(["warn",`${r.n.ten} có ${r.vp} lần vi phạm khi thi nghiêm ngặt`,"Xem nhật ký trong chi tiết kỳ thi."]);
    if(r.n.tuan>8&&!(r.n.xet&&r.n.xet.ket_luan))alerts.push(["info",`${r.n.ten} đã qua 8 tuần, chờ xét chuyển chính thức`,r.kem==null?"Người kèm chưa nhập điểm.":"Chờ Trưởng phòng phê duyệt."]);
    if(!r.n.tai_khoan)alerts.push(["info",`${r.n.ten} chưa có tài khoản trên web`,"Nhắc nhân viên đăng ký để làm bài."]);});
  (R.ky_thi||[]).filter(k=>k.cho_cham).forEach(k=>alerts.push(["warn",`${k.ten}: ${k.cho_cham} bài chờ chấm tự luận`,"Vào Quản lý kỳ thi để chấm."]));
  const wkTaken=rows.flatMap(r=>r.wk.filter(x=>x.b&&x.b.best!=null));const wkPass=wkTaken.filter(x=>x.b.best>=x.b.dat).length;
  out.append(h("div",{class:"row"},h("label",{class:"field"},"Khoảng thời gian (chủ đề yếu)",(()=>{const s=h("select",{onchange:e=>{S.dtRepPer=e.target.value;render();}},
      [["all","Toàn bộ"],["30","30 ngày gần nhất"],["90","90 ngày gần nhất"]].map(([a,b])=>h("option",{value:a},b)));s.value=per;return s;})()),h("span",{class:"spacer"}),
    h("button",{class:"ghost",type:"button",onclick:()=>dtReportExcel(D,rows,R,deXuat)},"⬇ Xuất hồ sơ Excel")));
  out.append(h("div",{class:"tiles tiles-4"},tkTile("Nhân viên thử việc",String(tv.length),`${ct.length} nhân viên chính thức`,null),
    tkTile("Bài tuần đã làm",String(wkTaken.length),"lượt có điểm",null),tkTile("Tỷ lệ đạt bài tuần",wkTaken.length?fmtDiem(wkPass/wkTaken.length*100)+"%":"—",`${wkPass}/${wkTaken.length} bài`,null),
    tkTile("Cảnh báo",String(alerts.filter(a=>a[0]!=="info").length),"cần xử lý",null)));
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"⚠ Cảnh báo sớm"),h("span",{class:"small muted"},`${alerts.length} mục`)),
    alerts.length?h("div",{class:"dt-alerts"},alerts.map(([c,t,s])=>h("div",{class:"dt-al "+c},h("strong",{},t),h("span",{class:"small muted"},s)))):h("p",{class:"muted"},"Không có cảnh báo. Mọi người đang đúng lộ trình 🎉")));
  // bảng xét chuyển chính thức
  const cell=x=>x.pending?h("td",{class:"hc"},"⏳"):x.missed?h("td",{class:"hc bad",title:"Quá hạn chưa làm"},"✗ 0"):x.b&&x.b.best!=null?h("td",{class:"hc "+(x.b.best>=x.b.dat?"ok":"bad"),title:`${x.b.luot} lượt`},fmtDiem(x.b.best)):h("td",{class:"hc"},"·");
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"🎓 Xét chuyển chính thức (40% bài tuần + 30% bài tổng hợp + 30% người kèm)"),h("span",{class:"small muted"},"≥ 75 ký HĐ · 65–74 gia hạn kèm · < 65 không đạt")),
    !rows.length?h("p",{class:"muted"},"Bộ phận chưa có nhân viên thử việc (Chức vụ = Thử việc trong Danh mục)."):
    h("div",{class:"scroll"},h("table",{class:"grid dt-xet"},h("thead",{},h("tr",{},h("th",{class:"l"},"Nhân viên"),[1,2,3,4,5,6,7].map(t=>h("th",{},"T"+t)),h("th",{},"Tổng hợp"),h("th",{},"TB tuần"),h("th",{},"Người kèm"),h("th",{},"Điểm xét"),h("th",{},"Đề xuất"),h("th",{},"Phê duyệt"),h("th",{}))),
      h("tbody",{},rows.map(r=>{const dx=deXuat(r.xet),x=r.n.xet||{};const KL={ky_hd:["Ký HĐ","ok"],gia_han:["Gia hạn kèm","warn"],khong_dat:["Không đạt","bad"]}[x.ket_luan];
        return h("tr",{},h("td",{class:"l"},h("strong",{},r.n.ten),h("div",{class:"small muted"},`${r.n.ma} · ${r.n.tuan?(r.n.tuan>8?"đã qua 8 tuần":"tuần "+r.n.tuan+"/8"):"chưa có ngày thử việc"}`)),
          ...r.wk.map(cell),r.T8&&r.T8.best!=null?h("td",{class:"hc "+(r.T8.best>=r.T8.dat?"ok":"bad")},fmtDiem(r.T8.best)):h("td",{class:"hc"},"·"),
          h("td",{},r.avg!=null?h("strong",{},fmtDiem(r.avg)):"—"),h("td",{title:x.nhan_xet||""},r.kem!=null?fmtDiem(r.kem):"—"),
          h("td",{},r.xet!=null?h("strong",{class:"dt-xet-n"},fmtDiem(r.xet)):h("span",{class:"small muted"},"thiếu "+[r.avg==null?"bài tuần":null,r.th==null?"tổng hợp":null,r.kem==null?"kèm":null].filter(Boolean).join(", "))),
          h("td",{},h("span",{class:"chip "+dx[1]},dx[0])),h("td",{},KL?h("span",{class:"chip "+KL[1],title:`${x.phe_duyet_boi} · ${fmtDT(x.phe_duyet_luc)}${x.ghi_chu_duyet?" · "+x.ghi_chu_duyet:""}`},"✅ "+KL[0]):h("span",{class:"small muted"},"Chưa duyệt")),
          h("td",{},h("div",{class:"row",style:"gap:4px;flex-wrap:nowrap"},h("button",{class:"ghost sm",type:"button",onclick:()=>dtKemEditor(r)},"📝 Kèm"),
            isAdmin()?h("button",{class:"ghost sm",type:"button",onclick:()=>dtDuyetEditor(r,dx)},"✅ Duyệt"):null)));}))))));
  // bản đồ chủ đề yếu
  const CD=R.chu_de||[];const byKy=new Map();CD.forEach(c=>{const k=c.giai_doan+"|"+c.ky;const o=byKy.get(k)||{gd:c.giai_doan,ky:c.ky,n:0,dung:0,nguoi:0};o.n+=c.n;o.dung+=c.dung;o.nguoi=Math.max(o.nguoi,c.nguoi);byKy.set(k,o);});
  const kys=[...byKy.values()].sort((a,b)=>a.gd.localeCompare(b.gd)||a.ky.localeCompare(b.ky,undefined,{numeric:true}));
  const heat=p=>p>=80?"ok":p>=65?"mid":p>=50?"warn":"bad";
  out.append(h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"🗺️ Bản đồ chủ đề yếu"),h("span",{class:"small muted"},"Tỷ lệ trả lời đúng từ bài thi và ôn tập")),
    !CD.length?h("p",{class:"muted"},"Chưa có dữ liệu trả lời."):h("div",{class:"dt-heat-wrap"},
      h("div",{},h("h4",{},"Theo chương"),h("div",{class:"dt-heat"},kys.map(o=>{const p=o.dung/o.n*100;return h("div",{class:"hm "+heat(p),title:`${o.dung}/${o.n} lượt đúng · ${o.nguoi} người`},
        h("strong",{},dtChapterName(D,o.gd,o.ky)),h("span",{},fmtDiem(p)+"% đúng"));}))),
      h("div",{},h("h4",{},"10 chủ đề yếu nhất"),h("table",{class:"grid"},h("thead",{},h("tr",{},h("th",{class:"l"},"Chủ đề"),h("th",{},"Chương"),h("th",{},"% đúng"),h("th",{},"Lượt"))),
        h("tbody",{},CD.filter(c=>c.n>=3).slice(0,10).map(c=>{const p=c.dung/c.n*100;return h("tr",{},h("td",{class:"l"},c.chu_de),h("td",{},c.ky),h("td",{class:"hc "+heat(p)},fmtDiem(p)+"%"),h("td",{},String(c.n)));})))),
      h("p",{class:"hint"},"Gợi ý: đưa các chủ đề dưới 65% vào kế hoạch đào tạo tháng sau, bổ sung tài liệu và câu hỏi cho chương đó."))));
  // nhân viên chính thức và kỳ thi
  const manual=(R.ky_thi||[]).filter(k=>k.loai!=="tuan").slice(-6);
  if(ct.length&&manual.length)out.append(h("div",{class:"panel"},h("h3",{},"👥 Nhân viên chính thức: kết quả kỳ thi"),h("div",{class:"scroll"},h("table",{class:"grid"},
    h("thead",{},h("tr",{},h("th",{class:"l"},"Nhân viên"),manual.map(k=>h("th",{title:k.ten},k.ten.length>18?k.ten.slice(0,17)+"…":k.ten)),h("th",{},"TB"))),
    h("tbody",{},ct.map(n=>{const vs=manual.map(k=>{const b=Object.values(n.bai||{}).find(x=>x.ky===k.id);return b&&b.best!=null?b.best:null;});const has=vs.filter(v=>v!=null);
      return h("tr",{},h("td",{class:"l"},h("strong",{},n.ten),h("div",{class:"small muted"},n.ma)),...vs.map((v,i)=>h("td",{class:"hc "+(v==null?"":v>=manual[i].dat?"ok":"bad")},v==null?"·":fmtDiem(v))),
        h("td",{},has.length?h("strong",{},fmtDiem(has.reduce((a,b)=>a+b,0)/has.length)):"—"));}))))));
  out.append(h("div",{class:"panel"},h("h3",{},"📝 Tổng hợp kỳ thi"),h("div",{class:"scroll"},h("table",{class:"grid"},h("thead",{},h("tr",{},["Kỳ thi","Loại","Người làm","Đạt","Tỷ lệ đạt","Điểm TB","Chờ chấm"].map((t,i)=>h("th",{class:i?"":"l"},t)))),
    h("tbody",{},(R.ky_thi||[]).filter(k=>k.nguoi).map(k=>h("tr",{},h("td",{class:"l"},k.ten),h("td",{},dtLoaiTen(k)),h("td",{},String(k.nguoi)),h("td",{},String(k.nguoi_dat)),
      h("td",{class:"hc "+(k.nguoi?(k.nguoi_dat/k.nguoi>=.8?"ok":k.nguoi_dat/k.nguoi<.5?"bad":"warn"):"")},k.nguoi?fmtDiem(k.nguoi_dat/k.nguoi*100)+"%":"—"),
      h("td",{},k.tb!=null?fmtDiem(k.tb)+"%":"—"),h("td",{class:k.cho_cham?"tb bad":""},String(k.cho_cham)))))))));
  return out;}
function dtKemEditor(r){
  const x=r.n.xet||{};const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const d=h("input",{type:"number",min:"0",max:"100",step:"1",value:x.diem_kem??""});const nx=h("textarea",{placeholder:"Thái độ, xử lý ticket thực tế, điểm mạnh, điểm cần cải thiện…"});nx.value=x.nhan_xet||"";
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Nhận xét người kèm",style:"max-width:560px"},
    h("div",{class:"cvm-head"},h("div",{},h("div",{class:"small muted"},`${r.n.ma} · ${r.n.tuan?"tuần "+r.n.tuan:""}`),h("h3",{},`📝 Nhận xét người kèm: ${r.n.ten}`)),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("label",{class:"field"},"Điểm người kèm (0–100), chiếm 30% điểm xét",d),h("label",{class:"field"},"Nhận xét",nx),
      x.nguoi_kem?h("p",{class:"small muted"},`Lần cập nhật trước: ${x.nguoi_kem}, ${fmtDT(x.kem_luc)}`):null),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),h("button",{class:"btn",type:"button",onclick:async()=>{
      const v=d.value.trim();if(v!==""&&(+v<0||+v>100)){toast("Điểm từ 0 đến 100.");return;}
      try{await sbRpc("dt_xet_kem",{p_ma:r.n.ma,p_diem:v===""?null:+v,p_nhan_xet:nx.value});back.remove();toast("Đã lưu nhận xét người kèm.");S.dtRep=null;render();}catch(e){toast(errMsg(e));}}},"Lưu"))));
  document.body.append(back);d.focus();}
function dtDuyetEditor(r,dx){
  const x=r.n.xet||{};const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const def=x.ket_luan||(r.xet==null?"":r.xet>=75?"ky_hd":r.xet>=65?"gia_han":"khong_dat");
  const kl=h("select",{},h("option",{value:""},"(chưa kết luận)"),[["ky_hd","Đề xuất ký hợp đồng"],["gia_han","Gia hạn kèm"],["khong_dat","Không đạt"]].map(([a,b])=>h("option",{value:a},b)));kl.value=def;
  const gc=h("textarea",{placeholder:"Ghi chú phê duyệt (không bắt buộc)"});gc.value=x.ghi_chu_duyet||"";
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Phê duyệt",style:"max-width:560px"},
    h("div",{class:"cvm-head"},h("h3",{},`✅ Phê duyệt kết quả: ${r.n.ten}`),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("div",{class:"dd-grid"},[["TB bài tuần",r.avg!=null?fmtDiem(r.avg):"—"],["Bài tổng hợp",r.th!=null?fmtDiem(r.th):"—"],["Người kèm",r.kem!=null?fmtDiem(r.kem):"—"],["Điểm xét",r.xet!=null?fmtDiem(r.xet):"—"],["Đề xuất",dx[0]]]
        .map(([a,b])=>h("div",{},h("span",{class:"small muted"},a),h("strong",{},b)))),
      x.nhan_xet?h("p",{class:"small"},"💬 Người kèm: "+x.nhan_xet):null,h("label",{class:"field"},"Kết luận",kl),h("label",{class:"field"},"Ghi chú",gc),
      h("p",{class:"small muted"},"Lưu ý: gia hạn kèm cần nằm trong thời hạn thử việc pháp luật cho phép; nên trao đổi với bộ phận nhân sự.")),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),h("button",{class:"btn",type:"button",onclick:async()=>{
      try{await sbRpc("dt_xet_duyet",{p_ma:r.n.ma,p_ket_luan:kl.value||null,p_ghi_chu:gc.value});back.remove();toast("Đã lưu phê duyệt.");S.dtRep=null;render();}catch(e){toast(errMsg(e));}}},"Lưu phê duyệt"))));
  document.body.append(back);}
function dtReportExcel(D,rows,R,deXuat){if(!window.XLSX){toast("Không tải được thư viện Excel.");return;}
  const bp=((D.bophan||[]).find(b=>b.id===D.bp)||{}).ten||D.bp;const KL={ky_hd:"Ký HĐ",gia_han:"Gia hạn kèm",khong_dat:"Không đạt"};const r1=v=>v==null?null:Math.round(v*10)/10;
  const s1=[[`HỒ SƠ XÉT CHUYỂN CHÍNH THỨC · ${bp} · ${new Date().toLocaleDateString("vi-VN")}`],[],["Mã NV","Họ tên","Tuần","T1","T2","T3","T4","T5","T6","T7","Bài tổng hợp","TB bài tuần","Điểm người kèm","Nhận xét người kèm","Điểm xét","Đề xuất","Phê duyệt","Người duyệt","Ghi chú"]];
  rows.forEach(r=>{const x=r.n.xet||{};s1.push([r.n.ma,r.n.ten,r.n.tuan,...r.wk.map(w=>w.v==null?null:r1(w.v)),r.th==null?null:r1(r.th),r1(r.avg),r.kem,x.nhan_xet||"",r1(r.xet),deXuat(r.xet)[0],KL[x.ket_luan]||"",x.phe_duyet_boi||"",x.ghi_chu_duyet||""]);});
  const s2=[["Giai đoạn","Chương","Chủ đề","Lượt trả lời","Lượt đúng","% đúng","Số người"]];(R.chu_de||[]).forEach(c=>s2.push([c.giai_doan==="thu_viec"?"Thử việc":"Chính thức",c.ky,c.chu_de,c.n,c.dung,r1(c.dung/c.n*100),c.nguoi]));
  const s3=[["Kỳ thi","Loại","Người làm","Người đạt","Tỷ lệ đạt (%)","Điểm TB (%)","Chờ chấm"]];(R.ky_thi||[]).forEach(k=>s3.push([k.ten,dtLoaiTen(k),k.nguoi,k.nguoi_dat,k.nguoi?r1(k.nguoi_dat/k.nguoi*100):null,k.tb,k.cho_cham]));
  const wb=XLSX.utils.book_new();const a=XLSX.utils.aoa_to_sheet(s1);a["!cols"]=[{wch:9},{wch:24},{wch:6},...Array(8).fill({wch:7}),{wch:9},{wch:9},{wch:36},{wch:9},{wch:16},{wch:12},{wch:16},{wch:28}];
  XLSX.utils.book_append_sheet(wb,a,"Xet chinh thuc");const b=XLSX.utils.aoa_to_sheet(s2);b["!cols"]=[{wch:11},{wch:9},{wch:30},{wch:11},{wch:10},{wch:8},{wch:9}];XLSX.utils.book_append_sheet(wb,b,"Chu de yeu");
  const c=XLSX.utils.aoa_to_sheet(s3);c["!cols"]=[{wch:40},{wch:10},{wch:10},{wch:10},{wch:12},{wch:11},{wch:9}];XLSX.utils.book_append_sheet(wb,c,"Ky thi");
  saveFile(`Ho_so_dao_tao_${bp.replace(/\s+/g,"_")}_${todayISO()}.xlsx`,XLSX.write(wb,{bookType:"xlsx",type:"array"}),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");}

/* ---------- tài khoản đã từ chối: mở lại về Chờ duyệt ---------- */
function rejectedSection(){
  if(!S.rej&&!S.rejLoading){S.rejLoading=true;sbRpc("kpi_tu_choi_list",{}).then(l=>{S.rej=l||[];}).catch(()=>{S.rej=[];}).finally(()=>{S.rejLoading=false;if(S.view==="taikhoan")render();});}
  const L=S.rej||[];if(!L.length)return null;
  const det=h("details",{class:"rej-box"},h("summary",{},`🚫 Đã từ chối (${L.length}): bấm để xem và mở lại nếu từ chối nhầm`),
    h("div",{class:"pend-list"},L.map(m=>h("div",{class:"pend-item"},avatar(m.ho_ten||m.email),
      h("div",{class:"pi-main"},h("div",{},h("strong",{},m.ho_ten||"(chưa ghi tên)"),h("span",{class:"small muted"}," · "+m.email)),
        h("div",{class:"small muted"},`Đăng ký vào ${pbName(m.pb_dang_ky)||"(không chọn phòng)"} · Mã NV ${m.ma_nv_dang_ky||"—"} · bị từ chối lúc ${new Date(m.luc).toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit"})}${m.boi?" bởi "+m.boi:""}`)),
      h("div",{class:"pi-acts"},h("button",{class:"ghost",type:"button",onclick:async()=>{
        if(!confirm(`Mở lại tài khoản ${m.email}? Tài khoản sẽ về Chờ duyệt để bạn duyệt lại.`))return;
        try{S.busy=true;await sbRpc("kpi_mo_lai",{p_user:m.id});S.rej=null;S.pend=null;S.members=null;await loadRemote();toast(`Đã mở lại ${m.ho_ten||m.email}, tài khoản đang Chờ duyệt.`);render();}
        catch(e){toast(errMsg(e));}finally{S.busy=false;}}},"↩ Mở lại"))))));
  return det;}
function pendingPanel(){const p=pendingPanelBase();if(p&&p.classList&&p.classList.contains("pend-panel")){const r=rejectedSection();if(r)p.append(r);}return p;}
/* ---------- lời chào theo buổi ---------- */

/* ===== 📙 PowerPoint (.pptx) trên màn học, bản 2: dùng PPTX.js (MIT, chạy trên trình duyệt, không gửi file ra ngoài) ===== */
(function(){try{
  if(typeof dtRenderDoc!=="function")return;
  const SRC=["https://unpkg.com/@meshesha/pptxjs/dist/pptxjs.umd.js","https://cdn.jsdelivr.net/npm/@meshesha/pptxjs/dist/pptxjs.umd.js"];
  let p=null;
  const load1=src=>new Promise((res,rej)=>{if(window.PPTXjs)return res(window.PPTXjs);
    const s=document.createElement("script");s.src=src;
    s.onload=()=>window.PPTXjs?res(window.PPTXjs):rej(new Error("thiếu PPTXjs"));
    s.onerror=()=>{s.remove();rej(new Error("không tải được"));};document.head.append(s);});
  const loadLib=()=>p||(p=load1(SRC[0]).catch(()=>load1(SRC[1])).catch(()=>{p=null;
    throw {message:"Không tải được công cụ hiển thị PowerPoint. Kiểm tra mạng rồi bấm Thử lại."};}));
  const base=dtRenderDoc;
  dtRenderDoc=async function(main,d,staff,tok){
    const name=(d.ten_file||"")+" "+(d.mime||"");
    if(d.loai==="link"||!/\.pptx\b|presentationml/i.test(name))return base(main,d,staff,tok);
    const u=await stSign(d.duong_dan,60);const r=await fetch(u);
    if(!r.ok)throw {message:"Không tải được tài liệu (mã "+r.status+")."};
    const buf=await r.arrayBuffer();if(tok!==S.drTok)return;
    const P=await loadLib();if(tok!==S.drTok)return;
    if(!P||typeof P.PptxViewer!=="function")throw {message:"Công cụ hiển thị PowerPoint chưa đúng phiên bản. Nhờ người soạn lưu tài liệu thành PDF."};
    try{if(S.esPptx&&S.esPptx.destroy)S.esPptx.destroy();}catch(e){}
    const id="es-pptx-"+Date.now();
    const box=h("div",{id:id});
    const goc=staff?null:h("div",{class:"small muted",style:"text-align:center;margin-top:10px"},"Hiển thị chưa đúng? ",
      h("button",{class:"linkish",type:"button",onclick:async()=>{try{window.open(await stSign(d.duong_dan,300),"_blank");}catch(e){toast(errMsg(e));}}},"Tải file gốc về để xem"));
    main.replaceChildren(h("div",{class:"dr-page",style:"width:100%;max-width:980px;background:transparent;box-shadow:none"},box,staff?wmOverlay():null),goc);
    const v=new P.PptxViewer("#"+id,{mode:"list",scale:"fit",gap:16,keyboard:false});S.esPptx=v;
    try{await v.load(buf);}
    catch(e){throw {message:"Không hiển thị được file PowerPoint này"+((e&&e.code==="INVALID_FILE")?" (file không đúng định dạng .pptx)":"")+". Nhờ người soạn lưu thành PDF."};}
  };
  console.info("[EasySupport] Xem PowerPoint (bản 2, PPTX.js) đã nạp");
}catch(e){console.warn("[EasySupport] Xem PowerPoint bản 2 lỗi:",e);}})();
/* ===== 📙 PowerPoint (.pptx) xem trực tiếp trên màn học (thư viện pptx-preview, không gửi file ra ngoài) ===== */
(function(){try{
  if(typeof dtRenderDoc!=="function")return;
  if(!document.getElementById("pptx-css")){const s=document.createElement("style");s.id="pptx-css";
    s.textContent=".es-pptx{background:#fff;margin:0 auto}.es-pptx p{margin:0}.es-pptx td,.es-pptx th{text-align:left}.es-pptx-wrap{width:100%;max-width:980px}";
    document.head.append(s);}
  let lib=null;
  const loadLib=()=>lib||(lib=import("https://cdn.jsdelivr.net/npm/pptx-preview@1/+esm").catch(()=>{lib=null;
    throw {message:"Không tải được công cụ hiển thị PowerPoint. Kiểm tra mạng rồi bấm Thử lại."};}));
  const base=dtRenderDoc;
  dtRenderDoc=async function(main,d,staff,tok){
    const name=(d.ten_file||"")+" "+(d.mime||"");
    if(d.loai==="link"||!/\.pptx\b|presentationml/i.test(name))return base(main,d,staff,tok);
    const u=await stSign(d.duong_dan,60);const r=await fetch(u);
    if(!r.ok)throw {message:"Không tải được tài liệu (mã "+r.status+")."};
    const buf=await r.arrayBuffer();if(tok!==S.drTok)return;
    const mod=await loadLib();if(tok!==S.drTok)return;
    const init=mod.init||(mod.default&&mod.default.init);
    if(typeof init!=="function")throw {message:"Công cụ hiển thị PowerPoint chưa đúng phiên bản. Nhờ người soạn lưu tài liệu thành PDF."};
    const W=Math.min(960,(main.clientWidth||960)-32);
    const box=h("div",{class:"es-pptx"});
    const goc=staff?null:h("div",{class:"small muted",style:"text-align:center;margin-top:10px"},"Hiển thị chưa đúng? ",
      h("button",{class:"linkish",type:"button",onclick:async()=>{try{window.open(await stSign(d.duong_dan,300),"_blank");}catch(e){toast(errMsg(e));}}},"Tải file gốc về để xem"));
    main.replaceChildren(h("div",{class:"dr-page es-pptx-wrap"},box,staff?wmOverlay():null),goc);
    const pv=init(box,{width:W,height:Math.round(W*9/16),mode:"list"});
    await pv.preview(buf);
  };
  console.info("[EasySupport] Xem PowerPoint trên web đã nạp");
}catch(e){console.warn("[EasySupport] Xem PowerPoint lỗi:",e);}})();
/* ===== 🎟 Tài khoản trải nghiệm: khung chọn bộ phận trong Đào tạo ===== */
(function(){try{
  if(typeof render!=="function")return;
  const fix=()=>{try{
    if(S.view!=="daotao")return;const D=S.dt&&S.dt.data;if(!D||!D.khach)return;
    const main=document.querySelector("main")||document.body;if(main.querySelector(".es-khach"))return;
    const box=h("div",{class:"panel es-khach",style:"margin-bottom:12px"},
      h("div",{class:"panel-head"},h("h3",{},"🎟 Tài khoản trải nghiệm"),h("span",{class:"small muted"},"Kết quả ôn tập không tính vào báo cáo")),
      h("p",{class:"small muted",style:"margin:0 0 8px"},"Chọn bộ phận để xem tài liệu, ôn tập và thi thử. Thi thử: vào tab 🧪 Ôn tập, tự chọn chương, số câu và thời gian."),
      h("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},(D.bophan||[]).map(b=>h("button",{type:"button",class:b.id===D.bp?"btn":"ghost",
        onclick:()=>{if(b.id===D.bp)return;S.dtBp=b.id;S.dt=null;S.dtEx=null;S.dtCd=null;render();}},b.ten))));
    const t=[...main.querySelectorAll("h1,h2")].find(x=>/Đào tạo/.test(x.textContent));
    const head=t?(t.closest("header")||t.parentElement):null;
    if(head&&head.parentElement)head.parentElement.insertBefore(box,head.nextSibling);else main.prepend(box);
  }catch(e){}};
  const base=render;render=function(...a){const r=base.apply(this,a);setTimeout(fix,0);setTimeout(fix,500);return r;};
  console.info("[EasySupport] Tài khoản trải nghiệm đã nạp");
}catch(e){console.warn("[EasySupport] Tài khoản trải nghiệm lỗi:",e);}})();
/* ===== Sắp xếp nhân viên theo thâm niên: mới vào làm trước, lâu năm sau ===== */
function esSortTN(list){
  const iso=s=>{s=String(s||"").trim();const m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return m?(m[3]+"-"+m[2].padStart(2,"0")+"-"+m[1].padStart(2,"0")):s.slice(0,10);};
  const ngay=n=>{const r=(typeof nvByMa==="function"&&nvByMa(n.ma))||{};return iso(r.nct||r.ntv||"");};
  return [...(list||[])].sort((a,b)=>{const x=ngay(a),y=ngay(b);
    if(x&&y&&x!==y)return y.localeCompare(x);
    if(x&&!y)return -1;if(!x&&y)return 1;
    return String(a.ten||"").localeCompare(String(b.ten||""),"vi");});}
/* ===== Sắp xếp màn Báo cáo (bản 3): làm trực tiếp trên trang sau khi vẽ xong ===== */
(function(){try{
  if(typeof render!=="function")return;
  const findPanel=re=>{const h3=[...document.querySelectorAll(".panel h3")].find(x=>re.test(x.textContent));return h3?h3.closest(".panel"):null;};
  const fix=()=>{try{
    if(S.view!=="daotao")return;
    const kq=document.querySelector(".panel.dt-kq")||findPanel(/kết quả kỳ thi theo tháng/i);
    const list=[kq,findPanel(/Ôn tập của nhân viên/),findPanel(/Tiến độ học tài liệu/)].filter(Boolean);
    if(!list.length)return;
    const xp=findPanel(/Xét chuyển chính thức/)||findPanel(/Cảnh báo sớm/);const sau=xp?[...xp.parentElement.children].slice([...xp.parentElement.children].indexOf(xp)+1).filter(c=>!list.includes(c)):[];const anchor=xp?(sau[0]||null):(findPanel(/chủ đề/i)||findPanel(/Tổng hợp kỳ thi/));
    if(!anchor||!anchor.parentElement||list.includes(anchor))return;
    const want=list.concat([anchor]);let dung=true;
    for(let i=0;i<want.length-1;i++){
      if(want[i].parentElement!==anchor.parentElement||!(want[i].compareDocumentPosition(want[i+1])&Node.DOCUMENT_POSITION_FOLLOWING)){dung=false;break;}}
    if(dung)return;                                   // đã đúng thứ tự thì thôi
    list.forEach(p=>anchor.parentElement.insertBefore(p,anchor));
  }catch(e){console.warn("[EasySupport] Sắp xếp Báo cáo (bản 3) lỗi:",e);}};
  const base=render;
  render=function(...a){const r=base.apply(this,a);setTimeout(fix,0);setTimeout(fix,400);return r;};
  console.info("[EasySupport] Sắp xếp Báo cáo (bản 3) đã nạp");
}catch(e){console.warn("[EasySupport] Sắp xếp Báo cáo (bản 3) không nạp được:",e);}})();
/* ===== Sắp xếp màn Báo cáo (bản sửa): Kết quả kỳ thi → Ôn tập → Tiến độ học tài liệu lên đầu ===== */
(function(){try{
  if(typeof dtReportView!=="function")return;
  const base=dtReportView;
  dtReportView=function(D){const out=base(D);
    try{
      const pick=re=>{const x=[...out.querySelectorAll(".panel h3")].find(e=>re.test(e.textContent));return x?x.closest(".panel"):null;};
      const list=[out.querySelector(".dt-kq"),pick(/Ôn tập của nhân viên/),pick(/Tiến độ học tài liệu/)].filter(Boolean);
      if(!list.length)return out;
      const first=[...out.querySelectorAll(".panel")].find(c=>!list.includes(c)
        &&!list.some(p=>p.contains(c)||c.contains(p))
        &&!/Tổng quan/.test(((c.querySelector("h3")||{}).textContent)||""));
      if(first&&first.parentElement)list.forEach(p=>first.parentElement.insertBefore(p,first));
    }catch(e){}
    return out;};
  console.info("[EasySupport] Sắp xếp Báo cáo (bản sửa) đã nạp");
}catch(e){console.warn("[EasySupport] Sắp xếp Báo cáo lỗi:",e);}})();
/* =====================================================================
   🧩 GÓI 10/12 (bổ sung): Duyệt xét chính thức có chuyển Danh mục · Sắp xếp màn Báo cáo
   ===================================================================== */
(function(){
  const ok=[],loi=[];
  const part=(ten,fn)=>{try{fn();ok.push(ten);}catch(e){loi.push(ten+": "+((e&&e.message)||e));}};

  /* 1. Màn phê duyệt xét chính thức: chọn Ký HĐ thì chuyển luôn sang Chính thức */
  part("Duyệt xét chính thức",()=>{
    if(typeof dtDuyetEditor!=="function")throw new Error("thiếu dtDuyetEditor");
    dtDuyetEditor=function(r,dx){
      const XL=[["ky_hd","Ký HĐ (chuyển chính thức)"],["gia_han","Gia hạn kèm"],["khong_dat","Không đạt"]];
      const xet=r.n.xet||{};
      const goiY=r.xet!=null?(r.xet>=75?"ky_hd":r.xet>=65?"gia_han":"khong_dat"):"";
      const sel=h("select",{},h("option",{value:""},"(Chưa duyệt)"),XL.map(x=>h("option",{value:x[0]},x[1])));sel.value=xet.ket_luan||goiY;
      const gc=h("textarea",{rows:"3",placeholder:"Ghi chú phê duyệt (không bắt buộc)"});gc.value=xet.ghi_chu_duyet||"";
      const cb=h("input",{type:"checkbox"});cb.checked=true;
      const ngay=h("input",{type:"date",value:todayISO()});
      const ctBox=h("div",{style:"margin:6px 0 10px;padding:10px 12px;border-radius:12px;background:var(--ok-bg)"},
        h("label",{style:"display:flex;gap:8px;align-items:center;font-weight:600;cursor:pointer"},cb,h("span",{},"Chuyển sang Chính thức trong Danh mục, từ ngày")),
        h("div",{style:"margin-top:6px"},ngay),
        h("p",{class:"hint",style:"margin-top:6px"},"Chức vụ đổi thành Chính thức, Ngày chính thức bằng ngày đã chọn. Nhân viên rời bảng xét thử việc và hết cảnh báo; từ tháng sau làm bài kiểm tra tháng."));
      const sync=()=>{ctBox.style.display=sel.value==="ky_hd"?"":"none";};sel.addEventListener("change",sync);sync();
      const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
      const luu=h("button",{class:"btn",type:"button",onclick:async()=>{
        const kl=sel.value||null;const nct=(kl==="ky_hd"&&cb.checked)?ngay.value:null;
        if(kl==="ky_hd"&&cb.checked&&!ngay.value){toast("Chọn ngày chính thức.");return;}
        luu.disabled=true;luu.textContent="Đang lưu…";
        try{await sbRpc("dt_xet_duyet2",{p_ma:r.n.ma,p_ket_luan:kl,p_ghi_chu:gc.value.trim(),p_ngay_ct:nct});
          back.remove();toast(nct?(r.n.ten+" đã chuyển sang Chính thức từ "+fmtD(nct)+"."):"Đã lưu phê duyệt.");
          S.dtRep=null;S.dtKq=null;try{await loadRemote();}catch(e){}render();}
        catch(e){luu.disabled=false;luu.textContent="Lưu phê duyệt";
          toast(/dt_xet_duyet2|function/.test(String((e&&e.message)||""))?"Chưa có chức năng này. Admin chạy SQL “Duyệt xét chính thức” trong Supabase.":errMsg(e));}}},"Lưu phê duyệt");
      back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Phê duyệt xét chính thức",style:"max-width:560px"},
        h("div",{class:"cvm-head"},h("h3",{},"✅ Phê duyệt: "+r.n.ten),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
        h("div",{class:"cvm-body"},
          h("p",{class:"small muted"},r.n.ma+" · Điểm xét: "+(r.xet!=null?fmtDiem(r.xet):"chưa đủ dữ liệu")+" · Đề xuất: "+((dx&&dx[0])||"—")),
          h("label",{class:"field"},"Kết luận",sel),ctBox,h("label",{class:"field"},"Ghi chú",gc)),
        h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),luu)));
      document.body.append(back);};
  });

  /* 2. Sắp xếp màn Báo cáo: Kết quả kỳ thi → Ôn tập → Tiến độ học tài liệu lên đầu */
  part("Sắp xếp Báo cáo",()=>{
    if(typeof dtReportView!=="function")throw new Error("thiếu dtReportView");
    const base=dtReportView;
    dtReportView=function(D){const out=base(D);
      try{const pick=re=>{const x=[...out.querySelectorAll(".panel h3")].find(e=>re.test(e.textContent));return x?x.closest(".panel"):null;};
        const list=[out.querySelector(".dt-kq"),pick(/Ôn tập của nhân viên/),pick(/Tiến độ học tài liệu/)].filter(Boolean);
        if(!list.length)return out;
        const first=[...out.children].find(c=>c.classList&&c.classList.contains("panel")&&!list.includes(c)&&!/Tổng quan/.test((c.querySelector("h3")||{}).textContent||""));
        list.forEach(p=>{if(first)out.insertBefore(p,first);else out.append(p);});}catch(e){}
      return out;};
  });

  console.info("[EasySupport] Gói 10/12 bổ sung đã nạp: "+ok.join(", ")+(loi.length?" | BỎ QUA DO LỖI: "+loi.join(" ; "):""));
})();
/* =====================================================================
   🧩 GÓI CẬP NHẬT 10/12: Kết quả kỳ thi theo tháng · Chuyên đề · Quyền Quản lý (đợt 1)
   Tự kiểm tra: phần nào lỗi thì bỏ qua, không làm trắng trang. Xem kết quả ở F12 → Console.
   ===================================================================== */
(function(){
  const ok=[],loi=[];
  const part=(ten,fn)=>{try{fn();ok.push(ten);}catch(e){loi.push(ten+": "+((e&&e.message)||e));}};
  const need=(x,ten)=>{if(typeof x!=="function")throw new Error("thiếu "+ten);};

  /* ---------- 1. Kết quả kỳ thi nhân viên chính thức theo tháng ---------- */
  part("Kết quả kỳ thi theo tháng",()=>{
    need(dtReportView,"dtReportView");
    if(!document.getElementById("dtkq-css")){const s=document.createElement("style");s.id="dtkq-css";
      s.textContent=".dt-kq .kq-th{font-weight:700;white-space:nowrap}.dt-kq td.hc{white-space:nowrap;min-width:84px}";document.head.append(s);}
    function load(bp,m){const key=bp+"|"+m;if(S.dtKqL===key)return;S.dtKqL=key;
      sbRpc("dt_kq_thang",{p_bp:bp,p_thang:m}).then(r=>{S.dtKq={key:key,r:r};}).catch(e=>{S.dtKq={key:key,err:errMsg(e)};})
        .finally(()=>{if(S.dtKqL===key)S.dtKqL=null;if(S.view==="daotao")render();});}
    function cell(e,n,K){const MA=String(n.ma).toUpperCase();const r=(K.kq||{})[e.id+"|"+MA];
      const tv=String(n.cv||"")==="Thử việc";const target=e.doi_tuong==="tat_ca"||(e.doi_tuong==="chinh_thuc"&&!tv)||(e.doi_tuong==="thu_viec"&&tv)||(e.doi_tuong==="chon"&&(e.ds_nv||[]).some(x=>String(x).toUpperCase()===MA));
      if(r&&r.best!=null)return {t:fmtDiem(r.best),c:r.best>=e.dat?"ok":"bad",v:r.best,lam:1,giao:1};
      if(r&&r.cho_cham)return {t:"⏳ Chờ chấm",c:"mid",lam:1,giao:1};
      if(r&&r.dang_lam)return {t:"Đang làm",c:"",lam:0,giao:1};
      if(!target)return {t:"·",c:"",lam:0,giao:0};
      if(e.ket_thuc)return {t:"✗ Không làm",c:"bad",lam:0,giao:1};
      return {t:"Chưa làm",c:"",lam:0,giao:1};}
    function excel(D,m,K){if(!window.XLSX){toast("Không tải được thư viện Excel.");return;}
      const E=K.ky_thi||[],NV=esSortTN(K.nhan_vien||[]);const bp=((D.bophan||[]).find(b=>b.id===D.bp)||{}).ten||D.bp;
      const rows=[["KẾT QUẢ KỲ THI NHÂN VIÊN CHÍNH THỨC · "+bp+" · "+monthLabel(m)],[],["Mã NV","Họ tên"].concat(E.map(e=>e.ten),["TB tháng","Đã làm"])];
      NV.forEach(n=>{const cs=E.map(e=>cell(e,n,K));const sc=cs.filter(c=>c.v!=null).map(c=>c.v);
        rows.push([n.ma,n.ten].concat(cs.map(c=>c.v!=null?Math.round(c.v*10)/10:(c.t==="·"?"":c.t)),
          [sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length*10)/10:"",cs.reduce((a,c)=>a+c.lam,0)+"/"+cs.reduce((a,c)=>a+c.giao,0)]));});
      const ws=XLSX.utils.aoa_to_sheet(rows);ws["!cols"]=[{wch:9},{wch:24}].concat(E.map(()=>({wch:18})),[{wch:9},{wch:8}]);
      const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Ket qua "+m);
      saveFile("Ket_qua_ky_thi_"+String(bp).replace(/\s+/g,"_")+"_"+m+".xlsx",XLSX.write(wb,{bookType:"xlsx",type:"array"}),
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");}
    function panel(D){
      const m=S.dtKqM||(S.dtKqM=thisMonth());const key=D.bp+"|"+m;
      if(!S.dtKq||S.dtKq.key!==key)load(D.bp,m);
      const months=Array.from({length:13},(_,i)=>shiftMonth(thisMonth(),-i));
      const sel=h("select",{"aria-label":"Chọn tháng",onchange:ev=>{S.dtKqM=ev.target.value;render();}},months.map(x=>h("option",{value:x},monthLabel(x))));sel.value=m;
      const ready=!!(S.dtKq&&S.dtKq.key===key);const K=ready&&!S.dtKq.err?S.dtKq.r:null;
      const head=h("div",{class:"panel-head"},h("h3",{},"👥 Nhân viên chính thức: kết quả kỳ thi theo tháng"),
        h("div",{class:"row",style:"gap:8px"},sel,K&&(K.ky_thi||[]).length?h("button",{class:"ghost sm",type:"button",onclick:()=>excel(D,m,K)},"⬇ Xuất Excel"):null));
      if(!ready)return h("div",{class:"panel dt-kq"},head,h("p",{class:"muted"},"Đang tải…"));
      if(S.dtKq.err)return h("div",{class:"panel dt-kq"},head,h("p",{class:"banner"},/dt_kq_thang|function/.test(S.dtKq.err)?"Chưa có báo cáo theo tháng. Admin chạy SQL “Kết quả kỳ thi theo tháng” trong Supabase.":S.dtKq.err));
      const E=K.ky_thi||[],NV=esSortTN(K.nhan_vien||[]);
      if(!E.length)return h("div",{class:"panel dt-kq"},head,h("p",{class:"muted"},monthLabel(m)+" chưa có kỳ thi nào cho nhân viên chính thức."));
      if(!NV.length)return h("div",{class:"panel dt-kq"},head,h("p",{class:"muted"},"Bộ phận chưa có nhân viên chính thức."));
      const ngay=e=>e.han?fmtD(e.han):(e.loai==="thang"?monthLabel(e.thang):"");
      const rows=NV.map(n=>{const cs=E.map(e=>cell(e,n,K));const sc=cs.filter(c=>c.v!=null).map(c=>c.v);
        return {n:n,cs:cs,tb:sc.length?sc.reduce((a,b)=>a+b,0)/sc.length:null,lam:cs.reduce((a,c)=>a+c.lam,0),giao:cs.reduce((a,c)=>a+c.giao,0)};});
      return h("div",{class:"panel dt-kq"},head,
        h("p",{class:"small muted"},"Xanh: đạt · Đỏ: chưa đạt · ✗ Không làm: thuộc đối tượng nhưng không thi khi kỳ thi đã kết thúc · “·”: không phải đối tượng."),
        h("div",{class:"scroll"},h("table",{class:"grid dt-xet"},
          h("thead",{},h("tr",{},h("th",{class:"l"},"Nhân viên"),
            E.map(e=>h("th",{title:e.ten+(e.han?" · hạn "+fmtDT(e.han):"")},h("div",{class:"kq-th"},e.ten.length>24?e.ten.slice(0,23)+"…":e.ten),h("div",{class:"small muted"},ngay(e)))),
            h("th",{},"TB tháng"),h("th",{},"Đã làm"))),
          h("tbody",{},rows.map(r=>h("tr",{},
            h("td",{class:"l"},h("strong",{},r.n.ten),h("div",{class:"small muted"},r.n.ma+(String(r.n.cv||"")==="Thử việc"?" · Thử việc":""))),
            r.cs.map(c=>h("td",{class:"hc "+c.c},c.t)),
            h("td",{},r.tb!=null?h("strong",{},fmtDiem(r.tb)):"—"),
            h("td",{class:r.giao&&r.lam<r.giao?"tb bad":""},r.giao?(r.lam+"/"+r.giao):"—")))))));}
    const base=dtReportView;
    dtReportView=function(D){const out=base(D);
      try{if(!S.dtRep||!S.dtRep.r||out.querySelector(".dt-kq"))return out;const p=panel(D);const hs=[...out.querySelectorAll(".panel h3")];
        const old=hs.find(x=>/Nhân viên chính thức: kết quả kỳ thi$/.test(x.textContent.trim()));
        if(old){old.closest(".panel").replaceWith(p);return out;}
        const sum=hs.find(x=>/Tổng hợp kỳ thi/.test(x.textContent));if(sum)sum.closest(".panel").before(p);else out.append(p);}catch(e){}
      return out;};
  });

  /* ---------- 2. Chuyên đề (chủ đề nâng cao cho nhân viên chính thức) ---------- */
  part("Chuyên đề",()=>{
    need(dtLibView,"dtLibView");need(dtWeekPanel,"dtWeekPanel");need(dtChapters,"dtChapters");need(dtChapterName,"dtChapterName");
    function cdGet(bp){if(!bp)return [];if(S.dtCd&&S.dtCd.bp===bp)return S.dtCd.l||[];
      if(S.dtCdL!==bp){S.dtCdL=bp;sbRpc("dt_cd_list",{p_bp:bp}).then(l=>{S.dtCd={bp:bp,l:l||[]};}).catch(()=>{S.dtCd={bp:bp,l:[]};})
        .finally(()=>{S.dtCdL=null;if(S.view==="daotao")render();});}
      return [];}
    const allowed=D=>{const tr=D.track||{};return !(staffMode()&&tr.thu_viec&&!D.role);};
    async function saveList(D,list,msg){try{const r=await sbRpc("dt_cd_save",{p_bp:D.bp,p_ds:list});S.dtCd={bp:D.bp,l:r||list};toast(msg);render();return true;}
      catch(e){toast(errMsg(e));return false;}}
    function edit(D,t){
      const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
      const ten=h("input",{type:"text",value:t?t.ten:"",placeholder:"Ví dụ: Nâng cao hóa đơn điện tử"});
      const mo=h("input",{type:"text",value:t?(t.mo_ta||""):"",placeholder:"Mô tả ngắn (không bắt buộc)"});
      back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Chuyên đề",style:"max-width:540px"},
        h("div",{class:"cvm-head"},h("h3",{},t?"✏️ Sửa chuyên đề":"⭐ Thêm chuyên đề"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
        h("div",{class:"cvm-body"},h("label",{class:"field"},"Tên chuyên đề",ten),h("label",{class:"field"},"Mô tả",mo),
          h("p",{class:"hint"},"Chuyên đề dành cho nhân viên chính thức: nạp tài liệu, câu hỏi như các tuần; dùng để ôn tập và tạo kỳ thi nâng cao.")),
        h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),
          h("button",{class:"btn",type:"button",onclick:async()=>{const v=ten.value.trim();if(!v){toast("Nhập tên chuyên đề.");return;}
            const L=(cdGet(D.bp)||[]).map(x=>Object.assign({},x));
            if(t){const x=L.find(y=>y.id===t.id);if(x){x.ten=v;x.mo_ta=mo.value.trim();}}
            else{const id="cd"+Date.now().toString(36);L.push({id:id,ten:v,mo_ta:mo.value.trim()});S.dtCdSel=id;}
            if(await saveList(D,L,t?"Đã lưu chuyên đề.":"Đã thêm chuyên đề."))back.remove();}},"Lưu"))));
      document.body.append(back);setTimeout(()=>ten.focus(),30);}
    async function del(D,t){
      const co=D.tailieu.some(x=>x.giai_doan==="chuyen_de"&&x.ky===t.id)||D.cauhoi.some(q=>q.giai_doan==="chuyen_de"&&q.ky===t.id);
      if(co){toast("Chuyên đề còn tài liệu hoặc câu hỏi. Hãy xóa hết nội dung trước khi xóa chuyên đề.");return;}
      if(!confirm("Xóa chuyên đề “"+t.ten+"”?"))return;
      await saveList(D,(cdGet(D.bp)||[]).filter(x=>x.id!==t.id),"Đã xóa chuyên đề.");}
    function view(D){
      const out=h("div",{class:"stack"});const role=D.role,canEdit=!!role,canApprove=role==="admin"||role==="truong",staff=staffMode();
      const sg=seg([["thu_viec","Thử việc"],["chinh_thuc","Chính thức"]],"",v=>{S.dtTab=v;S.dtKy=null;render();},"Thư viện");
      sg.append(h("button",{type:"button","aria-pressed":"true"},"⭐ Chuyên đề"));
      out.append(h("div",{class:"row"},sg,h("span",{class:"chip info"},"Chủ đề nâng cao cho nhân viên chính thức")));
      if(!S.dtCd||S.dtCd.bp!==D.bp){cdGet(D.bp);out.append(h("p",{class:"muted"},"Đang tải chuyên đề…"));return out;}
      const L=S.dtCd.l||[];
      if(!L.length){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"⭐"),h("h2",{},"Chưa có chuyên đề"),
        h("p",{class:"muted"},canEdit?"Tạo chuyên đề riêng (ví dụ: Nâng cao hóa đơn điện tử, Xử lý lỗi khó), rồi nạp tài liệu và câu hỏi như các tuần.":"Bộ phận chưa có chuyên đề nào."),
        canEdit?h("button",{class:"btn",type:"button",onclick:()=>edit(D,null)},"＋ Thêm chuyên đề"):null));return out;}
      if(!S.dtCdSel||!L.some(t=>t.id===S.dtCdSel))S.dtCdSel=L[0].id;
      const cur=L.find(t=>t.id===S.dtCdSel);
      const left=h("div",{class:"panel dt-weeks"},L.map(t=>{
          const tl=D.tailieu.filter(x=>x.giai_doan==="chuyen_de"&&x.ky===t.id).length;
          const cq=D.cauhoi.filter(q=>q.giai_doan==="chuyen_de"&&q.ky===t.id&&q.trang_thai==="da_duyet").length;
          return h("button",{type:"button",class:"dt-week"+(t.id===S.dtCdSel?" on":""),onclick:()=>{S.dtCdSel=t.id;render();}},
            h("span",{class:"dw-n"},"⭐"),h("span",{class:"dw-t"},t.ten),h("span",{class:"dw-c"},tl+" tl · "+cq+" câu"));}),
        canEdit?h("button",{class:"ghost",type:"button",style:"margin-top:8px",onclick:()=>edit(D,null)},"＋ Thêm chuyên đề"):null);
      const pn=dtWeekPanel(D,"chuyen_de",{ky:cur.id,ten:cur.ten,mo_ta:cur.mo_ta||""},{canEdit:canEdit,canApprove:canApprove,staff:staff});
      try{const ex=pn.querySelector(".dt-exam");if(ex)ex.remove();
        if(canEdit){const tt=pn.querySelector(".dt-title");if(tt)tt.after(h("div",{class:"row",style:"gap:6px;margin:4px 0 8px"},
          h("button",{class:"ghost sm",type:"button",onclick:()=>edit(D,cur)},"✏️ Sửa chuyên đề"),
          h("button",{class:"ghost sm danger",type:"button",onclick:()=>del(D,cur)},"🗑 Xóa chuyên đề")));}}catch(e){}
      out.append(h("div",{class:"dt-layout"},left,pn));return out;}
    const bLib=dtLibView;
    dtLibView=function(D){if(!allowed(D))return bLib(D);if(S.dtTab==="chuyen_de")return view(D);
      const out=bLib(D);
      try{const sg=out.querySelector(".seg");if(sg&&!sg.querySelector(".dt-cd-tab"))
        sg.append(h("button",{type:"button",class:"dt-cd-tab","aria-pressed":"false",onclick:()=>{S.dtTab="chuyen_de";render();}},"⭐ Chuyên đề"));}catch(e){}
      return out;};
    const bCh=dtChapters;
    dtChapters=function(D,forPractice){const gs=bCh(D,forPractice);
      try{if(!allowed(D)||gs.some(g=>g.id==="chuyen_de"))return gs;const L=cdGet(D.bp);if(!L.length)return gs;
        const okq=D.cauhoi.filter(q=>q.trang_thai==="da_duyet"&&q.giai_doan==="chuyen_de");
        return gs.concat([{id:"chuyen_de",ten:"Chuyên đề",ic:"⭐",ch:L.map(t=>({gd:"chuyen_de",ky:t.id,ten:t.ten,
          n:okq.filter(q=>q.ky===t.id&&(forPractice?q.loai!=="tu_luan":true)).length,tl:okq.filter(q=>q.ky===t.id&&q.loai==="tu_luan").length}))}]);}
      catch(e){return gs;}};
    const bName=dtChapterName;
    dtChapterName=function(D,gd,ky){if(gd==="chuyen_de"){const t=cdGet(D&&D.bp).find(x=>x.id===ky);return "⭐ "+(t?t.ten:"Chuyên đề");}return bName(D,gd,ky);};
  });

  /* ---------- 3. Quyền Quản lý trong phòng mình (đợt 1) ---------- */
  part("Quyền Quản lý",()=>{
    need(viewMyScope,"viewMyScope");
    const VT={vai_tro:"Vai trò",ma_nv:"Mã NV",pb_id:"Phòng phụ trách"};
    function tkLoad(){if(S.qlTkL)return;S.qlTkL=true;
      sbRpc("kpi_ql_ds_tk",{}).then(r=>{S.qlTk=r;S.qlTkErr=null;}).catch(e=>{S.qlTk=null;S.qlTkErr=errMsg(e);})
        .finally(()=>{S.qlTkL=false;if(S.view==="taikhoan")render();});}
    async function reload(){S.qlTk=null;S.qlTkErr=null;S.nvPhong=null;S.dmTk=null;S.pend=null;try{await loadRemote();}catch(e){}render();}
    async function moKhoa(t){if(!confirm("Mở khóa tài khoản "+t.email+"? Người này đăng nhập lại được với vai trò Nhân viên."))return;
      try{await sbRpc("kpi_ql_mo_khoa_tk",{p_user:t.id});toast("Đã mở khóa tài khoản.");reload();}catch(e){toast(errMsg(e));}}
    function tkPanel(){
      if(!S.qlTk&&!S.qlTkErr){tkLoad();return h("div",{class:"panel ql-tk"},h("p",{class:"muted"},"Đang tải tài khoản của phòng…"));}
      if(S.qlTkErr)return h("p",{class:"banner ql-tk"},/kpi_ql_ds_tk|function/.test(S.qlTkErr)?"Chưa có chức năng này. Admin chạy SQL “Mở thêm quyền cho Quản lý” trong Supabase.":S.qlTkErr);
      const T=S.qlTk.tai_khoan||[],NK=S.qlTk.nhat_ky||[];
      const val=(f,v)=>f==="vai_tro"?roleLabel(v):f==="pb_id"?(pbName(v)||v||"—"):(v||"—");
      return h("div",{class:"panel ql-tk"},
        h("div",{class:"panel-head"},h("h3",{},"🗂 Tài khoản của phòng ("+T.length+")"),h("button",{class:"ghost sm",type:"button",onclick:reload},"🔄 Làm mới")),
        h("div",{class:"scroll"},h("table",{class:"grid"},
          h("thead",{},h("tr",{},["Tài khoản","Nhân viên","Vai trò","Đăng nhập gần nhất",""].map((x,i)=>h("th",{class:i<2?"l":""},x)))),
          h("tbody",{},T.map(t=>h("tr",{},
            h("td",{class:"l"},h("strong",{},t.ho_ten||"(chưa ghi tên)"),h("div",{class:"small muted"},t.email)),
            h("td",{class:"l"},t.ma_nv?(t.ma_nv+(t.ten_nv?" · "+t.ten_nv:"")):h("span",{class:"small muted"},"Chưa gắn Mã NV"),t.nghi_viec?h("div",{class:"small muted"},"🚪 Đã nghỉ việc"):null),
            h("td",{},h("span",{class:"chip "+({nhan_vien:"ok",cho_duyet:"warn",quan_ly:"info",admin:"info"}[t.vai_tro]||"")},roleLabel(t.vai_tro))),
            h("td",{class:"small"},t.dang_nhap?fmtDT(t.dang_nhap):"Chưa đăng nhập"),
            h("td",{},t.vai_tro==="khoa"&&t.ma_nv&&!t.nghi_viec?h("button",{class:"ghost sm",type:"button",onclick:()=>moKhoa(t)},"🔓 Mở khóa"):null)))))),
        h("details",{style:"margin-top:12px"},h("summary",{style:"cursor:pointer;font-weight:700"},"📜 Nhật ký đổi quyền của phòng ("+NK.length+")"),
          !NK.length?h("p",{class:"small muted"},"Chưa có thay đổi nào."):
          h("div",{class:"scroll",style:"max-height:360px;overflow:auto"},h("table",{class:"grid"},h("tbody",{},NK.map(l=>h("tr",{},
            h("td",{class:"small"},fmtDT(l.luc)),h("td",{class:"l small"},l.email),h("td",{class:"small"},VT[l.truong]||l.truong),
            h("td",{class:"small"},val(l.truong,l.cu)+" → "+val(l.truong,l.moi)),h("td",{class:"small muted"},l.boi?("bởi "+l.boi):""))))))));}
    const bScope=viewMyScope;
    viewMyScope=function(){const out=bScope();try{if(myPbId()&&!out.querySelector(".ql-tk"))out.append(tkPanel());}catch(e){}return out;};

    // Chuyển nhân viên sang phòng khác (chỉ khi đã có khung "Nhân viên phòng")
    if(typeof nvPhongPanel==="function"){
      const chuyen=(n,R)=>{
        const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
        const sel=h("select",{},h("option",{value:""},"(chọn phòng mới)"),(S.pb||[]).filter(p=>p.id!==R.pb).map(p=>h("option",{value:p.id},p.ten)));
        back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Chuyển phòng",style:"max-width:520px"},
          h("div",{class:"cvm-head"},h("h3",{},"↪ Chuyển "+n.ten+" sang phòng khác"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
          h("div",{class:"cvm-body"},h("p",{class:"small muted"},"Đang ở: "+(pbName(R.pb)||R.pb)),h("label",{class:"field"},"Chuyển sang phòng",sel),
            h("p",{class:"hint"},"Tài khoản, lịch sử KPI, điểm đào tạo vẫn giữ nguyên. Từ nay người này do Quản lý phòng mới phụ trách; KPI các tháng đã nhập vẫn ghi phòng cũ.")),
          h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),
            h("button",{class:"btn",type:"button",onclick:async()=>{if(!sel.value){toast("Chọn phòng mới.");return;}
              try{await sbRpc("kpi_ql_chuyen_phong",{p_ma:n.ma,p_pb_moi:sel.value});back.remove();toast("Đã chuyển "+n.ten+" sang "+pbName(sel.value)+".");reload();}
              catch(e){toast(errMsg(e));}}},"Chuyển phòng"))));
        document.body.append(back);};
      const bNv=nvPhongPanel;
      nvPhongPanel=function(){const panel=bNv();
        try{const R=S.nvPhong;if(!R||!panel||!panel.querySelector)return panel;const NV=R.nhan_vien||[],me=String(myMa()||"").toUpperCase();
          const tb=panel.querySelector("table.grid");const rows=tb?tb.querySelectorAll("tbody tr"):[];
          if(tb&&NV.length&&rows.length===NV.length)rows.forEach((tr,i)=>{const n=NV[i];const boss=n.tk&&["quan_ly","admin"].includes(n.tk.vai_tro);
            if(boss||String(n.ma).toUpperCase()===me)return;const acts=tr.querySelector(".nvp-acts");
            if(acts&&!acts.querySelector(".ql-cp"))acts.append(h("button",{class:"ghost sm ql-cp",type:"button",onclick:()=>chuyen(n,R)},"↪ Chuyển phòng"));});}catch(e){}
        return panel;};
    }

    // Đào tạo → Thiết lập: Trưởng bộ phận chọn người phụ trách
    if(typeof dtSettings==="function"){
      const ptPanel=D=>{
        if(!S.dtPt||S.dtPt.bp!==D.bp){if(!S.dtPtL){S.dtPtL=true;sbRpc("dt_pt_list",{p_bp:D.bp}).then(r=>{S.dtPt={bp:D.bp,r:r};}).catch(e=>{S.dtPt={bp:D.bp,err:errMsg(e)};})
            .finally(()=>{S.dtPtL=false;if(S.view==="daotao")render();});}
          return h("div",{class:"panel ql-pt"},h("p",{class:"muted"},"Đang tải người phụ trách…"));}
        if(S.dtPt.err)return h("p",{class:"banner ql-pt"},S.dtPt.err);
        const cur=S.dtPt.r.pt||[],cand=(S.dtPt.r.ung_vien||[]).filter(c=>!cur.some(x=>x.user_id===c.user_id));
        const sel=h("select",{},h("option",{value:""},"(chọn người trong bộ phận)"),cand.map(c=>h("option",{value:c.user_id},c.ten+" ("+(c.ma||c.email)+")")));
        const act=async(uid,on)=>{try{await sbRpc("dt_set_phutrach",{p_user:uid,p_bp:D.bp,p_on:on});S.dtPt=null;toast(on?"Đã thêm người phụ trách.":"Đã bỏ người phụ trách.");render();}catch(e){toast(errMsg(e));}};
        return h("div",{class:"panel ql-pt"},h("div",{class:"panel-head"},h("h3",{},"🧑‍🏫 Người phụ trách đào tạo"),h("span",{class:"small muted"},"Thêm, sửa tài liệu; nhập và duyệt câu hỏi; chấm bài")),
          cur.length?h("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},cur.map(c=>h("span",{class:"chip info"},c.ten," ",
            h("button",{class:"linkish",type:"button","aria-label":"Bỏ "+c.ten,onclick:()=>{if(confirm("Bỏ "+c.ten+" khỏi người phụ trách đào tạo?"))act(c.user_id,false);}},"×")))):h("p",{class:"small muted"},"Chưa có ai."),
          h("div",{class:"row",style:"margin-top:10px;gap:8px"},sel,h("button",{class:"ghost",type:"button",onclick:()=>{if(!sel.value){toast("Chọn người.");return;}act(sel.value,true);}},"＋ Thêm")));};
      const bSet=dtSettings;
      dtSettings=function(D){const out=bSet(D);try{if(!isAdmin()&&D.role==="truong"&&!out.querySelector(".ql-pt"))out.append(ptPanel(D));}catch(e){}return out;};
    }

    // Báo cáo Đào tạo: Quản lý có nút "✅ Duyệt" xét chính thức cho nhân viên phòng mình
    if(typeof dtReportView==="function"&&typeof dtDuyetEditor==="function"){
      const calc=n=>{const wk=[];for(let t=1;t<=7;t++){const b=(n.bai||{})["T"+t];const passed=n.tuan!=null&&n.tuan>t;
          wk.push({t:t,b:b,v:b&&b.best!=null?b.best:b&&b.cho_cham?null:passed?0:null});}
        const T8=(n.bai||{}).T8;const cnt=wk.filter(x=>x.v!=null);const avg=cnt.length?cnt.reduce((a,x)=>a+x.v,0)/cnt.length:null;
        const kem=n.xet&&n.xet.diem_kem!=null?+n.xet.diem_kem:null,th=T8&&T8.best!=null?T8.best:null;
        return {n:n,wk:wk,T8:T8,avg:avg,kem:kem,th:th,xet:avg!=null&&th!=null&&kem!=null?0.4*avg+0.3*th+0.3*kem:null};};
      const deXuat=x=>x==null?["Chưa đủ dữ liệu",""]:x>=75?["Đề xuất ký HĐ","ok"]:x>=65?["Gia hạn kèm","warn"]:["Không đạt","bad"];
      const bRep=dtReportView;
      dtReportView=function(D){const out=bRep(D);
        try{if(isAdmin()||!isMgr()||!S.dtRep||!S.dtRep.r)return out;const my=myPbId();if(!my)return out;
          const h3=[...out.querySelectorAll(".panel h3")].find(x=>/Xét chuyển chính thức/.test(x.textContent));if(!h3)return out;
          const NV=S.dtRep.r.nhan_vien||[];
          h3.closest(".panel").querySelectorAll("tbody tr").forEach(tr=>{const sm=tr.querySelector("td .small");if(!sm)return;
            const ma=sm.textContent.split("·")[0].trim().toUpperCase();const n=NV.find(x=>String(x.ma).toUpperCase()===ma);if(!n||n.pb!==my)return;
            const c=tr.querySelector("td:last-child");const box=(c&&c.querySelector(".row"))||c;if(!box||box.querySelector(".ql-duyet"))return;
            const r=calc(n);box.append(h("button",{class:"ghost sm ql-duyet",type:"button",onclick:()=>dtDuyetEditor(r,deXuat(r.xet))},"✅ Duyệt"));});}catch(e){}
        return out;};
    }
  });

  /* ---------- 4. Thông báo lỗi dễ hiểu ---------- */
  part("Thông báo lỗi",()=>{
    need(errMsg,"errMsg");const bErr=errMsg;
    const M={chuyen_de_con_noi_dung:"Chuyên đề còn tài liệu hoặc câu hỏi. Hãy xóa hết nội dung trước khi xóa chuyên đề.",thieu_ten_chuyen_de:"Nhập tên chuyên đề.",
      giai_doan_khong_hop_le:"Chưa bật chức năng Chuyên đề. Admin chạy SQL “Chuyên đề” trong Supabase.",tai_khoan_khong_bi_khoa:"Tài khoản này không bị khóa.",
      nv_da_nghi_viec:"Nhân viên đã nghỉ việc. Dùng nút “Đi làm lại” trước khi mở khóa.",phong_khong_ton_tai:"Phòng ban không tồn tại.",
      cung_phong:"Nhân viên đã ở phòng này.",khong_tu_chuyen:"Bạn không thể tự chuyển phòng cho chính mình.",
      ngoai_bo_phan:"Chỉ chọn được người thuộc các phòng của bộ phận này.",chi_admin:"Bạn chỉ phê duyệt được nhân viên phòng mình."};
    errMsg=function(e){const raw=String((e&&(e.message||e.msg||e.error_description))||e||"");for(const k in M)if(raw.includes(k))return M[k];return bErr(e);};
  });

  console.info("[EasySupport] Gói 10/12 đã nạp: "+ok.join(", ")+(loi.length?" | BỎ QUA DO LỖI: "+loi.join(" ; "):""));
})();
/* =====================================================================
  
/* =====================================================================
   ⭐ ĐÀO TẠO: CHUYÊN ĐỀ (chủ đề nâng cao tự đặt, dành cho nhân viên chính thức)
   ===================================================================== */
function dtCdGet(bp){if(!bp)return [];if(S.dtCd&&S.dtCd.bp===bp)return S.dtCd.l||[];
  if(S.dtCdL!==bp){S.dtCdL=bp;sbRpc("dt_cd_list",{p_bp:bp}).then(l=>{S.dtCd={bp:bp,l:l||[]};}).catch(()=>{S.dtCd={bp:bp,l:[]};})
    .finally(()=>{S.dtCdL=null;if(S.view==="daotao")render();});}
  return [];}
const dtCdAllowed=D=>{const tr=D.track||{};return !(staffMode()&&tr.thu_viec&&!D.role);};
async function dtCdSaveList(D,list,msg){try{const r=await sbRpc("dt_cd_save",{p_bp:D.bp,p_ds:list});S.dtCd={bp:D.bp,l:r||list};toast(msg);render();return true;}
  catch(e){toast(errMsg(e));return false;}}
function dtCdEdit(D,t){
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const ten=h("input",{type:"text",value:t?t.ten:"",placeholder:"Ví dụ: Nâng cao hóa đơn điện tử"});
  const mo=h("input",{type:"text",value:t?(t.mo_ta||""):"",placeholder:"Mô tả ngắn (không bắt buộc)"});
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Chuyên đề",style:"max-width:540px"},
    h("div",{class:"cvm-head"},h("h3",{},t?"✏️ Sửa chuyên đề":"⭐ Thêm chuyên đề"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("label",{class:"field"},"Tên chuyên đề",ten),h("label",{class:"field"},"Mô tả",mo),
      h("p",{class:"hint"},"Chuyên đề dành cho nhân viên chính thức: nạp tài liệu, câu hỏi như các tuần; dùng để ôn tập và tạo kỳ thi nâng cao.")),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),
      h("button",{class:"btn",type:"button",onclick:async()=>{const v=ten.value.trim();if(!v){toast("Nhập tên chuyên đề.");return;}
        const L=(dtCdGet(D.bp)||[]).map(x=>Object.assign({},x));
        if(t){const x=L.find(y=>y.id===t.id);if(x){x.ten=v;x.mo_ta=mo.value.trim();}}
        else{const id="cd"+Date.now().toString(36);L.push({id:id,ten:v,mo_ta:mo.value.trim()});S.dtCdSel=id;}
        if(await dtCdSaveList(D,L,t?"Đã lưu chuyên đề.":"Đã thêm chuyên đề."))back.remove();}},"Lưu"))));
  document.body.append(back);setTimeout(()=>ten.focus(),30);}
async function dtCdDel(D,t){
  const co=D.tailieu.some(x=>x.giai_doan==="chuyen_de"&&x.ky===t.id)||D.cauhoi.some(q=>q.giai_doan==="chuyen_de"&&q.ky===t.id);
  if(co){toast("Chuyên đề còn tài liệu hoặc câu hỏi. Hãy xóa hết nội dung trước khi xóa chuyên đề.");return;}
  if(!confirm("Xóa chuyên đề “"+t.ten+"”?"))return;
  await dtCdSaveList(D,(dtCdGet(D.bp)||[]).filter(x=>x.id!==t.id),"Đã xóa chuyên đề.");}
function dtCdView(D){
  const out=h("div",{class:"stack"});const role=D.role,canEdit=!!role,canApprove=role==="admin"||role==="truong",staff=staffMode();
  const sg=seg([["thu_viec","Thử việc"],["chinh_thuc","Chính thức"]],"",v=>{S.dtTab=v;S.dtKy=null;render();},"Thư viện");
  sg.append(h("button",{type:"button","aria-pressed":"true"},"⭐ Chuyên đề"));
  out.append(h("div",{class:"row"},sg,h("span",{class:"chip info"},"Chủ đề nâng cao cho nhân viên chính thức")));
  if(!S.dtCd||S.dtCd.bp!==D.bp){dtCdGet(D.bp);out.append(h("p",{class:"muted"},"Đang tải chuyên đề…"));return out;}
  const L=S.dtCd.l||[];
  if(!L.length){out.append(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},"⭐"),h("h2",{},"Chưa có chuyên đề"),
    h("p",{class:"muted"},canEdit?"Tạo chuyên đề riêng (ví dụ: Nâng cao hóa đơn điện tử, Xử lý lỗi khó), rồi nạp tài liệu và câu hỏi như các tuần.":"Bộ phận chưa có chuyên đề nào."),
    canEdit?h("button",{class:"btn",type:"button",onclick:()=>dtCdEdit(D,null)},"＋ Thêm chuyên đề"):null));return out;}
  if(!S.dtCdSel||!L.some(t=>t.id===S.dtCdSel))S.dtCdSel=L[0].id;
  const cur=L.find(t=>t.id===S.dtCdSel);
  const left=h("div",{class:"panel dt-weeks"},L.map(t=>{
      const tl=D.tailieu.filter(x=>x.giai_doan==="chuyen_de"&&x.ky===t.id).length;
      const cq=D.cauhoi.filter(q=>q.giai_doan==="chuyen_de"&&q.ky===t.id&&q.trang_thai==="da_duyet").length;
      return h("button",{type:"button",class:"dt-week"+(t.id===S.dtCdSel?" on":""),onclick:()=>{S.dtCdSel=t.id;render();}},
        h("span",{class:"dw-n"},"⭐"),h("span",{class:"dw-t"},t.ten),h("span",{class:"dw-c"},tl+" tl · "+cq+" câu"));}),
    canEdit?h("button",{class:"ghost",type:"button",style:"margin-top:8px",onclick:()=>dtCdEdit(D,null)},"＋ Thêm chuyên đề"):null);
  const panel=dtWeekPanel(D,"chuyen_de",{ky:cur.id,ten:cur.ten,mo_ta:cur.mo_ta||""},{canEdit:canEdit,canApprove:canApprove,staff:staff});
  try{const ex=panel.querySelector(".dt-exam");if(ex)ex.remove();
    if(canEdit){const tt=panel.querySelector(".dt-title");if(tt)tt.after(h("div",{class:"row",style:"gap:6px;margin:4px 0 8px"},
      h("button",{class:"ghost sm",type:"button",onclick:()=>dtCdEdit(D,cur)},"✏️ Sửa chuyên đề"),
      h("button",{class:"ghost sm danger",type:"button",onclick:()=>dtCdDel(D,cur)},"🗑 Xóa chuyên đề")));}}catch(e){}
  out.append(h("div",{class:"dt-layout"},left,panel));return out;}
// Thư viện: thêm tab "⭐ Chuyên đề"
{const base=dtLibView;dtLibView=function(D){
  if(!dtCdAllowed(D))return base(D);
  if(S.dtTab==="chuyen_de")return dtCdView(D);
  const out=base(D);
  try{const sg=out.querySelector(".seg");if(sg&&!sg.querySelector(".dt-cd-tab"))
    sg.append(h("button",{type:"button",class:"dt-cd-tab","aria-pressed":"false",onclick:()=>{S.dtTab="chuyen_de";render();}},"⭐ Chuyên đề"));}catch(e){}
  return out;};}
// Ôn tập và Tạo kỳ thi: thêm nhóm chương "⭐ Chuyên đề"
{const base=dtChapters;dtChapters=function(D,forPractice){const gs=base(D,forPractice);
  try{if(!dtCdAllowed(D)||gs.some(g=>g.id==="chuyen_de"))return gs;const L=dtCdGet(D.bp);if(!L.length)return gs;
    const ok=D.cauhoi.filter(q=>q.trang_thai==="da_duyet"&&q.giai_doan==="chuyen_de");
    const ch=L.map(t=>({gd:"chuyen_de",ky:t.id,ten:t.ten,
      n:ok.filter(q=>q.ky===t.id&&(forPractice?q.loai!=="tu_luan":true)).length,tl:ok.filter(q=>q.ky===t.id&&q.loai==="tu_luan").length}));
    return gs.concat([{id:"chuyen_de",ten:"Chuyên đề",ic:"⭐",ch:ch}]);}catch(e){return gs;}};}
// Tên chương của chuyên đề (màn học, báo cáo, nội dung kỳ thi)
{const base=dtChapterName;dtChapterName=function(D,gd,ky){
  if(gd==="chuyen_de"){const t=dtCdGet(D&&D.bp).find(x=>x.id===ky);return "⭐ "+(t?t.ten:"Chuyên đề");}return base(D,gd,ky);};}
{const base=errMsg;errMsg=function(e){const raw=String((e&&(e.message||e.msg||e.error_description))||e||"");
  if(raw.includes("chuyen_de_con_noi_dung"))return "Chuyên đề còn tài liệu hoặc câu hỏi. Hãy xóa hết nội dung trước khi xóa chuyên đề.";
  if(raw.includes("thieu_ten_chuyen_de"))return "Nhập tên chuyên đề.";
  if(raw.includes("giai_doan_khong_hop_le"))return "Chưa bật chức năng Chuyên đề. Admin chạy SQL “Chuyên đề” trong Supabase.";
  return base(e);};}
/* ===== Báo cáo Đào tạo: "Nhân viên chính thức: kết quả kỳ thi" theo tháng ===== */
{ if(!document.getElementById("dtkq-css")){const s=document.createElement("style");s.id="dtkq-css";
  s.textContent=".dt-kq .kq-th{font-weight:700;white-space:nowrap}.dt-kq td.hc{white-space:nowrap;min-width:84px}";document.head.append(s);}}
function dtKqLoad(bp,m){const key=bp+"|"+m;if(S.dtKqL===key)return;S.dtKqL=key;
  sbRpc("dt_kq_thang",{p_bp:bp,p_thang:m}).then(r=>{S.dtKq={key:key,r:r};}).catch(e=>{S.dtKq={key:key,err:errMsg(e)};})
    .finally(()=>{if(S.dtKqL===key)S.dtKqL=null;if(S.view==="daotao")render();});}
function dtKqCell(e,n,K){const MA=String(n.ma).toUpperCase();const r=(K.kq||{})[e.id+"|"+MA];
  const tv=String(n.cv||"")==="Thử việc";const target=e.doi_tuong==="tat_ca"||(e.doi_tuong==="chinh_thuc"&&!tv)||(e.doi_tuong==="thu_viec"&&tv)||(e.doi_tuong==="chon"&&(e.ds_nv||[]).some(x=>String(x).toUpperCase()===MA));
  if(r&&r.best!=null)return {t:fmtDiem(r.best),c:r.best>=e.dat?"ok":"bad",v:r.best,lam:1,giao:1};
  if(r&&r.cho_cham)return {t:"⏳ Chờ chấm",c:"mid",lam:1,giao:1};
  if(r&&r.dang_lam)return {t:"Đang làm",c:"",lam:0,giao:1};
  if(!target)return {t:"·",c:"",lam:0,giao:0};
  if(e.ket_thuc)return {t:"✗ Không làm",c:"bad",lam:0,giao:1};
  return {t:"Chưa làm",c:"",lam:0,giao:1};}
function dtKqExcel(D,m,K){if(!window.XLSX){toast("Không tải được thư viện Excel.");return;}
  const E=K.ky_thi||[],NV=esSortTN(K.nhan_vien||[]);const bp=((D.bophan||[]).find(b=>b.id===D.bp)||{}).ten||D.bp;
  const rows=[["KẾT QUẢ KỲ THI NHÂN VIÊN CHÍNH THỨC · "+bp+" · "+monthLabel(m)],[],["Mã NV","Họ tên"].concat(E.map(e=>e.ten),["TB tháng","Đã làm"])];
  NV.forEach(n=>{const cs=E.map(e=>dtKqCell(e,n,K));const sc=cs.filter(c=>c.v!=null).map(c=>c.v);
    rows.push([n.ma,n.ten].concat(cs.map(c=>c.v!=null?Math.round(c.v*10)/10:(c.t==="·"?"":c.t)),
      [sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length*10)/10:"",cs.reduce((a,c)=>a+c.lam,0)+"/"+cs.reduce((a,c)=>a+c.giao,0)]));});
  const ws=XLSX.utils.aoa_to_sheet(rows);ws["!cols"]=[{wch:9},{wch:24}].concat(E.map(()=>({wch:18})),[{wch:9},{wch:8}]);
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Ket qua "+m);
  saveFile("Ket_qua_ky_thi_"+String(bp).replace(/\s+/g,"_")+"_"+m+".xlsx",XLSX.write(wb,{bookType:"xlsx",type:"array"}),
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");}
function dtKqPanel(D){
  const m=S.dtKqM||(S.dtKqM=thisMonth());const key=D.bp+"|"+m;
  if(!S.dtKq||S.dtKq.key!==key)dtKqLoad(D.bp,m);
  const months=Array.from({length:13},(_,i)=>shiftMonth(thisMonth(),-i));
  const sel=h("select",{"aria-label":"Chọn tháng",onchange:ev=>{S.dtKqM=ev.target.value;render();}},months.map(x=>h("option",{value:x},monthLabel(x))));sel.value=m;
  const ready=!!(S.dtKq&&S.dtKq.key===key);const K=ready&&!S.dtKq.err?S.dtKq.r:null;
  const head=h("div",{class:"panel-head"},h("h3",{},"👥 Nhân viên chính thức: kết quả kỳ thi theo tháng"),
    h("div",{class:"row",style:"gap:8px"},sel,K&&(K.ky_thi||[]).length?h("button",{class:"ghost sm",type:"button",onclick:()=>dtKqExcel(D,m,K)},"⬇ Xuất Excel"):null));
  if(!ready)return h("div",{class:"panel dt-kq"},head,h("p",{class:"muted"},"Đang tải…"));
  if(S.dtKq.err)return h("div",{class:"panel dt-kq"},head,h("p",{class:"banner"},/dt_kq_thang|function/.test(S.dtKq.err)?"Chưa có báo cáo theo tháng. Admin chạy SQL “Kết quả kỳ thi theo tháng” trong Supabase.":S.dtKq.err));
  const E=K.ky_thi||[],NV=esSortTN(K.nhan_vien||[]);
  if(!E.length)return h("div",{class:"panel dt-kq"},head,h("p",{class:"muted"},monthLabel(m)+" chưa có kỳ thi nào cho nhân viên chính thức."));
  if(!NV.length)return h("div",{class:"panel dt-kq"},head,h("p",{class:"muted"},"Bộ phận chưa có nhân viên chính thức."));
  const ngay=e=>e.han?fmtD(e.han):(e.loai==="thang"?monthLabel(e.thang):"");
  const rows=NV.map(n=>{const cells=E.map(e=>dtKqCell(e,n,K));const sc=cells.filter(c=>c.v!=null).map(c=>c.v);
    return {n:n,cells:cells,tb:sc.length?sc.reduce((a,b)=>a+b,0)/sc.length:null,lam:cells.reduce((a,c)=>a+c.lam,0),giao:cells.reduce((a,c)=>a+c.giao,0)};});
  return h("div",{class:"panel dt-kq"},head,
    h("p",{class:"small muted"},"Xanh: đạt · Đỏ: chưa đạt · ✗ Không làm: thuộc đối tượng nhưng không thi khi kỳ thi đã kết thúc · “·”: không phải đối tượng của kỳ thi."),
    h("div",{class:"scroll"},h("table",{class:"grid dt-xet"},
      h("thead",{},h("tr",{},h("th",{class:"l"},"Nhân viên"),
        E.map(e=>h("th",{title:e.ten+(e.han?" · hạn "+fmtDT(e.han):"")},h("div",{class:"kq-th"},e.ten.length>24?e.ten.slice(0,23)+"…":e.ten),h("div",{class:"small muted"},ngay(e)))),
        h("th",{},"TB tháng"),h("th",{},"Đã làm"))),
      h("tbody",{},rows.map(r=>h("tr",{},
        h("td",{class:"l"},h("strong",{},r.n.ten),h("div",{class:"small muted"},r.n.ma+(String(r.n.cv||"")==="Thử việc"?" · Thử việc":""))),
        r.cells.map(c=>h("td",{class:"hc "+c.c},c.t)),
        h("td",{},r.tb!=null?h("strong",{},fmtDiem(r.tb)):"—"),
        h("td",{class:r.giao&&r.lam<r.giao?"tb bad":""},r.giao?(r.lam+"/"+r.giao):"—")))))));}
{const base=dtReportView;dtReportView=function(D){const out=base(D);
  try{if(!S.dtRep||!S.dtRep.r||out.querySelector(".dt-kq"))return out;const p=dtKqPanel(D);
    const hs=[...out.querySelectorAll(".panel h3")];
    const old=hs.find(x=>/Nhân viên chính thức: kết quả kỳ thi$/.test(x.textContent.trim()));
    if(old){old.closest(".panel").replaceWith(p);return out;}
    const sum=hs.find(x=>/Tổng hợp kỳ thi/.test(x.textContent));
    if(sum)sum.closest(".panel").before(p);else out.append(p);}catch(e){}
  return out;};}
/* ===== Kỳ thi: bảng "Bài làm của nhân viên" có thêm cột "Số câu đúng" ===== */
dtAttemptTable=function(list,k,editor){
  const stT={dang_lam:["Đang làm","warn"],cho_cham:["Chờ chấm","warn"],da_cham:["Đã chấm","ok"]};
  const heads=[editor?"Nhân viên":null,"Lượt","Nộp lúc","Điểm",editor?"Số câu đúng":null,"%","Xếp loại",editor?"Rời tab":null,"Trạng thái",""].filter(x=>x!==null);
  return h("div",{class:"scroll"},h("table",{class:"grid"},
    h("thead",{},h("tr",{},heads.map((t,i)=>h("th",{class:i===0&&editor?"l":""},t)))),
    h("tbody",{},list.map(b=>{
      const p=b.trang_thai==="da_cham"?pctOf(b.tong_diem,b.diem_toi_da):null;const s=stT[b.trang_thai]||["",""];
      const diem=b.trang_thai==="da_cham"?(fmtDiem(b.tong_diem)+"/"+fmtDiem(b.diem_toi_da)):b.trang_thai==="cho_cham"?(fmtDiem(b.diem_tn)+" + ?"):"—";
      const dung=(b.so_tn!=null&&b.trang_thai!=="dang_lam")?(b.so_dung+"/"+b.so_tn+(b.so_tl?" (+"+b.so_tl+" TL)":"")):"—";
      return h("tr",{},
        editor?h("td",{class:"l"},h("strong",{},b.ten_nv||b.ma_nv||"—"),h("div",{class:"small muted"},b.ma_nv||"")):null,
        h("td",{},String(b.lan)),h("td",{},b.nop_luc?fmtDT(b.nop_luc):"—"),h("td",{},diem),
        editor?h("td",{class:(b.so_tn&&b.so_dung===b.so_tn)?"tb ok":""},dung):null,
        h("td",{class:p!=null?(p>=k.diem_dat?"tb ok":"tb bad"):""},p!=null?fmtDiem(p)+"%":"—"),
        h("td",{},p!=null?xlChip(p):"—"),
        editor?h("td",{class:b.roi_tab>2?"tb bad":""},String(b.roi_tab||0)):null,
        h("td",{},h("span",{class:"chip "+s[1]},s[0])),
        h("td",{},b.trang_thai==="dang_lam"?null:h("button",{class:"ghost sm",type:"button",
          onclick:()=>dtReviewAttempt(b.id,editor&&b.trang_thai==="cho_cham")},editor&&b.trang_thai==="cho_cham"?"✍️ Chấm":"Xem lại")));}))));};

/* ===== Báo cáo: bảng "Ôn tập của nhân viên" có thêm cột "Trong đó tự xóa" ===== */
{const base=dtReportView;dtReportView=function(D){const out=base(D);
  try{const L=(S.dtOt&&S.dtOt.l)||[];if(!L.length)return out;
    const h3=[...out.querySelectorAll(".panel h3")].find(x=>/Ôn tập của nhân viên/.test(x.textContent));if(!h3)return out;
    const tb=h3.closest(".panel").querySelector("table");if(!tb)return out;
    const hr=tb.querySelector("thead tr");if(!hr||/tự xóa/.test(hr.textContent))return out;
    hr.append(h("th",{},"Trong đó tự xóa"));
    const by=new Map(L.map(n=>[String(n.ma).toUpperCase(),n]));
    tb.querySelectorAll("tbody tr").forEach(tr=>{const el=tr.querySelector("td .small");const n=by.get(String(el?el.textContent:"").trim().toUpperCase());
      tr.append(h("td",{class:"hc "+(n&&n.xoa?"mid":"")},String(n?(n.xoa||0):0)));});}catch(e){}
  return out;};}
/* 🧪 Báo cáo Đào tạo: số lần ôn tập của nhân viên (chỉ số lần, không lộ nội dung bài) */
{const base=dtReportView;dtReportView=function(D){const out=base(D);
  try{if(!S.dtRep||!S.dtRep.r)return out;
    if(!S.dtOt||S.dtOt.key!==S.dtRep.key){if(!S.dtOtL){S.dtOtL=true;const key=S.dtRep.key;
        sbRpc("dt_ontap_bao_cao",{p_bp:D.bp}).then(l=>{S.dtOt={key,l:l||[]};}).catch(e=>{S.dtOt={key,err:errMsg(e)};})
          .finally(()=>{S.dtOtL=false;if(S.view==="daotao")render();});}
      return out;}
    if(S.dtOt.err){out.append(h("p",{class:"banner"},/dt_ontap_bao_cao|function/.test(S.dtOt.err)?"Chưa có bảng ôn tập. Admin chạy SQL “Ôn tập của nhân viên” trong Supabase.":S.dtOt.err));return out;}
    let L=S.dtOt.l||[];
    if(!staffMode()&&Array.isArray(S.nv)&&S.nv.length){const act=new Set(S.nv.map(n=>String(n.ma).toUpperCase()));L=L.filter(n=>act.has(String(n.ma).toUpperCase()));}
    L=esSortTN(L);
    const co7=L.filter(n=>n.d7>0).length;
    const panel=h("div",{class:"panel"},
      h("div",{class:"panel-head"},h("h3",{},"🧪 Ôn tập của nhân viên"),h("span",{class:"small muted"},"Số lần tự ôn tập đã nộp bài (Ôn tập của tôi và Ôn nhanh tài liệu)")),
      L.length?h("div",{class:"row",style:"gap:8px;margin-bottom:8px"},h("span",{class:"chip "+(co7===L.length?"ok":"warn")},`${co7}/${L.length} người có ôn tập trong 7 ngày qua`)):null,
      !L.length?h("p",{class:"muted"},"Bộ phận chưa có nhân viên."):
      h("div",{class:"scroll"},h("table",{class:"grid"},
        h("thead",{},h("tr",{},["Nhân viên","Giai đoạn","7 ngày","30 ngày","Tổng"].map((t,i)=>h("th",{class:i?"":"l"},t)))),
        h("tbody",{},L.map(n=>h("tr",{},
          h("td",{class:"l"},h("strong",{},n.ten),h("div",{class:"small muted"},n.ma)),
          h("td",{},n.thu_viec?"Thử việc":"Chính thức"),
          h("td",{class:"hc "+(n.d7?"ok":"")},String(n.d7)),
          h("td",{class:"hc "+(n.d30>=4?"ok":n.d30>0?"mid":"bad")},String(n.d30)),
          h("td",{},h("strong",{},String(n.tong)))))))));
    const hs=[...out.querySelectorAll(".panel h3")];
    const anchor=hs.find(x=>/Tiến độ học tài liệu/.test(x.textContent))||hs.find(x=>/Xét chuyển chính thức/.test(x.textContent));
    const ap=anchor?anchor.closest(".panel"):null;if(ap)ap.after(panel);else out.append(panel);}catch(e){}
  return out;};}
/* =====================================================================
   ✏️ DANH MỤC: ĐỔI MÃ NV AN TOÀN (đổi đồng loạt mọi dữ liệu)
   ===================================================================== */
{ if(!document.getElementById("doima-css")){const s=document.createElement("style");s.id="doima-css";
  s.textContent=`.es-doima{margin-left:4px;padding:3px 7px!important;font-size:12px!important;vertical-align:middle}
.es-ma-ro{background:var(--surface-2)!important;cursor:not-allowed}`;document.head.append(s);}}
function dmDoiMa(rec){
  if(typeof dmDirty==="function"&&dmDirty()){toast("Danh mục đang có thay đổi chưa lưu. Bấm Lưu (hoặc Hoàn tác) trước khi đổi Mã NV.");return;}
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const hint=h("p",{class:"small",style:"min-height:20px"});
  const inp=h("input",{type:"text",value:"",placeholder:"Ví dụ: NS1234",style:"text-transform:uppercase",oninput:e=>{
    const v=e.target.value.trim().toUpperCase();const ex=v&&nvByMa(v);
    hint.textContent=!v?"":!/^[A-Z0-9][A-Z0-9_.-]{1,29}$/.test(v)?"⚠ Chỉ dùng chữ không dấu, số và - _ . (2–30 ký tự).":ex?`⚠ Mã ${v} đang thuộc về ${ex.ten}.`:"✓ Mã hợp lệ.";
    hint.style.color=hint.textContent.startsWith("✓")?"var(--ok)":"var(--bad)";}});
  const ok=h("button",{class:"btn",type:"button",onclick:async()=>{const v=inp.value.trim().toUpperCase();
    if(!/^[A-Z0-9][A-Z0-9_.-]{1,29}$/.test(v)){toast("Mã NV mới không hợp lệ.");return;}
    if(!confirm(`Đổi Mã NV của ${rec.ten}: ${rec.ma} → ${v}?\nThao tác đổi đồng loạt mọi dữ liệu của người này.`))return;
    ok.disabled=true;ok.textContent="Đang đổi…";
    try{const r=await sbRpc("kpi_doi_ma_nv",{p_cu:rec.ma,p_moi:v});const tong=Object.values(r.chi_tiet||{}).reduce((a,b)=>a+(+b||0),0);
      back.remove();toast(`Đã đổi ${r.ma_cu} → ${r.ma_moi}, cập nhật ${tong} dòng dữ liệu.`);
      S.dm=null;S.dmTk=null;S.nvPhong=null;try{await loadRemote();}catch(e){}render();}
    catch(e){ok.disabled=false;ok.textContent="Đổi Mã NV";toast(errMsg(e));}}},"Đổi Mã NV");
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Đổi Mã NV",style:"max-width:560px"},
    h("div",{class:"cvm-head"},h("h3",{},`✏️ Đổi Mã NV: ${rec.ten}`),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("p",{},`Mã hiện tại: `,h("strong",{},rec.ma),` · ${pbName(rec.pb)||""}`),
      h("label",{class:"field"},"Mã NV mới",inp),hint,
      h("ul",{class:"small",style:"margin:6px 0 0 18px;line-height:1.7"},
        h("li",{},"Đổi đồng loạt: Danh mục, KPI các tháng (kể cả tháng đã chốt), lịch sử KPI, tài khoản, bài thi, điểm đào tạo, tiến độ học, xét chính thức."),
        h("li",{},"Bị chặn nếu mã mới đã có người dùng. Mọi lần đổi đều được ghi nhật ký."))),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),ok)));
  document.body.append(back);setTimeout(()=>inp.focus(),30);}
function dmMaEnhance(){
  if(S.view!=="danhmuc"||!S.authMode||!(isAdmin()||isMgr()))return;
  const root=document.querySelector("main")||document.body;
  const lab=[...root.querySelectorAll("h2,h3,h4,strong,b,span,div")].find(el=>el.children.length<=2&&/^Danh sách nhân viên/.test((el.textContent||"").trim()));
  const table=lab&&(lab.closest(".panel")||lab.parentElement).querySelector("table");if(!table)return;
  table.querySelectorAll("tbody tr").forEach(tr=>{const inp=tr.querySelector("input");if(!inp)return;
    const rec=nvByMa(String(inp.value||"").trim());if(!rec)return;           // dòng mới chưa lưu: để gõ bình thường
    if(!inp.dataset.esMa){inp.dataset.esMa="1";inp.readOnly=true;inp.classList.add("es-ma-ro");
      inp.title="Đổi Mã NV bằng nút ✏️ để đổi đồng loạt mọi dữ liệu";}
    const can=isAdmin()||(isMgr()&&rec.pb===myPbId());
    if(can&&!inp.parentElement.querySelector(".es-doima"))
      inp.after(h("button",{class:"ghost sm es-doima",type:"button",title:"Đổi Mã NV (đổi đồng loạt mọi dữ liệu)",onclick:()=>dmDoiMa(nvByMa(inp.value.trim())||rec)},"✏️"));});}
{const base=render;render=function(...a){const r=base.apply(this,a);try{if(S.view==="danhmuc")setTimeout(dmMaEnhance,0);}catch(e){}return r;};}
{const base=errMsg;errMsg=function(e){const raw=String((e&&(e.message||e.msg||e.error_description))||e||"");
  const M={ma_nv_moi_khong_hop_le:"Mã NV mới không hợp lệ (chỉ chữ không dấu, số, - _ .).",ma_nv_moi_trung_cu:"Mã NV mới trùng mã hiện tại.",
    ma_nv_moi_da_co:"Mã NV mới đã có trong Danh mục nhân viên.",ma_nv_moi_da_dung:"Mã NV mới đã có dữ liệu trong hệ thống (KPI, tài khoản hoặc đào tạo). Chọn mã khác.",
    nv_la_quan_ly:"Người này đang là Quản lý hoặc Admin. Nhờ Admin đổi mã."};
  for(const [k,v] of Object.entries(M))if(raw.includes(k))return v;return base(e);};}
/* 📇 Danh mục nhân viên: mặc định sắp xếp "Thâm niên: lâu nhất trước" */
function dmDefaultSort(){
  if(S.view!=="danhmuc"||S.dmSortTouched)return;
  const sel=[...document.querySelectorAll("select")].find(s=>[...s.options].some(o=>/lâu nhất trước/i.test(o.textContent)));
  if(!sel)return;
  if(!sel.dataset.esSort){sel.dataset.esSort="1";
    sel.addEventListener("change",e=>{if(e.isTrusted)S.dmSortTouched=true;});}   // người dùng tự chọn thì thôi không tự đổi nữa
  const opt=[...sel.options].find(o=>/lâu nhất trước/i.test(o.textContent));
  if(opt&&sel.selectedIndex===0&&sel.value!==opt.value){sel.value=opt.value;sel.dispatchEvent(new Event("change",{bubbles:true}));}}
{const base=render;render=function(...a){const r=base.apply(this,a);try{if(S.view==="danhmuc")setTimeout(dmDefaultSort,0);}catch(e){}return r;};}
/* =====================================================================
   📇 DANH MỤC NHÂN VIÊN: cột "Tài khoản", ô "Đã nghỉ việc", lọc theo tài khoản, mục "Đã nghỉ việc"
   ===================================================================== */
{ if(!document.getElementById("dmtk-css")){const s=document.createElement("style");s.id="dmtk-css";
  s.textContent=`.es-tk{display:inline-block;padding:3px 8px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}
.es-tk.ok{background:var(--ok-bg);color:var(--ok)}.es-tk.bad{background:#FEE2E2;color:#B91C1C}
.es-tk.warn{background:var(--warn-bg);color:#8A5A00}.es-tk.off{background:var(--surface-2);color:var(--muted)}
.es-nghi{display:inline-flex;gap:4px;align-items:center;white-space:nowrap;font-size:12.5px;cursor:pointer}
.es-nghi input:disabled+span{opacity:.45}
tr.es-row-nghi td{opacity:.55}
.es-dm-sum{display:inline-flex;gap:6px;flex-wrap:wrap;align-items:center;margin-left:10px;vertical-align:middle}
.es-dm-sum .es-tk{font-weight:600}
.es-nghi-box{margin-top:14px}.es-nghi-box summary{cursor:pointer;font-weight:700;padding:6px 0}`;document.head.append(s);}}

function dmTkLoad(force){if(S.dmTkL)return;if(!force&&S.dmTk&&Date.now()-S.dmTk.at<60000)return;S.dmTkL=true;
  Promise.all([sbRpc("kpi_tk_trang_thai",{}),sbRpc("kpi_ds_nghi_viec",{}).catch(()=>[])])
    .then(([m,ng])=>{S.dmTk={at:Date.now(),m:m||{},ng:ng||[]};})
    .catch(e=>{S.dmTk={at:Date.now(),m:{},ng:[],err:String((e&&e.message)||"")};})
    .finally(()=>{S.dmTkL=false;if(S.view==="danhmuc")setTimeout(dmEnhance,0);});}
async function dmReloadAll(){S.dmTk=null;S.nvPhong=null;if(typeof dmDirty!=="function"||!dmDirty())S.dm=null;try{await loadRemote();}catch(e){}render();}
function dmCanEdit(rec,ma){if(String(ma).toUpperCase()===String(myMa()||"").toUpperCase())return false;
  if(isAdmin())return true;return !!(isMgr()&&rec&&rec.pb&&rec.pb===myPbId());}
function dmNghiViec(n){
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});const d=h("input",{type:"date",value:todayISO()});
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Nghỉ việc",style:"max-width:540px"},
    h("div",{class:"cvm-head"},h("h3",{},`🚪 ${n.ten} đã nghỉ việc`),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("label",{class:"field"},"Ngày nghỉ việc",d),
      h("ul",{class:"small",style:"margin:8px 0 0 18px;line-height:1.7"},h("li",{},"Tài khoản của người này bị khóa ngay."),
        h("li",{},"Người này rời khỏi danh sách nhân viên, Nhập KPI, nhắc việc, thống kê, Đào tạo (theo cài đặt: từ tháng sau hoặc ngay từ ngày nghỉ)."),
        h("li",{},"Số liệu KPI, điểm đào tạo cũ giữ nguyên. Bấm “Đi làm lại” để hoàn tác."))),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),
      h("button",{class:"btn",type:"button",onclick:async()=>{if(!d.value){toast("Chọn ngày nghỉ việc.");return;}
        try{await sbRpc("kpi_ql_nghi_viec",{p_ma:n.ma,p_nghi:true,p_ngay:d.value});back.remove();toast(`Đã ghi nhận ${n.ten} nghỉ việc từ ${fmtD(d.value)}.`);dmReloadAll();}
        catch(e){toast(errMsg(e));}}},"Xác nhận nghỉ việc"))));
  document.body.append(back);}
async function dmDiLamLai(n){if(!confirm(`${n.ten} (${n.ma}) đi làm lại?\nNgười này hiện lại trong danh sách nhân viên, Nhập KPI, Đào tạo… và tài khoản (nếu có) được mở khóa.`))return;
  try{await sbRpc("kpi_ql_nghi_viec",{p_ma:n.ma,p_nghi:false});toast(`${n.ten} đã trở lại danh sách nhân viên.`);dmReloadAll();}catch(e){toast(errMsg(e));}}
function dmFindTable(){const root=document.querySelector("main")||document.body;
  const lab=[...root.querySelectorAll("h2,h3,h4,strong,b,span,div")].find(el=>el.children.length<=2&&/^Danh sách nhân viên/.test((el.textContent||"").trim()));
  if(!lab)return null;const panel=lab.closest(".panel")||lab.parentElement;const table=panel&&panel.querySelector("table");return table?{lab,panel,table}:null;}
function dmEnhance(){
  if(S.view!=="danhmuc"||!S.authMode||!(isAdmin()||isMgr()))return;
  if(!S.dmTk||Date.now()-S.dmTk.at>60000){dmTkLoad();if(!S.dmTk)return;}
  const f=dmFindTable();if(!f)return;const {lab,panel,table}=f;const M=S.dmTk.m||{};const F=S.dmTkF||"all";
  const hr=table.querySelector("thead tr");
  if(hr&&!hr.querySelector(".es-th-tk"))hr.append(h("th",{class:"es-th-tk"},"Tài khoản"),h("th",{class:"es-th-nghi"},"Nghỉ việc"));
  let co=0,chua=0,nghi=0;
  [...table.querySelectorAll("tbody tr")].forEach(tr=>{const inp=tr.querySelector("input");const ma=String((inp&&inp.value)||"").trim();if(!ma)return;
    const MA=ma.toUpperCase(),a=M[MA],rec=nvByMa(ma)||{},isN=rec.nghi_viec===true;
    const st=isN?"nghi":!a?"chua":a.vai_tro==="khoa"?"khoa":a.vai_tro==="cho_duyet"?"cho":"co";
    if(st==="co")co++;else if(st==="chua")chua++;if(isN)nghi++;
    const boss=!!(a&&["quan_ly","admin"].includes(a.vai_tro)),can=dmCanEdit(rec,ma)&&!boss;
    const sig=[MA,st,a?a.email:"",a&&a.dang_nhap||"",rec.ngay_nghi_viec||"",can?1:0].join("|");
    let c1=tr.querySelector("td.es-td-tk"),c2=tr.querySelector("td.es-td-nghi");
    if(!c1){c1=h("td",{class:"es-td-tk"});c2=h("td",{class:"es-td-nghi"});tr.append(c1,c2);}
    if(c1.dataset.sig!==sig){c1.dataset.sig=sig;
      const L={co:["✅ Có tài khoản","ok"],chua:["⚠ Chưa có","bad"],khoa:["🔒 Đã khóa","off"],cho:["⏳ Chờ duyệt","warn"],
        nghi:[`🚪 Nghỉ từ ${rec.ngay_nghi_viec?fmtD(rec.ngay_nghi_viec):"—"}`,"off"]}[st];
      c1.replaceChildren(h("span",{class:"es-tk "+L[1],title:a?`${a.email}${a.dang_nhap?" · đăng nhập gần nhất "+fmtDT(a.dang_nhap):" · chưa đăng nhập"}`:"Nhân viên chưa đăng ký tài khoản"},L[0]));
      const cb=h("input",{type:"checkbox"});cb.checked=isN;cb.disabled=!can;
      cb.addEventListener("change",()=>{cb.checked=isN;
        if(typeof dmDirty==="function"&&dmDirty()){toast("Danh mục đang có thay đổi chưa lưu. Bấm Lưu (hoặc Hoàn tác) trước khi đánh dấu nghỉ việc.");return;}
        const n={ma:rec.ma||ma,ten:rec.ten||ma};if(isN)dmDiLamLai(n);else dmNghiViec(n);});
      c2.replaceChildren(h("label",{class:"es-nghi",title:can?"Tích khi nhân viên đã nghỉ việc":"Chỉ Admin hoặc Quản lý của phòng này đánh dấu được"},cb,h("span",{},"Đã nghỉ")));
      tr.classList.toggle("es-row-nghi",isN);}
    const show=F==="all"||F===st;const disp=show?"":"none";if(tr.style.display!==disp)tr.style.display=disp;});
  let sum=panel.querySelector(".es-dm-sum");if(!sum){sum=h("span",{class:"es-dm-sum"});lab.after(sum);}
  const sSig=`${co}|${chua}|${nghi}|${F}`;
  if(sum.dataset.sig!==sSig){sum.dataset.sig=sSig;
    const sel=h("select",{"aria-label":"Lọc theo tài khoản",onchange:e=>{S.dmTkF=e.target.value;dmEnhance();}},
      [["all","Tất cả tài khoản"],["chua","⚠ Chưa có tài khoản"],["co","✅ Đã có tài khoản"],["khoa","🔒 Đã khóa"],["cho","⏳ Chờ duyệt"],["nghi","🚪 Đã nghỉ việc"]]
        .map(([v,l])=>h("option",{value:v},l)));sel.value=F;
    sum.replaceChildren(h("span",{class:"es-tk ok"},`✅ ${co} có tài khoản`),h("span",{class:"es-tk bad"},`⚠ ${chua} chưa có`),
      nghi?h("span",{class:"es-tk off"},`🚪 ${nghi} nghỉ việc`):null,sel);}
  const NG=(S.dmTk.ng||[]).filter(x=>!nvByMa(x.ma));const bSig=NG.map(x=>x.ma).join(",");let box=panel.querySelector(".es-nghi-box");
  if(!NG.length){if(box)box.remove();}
  else if(!box||box.dataset.sig!==bSig){if(box)box.remove();
    box=h("details",{class:"es-nghi-box"},h("summary",{},`🚪 Đã nghỉ việc, đã ẩn khỏi danh sách (${NG.length})`),
      h("div",{class:"scroll"},h("table",{class:"grid"},h("tbody",{},NG.map(x=>{const can=isAdmin()||(isMgr()&&x.pb===myPbId());
        return h("tr",{},h("td",{class:"l"},h("strong",{},x.ten),h("div",{class:"small muted"},`${x.ma}${x.cv?" · "+x.cv:""}`)),
          h("td",{},pbName(x.pb)||x.pb||""),h("td",{},`Nghỉ từ ${x.ngay?fmtD(x.ngay):"—"}`),
          h("td",{},can?h("button",{class:"ghost sm",type:"button",onclick:()=>dmDiLamLai({ma:x.ma,ten:x.ten})},"↩ Đi làm lại"):null));})))));
    box.dataset.sig=bSig;panel.append(box);}}
// Gắn vào mỗi lần vẽ lại trang
{const base=render;render=function(...a){const r=base.apply(this,a);try{if(S.view==="danhmuc")setTimeout(dmEnhance,0);}catch(e){}return r;};}
{const base=errMsg;errMsg=function(e){const raw=String((e&&(e.message||e.msg||e.error_description))||e||"");
  if(raw.includes("khong_tu_nghi_viec"))return "Bạn không thể tự đánh dấu nghỉ việc cho chính mình.";
  if(raw.includes("nv_la_quan_ly"))return "Người này đang là Quản lý hoặc Admin. Nhờ Admin xử lý.";return base(e);};}
/* =====================================================================
   🚪 NHÂN VIÊN NGHỈ VIỆC: ô tích "Đã nghỉ", mục "Đã nghỉ việc", nút "Đi làm lại"
   ===================================================================== */
{ if(!document.getElementById("nvnghi-css")){const s=document.createElement("style");s.id="nvnghi-css";
    s.textContent=`.nvp-nghi{display:inline-flex;align-items:center;gap:4px;cursor:pointer;white-space:nowrap}
.nvp-nghi-box{margin-top:16px;padding-top:12px;border-top:1px dashed var(--line)}
.nvp-nghi-box h4{margin:0 0 4px}`;document.head.append(s);}}
function nvNghiViec(n){
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const d=h("input",{type:"date",value:todayISO()});
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Nghỉ việc",style:"max-width:540px"},
    h("div",{class:"cvm-head"},h("h3",{},`🚪 ${n.ten} đã nghỉ việc`),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("label",{class:"field"},"Ngày nghỉ việc",d),
      h("ul",{class:"small",style:"margin:8px 0 0 18px;line-height:1.7"},
        h("li",{},"Tài khoản của người này sẽ bị khóa ngay."),
        h("li",{},"Trong tháng nghỉ việc vẫn nhập được KPI tháng cuối; từ tháng sau không còn trong Nhập KPI, nhắc việc, thống kê nhân sự, Đào tạo."),
        h("li",{},"Số liệu KPI và điểm đào tạo cũ vẫn giữ nguyên. Bấm “Đi làm lại” để hoàn tác."))),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),
      h("button",{class:"btn",type:"button",onclick:async()=>{if(!d.value){toast("Chọn ngày nghỉ việc.");return;}
        try{await sbRpc("kpi_ql_nghi_viec",{p_ma:n.ma,p_nghi:true,p_ngay:d.value});back.remove();toast(`Đã ghi nhận ${n.ten} nghỉ việc từ ${fmtD(d.value)}.`);nvPhongReload();}
        catch(e){toast(errMsg(e));}}},"Xác nhận nghỉ việc"))));
  document.body.append(back);}
async function nvDiLamLai(n){
  if(!confirm(`${n.ten} (${n.ma}) đi làm lại?\nNgười này sẽ hiện lại trong Nhập KPI, Đào tạo… và tài khoản (nếu có) được mở khóa.`))return;
  try{await sbRpc("kpi_ql_nghi_viec",{p_ma:n.ma,p_nghi:false});toast(`${n.ten} đã trở lại danh sách nhân viên.`);nvPhongReload();}catch(e){toast(errMsg(e));}}

// Thêm cột "Nghỉ việc" và mục "Đã nghỉ việc" vào khung Nhân viên phòng
{const base=nvPhongPanel;nvPhongPanel=function(){const panel=base();
  try{const R=S.nvPhong;if(!R||S.nvPhongErr||!panel||!panel.querySelector)return panel;
    const NV=R.nhan_vien||[],me=String(myMa()||"").toUpperCase();
    const tb=panel.querySelector("table.grid");const rows=tb?tb.querySelectorAll("tbody tr"):[];
    if(tb&&NV.length&&rows.length===NV.length){const hr=tb.querySelector("thead tr");if(hr)hr.append(h("th",{},"Nghỉ việc"));
      rows.forEach((tr,i)=>{const n=NV[i],boss=n.tk&&["quan_ly","admin"].includes(n.tk.vai_tro),isMe=String(n.ma).toUpperCase()===me;
        tr.append(h("td",{},isMe||boss?h("span",{class:"small muted"},"—"):
          h("label",{class:"nvp-nghi",title:"Tích khi nhân viên đã nghỉ việc"},h("input",{type:"checkbox",onchange:e=>{e.target.checked=false;nvNghiViec(n);}}),h("span",{class:"small"},"Đã nghỉ"))));});}
    const NG=R.nghi_viec||[];
    if(NG.length)panel.append(h("div",{class:"nvp-nghi-box"},h("h4",{},`🚪 Đã nghỉ việc (${NG.length})`),
      h("p",{class:"small muted"},"Không còn trong Nhập KPI, nhắc việc, thống kê nhân sự và Đào tạo từ tháng sau ngày nghỉ. Số liệu KPI, điểm đào tạo cũ vẫn giữ nguyên."),
      h("div",{class:"scroll"},h("table",{class:"grid"},h("tbody",{},NG.map(n=>h("tr",{},
        h("td",{class:"l"},h("strong",{},n.ten),h("div",{class:"small muted"},`${n.ma}${n.cv?" · "+n.cv:""}`)),
        h("td",{},h("span",{class:"chip"},`Nghỉ từ ${n.ngay_nghi_viec?fmtD(n.ngay_nghi_viec):"—"}`)),
        h("td",{class:"l small"},n.tk?`${n.tk.email} · ${roleLabel(n.tk.vai_tro)}`:"Không có tài khoản"),
        h("td",{},h("button",{class:"ghost sm",type:"button",onclick:()=>nvDiLamLai(n)},"↩ Đi làm lại")))))))));
  }catch(e){}
  return panel;};}

// Báo cáo Đào tạo: bỏ người đã nghỉ việc khỏi bảng xét chính thức, tiến độ học, cảnh báo
{const base=dtReportView;dtReportView=function(D){
  try{if(!staffMode()&&S.dtRep&&S.dtRep.r&&Array.isArray(S.dtRep.r.nhan_vien)&&!S.dtRep.r._locNghi&&Array.isArray(S.nv)&&S.nv.length){
    const act=new Set(S.nv.map(n=>String(n.ma).toUpperCase()));
    S.dtRep.r.nhan_vien=S.dtRep.r.nhan_vien.filter(n=>act.has(String(n.ma).toUpperCase()));S.dtRep.r._locNghi=true;}}catch(e){}
  return base(D);};}

// Thông báo lỗi dễ hiểu
{const base=errMsg;errMsg=function(e){const raw=String((e&&(e.message||e.msg||e.error_description))||e||"");
  if(raw.includes("khong_tu_nghi_viec"))return "Bạn không thể tự đánh dấu nghỉ việc cho chính mình.";
  return base(e);};}
/* =====================================================================
   👥 QUẢN LÝ: NHÂN VIÊN VÀ TÀI KHOẢN PHÒNG MÌNH
   ===================================================================== */
{ if(!document.getElementById("nvp-css")){const s=document.createElement("style");s.id="nvp-css";
    s.textContent=`.nvp-call{border-left:4px solid var(--warn);background:var(--warn-bg);border-radius:12px;padding:12px 14px;margin:6px 0 12px}
.nvp-call .nvp-names{margin:6px 0 10px;line-height:1.7}
.nvp-acts{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}
.nvp-sum{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px}`;document.head.append(s);}}
function nvPhongLoad(){if(S.nvPhongL)return;S.nvPhongL=true;
  sbRpc("kpi_ds_tk_phong",{}).then(r=>{S.nvPhong=r;S.nvPhongErr=null;})
    .catch(e=>{S.nvPhong=null;S.nvPhongErr=/kpi_ds_tk_phong|function/.test(String((e&&e.message)||""))?"Chưa có chức năng này. Admin chạy file SQL “Quản lý nhân viên phòng” trong Supabase.":errMsg(e);})
    .finally(()=>{S.nvPhongL=false;if(S.view==="taikhoan")render();});}
async function nvPhongReload(){S.nvPhong=null;S.nvPhongErr=null;S.pend=null;S.rej=null;try{await loadRemote();}catch(e){}render();}
async function copyText(t,ok){try{await navigator.clipboard.writeText(t);toast(ok);}catch(e){prompt("Sao chép nội dung dưới đây:",t);}}
function nvPhongMsg(list,pb){const p=pbName(pb)||"";return `Chào các bạn, phòng ${p} đang dùng web EasySupport để học tài liệu, ôn tập và làm bài kiểm tra đào tạo.
Các bạn dưới đây chưa có tài khoản, vui lòng đăng ký tại ${location.origin} (bấm “Chưa có tài khoản? Đăng ký”, chọn phòng ${p} và nhập đúng Mã NV):
${list.map(n=>`- ${n.ten} (${n.ma})`).join("\n")}
Đăng ký xong nhắn mình để duyệt nhé. Cảm ơn các bạn!`;}
function nvPhongDoiMa(R,tk,curMa){
  const free=(R.nhan_vien||[]).filter(n=>!n.tk||n.tk.vai_tro==="khoa"||n.ma===curMa);
  const back=h("div",{class:"cv-modal-back",onclick:e=>{if(e.target===back)back.remove();}});
  const sel=h("select",{},h("option",{value:""},"(chọn nhân viên trong Danh mục)"),free.map(n=>h("option",{value:n.ma},`${n.ten} (${n.ma})${n.ma===curMa?" · đang gắn":""}`)));
  if(curMa)sel.value=curMa;
  back.append(h("div",{class:"cv-modal",role:"dialog","aria-modal":"true","aria-label":"Đổi Mã NV",style:"max-width:520px"},
    h("div",{class:"cvm-head"},h("h3",{},"Đổi Mã NV gắn với tài khoản"),h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:()=>back.remove()},"×")),
    h("div",{class:"cvm-body"},h("p",{class:"small muted"},`Tài khoản: ${tk.email}`),h("label",{class:"field"},"Gắn với nhân viên",sel),
      h("p",{class:"hint"},"Chỉ hiện nhân viên phòng bạn chưa có tài khoản. KPI, công việc, điểm đào tạo hiển thị theo Mã NV mới.")),
    h("div",{class:"cvm-foot"},h("span",{class:"spacer"}),h("button",{class:"ghost",type:"button",onclick:()=>back.remove()},"Hủy"),
      h("button",{class:"btn",type:"button",onclick:async()=>{if(!sel.value){toast("Chọn nhân viên.");return;}if(sel.value===curMa){back.remove();return;}
        try{await sbRpc("kpi_ql_doi_ma",{p_user:tk.id,p_ma:sel.value});back.remove();toast("Đã đổi Mã NV.");nvPhongReload();}catch(e){toast(errMsg(e));}}},"Lưu"))));
  document.body.append(back);}
async function nvPhongKhoa(tk,ten){if(!confirm(`Khóa tài khoản ${tk.email}${ten?" ("+ten+")":""}?\nNgười này sẽ không đăng nhập được. Muốn mở lại cần nhờ Admin.`))return;
  try{await sbRpc("kpi_ql_khoa_tk",{p_user:tk.id});toast("Đã khóa tài khoản.");nvPhongReload();}catch(e){toast(errMsg(e));}}
async function nvPhongXoa(n){if(!confirm(`Xóa ${n.ten} (${n.ma}) khỏi Danh mục nhân viên?\n\n• Lịch sử KPI và điểm đào tạo cũ vẫn được giữ.\n• Tài khoản của người này (nếu có) sẽ bị khóa.\n• Muốn thêm lại, dùng chức năng thêm nhân viên như bình thường.`))return;
  try{await sbRpc("kpi_ql_xoa_nv",{p_ma:n.ma});toast(`Đã xóa ${n.ten} khỏi Danh mục.`);nvPhongReload();}catch(e){toast(errMsg(e));}}
function nvPhongPanel(){
  if(!S.nvPhong&&!S.nvPhongErr){nvPhongLoad();return h("div",{class:"panel"},h("p",{class:"muted"},"Đang tải danh sách nhân viên phòng…"));}
  if(S.nvPhongErr)return h("p",{class:"banner"},S.nvPhongErr);
  const R=S.nvPhong,NV=R.nhan_vien||[],LE=R.tk_le||[],me=String(myMa()||"").toUpperCase();
  const chua=NV.filter(n=>!n.tk),coTk=NV.filter(n=>n.tk&&n.tk.vai_tro!=="khoa");
  const chip=tk=>!tk?h("span",{class:"chip bad"},"Chưa có tài khoản"):h("span",{class:"chip "+({nhan_vien:"ok",cho_duyet:"warn",quan_ly:"info",admin:"info"}[tk.vai_tro]||"")},roleLabel(tk.vai_tro));
  const lastIn=tk=>tk&&tk.dang_nhap?fmtDT(tk.dang_nhap):tk?"Chưa đăng nhập":"—";
  return h("div",{class:"panel"},
    h("div",{class:"panel-head"},h("h3",{},`👥 Nhân viên phòng ${pbName(R.pb)||""}`),
      h("button",{class:"ghost sm",type:"button",onclick:nvPhongReload},"🔄 Làm mới")),
    h("div",{class:"nvp-sum"},h("span",{class:"chip info"},`${NV.length} nhân viên`),h("span",{class:"chip ok"},`${coTk.length} đã có tài khoản`),
      h("span",{class:"chip "+(chua.length?"bad":"ok")},`${chua.length} chưa có tài khoản`)),
    chua.length?h("div",{class:"nvp-call"},h("strong",{},`📣 ${chua.length} nhân viên chưa tạo tài khoản để học, ôn tập và thi:`),
      h("div",{class:"nvp-names small"},chua.map(n=>`${n.ten} (${n.ma})`).join(" · ")),
      h("div",{class:"row",style:"gap:8px"},
        h("button",{class:"btn sm",type:"button",onclick:()=>copyText(nvPhongMsg(chua,R.pb),"Đã sao chép lời nhắn. Dán vào Zalo hoặc Teams để gửi.")},"📋 Sao chép lời nhắn kèm link đăng ký"),
        h("button",{class:"ghost sm",type:"button",onclick:()=>copyText(location.origin,"Đã sao chép link đăng ký.")},"🔗 Sao chép link"))):
      h("p",{class:"small muted"},"🎉 Cả phòng đã có tài khoản."),
    !NV.length?h("p",{class:"muted"},"Phòng chưa có nhân viên trong Danh mục."):
    h("div",{class:"scroll"},h("table",{class:"grid"},
      h("thead",{},h("tr",{},["Nhân viên","Tài khoản","Trạng thái","Đăng nhập gần nhất",""].map((t,i)=>h("th",{class:i<2?"l":""},t)))),
      h("tbody",{},NV.map(n=>{const tk=n.tk,isMe=String(n.ma).toUpperCase()===me,boss=tk&&["quan_ly","admin"].includes(tk.vai_tro);
        return h("tr",{},
          h("td",{class:"l"},h("strong",{},n.ten),isMe?h("span",{class:"small muted"}," (bạn)"):null,h("div",{class:"small muted"},`${n.ma}${n.cv?" · "+n.cv:""}`)),
          h("td",{class:"l"},tk?tk.email:h("span",{class:"small muted"},"—")),
          h("td",{},chip(tk)),h("td",{class:"small"},lastIn(tk)),
          h("td",{},h("div",{class:"nvp-acts"},
            tk&&tk.vai_tro==="nhan_vien"?h("button",{class:"ghost sm",type:"button",onclick:()=>nvPhongDoiMa(R,tk,n.ma)},"Đổi Mã NV"):null,
            tk&&tk.vai_tro==="nhan_vien"?h("button",{class:"ghost sm",type:"button",onclick:()=>nvPhongKhoa(tk,n.ten)},"🔒 Khóa"):null,
            !isMe&&!boss?h("button",{class:"ghost sm danger",type:"button",onclick:()=>nvPhongXoa(n)},"🗑 Xóa khỏi Danh mục"):null)));})))),
    LE.length?h("div",{style:"margin-top:14px"},h("h4",{},"⚠ Tài khoản đăng ký vào phòng nhưng Mã NV không có trong Danh mục"),
      h("p",{class:"small muted"},"Thường do khai nhầm Mã NV, hoặc nhân viên đã bị xóa khỏi Danh mục. Bấm “Đổi Mã NV” để gắn đúng người."),
      h("div",{class:"scroll"},h("table",{class:"grid"},h("tbody",{},LE.map(t=>h("tr",{},
        h("td",{class:"l"},h("strong",{},t.ho_ten||"(chưa ghi tên)"),h("div",{class:"small muted"},t.email)),
        h("td",{},`Mã NV: ${t.ma_nv||"—"}`),h("td",{},chip(t)),h("td",{class:"small"},lastIn(t)),
        h("td",{},h("div",{class:"nvp-acts"},t.vai_tro==="nhan_vien"?h("button",{class:"ghost sm",type:"button",onclick:()=>nvPhongDoiMa(R,t,null)},"Đổi Mã NV"):null,
          t.vai_tro==="nhan_vien"?h("button",{class:"ghost sm",type:"button",onclick:()=>nvPhongKhoa(t,t.ho_ten)},"🔒 Khóa"):null)))))))):null);}

// Gắn khung vào mục Tài khoản của Quản lý (ngay dưới khung duyệt người đăng ký)
{const base=viewMyScope;viewMyScope=function(){const out=base();
  try{if(myPbId()){const p=nvPhongPanel();const pend=out.querySelector(".pend-panel");if(pend)pend.after(p);else out.prepend(p);}}catch(e){}
  return out;};}

// Chuông của Quản lý: nhắc nhân viên chưa tạo tài khoản
{const base=dtBell;dtBell=async function(add){await base(add);
  try{if(!staffMode()&&isMgr()&&myPbId()){const r=await sbRpc("kpi_ds_tk_phong",{});const chua=(r.nhan_vien||[]).filter(n=>!n.tk);
    if(chua.length)add("ht",`ql-chua-tk-${chua.length}`,"👤","warn",`${chua.length} nhân viên phòng bạn chưa tạo tài khoản`,
      chua.slice(0,4).map(n=>n.ten).join(", ")+(chua.length>4?"…":"")+" · bấm để xem và sao chép lời nhắn đăng ký",()=>{S.nvPhong=null;go("taikhoan");});}}catch(e){}};}

// Thông báo lỗi dễ hiểu cho các thao tác mới
{const base=errMsg;errMsg=function(e){const raw=String((e&&(e.message||e.msg||e.error_description))||e||"");
  const M={khong_tu_khoa:"Bạn không thể tự khóa tài khoản của mình.",chi_khoa_nhan_vien:"Chỉ khóa được tài khoản Nhân viên.",
    chi_doi_ma_nhan_vien:"Chỉ đổi được Mã NV của tài khoản Nhân viên.",khong_tu_xoa:"Bạn không thể xóa chính mình khỏi Danh mục.",
    nv_la_quan_ly:"Người này đang là Quản lý hoặc Admin. Nhờ Admin xử lý.",ma_nv_da_gan:"Mã NV này đã gắn với một tài khoản khác.",
    ma_nv_khong_ton_tai:"Mã NV không có trong Danh mục nhân viên.",chua_chon_phong:"Bạn chưa chọn phòng ban phụ trách (mục Tài khoản)."};
  for(const [k,v] of Object.entries(M))if(raw.includes(k))return v;return base(e);};}
/* =====================================================================
   📘 Word (.docx) trên màn học: "Dễ đọc" (mặc định) hoặc "Bố cục gốc",
   hiển thị trong vùng riêng (Shadow DOM) để định dạng của web không lọt vào
   ===================================================================== */
const MAMMOTH_CDN="https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js";
const DOCX_READ_CSS=`:host{all:initial;display:block}
.page{box-sizing:border-box;max-width:840px;margin:0 auto 24px;background:#fff;color:#1F2A44;padding:56px 64px;
  font:15px/1.7 "Be Vietnam Pro",Arial,"Segoe UI",sans-serif;text-align:left;word-wrap:break-word;
  box-shadow:0 2px 12px rgba(0,0,0,.12);border-radius:6px}
.page h1,.page h2,.page h3,.page h4,.page h5,.page h6{color:#0B3A86;line-height:1.35;margin:1.4em 0 .5em;font-weight:700}
.page h1{font-size:26px}
.page h1.doc-title,.page p.doc-title-p{text-align:center;font-size:27px;color:#0B3A86;font-weight:700;margin:0 0 .9em;line-height:1.35}
.page h2{font-size:21px;padding-bottom:6px;border-bottom:2px solid #5FD6A0}
.page h3{font-size:18px}
.page h4,.page h5,.page h6{font-size:16px}
.page p{margin:0 0 .75em}
.page p.pseudo-h{font-size:17.5px;color:#0B3A86;margin:1.3em 0 .45em;padding-left:10px;border-left:4px solid #5FD6A0;line-height:1.4}
.page ul,.page ol{margin:0 0 .9em;padding-left:1.6em}
.page li{margin:.25em 0}
.page table{width:100%;border-collapse:collapse;margin:.6em 0 1.3em;font-size:14px}
.page td,.page th{border:1px solid #C9D6EA;padding:8px 10px;vertical-align:top;text-align:left}
.page tr:first-child td,.page th{background:#EEF4FC;font-weight:700;color:#0B3A86}
.page tr:nth-child(even) td{background:#FAFCFF}
.page tr:first-child td{background:#EEF4FC}
.page td p,.page th p{margin:0 0 .3em}
.page td p:last-child,.page th p:last-child{margin:0}
.page img{max-width:100%;height:auto;display:block;margin:.6em auto}
.page a{color:#1C86B8}
@media (max-width:700px){.page{padding:28px 20px}}`;
const DOCX_ORIG_CSS=`:host{all:initial;display:block}
.orig{background:transparent;color:#000;text-align:left}
.docx-wrapper{background:transparent!important;padding:0!important}
.docx-wrapper>section.docx{margin:0 auto 18px!important;box-shadow:0 2px 12px rgba(0,0,0,.12)!important}`;

// Dọn kết quả "Dễ đọc": chặn link nguy hiểm, làm nổi dòng in đậm đứng riêng thành tiêu đề phụ
function docxTidy(page){
  page.querySelectorAll("a").forEach(a=>{const href=a.getAttribute("href")||"";
    if(!/^(https?:|mailto:|#)/i.test(href))a.removeAttribute("href");else if(!href.startsWith("#")){a.target="_blank";a.rel="noopener";}});
  page.querySelectorAll("p").forEach(p=>{if(p.closest("td,th,li"))return;const t=p.textContent.trim();
    const only=p.children.length===1&&/^(STRONG|B)$/.test(p.firstElementChild.tagName)&&p.firstElementChild.textContent.trim()===t;
    if(only&&t&&t.length<=120)p.classList.add("pseudo-h");});
  if(!page.querySelector("h1")){const f=page.firstElementChild;
    if(f&&f.tagName==="P"&&f.classList.contains("pseudo-h")){f.classList.remove("pseudo-h");f.classList.add("doc-title-p");}}}

{ // kiểu dáng thanh chọn chế độ xem (chèn 1 lần)
  if(!document.getElementById("dr-docx-css")){const s=document.createElement("style");s.id="dr-docx-css";
    s.textContent=`.dr-docbar{display:flex;gap:6px;justify-content:center;margin:0 0 14px}
.dr-seg{border:1px solid var(--line);background:var(--surface);color:var(--ink);padding:6px 14px;border-radius:999px;font:inherit;font-size:13.5px;cursor:pointer}
.dr-seg.on{background:var(--ink);color:var(--surface);border-color:var(--ink)}
.dr-docx-host{display:block}
.dr-page.dr-docwrap{background:transparent;box-shadow:none;max-width:none}`;
    document.head.append(s);}}

{const base=dtRenderDoc;
 dtRenderDoc=async function(main,d,staff,tok){
  const name=(d.ten_file||"")+" "+(d.mime||"");
  if(d.loai==="link"||!/\.docx\b|wordprocessingml/i.test(name))return base(main,d,staff,tok);
  const u=await stSign(d.duong_dan,60);const r=await fetch(u);if(!r.ok)throw {message:`Không tải được tài liệu (mã ${r.status}).`};
  const buf=await r.arrayBuffer();if(tok!==S.drTok)return;
  let mode="doc";try{mode=localStorage.getItem("es:docx-mode")||"doc";}catch(e){}
  const host=h("div",{class:"dr-docx-host"});const sr=host.attachShadow({mode:"open"});
  const bar=h("div",{class:"dr-docbar"});
  const wrap=h("div",{class:"dr-page dr-docwrap"},host,staff?wmOverlay():null);
  const lockCss=staff?":host{-webkit-user-select:none;user-select:none}":"";
  const paint=async()=>{
    bar.replaceChildren(...[["doc","📖 Dễ đọc"],["orig","📄 Bố cục gốc"]].map(([k,l])=>h("button",{type:"button",class:"dr-seg"+(mode===k?" on":""),
      onclick:()=>{if(mode!==k){mode=k;try{localStorage.setItem("es:docx-mode",k);}catch(e){}paint();}}},l)));
    const wait=document.createElement("p");wait.style.cssText="font:14px Arial,sans-serif;color:#667;padding:24px;text-align:center";wait.textContent="Đang hiển thị tài liệu…";
    sr.replaceChildren(wait);
    try{
      if(mode==="doc"){
        const M=await loadScriptOnce(MAMMOTH_CDN,"mammoth");
        const res=await M.convertToHtml({arrayBuffer:buf.slice(0)},{styleMap:[
          "p[style-name='Title'] => h1.doc-title:fresh","p[style-name='title'] => h1.doc-title:fresh","p[style-name='Subtitle'] => h2:fresh",
          "p[style-name='Heading 1'] => h1:fresh","p[style-name='heading 1'] => h1:fresh","p[style-name='Heading 2'] => h2:fresh","p[style-name='heading 2'] => h2:fresh",
          "p[style-name='Heading 3'] => h3:fresh","p[style-name='heading 3'] => h3:fresh","p[style-name='Heading 4'] => h4:fresh","p[style-name='heading 4'] => h4:fresh"]});
        if(tok!==S.drTok)return;
        const st=document.createElement("style");st.textContent=DOCX_READ_CSS+lockCss;
        const page=document.createElement("div");page.className="page";page.innerHTML=res.value||"<p>(Tài liệu trống)</p>";docxTidy(page);
        sr.replaceChildren(st,page);
      }else{
        const lib=await loadDocxView();if(tok!==S.drTok)return;
        const st=document.createElement("style");st.textContent=DOCX_ORIG_CSS+lockCss;
        const sb=document.createElement("div");const inner=document.createElement("div");inner.className="orig";
        sr.replaceChildren(st,sb,inner);
        await lib.renderAsync(new Blob([buf]),inner,sb,{inWrapper:true,breakPages:true,ignoreLastRenderedPageBreak:true});
      }
    }catch(e){const err=document.createElement("p");err.style.cssText="font:14px Arial,sans-serif;color:#B91C1C;padding:24px;text-align:center";
      err.textContent=(e&&e.message)||"Không hiển thị được tài liệu Word này. Thử chế độ còn lại, hoặc nhờ người soạn lưu thành PDF.";sr.replaceChildren(err);}};
  main.replaceChildren(bar,wrap);await paint();};}
/* =====================================================================
   📖 HỌC TÀI LIỆU NGAY TRÊN WEB
   ===================================================================== */
function loadScriptOnce(src,glob){return new Promise((res,rej)=>{if(glob&&window[glob])return res(window[glob]);
  const s=document.createElement("script");s.src=src;s.onload=()=>res(glob?window[glob]:true);
  s.onerror=()=>rej({message:"Không tải được công cụ hiển thị tài liệu. Kiểm tra mạng rồi thử lại."});document.head.append(s);});}
const PDFJS_CDN="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
async function loadPdfJs(){const L=await loadScriptOnce(PDFJS_CDN+"pdf.min.js","pdfjsLib");L.GlobalWorkerOptions.workerSrc=PDFJS_CDN+"pdf.worker.min.js";return L;}
async function loadDocxView(){await loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","JSZip");
  return await loadScriptOnce("https://cdn.jsdelivr.net/npm/docx-preview@0.3/dist/docx-preview.min.js","docx");}
function wmBg(){const t=wmText().raw.replace(/[<&>"']/g,"");
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='460' height='240'><text x='10' y='150' transform='rotate(-24 230 120)' font-family='Arial' font-size='17' font-weight='700' fill='rgba(185,30,30,0.16)'>${t}</text></svg>`;
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;}
const wmOverlay=()=>h("div",{class:"wm-ov",style:`background-image:${wmBg()}`},h("span",{class:"wm-foot"},"EasySupport · Tài liệu nội bộ · Người xem: "+wmText().raw));
function dtDocIcon(d){const n=(d.ten_file||"")+" "+(d.mime||"");return d.loai==="link"?"🔗":/pdf/i.test(n)?"📕":/word|\.docx?\b/i.test(n)?"📘":/sheet|\.xlsx?\b/i.test(n)?"📗":/presentation|\.pptx?\b/i.test(n)?"📙":/video/.test(d.mime||"")?"🎬":/image/.test(d.mime||"")?"🖼️":"📄";}
const dtReaderDocs=(D,d)=>D.tailieu.filter(t=>t.giai_doan===d.giai_doan&&t.ky===d.ky&&(D.role||t.trang_thai==="da_duyet"));

async function dtRenderDoc(main,d,staff,tok){
  const name=(d.ten_file||"")+" "+(d.mime||"");
  const isPdf=/pdf/i.test(name),isImg=/^image\//.test(d.mime||""),isVid=/^video\//.test(d.mime||""),isDocx=/\.docx\b|wordprocessingml/i.test(name);
  if(d.loai==="link"){const u=d.duong_dan||"";
    const y=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/),g=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
    if(y||g){main.replaceChildren(h("iframe",{class:"dr-frame",src:y?`https://www.youtube-nocookie.com/embed/${y[1]}`:`https://drive.google.com/file/d/${g[1]}/preview`,
      allow:"accelerometer; encrypted-media; picture-in-picture; fullscreen",allowfullscreen:"true",title:d.ten}));return;}
    main.replaceChildren(h("div",{class:"panel empty"},h("p",{},"Tài liệu này là đường dẫn ngoài, không nhúng được vào trang."),
      h("button",{class:"btn",type:"button",onclick:()=>window.open(u,"_blank","noopener")},"Mở đường dẫn ↗")));return;}
  if(isVid){const u=await stSign(d.duong_dan,3600);if(tok!==S.drTok)return;
    main.replaceChildren(h("div",{class:"dr-page dr-vidwrap"},h("video",{class:"dr-video",controls:true,src:u,controlslist:"nodownload",disablepictureinpicture:true}),staff?wmOverlay():null));return;}
  if(!(isPdf||isImg||isDocx)){
    main.replaceChildren(h("div",{class:"panel empty"},h("div",{class:"big-emoji"},dtDocIcon(d)),
      h("p",{},"Loại tài liệu này (PowerPoint, Excel…) trình duyệt không hiển thị được."),
      h("p",{class:"small muted"},"Tải về để xem. Người soạn nên lưu tài liệu thành PDF để học được ngay trên web."),
      h("button",{class:"btn",type:"button",onclick:async()=>{try{const u=await stSign(d.duong_dan,300);window.open(u,"_blank");}catch(e){toast(errMsg(e));}}},"⬇ Tải về để xem")));return;}
  const u=await stSign(d.duong_dan,60);const r=await fetch(u);if(!r.ok)throw {message:`Không tải được tài liệu (mã ${r.status}).`};
  const buf=await r.arrayBuffer();if(tok!==S.drTok)return;
  if(isImg){const url=URL.createObjectURL(new Blob([buf],{type:d.mime}));
    main.replaceChildren(h("div",{class:"dr-pages"},h("div",{class:"dr-page"},h("img",{src:url,alt:d.ten,class:"dr-img",draggable:"false"}),staff?wmOverlay():null)));return;}
  if(isDocx){const lib=await loadDocxView();const cont=h("div",{class:"dr-docx"});
    main.replaceChildren(h("div",{class:"dr-page dr-docwrap"},cont,staff?wmOverlay():null));
    await lib.renderAsync(new Blob([buf]),cont,null,{inWrapper:true,breakPages:true,ignoreLastRenderedPageBreak:true});return;}
  const L=await loadPdfJs();const pdf=await L.getDocument({data:buf}).promise;if(tok!==S.drTok)return;
  const wrap=h("div",{class:"dr-pages"});main.replaceChildren(h("p",{class:"small muted dr-meta"},`${pdf.numPages} trang`),wrap);
  const W=Math.min(900,(main.clientWidth||900)-32),dpr=Math.min(2,window.devicePixelRatio||1);
  for(let i=1;i<=pdf.numPages;i++){if(tok!==S.drTok)return;
    const pg=await pdf.getPage(i);const v1=pg.getViewport({scale:1});const vp=pg.getViewport({scale:(W/v1.width)*dpr});
    const cv=h("canvas",{});cv.width=vp.width;cv.height=vp.height;cv.style.width=Math.round(vp.width/dpr)+"px";cv.style.height=Math.round(vp.height/dpr)+"px";
    wrap.append(h("div",{class:"dr-page"},cv,staff?wmOverlay():null));
    await pg.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise;}}

function dtReader(D,d0){
  const staff=!D.role;let cur=d0,changed=false;
  const back=h("div",{class:"cv-modal-back dt-reader-back"});const head=h("div",{class:"dr-head"});const side=h("div",{class:"dr-side"});const main=h("div",{class:"dr-main"});
  const box=h("div",{class:"cv-modal dt-reader"+(staff?" dr-lock":""),role:"dialog","aria-modal":"true","aria-label":"Học tài liệu"},head,h("div",{class:"dr-body"},side,main));
  back.append(box);document.body.append(back);
  if(staff){box.addEventListener("contextmenu",e=>e.preventDefault());box.addEventListener("dragstart",e=>e.preventDefault());}
  const onKey=e=>{if(e.key==="Escape"&&!document.querySelector(".dt-take"))close();
    if(staff&&(e.ctrlKey||e.metaKey)&&["p","s"].includes((e.key||"").toLowerCase())){e.preventDefault();toast("Tài liệu chỉ học trên web, không in hoặc lưu về.");}};
  document.addEventListener("keydown",onKey);
  const close=()=>{S.drTok=(S.drTok||0)+1;document.removeEventListener("keydown",onKey);back.remove();if(changed)dtReload();};
  const learned=()=>new Set(D.da_hoc||[]);
  const drawSide=()=>{const docs=dtReaderDocs(D,cur),L=learned(),n=docs.filter(t=>L.has(t.id)).length;
    side.replaceChildren(h("div",{class:"dr-prog"},h("strong",{},staffMode()?`Đã học ${n}/${docs.length} tài liệu`:`${docs.length} tài liệu`),
        staffMode()?h("div",{class:"toi-bar"},h("span",{class:"ok",style:`width:${docs.length?n/docs.length*100:0}%`})):null),
      ...docs.map(t=>h("button",{type:"button",class:"dr-item"+(t.id===cur.id?" on":""),onclick:()=>{if(t.id!==cur.id){cur=t;show();}}},
        h("span",{class:"dr-ic"},L.has(t.id)?"✅":dtDocIcon(t)),h("span",{},t.ten))));};
  const toggle=async()=>{const done=learned().has(cur.id);
    try{await sbRpc("dt_hoc_xong",{p_tai_lieu:cur.id,p_xong:!done});
      D.da_hoc=done?(D.da_hoc||[]).filter(x=>x!==cur.id):[...(D.da_hoc||[]),cur.id];changed=true;drawSide();drawHead();
      if(!done){const next=dtReaderDocs(D,cur).find(t=>!D.da_hoc.includes(t.id));toast(next?`Đã ghi nhận ✅ Tiếp theo: ${next.ten}`:"🎉 Bạn đã học xong toàn bộ tài liệu phần này!");}}
    catch(e){toast(errMsg(e));}};
  const drawHead=()=>{const done=learned().has(cur.id);
    const qn=D.cauhoi.filter(q=>q.tai_lieu_id===cur.id&&q.trang_thai==="da_duyet"&&q.loai!=="tu_luan").length;
    head.replaceChildren(h("div",{class:"dr-title"},h("div",{class:"small muted"},`${dtChapterName(D,cur.giai_doan,cur.ky)}${cur.chu_de?" · "+cur.chu_de:""}${cur.phien_ban>1?" · phiên bản "+cur.phien_ban:""}`),h("h3",{},cur.ten)),
      h("div",{class:"dr-acts"},
        qn?h("button",{class:"ghost",type:"button",onclick:()=>dtTake(()=>sbRpc("dt_pr_create",{p:{bp:D.bp,tai_lieu:cur.id,so_cau:Math.min(qn,20),thoi_gian:Math.max(5,Math.min(qn,20))}}),"Ôn nhanh: "+cur.ten)},`🧪 Ôn nhanh (${qn} câu)`):null,
        staffMode()&&cur.trang_thai==="da_duyet"?h("button",{class:done?"ghost":"btn",type:"button",onclick:toggle},done?"↩ Bỏ đánh dấu đã học":"✅ Đã học xong"):null,
        !staff?h("button",{class:"ghost",type:"button",onclick:async()=>{try{if(cur.loai==="link")window.open(cur.duong_dan,"_blank","noopener");else window.open(await stSign(cur.duong_dan,300),"_blank");}catch(e){toast(errMsg(e));}}},"Mở bản gốc ↗"):null,
        h("button",{class:"g-x",type:"button","aria-label":"Đóng",onclick:close},"×")));};
  const show=async()=>{const tok=S.drTok=(S.drTok||0)+1;drawSide();drawHead();main.scrollTop=0;
    main.replaceChildren(h("p",{class:"muted dr-loading"},"Đang tải tài liệu…"));
    try{await dtRenderDoc(main,cur,staff,tok);}
    catch(e){if(tok===S.drTok)main.replaceChildren(h("div",{class:"panel empty"},h("p",{},(e&&e.message)||"Không mở được tài liệu."),
      h("button",{class:"ghost",type:"button",onclick:show},"Thử lại")));}};
  show();}

// Bấm tài liệu: mở màn học thay vì thẻ mới
dtOpenDoc=function(d,D){dtReader(D||(S.dt&&S.dt.data),d);};

// Thư viện: nhân viên thấy tài liệu nào đã học, tiến độ của tuần hoặc tháng
{const base=dtWeekPanel;dtWeekPanel=function(D,gd,K,P){const box=base(D,gd,K,P);
  try{if(staffMode()){const docs=D.tailieu.filter(x=>x.giai_doan===gd&&x.ky===K.ky);const L=new Set(D.da_hoc||[]);const els=box.querySelectorAll(".dt-doc");
    if(els.length===docs.length&&docs.length){els.forEach((el,i)=>{const ok=L.has(docs[i].id);el.classList.toggle("learned",ok);
        const m=el.querySelector(".dd-main");if(m)m.append(h("span",{class:"chip "+(ok?"ok":"")},ok?"✅ Đã học":"Chưa học"));});
      const n=docs.filter(t=>L.has(t.id)).length;const list=box.querySelector(".dt-docs");
      if(list)list.before(h("div",{class:"dr-prog in-lib"},h("strong",{},`Bạn đã học ${n}/${docs.length} tài liệu · bấm tên tài liệu để học ngay trên web`),
        h("div",{class:"toi-bar"},h("span",{class:"ok",style:`width:${n/docs.length*100}%`}))));}}}catch(e){}
  return box;};}

// Trang chi tiết bài tuần, bài tháng: nhắc tài liệu chưa học (không bắt buộc)
{const base=dtExamDetail;dtExamDetail=function(D,x){const out=base(D,x);
  try{const k=x.k;if(x.for_me&&(k.loai==="tuan"||k.loai==="thang")){const gd=k.loai==="tuan"?"thu_viec":"chinh_thuc",ky=k.loai==="tuan"?"T"+k.tuan:k.thang;
    const docs=D.tailieu.filter(t=>t.giai_doan===gd&&t.ky===ky&&t.trang_thai==="da_duyet");const L=new Set(D.da_hoc||[]);const con=docs.filter(t=>!L.has(t.id));
    if(con.length){const card=out.querySelector(".dt-detail2");
      const note=h("div",{class:"dr-remind"},h("span",{},`📖 Bạn còn ${con.length}/${docs.length} tài liệu ${k.loai==="tuan"?"tuần này":"tháng này"} chưa học. Nên học trước khi làm bài (không bắt buộc).`),
        h("button",{class:"ghost sm",type:"button",onclick:()=>dtOpenDoc(con[0],D)},"Học ngay ›"));
      const ban=card&&card.querySelector(".dd-banner");if(ban)ban.before(note);else if(card)card.append(note);}}}catch(e){}
  return out;};}

// Báo cáo: bảng tiến độ học tài liệu
{const base=dtReportView;dtReportView=function(D){const out=base(D);
  try{if(!S.dtRep||!S.dtRep.r)return out;
    if(!S.dtHoc||S.dtHoc.key!==S.dtRep.key){if(!S.dtHocL){S.dtHocL=true;const key=S.dtRep.key;
        sbRpc("dt_hoc_bao_cao",{p_bp:D.bp}).then(r=>{S.dtHoc={key,r};}).catch(e=>{S.dtHoc={key,err:errMsg(e)};}).finally(()=>{S.dtHocL=false;if(S.view==="daotao")render();});}
      return out;}
    if(S.dtHoc.err)return out;
    const H=S.dtHoc.r,tong=H.tong||{},hoc={};(H.hoc||[]).forEach(x=>{hoc[x.ma+"|"+x.k]=x.n;});
    const cols=[];for(let i=1;i<=8;i++)if(tong["thu_viec|T"+i])cols.push(["thu_viec","T"+i,"T"+i]);
    Object.keys(tong).filter(k=>k.startsWith("chinh_thuc|")).sort().slice(-3).forEach(k=>{const ky=k.split("|")[1];cols.push(["chinh_thuc",ky,"T"+(+ky.slice(5))+"/"+ky.slice(2,4)]);});
    const NV=S.dtRep.r.nhan_vien||[];
    const panel=h("div",{class:"panel"},h("div",{class:"panel-head"},h("h3",{},"📖 Tiến độ học tài liệu"),h("span",{class:"small muted"},"Số tài liệu nhân viên đã bấm “Đã học xong” / số tài liệu đã duyệt")),
      !cols.length||!NV.length?h("p",{class:"muted"},"Chưa có tài liệu đã duyệt hoặc chưa có nhân viên."):
      h("div",{class:"scroll"},h("table",{class:"grid dt-xet"},h("thead",{},h("tr",{},h("th",{class:"l"},"Nhân viên"),cols.map(c=>h("th",{},c[2])),h("th",{},"Tổng"))),
        h("tbody",{},NV.map(n=>{let a=0,b=0;
          const cells=cols.map(([gd,ky])=>{const t=tong[gd+"|"+ky]||0,dn=hoc[String(n.ma).toUpperCase()+"|"+gd+"|"+ky]||0;
            const rel=gd==="thu_viec"?(n.thu_viec&&n.tuan!=null&&+ky.slice(1)<=n.tuan):!n.thu_viec;if(!rel)return h("td",{class:"hc"},"·");
            a+=dn;b+=t;const late=gd==="thu_viec"&&n.tuan>+ky.slice(1);
            return h("td",{class:"hc "+(dn>=t?"ok":dn>0?"mid":late?"bad":"")},`${dn}/${t}`);});
          return h("tr",{},h("td",{class:"l"},h("strong",{},n.ten),h("div",{class:"small muted"},n.ma+(n.thu_viec?` · tuần ${n.tuan||"?"}`:" · chính thức"))),...cells,
            h("td",{},b?h("strong",{},Math.round(a/b*100)+"%"):"—"));})))));
    const xet=out.querySelector(".dt-xet");const anchor=xet?xet.closest(".panel"):null;if(anchor)anchor.after(panel);else out.append(panel);}catch(e){}
  return out;};}

// Thêm tài liệu: nhắc lưu PowerPoint, Excel thành PDF
{const base=dtDocEditor;dtDocEditor=function(...a){base(...a);
  try{const m=[...document.querySelectorAll(".cv-modal")].pop();const fi=m&&m.querySelector('input[type=file]');
    if(fi){const lab=fi.closest("label");if(lab)lab.after(h("p",{class:"hint dr-tip"},"💡 PDF, Word, PowerPoint (.pptx), ảnh, video học được ngay trên web. Excel và PowerPoint đời cũ (.ppt) phải tải về: nên lưu thành PDF trước khi tải lên. Slide nhiều hiệu ứng cũng nên lưu thành PDF cho đẹp."));
      fi.addEventListener("change",()=>{const f=fi.files[0];if(f&&/\.(pptx?|xlsx?)$/i.test(f.name))toast("PowerPoint, Excel: nhân viên sẽ phải tải về mới xem được. Nên lưu thành PDF rồi tải lên.");});}}catch(e){}};}
function greetInfo(d){d=d||new Date();const m=d.getHours()*60+d.getMinutes(),wd=d.getDay(),dd=d.getDate(),mm=d.getMonth()+1;
  const p=m>=300&&m<660?"morning":m>=660&&m<810?"noon":m>=810&&m<1080?"afternoon":m>=1080&&m<1320?"evening":"night";
  const name=S.me&&S.me.ho_ten?S.me.ho_ten.trim().split(/\s+/).pop():"";const hi=name?", "+name:"";
  const base={morning:["☀️",`Chào buổi sáng${hi}!`,"Chúc bạn một ngày mới tốt lành và tràn đầy năng lượng."],
    noon:["🍱",`Chào buổi trưa${hi}!`,"Nhớ ăn trưa và nghỉ ngơi một chút nhé."],
    afternoon:["☕",`Chào buổi chiều${hi}!`,"Chúc bạn buổi chiều làm việc vui vẻ."],
    evening:["🌙",`Chào buổi tối${hi}!`,"Cảm ơn bạn đã vất vả cả ngày hôm nay."],
    night:["🌟",`Khuya rồi${hi}!`,"Nhớ nghỉ ngơi sớm để giữ sức khỏe nhé."]}[p];
  let [icon,title,msg]=base;
  if(wd===1&&p==="morning")msg="Đầu tuần rồi, chúc bạn một tuần mới thật năng lượng!";
  else if(wd===5&&(p==="afternoon"||p==="evening"))msg="Chiều thứ Sáu rồi, cố lên, cuối tuần sắp tới!";
  else if((wd===6||wd===0)&&p!=="night")msg="Cuối tuần vẫn ghé làm việc, cảm ơn bạn nhiều nhé!";
  const sp={"1-1":["🎆","Chúc mừng năm mới! Chúc bạn một năm thật nhiều niềm vui và thành công."],"14-2":["💝","Chúc bạn một ngày Valentine thật ngọt ngào!"],
    "8-3":["🌷","Chúc mừng ngày Quốc tế Phụ nữ 8/3!"],"30-4":["🇻🇳","Chúc mừng ngày Giải phóng miền Nam 30/4!"],"1-5":["🛠️","Chúc mừng ngày Quốc tế Lao động 1/5!"],
    "2-9":["🇻🇳","Chúc mừng Quốc khánh 2/9!"],"20-10":["💐","Chúc mừng ngày Phụ nữ Việt Nam 20/10!"],"20-11":["📚","Chúc mừng ngày Nhà giáo Việt Nam 20/11!"],
    "24-12":["🎄","Đêm Giáng sinh an lành và ấm áp nhé!"],"25-12":["🎄","Chúc bạn Giáng sinh an lành!"],"31-12":["🎉","Ngày cuối năm rồi, cảm ơn bạn đã đồng hành suốt một năm qua!"]}[`${dd}-${mm}`];
  if(sp){icon=sp[0];msg=sp[1];}
  return {p,icon,title,msg,key:p+"|"+todayISO()};}
function greetEl(){const g=greetInfo();if(lsGet("kpi:greet-hide")===g.key)return null;
  return h("div",{class:"greet g-"+g.p,id:"greet",role:"status"},h("span",{class:"g-ic","aria-hidden":"true"},g.icon),
    h("div",{class:"g-txt"},h("strong",{},g.title),h("span",{},g.msg)),
    h("button",{class:"g-x",type:"button","aria-label":"Ẩn lời chào",title:"Ẩn đến buổi sau",onclick:()=>{lsSet("kpi:greet-hide",g.key);const el=document.getElementById("greet");if(el)el.remove();}},"×"));}

/* ---------- bông tuyết ---------- */
const SNOW={on:false,cv:null,ctx:null,fl:[],raf:0,w:0,h:0,spr:null,dark:false};

// Hạt tuyết vẽ sẵn thành ảnh nhỏ có quầng sáng, để vẽ nhanh khi có nhiều hạt
function snowSprites(){SNOW.dark=matchMedia("(prefers-color-scheme: dark)").matches&&document.documentElement.dataset.theme!=="light";
  const cols=SNOW.dark?["255,255,255","225,240,255","200,228,255","190,245,235"]:["120,180,240","90,160,230","110,200,225","170,205,250"];
  const mk=(col,blur)=>{const s=64,c=document.createElement("canvas");c.width=c.height=s;const g=c.getContext("2d");
    const gr=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);
    if(blur){gr.addColorStop(0,`rgba(${col},.85)`);gr.addColorStop(.35,`rgba(${col},.45)`);gr.addColorStop(1,`rgba(${col},0)`);}
    else{gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.18,`rgba(${col},1)`);gr.addColorStop(.42,`rgba(${col},.55)`);gr.addColorStop(1,`rgba(${col},0)`);}
    g.fillStyle=gr;g.fillRect(0,0,s,s);return c;};
  SNOW.spr={sharp:cols.map(c=>mk(c,false)),soft:cols.map(c=>mk(c,true)),line:SNOW.dark?"235,245,255":"95,160,230"};}
function newFlake(anyY){const t=Math.random();let f;
  if(t<.55)f={k:"dot",r:1.2+Math.random()*1.0,vy:.35+Math.random()*.45,a:.6+Math.random()*.35};          // hạt li ti ở xa
  else if(t<.80)f={k:"dot",r:2.6+Math.random()*2.0,vy:.7+Math.random()*.6,a:.65+Math.random()*.3};       // bông vừa
  else if(t<.88)f={k:"bokeh",r:7+Math.random()*8,vy:1.1+Math.random()*.8,a:.25+Math.random()*.25};      // đốm sáng to, mờ, ở gần
  else f={k:"star",r:5+Math.random()*6,vy:.6+Math.random()*.6,a:.6+Math.random()*.35,rot:Math.random()*6.28,vr:(Math.random()-.5)*.02}; // bông 6 cánh
  f.x=Math.random()*SNOW.w;f.y=anyY?Math.random()*SNOW.h:-20;f.ph=Math.random()*6.28;f.amp=.3+Math.random()*.9;f.ci=Math.floor(Math.random()*4);return f;}
function drawFlake(g,f){const S=SNOW.spr;g.globalAlpha=f.a;
  if(f.k==="dot"){const d=f.r*4.2;g.drawImage(S.sharp[f.ci],f.x-d/2,f.y-d/2,d,d);return;}
  if(f.k==="bokeh"){const d=f.r*3;g.drawImage(S.soft[f.ci],f.x-d/2,f.y-d/2,d,d);return;}
  const d=f.r*2.6;g.drawImage(S.soft[f.ci],f.x-d/2,f.y-d/2,d,d);
  g.save();g.translate(f.x,f.y);g.rotate(f.rot);g.strokeStyle=`rgba(${S.line},1)`;g.lineWidth=1.3;g.lineCap="round";g.beginPath();
  for(let i=0;i<6;i++){const a=i*Math.PI/3,L=f.r,cx=Math.cos(a),sy=Math.sin(a),bx=cx*L*.58,by=sy*L*.58,b=L*.32;
    g.moveTo(0,0);g.lineTo(cx*L,sy*L);g.moveTo(bx,by);g.lineTo(bx+Math.cos(a+.65)*b,by+Math.sin(a+.65)*b);g.moveTo(bx,by);g.lineTo(bx+Math.cos(a-.65)*b,by+Math.sin(a-.65)*b);}
  g.stroke();g.restore();}

/* ---------- hiệu ứng thời tiết: tuyết, nắng, mây, sương, mưa phùn, mưa, dông, đêm sao ---------- */
let FXP="off";                      // lựa chọn của người dùng
const FX_LIST=[["auto","✨","Tự động theo thời tiết"],["sun","☀️","Nắng ấm"],["partly","🌤️","Nắng nhẹ, mây trôi"],["cloud","☁️","Mây trôi"],["fog","🌫️","Sương mù"],
  ["drizzle","🌦️","Mưa phùn"],["rain","🌧️","Mưa rơi"],["storm","⛈️","Dông"],["snow","❄️","Tuyết rơi"],["night","🌌","Đêm sao"],["off","🚫","Tắt hiệu ứng"]];
const FX_NAME=Object.fromEntries(FX_LIST.map(x=>[x[0],x[2]]));
const FX_ICON={snow:"❄",sun:"☀",partly:"🌤",cloud:"☁",fog:"🌫",drizzle:"🌦",rain:"🌧",storm:"⛈",night:"🌌",off:"⦸"};
function fxPref(){const v=lsGet("kpi:fx");if(FX_NAME[v])return v;if(lsGet("kpi:snow")==="off")return "off";return matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"auto";}
function fxCanvas(){if(SNOW.cv)return;const c=document.createElement("canvas");c.className="snow";c.setAttribute("aria-hidden","true");document.body.prepend(c);
  SNOW.cv=c;SNOW.ctx=c.getContext("2d");snowSprites();fxSize();window.addEventListener("resize",fxSize);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{snowSprites();SNOW.cs=null;});}
function fxSize(){const c=SNOW.cv;if(!c)return;const dpr=Math.min(window.devicePixelRatio||1,1.5);SNOW.w=innerWidth;SNOW.h=innerHeight;
  c.width=Math.round(SNOW.w*dpr);c.height=Math.round(SNOW.h*dpr);SNOW.ctx.setTransform(dpr,0,0,dpr,0,0);fxInit();}
function fxInit(){const A=SNOW.w*SNOW.h,m=SNOW.mode,o=SNOW.opt||{},lvl=o.lvl||2;
  const fill=(key,want,mk)=>{SNOW[key]=SNOW[key]||[];while(SNOW[key].length<want)SNOW[key].push(mk(true));SNOW[key].length=want;};
  // tuyết: đầy đủ, hoặc rắc nhẹ khi trời lạnh
  fill("fl",m==="snow"?Math.round(Math.min(280,Math.max(70,A/5500))):o.cold?Math.round(Math.min(70,Math.max(18,A/22000))):0,newFlake);
  // mưa phùn, mưa, dông
  SNOW.rc={drz:m==="drizzle",lenK:m==="drizzle"?.45:m==="storm"?1.35:[0,.8,1,1.25][lvl],spK:m==="drizzle"?.42:m==="storm"?1.3:[0,.85,1,1.2][lvl],
    wind:-Math.max(.6,Math.min(6,(o.wind||12)/6))*(m==="drizzle"?.4:1)};
  const rk=m==="drizzle"?1.5:m==="storm"?1.8:m==="rain"?[0,.6,1,1.5][lvl]:0;
  fill("drops",rk?Math.round(Math.min(330,Math.max(40,A/6500*rk))):0,newDrop);SNOW.rip=SNOW.rip||[];if(!rk)SNOW.rip.length=0;
  fill("motes",(m==="sun"||m==="partly")?Math.round(Math.min(70,Math.max(26,A/22000))*(m==="partly"?.5:1)):0,newMote);
  fill("clouds",m==="cloud"?8:m==="partly"?4:m==="storm"?10:0,newCloud);
  fill("fogs",m==="fog"?7:0,newFog);
  fill("stars",m==="night"?Math.round(Math.min(160,Math.max(40,A/9000))):0,newStar);}
/* ảnh vẽ sẵn: mây, sương, sao (vẽ lại khi đổi giao diện sáng/tối) */
function cloudSprite(col,a,seed){const c=document.createElement("canvas");c.width=360;c.height=170;const g=c.getContext("2d");
  for(const [x,y,r] of [[80,110,55],[140,85,72],[210,80,66],[268,108,52],[170,118,60],[115,122,46],[235,125,48]]){
    const rr=r*(.85+((seed*37+x)%30)/100);const gr=g.createRadialGradient(x,y,0,x,y,rr);
    gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(.55,`rgba(${col},${a*.55})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-rr,y-rr,rr*2,rr*2);}
  return c;}
function fxSprites(){if(SNOW.cs&&SNOW.cs.dark===SNOW.dark)return SNOW.cs;const d=SNOW.dark;
  const fog=document.createElement("canvas");fog.width=600;fog.height=200;{const g=fog.getContext("2d");g.translate(300,100);g.scale(3,1);const gr=g.createRadialGradient(0,0,0,0,0,100);
    const col=d?"185,195,215":"200,210,226";gr.addColorStop(0,`rgba(${col},${d?.18:.55})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(-100,-100,200,200);}
  const star=document.createElement("canvas");star.width=star.height=32;{const g=star.getContext("2d");const gr=g.createRadialGradient(16,16,0,16,16,16);
    const col=d?"255,255,255":"95,130,215";gr.addColorStop(0,`rgba(${col},1)`);gr.addColorStop(.25,`rgba(${col},.6)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(0,0,32,32);}
  SNOW.cs={dark:d,fog,star,cloud:[0,1,2].map(i=>cloudSprite(d?"215,226,245":"140,162,195",d?.2:.42,i)),storm:[0,1,2].map(i=>cloudSprite(d?"105,115,135":"85,95,115",d?.3:.28,i))};
  return SNOW.cs;}
/* mưa */
function newDrop(anyY){const rc=SNOW.rc||{lenK:1,spK:1};return {x:Math.random()*(SNOW.w+300),y:anyY?Math.random()*SNOW.h:-30-Math.random()*200,
  len:(12+Math.random()*18)*rc.lenK,vy:(9+Math.random()*7)*rc.spK,a:(SNOW.dark?.22:.34)+Math.random()*.35,w:(rc.drz?.7:1)+Math.random()*.8};}
function rainTick(g){const col=SNOW.dark?"185,212,255":"60,120,195",rc=SNOW.rc,wind=rc.wind;g.lineCap="round";
  for(const d of SNOW.drops){d.y+=d.vy;d.x+=wind;
    g.strokeStyle=`rgba(${col},${d.a})`;g.lineWidth=d.w;g.beginPath();g.moveTo(d.x,d.y);g.lineTo(d.x-wind*d.len/d.vy*1.6,d.y-d.len);g.stroke();
    if(d.y>SNOW.h-4){if(Math.random()<(rc.drz?.06:.35)&&SNOW.rip.length<40)SNOW.rip.push({x:d.x,y:SNOW.h-3-Math.random()*10,r:1,a:.45});Object.assign(d,newDrop(false));}
    if(d.x<-40)d.x+=SNOW.w+300;}
  for(let i=SNOW.rip.length-1;i>=0;i--){const r=SNOW.rip[i];r.r+=.55;r.a-=.012;if(r.a<=0){SNOW.rip.splice(i,1);continue;}
    g.strokeStyle=`rgba(${col},${r.a})`;g.lineWidth=1;g.beginPath();g.ellipse(r.x,r.y,r.r*1.8,r.r*.45,0,0,6.2832);g.stroke();}}
/* nắng: hạt bụi nắng (quầng và tia nắng do CSS vẽ) */
function newMote(){return {x:Math.random()*SNOW.w,y:Math.random()*SNOW.h,r:1+Math.random()*2.6,vx:(Math.random()-.5)*.25,vy:-.08-Math.random()*.25,ph:Math.random()*6.28,sp:.01+Math.random()*.02};}
function sunTick(g){const W=SNOW.w,H=SNOW.h;
  if(!SNOW.mote){const mc=document.createElement("canvas");mc.width=mc.height=48;const mg=mc.getContext("2d");const mr=mg.createRadialGradient(24,24,0,24,24,24);
    mr.addColorStop(0,"rgba(255,240,190,1)");mr.addColorStop(.3,"rgba(255,205,110,.7)");mr.addColorStop(1,"rgba(255,190,80,0)");mg.fillStyle=mr;mg.fillRect(0,0,48,48);SNOW.mote=mc;}
  for(const m of SNOW.motes){m.x+=m.vx+Math.sin(m.ph)*.15;m.y+=m.vy;m.ph+=m.sp;if(m.y<-10||m.x<-10||m.x>W+10){Object.assign(m,newMote());m.y=H+5;}
    g.globalAlpha=Math.max(0,.35+.35*Math.sin(m.ph*2));const d=m.r*5;g.drawImage(SNOW.mote,m.x-d/2,m.y-d/2,d,d);}
  g.globalAlpha=1;}
/* mây */
function newCloud(any){const s=.8+Math.random()*1.6;return {x:any?Math.random()*SNOW.w-200:-380*s,y:Math.random()*SNOW.h*(SNOW.mode==="storm"?.3:.55)-60,s,v:(.08+Math.random()*.22)*(SNOW.mode==="storm"?2.2:1),i:Math.floor(Math.random()*3)};}
function cloudTick(g){const C=fxSprites(),arr=SNOW.mode==="storm"?C.storm:C.cloud;
  for(const c of SNOW.clouds){c.x+=c.v;if(c.x>SNOW.w+20)Object.assign(c,newCloud(false));g.drawImage(arr[c.i],c.x,c.y,360*c.s,170*c.s);}}
/* sương mù */
function newFog(any){const s=1+Math.random()*1.5;return {x:any?Math.random()*SNOW.w-300:-600*s,y:Math.random()*SNOW.h-60,s,v:.1+Math.random()*.25,a:.6+Math.random()*.4};}
function fogTick(g){const C=fxSprites();for(const f of SNOW.fogs){f.x+=f.v;if(f.x>SNOW.w+50)Object.assign(f,newFog(false));g.globalAlpha=f.a;g.drawImage(C.fog,f.x,f.y,600*f.s,200*f.s);}g.globalAlpha=1;}
/* đêm sao */
function newStar(){return {x:Math.random()*SNOW.w,y:Math.random()*SNOW.h,r:.8+Math.random()*1.8,ph:Math.random()*6.28,sp:.01+Math.random()*.03};}
function nightTick(g){const C=fxSprites();
  for(const s of SNOW.stars){s.ph+=s.sp;g.globalAlpha=Math.max(.08,.55+.45*Math.sin(s.ph));const d=s.r*6;g.drawImage(C.star,s.x-d/2,s.y-d/2,d,d);}
  g.globalAlpha=1;const sh=SNOW.shoot;
  if(!sh){if(Math.random()<.0025)SNOW.shoot={x:Math.random()*SNOW.w*.7,y:Math.random()*SNOW.h*.35,t:0};}
  else{sh.t++;const L=120,px=sh.x+sh.t*7,py=sh.y+sh.t*3,a=Math.max(0,1-sh.t/45),col=SNOW.dark?"255,255,255":"90,120,200";
    const gr=g.createLinearGradient(px,py,px-L,py-L*.43);gr.addColorStop(0,`rgba(${col},${.8*a})`);gr.addColorStop(1,`rgba(${col},0)`);
    g.strokeStyle=gr;g.lineWidth=1.6;g.beginPath();g.moveTo(px,py);g.lineTo(px-L,py-L*.43);g.stroke();if(sh.t>45)SNOW.shoot=null;}}
function flakesTick(g){for(const f of SNOW.fl){f.y+=f.vy;f.ph+=.01;f.x+=Math.sin(f.ph)*f.amp*.35+.08;if(f.rot!=null)f.rot+=f.vr;
  if(f.y>SNOW.h+24||f.x<-30||f.x>SNOW.w+30)Object.assign(f,newFlake(false));drawFlake(g,f);}g.globalAlpha=1;}
function snowTick(){const g=SNOW.ctx,m=SNOW.mode;g.clearRect(0,0,SNOW.w,SNOW.h);
  if(m==="fog")fogTick(g);if(m==="night")nightTick(g);if(m==="cloud"||m==="partly"||m==="storm")cloudTick(g);
  if(m==="rain"||m==="storm"||m==="drizzle")rainTick(g);if(m==="sun"||m==="partly")sunTick(g);
  if(SNOW.fl.length)flakesTick(g);
  SNOW.raf=requestAnimationFrame(snowTick);}
function fxApply(mode,opt){SNOW.mode=mode;SNOW.opt=opt||{};const on=mode!=="off";if(on){fxCanvas();fxInit();}
  let sun=document.querySelector(".fx-sun");if((mode==="sun"||mode==="partly")&&!sun){sun=h("div",{class:"fx-sun","aria-hidden":"true"},h("div",{class:"fx-rays"}));document.body.prepend(sun);}
  if(sun){sun.classList.toggle("on",mode==="sun"||mode==="partly");sun.classList.toggle("soft",mode==="partly");}
  let dim=document.querySelector(".fx-dim");if(mode==="storm"&&!dim){dim=h("div",{class:"fx-dim","aria-hidden":"true"});document.body.prepend(dim);}
  if(dim)dim.classList.toggle("on",mode==="storm");
  if(SNOW.cv)SNOW.cv.style.display=on?"block":"none";cancelAnimationFrame(SNOW.raf);if(on)SNOW.raf=requestAnimationFrame(snowTick);
  document.querySelectorAll(".snow-tg").forEach(b=>{b.textContent=FX_ICON[mode]||"❄";b.dataset.mode=mode;b.setAttribute("aria-pressed",String(on));
    b.title="Hiệu ứng: "+(FXP==="auto"?"Tự động ("+(FX_NAME[mode]||"")+(SNOW.opt.cold?", thêm tuyết nhẹ vì trời lạnh":"")+")":FX_NAME[FXP]);});}
function applyAuto(){const w=S.wx;if(!w||!w.fx){fxApply("snow");return;}fxApply(w.fx,{lvl:w.lvl,wind:w.wind,cold:w.cold});}
function setFx(pref,save){FXP=pref;if(save)lsSet("kpi:fx",pref);if(pref==="auto"){applyAuto();loadWeather();}else fxApply(pref,{lvl:2,wind:12});}
/* thời tiết thật (Open-Meteo, mã WMO) → hiệu ứng */
const KV_GEO={"Hà Nội":[21.03,105.85],"Nam Định":[20.42,106.17],"Đà Nẵng":[16.05,108.22],"Sài Gòn":[10.78,106.70]};
function wxDesc(c){return c===0?"trời quang":c===1?"ít mây":c===2?"có mây":c===3?"nhiều mây":c===45||c===48?"sương mù":c>=51&&c<=55?"mưa phùn":c===56||c===57?"mưa phùn lạnh":
  c===61?"mưa nhẹ":c===63?"mưa vừa":c===65?"mưa to":c===66||c===67?"mưa lạnh":c>=71&&c<=77?"có tuyết":c===80?"mưa rào nhẹ":c===81?"mưa rào":c===82?"mưa rào rất to":
  c===85||c===86?"mưa tuyết":c===95?"có dông":c===96||c===99?"dông kèm mưa đá":"không rõ";}
function wxToFx(code,day,temp){let fx="cloud",lvl=2;
  if(code===0)fx=day?"sun":"night";else if(code===1||code===2)fx=day?"partly":"night";else if(code===3)fx="cloud";else if(code===45||code===48)fx="fog";
  else if(code>=51&&code<=57)fx="drizzle";
  else if((code>=61&&code<=67)||(code>=80&&code<=82)){fx="rain";lvl=[61,66,80].includes(code)?1:[63,81].includes(code)?2:3;}
  else if((code>=71&&code<=77)||code===85||code===86)fx="snow";else if(code>=95)fx="storm";
  return {fx,lvl,cold:temp!=null&&temp<15&&fx!=="snow"};}
async function loadWeather(){
  const kv=(S.nv&&myMa()&&(nvByMa(myMa())||{}).kv)||"Hà Nội";
  try{const c=JSON.parse(lsGet("kpi:wx2")||"null");if(c&&c.kv===kv&&Date.now()-c.at<29*60e3){S.wx=c;wxChip();if(FXP==="auto")applyAuto();return;}}catch(e){}
  if(S._wxBusy)return;S._wxBusy=true;const [la,lo]=KV_GEO[kv]||KV_GEO["Hà Nội"];
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=weather_code,temperature_2m,is_day,wind_speed_10m&timezone=Asia%2FHo_Chi_Minh`,{cache:"no-store"});
    const j=await r.json();const cur=j.current||{};const code=+cur.weather_code,day=+cur.is_day===1,temp=cur.temperature_2m;
    S.wx={kv,code,temp,day,wind:+cur.wind_speed_10m||0,desc:wxDesc(code),at:Date.now(),...wxToFx(code,day,temp)};lsSet("kpi:wx2",JSON.stringify(S.wx));}
  catch(e){const hr=new Date().getHours(),day=hr>=6&&hr<18;S.wx={kv,day,fx:day?"partly":"night",lvl:2,wind:10,cold:false,desc:"chưa lấy được thời tiết, đoán theo giờ",at:Date.now()-25*60e3};}
  finally{S._wxBusy=false;}
  wxChip();if(FXP==="auto")applyAuto();}
function wxIcon(w){if(!w||w.code==null||isNaN(w.code))return "🌡️";const c=w.code;return c===0?(w.day?"☀️":"🌙"):c<=2?(w.day?"🌤️":"☁️"):c===3?"☁️":c===45||c===48?"🌫️":
  c>=95?"⛈️":((c>=71&&c<=77)||c===85||c===86)?"🌨️":c>=51&&c<=57?"🌦️":"🌧️";}
function wxChip(){const btn=document.querySelector(".snow-tg");if(!btn||!S.wx)return;let el=document.querySelector(".wx-chip");
  if(!el){el=h("span",{class:"wx-chip",role:"status","aria-label":"Thời tiết hiện tại"});btn.before(el);}
  const t=new Date(S.wx.at||Date.now());
  el.replaceChildren(h("span",{class:"wx-ic"},wxIcon(S.wx)),h("span",{class:"wx-city"},S.wx.kv),S.wx.temp!=null?h("strong",{},Math.round(S.wx.temp)+"°C"):h("span",{class:"wx-city"},"–"));
  el.title=`${S.wx.kv}: ${S.wx.desc||""}${S.wx.wind?`, gió ${Math.round(S.wx.wind)} km/h`:""}. Cập nhật lúc ${pad(t.getHours())}:${pad(t.getMinutes())}, tự kiểm tra mỗi 30 phút.`;}
/* menu chọn hiệu ứng */
function fxMenu(btn){const old=document.querySelector(".fx-menu");if(old){old.remove();return;}
  const close=()=>{m.remove();document.removeEventListener("mousedown",out,true);document.removeEventListener("keydown",key,true);};
  const out=e=>{if(!m.contains(e.target)&&e.target!==btn&&!(e.target.closest&&e.target.closest(".wx-chip")))close();};const key=e=>{if(e.key==="Escape")close();};
  const wx=S.wx;const sub=wx&&wx.desc?`${wx.kv}${wx.temp!=null?": "+Math.round(wx.temp)+"°C":""}, ${wx.desc} → ${FX_NAME[wx.fx]||""}${wx.cold?" + tuyết nhẹ":""}`:"Đang lấy thời tiết…";
  const opt=([k,ic,lab])=>h("button",{type:"button",class:"fx-opt"+(FXP===k?" on":"")+(k==="auto"?" wide":""),role:"menuitemradio","aria-checked":String(FXP===k),
      onclick:()=>{setFx(k,true);close();toast(k==="off"?"Đã tắt hiệu ứng.":"Hiệu ứng: "+FX_NAME[k]+(k==="auto"&&S.wx?` (${FX_NAME[S.wx.fx]})`:""));}},
    h("span",{class:"fx-ic"},ic),h("span",{class:"fx-l"},h("strong",{},lab),k==="auto"?h("span",{},sub):null),FXP===k?h("span",{class:"fx-ck"},"✓"):null);
  const m=h("div",{class:"fx-menu",role:"menu","aria-label":"Chọn hiệu ứng"},h("div",{class:"fx-h"},"Hiệu ứng nền"),h("div",{class:"fx-grid"},FX_LIST.map(opt)));
  document.body.append(m);const r=btn.getBoundingClientRect();m.style.top=(r.bottom+8)+"px";m.style.left=Math.max(8,Math.min(innerWidth-m.offsetWidth-8,r.right-m.offsetWidth))+"px";
  setTimeout(()=>{document.addEventListener("mousedown",out,true);document.addEventListener("keydown",key,true);},0);
  if(FXP==="auto"&&!wx)loadWeather().then(()=>{const s=m.querySelector(".fx-opt.wide .fx-l span");if(s&&S.wx)s.textContent=`${S.wx.kv}${S.wx.temp!=null?": "+Math.round(S.wx.temp)+"°C":""}, ${S.wx.desc} → ${FX_NAME[S.wx.fx]||""}${S.wx.cold?" + tuyết nhẹ":""}`;});}

async function init(){
  const v=(location.hash||"").slice(1);if(VIEWS.some(x=>x[0]===v))S.view=v;
  document.getElementById("cta").addEventListener("click",()=>{S.month=thisMonth();S.ent=null;S.nhapMode="tay";go("nhap");});
  
  FXP="off";   // đã bỏ hiệu ứng nền, chỉ giữ ô nhiệt độ
  loadWeather();setInterval(()=>loadWeather(),30*60e3);
  setInterval(()=>{if(S.authMode&&S.me&&!S.gate)bellCompute().catch(()=>{});},5*60e3);
  setInterval(()=>{const el=document.getElementById("greet");if(!el)return;const g=greetInfo();
    if(!el.classList.contains("g-"+g.p)||el.querySelector(".g-txt span").textContent!==g.msg){const n=greetEl();if(n)el.replaceWith(n);else el.remove();}},60000);
  render();
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{if(S.view!=="nhap"&&S.view!=="danhmuc")render();});
  S.lsOK=storageOK();
  window.addEventListener("beforeunload",e=>{if(dmDirty()||(S.ent&&S.ent.dirty&&!S.ent.saving)){e.preventDefault();e.returnValue="";}});
  try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith("kpi:draft2:"))localStorage.removeItem(k);}}catch(e){}
  if(USE_SB){S.mode="remote";loadSess();const r=handleAuthRedirect();if(r==="recovery"||r==="error"){render();return;}
    await enterApp();if(S.welcome&&!S.gate){toast(S.welcome);S.welcome=null;}
    if(FXP==="auto"&&S.wx&&myMa()&&(nvByMa(myMa())||{}).kv&&(nvByMa(myMa())||{}).kv!==S.wx.kv){lsDel("kpi:wx");loadWeather();}return;}
  S.status="local";render();
}
init();
})();
