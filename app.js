{
'use strict';
const T=window.TRIP,{PEOPLE,DAYS}=T;
/* ============ 小工具 ============ */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=encodeURIComponent;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const n0=v=>Math.round(+v||0).toLocaleString('zh-TW');
const LSK='hkd27v2:';
const load=k=>{try{return JSON.parse(localStorage.getItem(LSK+k))}catch(e){return null}};
const save=(k,v)=>{try{localStorage.setItem(LSK+k,JSON.stringify(v))}catch(e){toast('手機儲存空間不足，請先匯出備份')}};
const jstDate=(d=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo'}).format(d);
const jstHM=(d=new Date())=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hour12:false}).format(d);
const md=d=>{const p=String(d||'').split('-');return p.length===3?(+p[1])+'/'+(+p[2]):d};
const WD='日一二三四五六';
const wd=d=>{const[y,m,dd]=d.split('-').map(Number);return WD[new Date(y,m-1,dd).getDay()]};
const safeUrl=u=>/^https:\/\//.test(u||'')?u:'';
const gmap=q=>'https://www.google.com/maps/search/?api=1&query='+enc(q);
const gdir=(q,from)=>'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+enc(q)+(from?'&origin='+enc(from):'');
const amap=q=>'https://maps.apple.com/?daddr='+enc(q);
const pname=id=>(PEOPLE.find(p=>p.id===id)||{}).n||'—';
const hm2m=s=>{const m=/^(\d{1,2}):(\d{2})/.exec(s||'');return m?+m[1]*60+ +m[2]:null};
function toast(t){const e=$('#toast');e.innerHTML=esc(t).replace('⚠','<span class="wig">⚠</span>');e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),2800)}
const ic=p=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
 today:ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'),
 plan:ic('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h4M7 17h7"/>'),
 tix:ic('<path d="M3 8a2 2 0 0 0 0 4 2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>'),
 money:ic('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3M8 3l4 3 4-3"/>'),
 tools:ic('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>'),
 nav:ic('<path d="M3 11l18-8-8 18-2-8z"/>'),
 cam:ic('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
 yen:ic('<path d="M6 4l6 8 6-8M12 12v8M8 13h8M8 17h8"/>'),
 talk:ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>'),
 snow:ic('<path d="M12 2v20M4 6l16 12M20 6L4 18"/>'),
 road:ic('<path d="M8 3L4 21M16 3l4 18M12 5v3M12 11v3M12 17v3"/>'),
 sos:ic('<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/>'),
 bed:ic('<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>'),
 list:ic('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),
 cal:ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 14v3h2"/>'),
 car:ic('<path d="M5 17h14M6 17l1-6h10l1 6M4 17v3M20 17v3"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/>'),
 bag:ic('<path d="M5 8h14l-1 13H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),
 tax:ic('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>'),
 save:ic('<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7M8 21v-7h8v7"/>'),
 user:ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
 hist:ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
 app:ic('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>')};

/* ============ 設定：個人專屬連結 ============ */
(()=>{const u=new URL(location.href);const k=u.searchParams.get('k'),a=u.searchParams.get('api');
 if(k){if(k!==load('k')){localStorage.removeItem(LSK+'me');localStorage.removeItem(LSK+'meName')}save('k',k)} if(a&&/^https:\/\/script\.google\.com\//.test(a)){save('api',a)}
 // 不再從網址移除：主畫面圖示（尤其 iPhone）要靠網址帶著鑰匙；網址缺的話從手機補回去
 const sk=load('k'),sa=load('api');let ch=false;if(!k&&sk){u.searchParams.set('k',sk);ch=true}
 if(ch)history.replaceState(null,'',u.pathname+u.search+u.hash)})();
let TOKEN=load('k')||'',API=load('api')||T.API||'',ME=load('me')||'',MENAME=load('meName')||'';

/* ============ 資料：共享（Google 試算表）與私有（只在這支手機） ============ */
const SHC=['stops','hotels','tix','fund','days','shop'];
const PVC=['exp','chk','ptix','tax','set'];
const SH={},PV={};
SHC.forEach(c=>SH[c]=load('sh:'+c)||{});PVC.forEach(c=>PV[c]=load('pv:'+c)||{});
let Q=load('q')||[],since=load('since')||0,syncing=false,lastOk=load('lastOk')||0,netErr=false,readOnly=false;
let rate=+load('rate')||0.21;
function putSh(c,id,data){
  data={...data,u:Date.now(),by:ME||'?'};const base=SH[c][id]&&SH[c][id].su||0;
  SH[c][id]=data;save('sh:'+c,SH[c]);
  Q=Q.filter(x=>!(x.col===c&&x.id===id));Q.push({col:c,id,data,base});save('q',Q);
  rerender();push();
}
function putPv(c,id,data){PV[c][id]={...data,u:Date.now()};save('pv:'+c,PV[c]);rerender()}
function delPv(c,id){delete PV[c][id];save('pv:'+c,PV[c]);rerender()}
async function api(params,body){
  if(!API||!TOKEN)throw new Error('no_api');
  const r=body?await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...body,k:TOKEN}),redirect:'follow'})
             :await fetch(API+'?'+new URLSearchParams({...params,k:TOKEN}),{redirect:'follow'});
  const j=await r.json();if(!j.ok){const e=new Error(j.err||'fail');e.code=j.err;throw e}return j;
}
async function push(){
  if(!API||!TOKEN||syncing||!Q.length||!navigator.onLine)return status();
  syncing=true;status();
  try{const batch=Q.slice(0,40);const j=await api(null,{a:'put',items:batch});
    for(const r of j.res){const x=batch.find(b=>b.id===r.id&&b.col===r.col);if(!x)continue;
      if(r.ok){Q=Q.filter(q=>q!==x);if(SH[x.col][x.id])SH[x.col][x.id].su=r.u;if(r.conflict)toast('有旅伴剛改過同一筆，已存成你的版本；需要的話到「修改紀錄」復原')}
      else{Q=Q.filter(q=>q!==x);toast('有一筆資料太大，沒有上傳')}}
    save('q',Q);SHC.forEach(c=>save('sh:'+c,SH[c]));netErr=false;lastOk=Date.now();save('lastOk',lastOk);
  }catch(e){netErr=true;if(e.code==='bad_token'){readOnly=true;toast('連結已失效，請跟'+pname('hq')+'要新的專屬連結')}}
  finally{syncing=false;status();if(Q.length&&!netErr)setTimeout(push,300)}
}
async function pull(){
  if(!API||!TOKEN||!navigator.onLine)return status();
  try{const j=await api({a:'pull',since});let ch=0;
    for(const r of j.rows){if(!SH[r.col])continue;if(Q.some(q=>q.col===r.col&&q.id===r.id))continue;SH[r.col][r.id]={...r.data,su:r.u,by:r.by};ch++;if(r.u>since)since=r.u}
    if(ch){SHC.forEach(c=>save('sh:'+c,SH[c]));save('since',since);if(!sheetOpen())rerender()}
    netErr=false;lastOk=Date.now();save('lastOk',lastOk);
    // 每次開啟都向後端確認身分（換了專屬連結時名字會跟著換）
    if(!ME||!pull.meOk){const m=await api({a:'me'});pull.meOk=1;if(m.me!==ME||m.name!==MENAME){ME=m.me;MENAME=m.name;save('me',ME);save('meName',MENAME);rerender()}}
  }catch(e){netErr=true;if(e.code==='bad_token'){readOnly=true}}
  status();
}
function status(){
  const dot=$('#dot'),t=$('#syncT');
  if(!API||!TOKEN){dot.className='dot';t.textContent='單機';return}
  if(readOnly){dot.className='dot off';t.textContent='連結失效';return}
  if(!navigator.onLine||netErr){dot.className='dot off';t.textContent=Q.length?`離線・${Q.length} 筆待上傳`:'離線・用手機資料';return}
  if(syncing||Q.length){dot.className='dot spin';t.textContent=`同步中 ${Q.length||''}`;return}
  dot.className='dot on';t.textContent=(MENAME||'已同步')+'・已同步';
}
let poll=0;function startPoll(){clearInterval(poll);poll=setInterval(()=>{if(document.visibilityState==='visible'){pull();push()}},45000)}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){pull();push()}});
addEventListener('online',()=>{netErr=false;push();pull()});addEventListener('offline',status);

/* ============ 檔案：本機 IndexedDB（離線）＋共用檔案上傳到 Google 雲端硬碟 ============ */
const idb=(()=>{let p;const open=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('hkd27v2',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
 const tx=async(m,fn)=>{const d=await open();return new Promise((res,rej)=>{const t=d.transaction('f',m);const q=fn(t.objectStore('f'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)})};
 return{get:k=>tx('readonly',s=>s.get(k)).catch(()=>null),set:(k,v)=>tx('readwrite',s=>s.put(v,k)).catch(()=>null),del:k=>tx('readwrite',s=>s.delete(k)).catch(()=>null),all:()=>tx('readonly',s=>s.getAll()).catch(()=>[]),keys:()=>tx('readonly',s=>s.getAllKeys()).catch(()=>[])}})();
async function shrink(file,max=1600,q=.78){
  if(!/^image\/(jpeg|png|webp)/.test(file.type))return file;
  try{const b=await createImageBitmap(file);const s=Math.min(1,max/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
   return await new Promise(r=>c.toBlob(x=>r(x||file),'image/jpeg',q))}catch(e){return file}
}
const toDataURL=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>r('');f.readAsDataURL(b)});
async function storeFile(file,shared){
  const blob=await shrink(file);const k=uid();await idb.set(k,blob);
  const rec={k,n:(file.name||'file').slice(0,60),t:blob.type||file.type};
  if(shared&&API&&TOKEN){try{const du=await toDataURL(blob);const j=await api(null,{a:'upload',name:rec.n,mime:rec.t,b64:du.split(',')[1]});rec.d=j.id}catch(e){rec.pending=1}}
  return rec;
}
async function fileBlob(r){
  let b=await idb.get(r.k);if(b)return b;
  if(r.d&&API&&TOKEN){try{const j=await api({a:'file',id:r.d});const bin=atob(j.b64),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);b=new Blob([u8],{type:j.mime});await idb.set(r.k,b);return b}catch(e){}}
  return null;
}
const OURL={},FREG={};
async function fileURL(r){if(OURL[r.k])return OURL[r.k];const b=await fileBlob(r);if(!b)return'';return OURL[r.k]=URL.createObjectURL(b)}
function fileThumb(r){FREG[r.k]=r;return /^image\//.test(r.t)?`<button type="button" class="thumb" data-open="${esc(r.k)}"><img data-k="${esc(r.k)}" alt="${esc(r.n)}"></button>`:`<button type="button" class="thumb" data-open="${esc(r.k)}">PDF</button>`}
async function hydrate(){for(const im of document.querySelectorAll('img[data-k]:not([src])')){const r=FREG[im.dataset.k];if(r){const u=await fileURL(r);if(u)im.src=u}}}
function exif(buf){try{const v=new DataView(buf);if(v.getUint16(0)!==0xFFD8)return{};let o=2;
 while(o<v.byteLength-10){const m=v.getUint16(o),len=v.getUint16(o+2);if(m===0xFFE1&&v.getUint32(o+4)===0x45786966)return tiff(v,o+10);if((m&0xFF00)!==0xFF00)break;o+=2+len}}catch(e){}return{}}
function tiff(v,t){const le=v.getUint16(t)===0x4949,g16=p=>v.getUint16(p,le),g32=p=>v.getUint32(p,le);
 const ifd=p=>{const n=g16(p),r={};for(let i=0;i<n;i++){const e=p+2+i*12;r[g16(e)]={cnt:g32(e+4),val:e+8}}return r};
 const str=en=>{const off=en.cnt>4?t+g32(en.val):en.val;let s='';for(let i=0;i<en.cnt-1;i++)s+=String.fromCharCode(v.getUint8(off+i));return s};
 const rat=en=>{const off=t+g32(en.val),a=[];for(let i=0;i<en.cnt;i++)a.push(g32(off+i*8)/(g32(off+i*8+4)||1));return a};
 const out={},i0=ifd(t+g32(t+4));
 if(i0[0x8769]){const ex=ifd(t+g32(i0[0x8769].val));if(ex[0x9003])out.dt=str(ex[0x9003])}
 if(!out.dt&&i0[0x0132])out.dt=str(i0[0x0132]);
 if(i0[0x8825]){const gp=ifd(t+g32(i0[0x8825].val));if(gp[2]&&gp[4]){const d=a=>a[0]+a[1]/60+a[2]/3600;let la=d(rat(gp[2])),lo=d(rat(gp[4]));if(gp[1]&&str(gp[1])==='S')la=-la;if(gp[3]&&str(gp[3])==='W')lo=-lo;if(la||lo)out.gps=[+la.toFixed(5),+lo.toFixed(5)]}}
 return out}
const geo=()=>new Promise(r=>{if(!navigator.geolocation)return r(null);navigator.geolocation.getCurrentPosition(p=>r([+p.coords.latitude.toFixed(5),+p.coords.longitude.toFixed(5)]),()=>r(null),{timeout:8000,maximumAge:120000})});

/* ============ 合併資料 ============ */
function merged(base,col){const m={};base.forEach(b=>m[b.id]={...b});for(const[id,r]of Object.entries(SH[col])){if(r._reset)continue;m[id]={...(m[id]||{}),...r,id}}return Object.values(m).filter(r=>!r.del)}
const stops=()=>merged(T.STOPS,'stops');
const dayDoc=i=>{const d=SH.days['d'+i];return d&&!d._reset?d:{}};
const dayPlan=i=>dayDoc(i).plan||'A';
const dayStopsAll=i=>stops().filter(s=>+s.day===i).sort((a,b)=>(a.o??0)-(b.o??0));
const dayStops=i=>{const p=dayPlan(i);return dayStopsAll(i).filter(s=>p==='A'?(s.plan||'A')==='A':((s.plan||'A')==='B'||s.lock))};
const hotels=()=>{const m={};Object.values(T.HOTELS).forEach(h=>m[h.id]={...h});for(const[id,r]of Object.entries(SH.hotels)){if(r._reset)continue;m[id]={...(m[id]||{}),...r,id}}return m};
const hotelOf=i=>{const d=dayDoc(i);const id=d.hotel!==undefined?d.hotel:DAYS[i].hotel;const h=hotels()[id];return h&&!h.del?h:null};
const tickets=()=>merged(T.TIX,'tix');
const shopItems=()=>merged(T.SHOP,'shop');
const fund=()=>Object.entries(SH.fund).map(([id,r])=>({...r,id})).filter(r=>!r.del).sort((a,b)=>(a.d+a.t).localeCompare(b.d+b.t));
const exps=()=>Object.entries(PV.exp).map(([id,r])=>({...r,id})).sort((a,b)=>(a.d+a.t).localeCompare(b.d+b.t));
const twd=e=>e.cur==='TWD'?+e.amt:+e.amt*(+e.rate||rate);
const jpy=e=>e.cur==='JPY'?+e.amt:+e.amt/(+e.rate||rate);
const chkList=()=>{const m={};T.CHK.forEach((n,i)=>m['c'+i]={n,o:i});for(const[id,r]of Object.entries(PV.chk))m[id]={...(m[id]||{}),...r};return Object.entries(m).map(([id,r])=>({...r,id})).filter(r=>!r.del).sort((a,b)=>(a.o??99)-(b.o??99))};
const safeItems=i=>{const d=dayDoc(i);return Array.isArray(d.safeItems)?d.safeItems:T.SAFE.map((t,k)=>({id:'s'+k,t}))};
const putSafe=(i,items)=>putSh('days','d'+i,{...dayDoc(i),safeItems:items});
function curDayIdx(){return DAYS.findIndex(d=>d.d===jstDate())}

/* ============ 狀態與路由 ============ */
let view='today',sel=Math.max(0,curDayIdx()),moneyTab='me',tixFilter='全部',calc={s:'',dir:'j',open:load('calcOpen')??false};
const TABS=[['today','今天'],['plan','行程表'],['tix','票券'],['money','記帳'],['tools','工具']];
const tabsNow=()=>TABS.filter(([k])=>!simple()||['today','plan','tools'].includes(k));
let prevView='today',prevY=0;const yOf={};
function route(){const h=location.hash.slice(1);const nv=TABS.some(t=>t[0]===h)?h:'today';if(nv!==view){yOf[view]=scrollY;prevView=route.back?'today':view}view=nv;render();scrollTo(0,route.back?(yOf[view]||0):0);route.back=false}
addEventListener('hashchange',route);
let popId=null;const popIt=id=>{popId=id;clearTimeout(popIt.h);popIt.h=setTimeout(()=>popId=null,900)};
/* ============ 吉祥物「小雪」（原創雪狐） ============ */
const yuki=(sz=64,mood='')=>`<svg class="yuki ${mood}" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true">
 <path class="y-tail" d="M70 78c14 2 24-8 22-22-1-8-8-12-12-8 5 8-2 18-12 20z" fill="#fff" stroke="#9cc0ee" stroke-width="2.5"/>
 <ellipse cx="50" cy="80" rx="22" ry="16" fill="#fff" stroke="#9cc0ee" stroke-width="2.5"/>
 <path d="M30 34 24 8 44 26M70 34 76 8 56 26" fill="#fff" stroke="#9cc0ee" stroke-width="2.5" stroke-linejoin="round"/>
 <path d="M30 26 27 14 37 24M70 26 73 14 63 24" fill="#ffc7d6"/>
 <path d="M24 44Q25 22 50 22T76 44L86 56Q70 70 50 70T14 56Z" fill="#fff" stroke="#9cc0ee" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 50q-9 2-12 10 12 6 24 0-3-8-12-10z" fill="#f4f8ff"/>
 <g class="y-eye">${mood==='happy'?'<path d="M36 44q4-5 8 0M56 44q4-5 8 0" fill="none" stroke="#28344a" stroke-width="3" stroke-linecap="round"/>':'<circle cx="40" cy="44" r="3.6" fill="#28344a"/><circle cx="60" cy="44" r="3.6" fill="#28344a"/>'}</g>
 <ellipse cx="33" cy="53" rx="5" ry="3" fill="#ffc7d6" opacity=".8"/><ellipse cx="67" cy="53" rx="5" ry="3" fill="#ffc7d6" opacity=".8"/>
 <path d="M47 52h6l-3 3z" fill="#28344a"/><path d="M46 58q4 3 8 0" fill="none" stroke="#28344a" stroke-width="2" stroke-linecap="round"/>
 <path d="M28 64q22 10 44 0v7q-22 9-44 0z" fill="#2f7be0"/><path d="M60 68l6 16-9-2z" fill="#1b56a8"/>
</svg>`;
function yukiTip(i){const d=DAYS[i],today=jstDate();
  if(today<DAYS[0].d){const n=Math.round((Date.parse(DAYS[0].d)-Date.parse(today))/864e5);return `還有 ${n} 天就出發囉！出發前清單記得慢慢勾 ✨`}
  if(d.noCar)return '今天回台灣～免稅品先別託運，先去海關確認喔！';
  if(d.driveH>=4)return `今天開車比較久（約 ${d.driveH} 小時），每 1.5 小時進休息站，讓長輩上廁所、伸伸腳 🚗`;
  if(d.temp&&d.temp[0]<=-5)return `今天高溫只有 ${d.temp[0]}°，帽子、手套、暖暖包都帶了嗎？🧤`;
  return d.set?`今天 ${d.set} 就天黑了，太陽下山前回到住宿最安心 🌇`:'今天也要玩得開心喔！'}
const yukiSay=i=>`<div class="yk"><button type="button" class="yk-f" data-yuki aria-label="小雪">${yuki(64)}</button><div class="yk-b"><b>小雪</b>${esc(yukiTip(i))}</div></div>`;
/* 已到達：小車開過去＋雪花 */
function arriveFx(el){if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect(),w=document.createElement('div');w.className='burst';w.setAttribute('aria-hidden','true');
  w.style.left=(r.left+r.width/2)+'px';w.style.top=(r.top+r.height/2)+'px';
  let h='<b class="bcar">🚗</b>';for(let k=0;k<12;k++){const a=k/12*Math.PI*2,dd=50+Math.random()*40;h+=`<i style="--dx:${(Math.cos(a)*dd).toFixed(0)}px;--dy:${(Math.sin(a)*dd).toFixed(0)}px">${k%3?'❄':'✨'}</i>`}
  w.innerHTML=h;document.body.appendChild(w);setTimeout(()=>w.remove(),1300)}
/* 路線圖上的小車：沿著當天路線開一次 */
function driveCars(root=document){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;root.querySelectorAll('.rcar').forEach(c=>{const m=c.querySelector('animateMotion');if(!m||c.closest('details:not([open])'))return;c.removeAttribute('transform');try{m.beginElement()}catch(e){}})}
function snowfall(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const w=document.createElement('div');w.className='snow';w.setAttribute('aria-hidden','true');for(let k=0;k<16;k++){const f=document.createElement('i');f.textContent='❄';f.style.left=(Math.random()*94+2)+'%';f.style.setProperty('--d',(Math.random()*.8).toFixed(2)+'s');f.style.fontSize=(16+Math.random()*14)+'px';w.appendChild(f)}document.body.appendChild(w);setTimeout(()=>w.remove(),3600);if(!snowfall.quiet)toast('今天的出發前確認都完成了，路上小心 ❄')}
/* ============ 第一次打開的導覽 ============ */
function startTour(force){
  if(startTour.on||(!force&&load('tourDone')))return;startTour.on=1;
  const steps=[['.card.next','這是「下一站」：接下來要去的地方。照片、時間都在這裡。'],['.card.next .btn.pri','點「開始導航」，就會打開 Google 地圖帶路。'],['.tiles','這四格是今天的重點：開車多久、幾點天黑、有沒有提醒、住哪裡。點一下看詳細。'],['header .sos','遇到狀況按「緊急」：有緊急電話和日文求助卡。']].filter(([q])=>document.querySelector(q));
  const w=document.createElement('div');w.className='tour';w.setAttribute('role','dialog');w.setAttribute('aria-label','使用教學');document.body.appendChild(w);
  let k=0;const end=()=>{w.remove();startTour.on=0;save('tourDone',1)};
  const show=()=>{if(k>=steps.length)return end();const el=document.querySelector(steps[k][0]);if(!el)return end();
    el.scrollIntoView({block:'center'});setTimeout(()=>{const r=el.getBoundingClientRect(),p=8,top=r.bottom+14<innerHeight-190;
      w.innerHTML=`<div class="tour-spot" style="left:${r.left-p}px;top:${r.top-p}px;width:${r.width+p*2}px;height:${r.height+p*2}px"></div><div class="tour-b" style="${top?`top:${Math.min(r.bottom+14,innerHeight-200)}px`:`bottom:${Math.max(innerHeight-r.top+14,20)}px`}"><div class="tour-y">${yuki(56,k===steps.length-1?'happy':'')}</div><div class="tour-n">小雪帶你看・${k+1} / ${steps.length}</div><div class="tour-t">${steps[k][1]}</div><div class="btns"><button class="btn pri" type="button" data-tnext>${k===steps.length-1?'知道了，開始使用':'下一步'}</button><button class="btn ghost" type="button" data-tskip>略過</button></div></div>`;
      w.querySelector('[data-tnext]').onclick=e=>{e.stopPropagation();k++;show()};w.querySelector('[data-tskip]').onclick=e=>{e.stopPropagation();end()}},250)};
  show();
}
let rq=0;function rerender(){cancelAnimationFrame(rq);rq=requestAnimationFrame(render)}
const sheetOpen=()=>$('#sheet').classList.contains('open');
function render(){
  $('#tabs').innerHTML=tabsNow().map(([k,n])=>`<a href="#${k}" class="${view===k?'on':''}">${I[k]}${n}</a>`).join('');
  const ak=view+':'+sel;document.body.classList.toggle('anim',ak!==render.ak);document.body.dataset.dir=(render.v===view&&render.s!=null&&render.s!==sel)?(sel>render.s?'r':'l'):'';render.v=view;render.s=sel;render.ak=ak;
  renderHead();
  const v=$('#view');
  v.innerHTML=(readOnly?'<div class="ro">你的專屬連結已失效，請跟'+pname('hq')+'要新的連結。手機裡的資料都還在。</div>':'')+(!API||!TOKEN?'<div class="warn"><b>單機模式</b>還沒連上共用資料。請用'+pname('hq')+'私訊給你的「專屬連結」打開一次，之後就會自動同步。</div>':'')+({today:vToday,plan:vPlan,tix:vTix,money:vMoney,tools:vTools}[view])();
  const qb=$('#qbar');
  if(view==='today'){qb.hidden=false;qb.innerHTML=`<div class="in">${quickTools()}</div>`;document.body.style.paddingBottom='calc(220px + env(safe-area-inset-bottom))'}else{qb.hidden=true;document.body.style.paddingBottom=''}
  $('#fab').innerHTML=view==='money'?`<button class="btn blue" type="button" data-act="addExpPhoto">${I.cam}拍發票</button><button class="btn pri" type="button" data-act="addExp">＋記一筆</button>`:view==='tix'?`<button class="btn pri" type="button" data-act="addTix">＋新增票券</button>`:'';
  status();hydrate();
  if(document.body.classList.contains('anim'))setTimeout(()=>driveCars($('#view')),200);
  if(view==='today'&&!load('tourDone')&&!startTour.on)setTimeout(()=>{if(view==='today'&&!sheetOpen())startTour()},900);
}
function renderHead(){
  const t=curDayIdx(),d=DAYS[sel];
  $('#strip').innerHTML=DAYS.map((x,i)=>`<button type="button" class="chip ${i===sel?'sel':''} ${i===t?'now':''}" data-day="${i}"><small>第${i+1}天・${wd(x.d)}</small><b>${md(x.d)}</b></button>`).join('');
  let pre='';const today=jstDate();
  if(today<DAYS[0].d){pre=`距離出發還有 <span class="flip">${String(Math.round((Date.parse(DAYS[0].d)-Date.parse(today))/864e5)).split('').map((c,k)=>`<span class="fd" style="--k:${k}">${c}</span>`).join('')}</span> 天・`}
  const nx=nextStop(sel);
  $('#sign').innerHTML=`<div class="day">${pre}第 ${sel+1} 天・${md(d.d)}（${wd(d.d)}）${t===sel?'・今天':''}${dayPlan(sel)==='B'?'・<b>備案 B</b>':''}</div><h1>${esc(dayDoc(sel).city||d.city)}${dayIcons(sel)}</h1><div class="sub">${nx?'下一站：'+esc(nx.n):'今天的行程都完成了'}</div>`;
  if(!renderHead.did){const c=$('#strip .sel');if(c){c.scrollIntoView({inline:'center',block:'nearest'});renderHead.did=1}}
}
const dayIcons=i=>{const d=DAYS[i],a=[];if(i===0||i===DAYS.length-1)a.push(['✈️','搭飛機']);if(d.driveH>=4)a.push(['🚗','長途開車']);if(d.temp&&d.temp[0]<=-3)a.push(['⛄','特別冷（高溫 '+d.temp[0]+'° 以下）']);return a.map(([e,t])=>`<span class="dicon" title="${t}" aria-label="${t}">${e}</span>`).join('')};
function nextStop(i){const l=dayStops(i);if(curDayIdx()===i){const hm=jstHM();return l.find(s=>!s.done&&(!s.t||s.t>=hm))||l.find(s=>!s.done)}return l.find(s=>!s.done)}
function quickTools(){
  const h=hotelOf(sel);
  return `${h?`<a href="${esc(gdir(h.addr))}" target="_blank" rel="noopener" class="r">${I.bed}回飯店</a>`:''}
  <button type="button" data-tool="jp">${I.talk}日文卡</button>
  ${simple()?'':`<button type="button" data-act="addExp">${I.money}記一筆</button>`}
  <button type="button" data-tool="sos">${I.sos}緊急</button>`;
}

/* ============ 插畫（景點照片的替代，無需網路） ============ */
function scene(kind,label){
  const sky={aoiike:['#7fb6e6','#d9ecf8'],tancho:['#c9dcef','#f4f8fb'],otaru:['#253b63','#7a8db3'],jingu:['#a9c4e0','#eef4fa'],swan:['#9cc3e3','#eaf3fa']}[kind]||['#8fb8e0','#e8f1f9'];
  const g='g'+uid();
  let fg='';
  if(kind==='asahidake'||kind==='mikuni')fg='<path d="M0 150 L90 60 L130 95 L190 30 L270 110 L320 80 L400 150Z" fill="#fff"/><path d="M190 30 L215 60 L200 58 L190 70 L178 57 L165 62Z" fill="#cfe0f0"/><path d="M0 150 L90 60 L110 80 L60 150Z" fill="#dfeaf5"/>';
  else if(kind==='aoiike'||kind==='lake'||kind==='swan')fg='<path d="M0 105 Q200 85 400 105 V150 H0Z" fill="#fff"/><ellipse cx="200" cy="125" rx="160" ry="16" fill="'+(kind==='aoiike'?'#3fb3d8':'#8fb3cf')+'"/>'+[60,90,300,330].map(x=>`<path d="M${x} 115 L${x+10} 80 L${x+20} 115Z" fill="#9fb4c4"/><rect x="${x+9}" y="113" width="2" height="8" fill="#6b5d50"/>`).join('')+(kind==='swan'?'<path d="M180 120 q6-14 12-4 q-2 6 6 6 q14 0 16-8 q-4 14-22 14z" fill="#fff"/>':'');
  else if(kind==='tancho')fg='<path d="M0 115 H400 V150 H0Z" fill="#fff"/><g fill="#fff" stroke="#333" stroke-width="2"><ellipse cx="200" cy="95" rx="26" ry="12"/><path d="M220 90 q12-30 6-38" fill="none"/></g><circle cx="226" cy="50" r="5" fill="#d4372a"/><path d="M190 105 v16 M206 105 v16" stroke="#333" stroke-width="2"/><path d="M176 92 q-10 4-14 12" stroke="#111" stroke-width="5" fill="none"/>';
  else if(kind==='otaru')fg='<path d="M0 110 H400 V150 H0Z" fill="#3a5a86"/>'+[20,90,160,230,300].map((x,i)=>`<rect x="${x}" y="${60+i%2*8}" width="60" height="${50-i%2*8}" fill="#b98a5e"/><path d="M${x-4} ${60+i%2*8} L${x+30} ${44+i%2*8} L${x+64} ${60+i%2*8}Z" fill="#fff"/><circle cx="${x+30}" cy="${100}" r="3" fill="#ffd77a"/>`).join('')+'<path d="M0 118 H400" stroke="#ffd77a" stroke-dasharray="4 10" stroke-width="2"/>';
  else if(kind==='jingu')fg='<path d="M0 120 H400 V150 H0Z" fill="#fff"/><rect x="150" y="50" width="100" height="8" fill="#b5332a"/><rect x="140" y="42" width="120" height="7" rx="3" fill="#333"/><rect x="162" y="58" width="8" height="62" fill="#b5332a"/><rect x="230" y="58" width="8" height="62" fill="#b5332a"/><rect x="160" y="72" width="80" height="5" fill="#b5332a"/>';
  else fg='<path d="M0 120 Q100 90 200 110 T400 100 V150 H0Z" fill="#fff"/><path d="M0 135 Q120 115 240 130 T400 125 V150 H0Z" fill="#eef4fa"/>'+[70,250,320].map(x=>`<path d="M${x} 112 L${x+12} 70 L${x+24} 112Z" fill="#8aa3b8"/>`).join('');
  const flakes=Array.from({length:26},(_,i)=>`<circle cx="${(i*67)%400}" cy="${(i*37)%140}" r="${1+i%3*.6}" fill="#fff" opacity=".85"/>`).join('');
  return `<svg viewBox="0 0 400 150" role="img" aria-label="${esc(label||'')}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="400" height="150" fill="url(#${g})"/>${fg}${flakes}</svg>`;
}
const pic=(s)=>{const ph=(T.PHOTO||{})[s.id];
  if(ph)return `<div class="pic" style="position:relative"><img src="img/${esc(s.id)}.jpg" alt="${esc(s.n)}" loading="lazy"><a class="credit" href="${esc(ph[2])}" target="_blank" rel="noopener">📷 ${esc(ph[0])}・${esc(ph[1])}</a></div>`;
  return s.img?`<div class="pic">${scene(s.img,s.n)}</div>`:''};

/* ============ 圖表 ============ */
function timeline(i){
  const d=DAYS[i],W=360,H=110,x0=6*60,x1=21*60,X=m=>12+(m-x0)/(x1-x0)*(W-24);
  const r=hm2m(d.rise)||420,s=hm2m(d.set)||960;
  const pts=dayStops(i).filter(x=>x.t&&hm2m(x.t)>=x0&&hm2m(x.t)<=x1);
  const now=curDayIdx()===i?hm2m(jstHM()):null;
  const leave=d.set&&Math.max(d.driveH,planCheck(i).driveMin/60)>=2.5?s-60:null;
  let g=`<rect x="12" y="34" width="${W-24}" height="26" rx="6" fill="#26364a"/><rect class="sun" x="${X(r)}" y="34" width="${X(s)-X(r)}" height="26" rx="6" fill="#ffd45a"/>`;
  for(let h=6;h<=21;h+=3)g+=`<text x="${X(h*60)}" y="80" font-size="11" text-anchor="middle" fill="currentColor" opacity=".7">${h}:00</text>`;
  g+=`<text x="${X(r)}" y="28" font-size="11" text-anchor="middle" fill="currentColor">日出 ${esc(d.rise)}</text>`;
  if(d.set)g+=`<text x="${X(s)}" y="28" font-size="11" text-anchor="middle" fill="currentColor">日落 ${esc(d.set)}</text>`;
  if(leave)g+=`<g class="blink"><line x1="${X(leave)}" x2="${X(leave)}" y1="30" y2="64" stroke="#d4372a" stroke-width="3"/><text x="${X(leave)}" y="98" font-size="11" text-anchor="middle" fill="#d4372a" font-weight="700">最晚離開山區 ${Math.floor(leave/60)}:${String(leave%60).padStart(2,'0')}</text></g>`;
  pts.forEach(p=>{g+=`<circle cx="${X(hm2m(p.t))}" cy="47" r="6" fill="#1b56a8" stroke="#fff" stroke-width="2"/>`});
  if(now&&now>=x0&&now<=x1)g+=`<line x1="${X(now)}" x2="${X(now)}" y1="30" y2="64" stroke="#5ee39a" stroke-width="3"/>`;
  return `<div class="fig"><svg viewBox="0 0 ${W} ${H}" style="color:var(--ink)" role="img" aria-label="今天日照與行程時間">${g}</svg></div>`;
}
function driveBar(i){const c=planCheck(i),h=DAYS[i].noCar?DAYS[i].driveH:Math.max(c.driveMin/60,0),max=7,pct=Math.min(100,h/max*100),over=h>4;
  return `<div style="display:grid;grid-template-columns:5.5em minmax(0,1fr) 4.5em;gap:8px;align-items:center;font-size:14px"><span>今天開車</span><div class="bar-h" style="height:14px;position:relative"><i class="${over?'over':''}" style="width:${pct}%;background:${over?'var(--red)':'var(--blue)'}"></i><b style="position:absolute;left:${4/max*100}%;top:-3px;bottom:-3px;width:2px;background:var(--ink)"></b></div><span class="num"><b>${Math.round(h*10)/10}</b> 小時</span></div><div class="muted" style="margin-top:2px">黑線是 4 小時：超過就安排長輩多休息。</div>`}

/* ============ 車程估算與自動檢查 ============ */
// 座標：自己選的「最近的地點」優先，其次內建景點座標；用直線距離 ×1.35 當道路距離、雪地平均時速 45 公里估算
const m2hm=m=>{m=Math.round(m);return `${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`};
const llOf=s=>{if(!s)return null;if(s.p&&T.P[s.p]&&s.p!=='tpe')return[T.P[s.p][1],T.P[s.p][2]];const g=(T.GEO||{})[s.id];return g&&!s.p?[g[0],g[1]]:null};
const hotelLL=h=>{if(!h)return null;const k=h.p||h.id;return T.P[k]&&k!=='tpe'?[T.P[k][1],T.P[k][2]]:null};
function driveMin(a,b){const R=6371,r=x=>x*Math.PI/180,dl=r(b[0]-a[0]),dg=r(b[1]-a[1]);
  const km=2*R*Math.asin(Math.sqrt(Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dg/2)**2))*1.25;
  if(km<1)return 0;const v=km<15?35:km<50?45:km<100?55:65;return km/v*60+3}
const STAY={'景點':45,'購物':40,'餐飲':50,'交通':10,'住宿':0,'其他':30};
const openRange=hr=>{const m=/(\d{1,2}):(\d{2})\s*[–~\-－]\s*(\d{1,2}):(\d{2})/.exec(String(hr||'').split('\n')[0]);return m?[+m[1]*60+ +m[2],+m[3]*60+ +m[4]]:null};
// 依目前順序模擬一天：沒排時間的地點用「開車時間＋停留時間」往後推；出發時間沒寫死時，會為了趕上第一個有時間的地點往前提（最早 07:30）
function planCheck(i){
  const d=DAYS[i],out={warns:[],est:{},driveMin:0,noLL:0};if(d.noCar)return out;
  const l=dayStops(i);if(!l.filter(x=>!x.lock).length&&!l.some(llOf)){out.empty=true;return out}
  const ho=hotelOf(i),prev=i>0?hotelOf(i-1):null,arr={};
  let pos=hotelLL(prev),flex=!(l[0]&&l[0].t),cur=l[0]&&l[0].t?hm2m(l[0].t):(prev?9*60:null),shifted=false;
  if(l[0]&&l[0].t&&pos&&llOf(l[0]))cur-=driveMin(pos,llOf(l[0]));let start=cur;
  const late=[],shut=[],dark=[];
  l.forEach(s=>{const ll=llOf(s),t=s.t?hm2m(s.t):null;let a=null;
    if(ll&&pos&&cur!=null){const m=driveMin(pos,ll);out.driveMin+=m;a=cur+m;
      if(t!=null&&a>t+10){
        if(flex){const sh=Math.min(a-t,start-450);if(sh>0){Object.keys(arr).forEach(k=>arr[k]-=sh);start-=sh;a-=sh;shifted=true}}
        if(a>t+10)late.push(`${s.n}：排 ${s.t}，但估計 ${m2hm(a)} 才到（晚約 ${Math.round(a-t)} 分）`)}}
    else if(!ll&&s.ty!=='交通'&&s.ty!=='住宿')out.noLL++;
    if(t!=null){flex=false;a=a==null?t:Math.max(a,t)}else if(a==null)a=cur;
    if(a!=null){arr[s.id]=a;const o=openRange(s.hr);
      if(o&&a>=o[1]-30)shut.push(`${s.n}：估計 ${m2hm(a)} 到，${m2hm(o[1])} 就關門`);
      if(o&&a<o[0])a=o[0];
      if(s.ty==='景點'&&d.set&&a>hm2m(d.set)&&!o)dark.push(s.n);
      cur=a+(s.stay!=null&&s.stay!==''&&+s.stay>=0?+s.stay:(STAY[s.ty]??30))}
    if(ll)pos=ll});
  l.forEach(s=>{if(!s.t&&arr[s.id]!=null)out.est[s.id]=arr[s.id]});
  const hl=hotelLL(ho),last=l[l.length-1];
  if(last&&last.ty==='住宿')out.hotelArr=arr[last.id];
  else if(hl&&pos&&cur!=null){const m=driveMin(pos,hl);out.driveMin+=m;out.hotelArr=cur+m}
  out.warns.push(...late,...shut);
  if(dark.length)out.warns.push(`日落（${d.set}）後才會到：${dark.join('、')}`);
  const setM=hm2m(d.set),lt=out.hotelArr;
  if(setM&&lt&&lt>setM+90&&out.driveMin>30&&!(last&&last.ty==='住宿'&&late.some(x=>x.startsWith(last.n+'：'))))out.warns.push(`估計 ${m2hm(lt)} 才到${ho?ho.n:'住宿'}，天黑後還要在雪地開車，建議刪掉幾站或提早出發`);
  const hrs=out.driveMin/60;
  if(hrs>d.driveH+0.75)out.warns.push(`估計今天開車約 ${hrs.toFixed(1)} 小時，比原本規劃（約 ${d.driveH} 小時）多${hrs>4?'；超過 4 小時，長輩每 1.5 小時要下車休息':''}`);
  if(shifted&&start<8*60)out.warns.push(`要趕上行程，估計 ${m2hm(start)} 就得出發`);
  return out}
function checkCard(i,compact){const d=DAYS[i];if(d.noCar)return'';const c=planCheck(i),hrs=c.driveMin/60;
  const pb=dayPlan(i)==='B'?'（目前用 B 天候備案）':'';if(c.empty)return `<div class="muted">${pb||''}這個方案還沒有排地點，所以沒辦法估算車程。</div>`;
  const head=`${pb}依目前行程估算：開車約 <span style="font-weight:900">${Math.floor(hrs)} 小時 ${Math.round(c.driveMin%60)} 分</span>${c.hotelArr?`・約 ${m2hm(c.hotelArr)} 到住宿`:''}`;
  const tip=c.noLL?`<div class="muted">有 ${c.noLL} 個地點沒有位置，沒算進去（編輯地點 →「位置」選最近的地方）。</div>`:'';
  const note='<div class="muted">直線距離 × 雪地時速估算，只是參考；出發前請用「全天路線」看 Google 地圖的即時時間。</div>';
  if(!c.warns.length)return compact?`<div class="muted" style="color:var(--ok)"><svg class="okck" viewBox="0 0 24 24" width="16" height="16" style="vertical-align:-3px"><path pathLength="1" d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg> <span style="color:var(--mute)">${head}</span></div>${tip}`:`<div class="card"><h2><span>行程檢查</span><span class="pill g"><svg class="okck" viewBox="0 0 24 24" width="16" height="16" style="vertical-align:-3px"><path pathLength="1" d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg> 時間 OK</span></h2><div>${head}</div>${tip}${note}</div>`;
  const ul=`<ul>${c.warns.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`;
  return compact?`<div class="warn" style="margin:8px 0"><b><span class="wig">⚠</span> 行程檢查：${c.warns.length} 項要注意</b><div>${head}</div>${ul}</div>${tip}`:`<div class="warn"><b><span class="wig">⚠</span> 行程檢查：${c.warns.length} 項要注意</b><div>${head}</div>${ul}${tip}${note}</div>`}
const checkToast=(day,base)=>{const w=planCheck(+day).warns;toast(w.length?`${base}。⚠ 第${+day+1}天：${w[0]}${w.length>1?`（還有 ${w.length-1} 項）`:''}`:base)};
// 全天路線：Google 地圖手機版一次最多 3 個中途點，所以超過就分段
function dayRoute(i){const d=DAYS[i];if(d.noCar)return'';
  const ptq=s=>s.q||((T.GEO||{})[s.id]||[])[2]||(llOf(s)?llOf(s).join(','):s.n);
  const prev=i>0?hotelOf(i-1):null,ho=hotelOf(i);let pts=[];
  if(prev)pts.push([prev.n,prev.addr||prev.n]);
  dayStops(i).forEach(s=>{if(s.ty==='住宿'&&ho&&s.hotel===ho.id)return;if(!llOf(s)&&!(s.q&&String(s.id).startsWith('u')))return;pts.push([s.n,ptq(s)])});
  if(ho)pts.push([ho.n,ho.addr||ho.n]);
  if(pts.length<2)return'';const segs=[];for(let a=0;a<pts.length-1;a+=4)segs.push(pts.slice(a,a+5));
  const url=g=>'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+enc(g[0][1])+'&destination='+enc(g[g.length-1][1])+(g.length>2?'&waypoints='+g.slice(1,-1).map(x=>enc(x[1])).join('%7C'):'');
  const sn=n=>n.length>16?n.slice(0,16)+'…':n;
  return `<div class="btns">${segs.map((g,k)=>`<a class="btn sm blue" style="white-space:normal;height:auto;text-align:left;line-height:1.35;padding-top:8px;padding-bottom:8px" href="${esc(url(g))}" target="_blank" rel="noopener">🗺 ${segs.length>1?`全天路線 ${k+1}/${segs.length}：${esc(sn(g[0][0]))} → ${esc(sn(g[g.length-1][0]))}`:'全天路線（Google 地圖看總時間）'}</a>`).join('')}</div>`}
function routeMap(i){
  // i=null：全程；i=某天：依那天實際排的地點（前晚住宿 → 各站 → 今晚住宿）畫路線，並放大到那天的範圍
  const all=DAYS.flatMap(d=>d.route).filter(k=>k!=='tpe'&&T.P[k]);
  const allLL=all.map(k=>[T.P[k][1],T.P[k][2]]);
  let pts=[];
  if(i!=null&&!DAYS[i].noCar){const prev=i>0?hotelOf(i-1):null,ho=hotelOf(i);
    const hp=hotelLL(prev);if(hp)pts.push({ll:hp,n:prev.n,h:1});
    dayStops(i).forEach(s=>{const ll=llOf(s);if(ll)pts.push({ll,n:s.n,h:s.ty==='住宿'?1:0})});
    const hl=hotelLL(ho);if(hl&&!(pts.length&&pts[pts.length-1].h&&Math.abs(pts[pts.length-1].ll[0]-hl[0])<.02))pts.push({ll:hl,n:ho.n,h:1})}
  if(i!=null&&pts.length<2)pts=DAYS[i].route.filter(k=>k!=='tpe'&&T.P[k]).map(k=>({ll:[T.P[k][1],T.P[k][2]],n:T.P[k][0],h:0}));
  const W=360,H=i==null?200:220,pad=22;
  const box=(i==null||pts.length<2)?allLL:pts.map(p=>p.ll);
  let la0=Math.min(...box.map(x=>x[0])),la1=Math.max(...box.map(x=>x[0])),lo0=Math.min(...box.map(x=>x[1])),lo1=Math.max(...box.map(x=>x[1]));
  const k=Math.cos((la0+la1)/2*Math.PI/180);
  let sx=(lo1-lo0)*k,sy=la1-la0;const minS=.12;if(sx<minS){lo0-=(minS-sx)/2/k;lo1+=(minS-sx)/2/k;sx=minS}if(sy<minS){la0-=(minS-sy)/2;la1+=(minS-sy)/2;sy=minS}
  const sc=Math.min((W-2*pad)/sx,(H-2*pad)/sy),ox=(W-sx*sc)/2,oy=(H-sy*sc)/2;
  const X=v=>ox+(v-lo0)*k*sc,Y=v=>H-oy-(v-la0)*sc;
  const pl=lls=>lls.map(([a,b])=>`${X(b).toFixed(1)},${Y(a).toFixed(1)}`).join(' ');
  let g=`<rect width="${W}" height="${H}" rx="12" fill="var(--soft)"/><polyline ${i==null?'class="rt" pathLength="1"':''} points="${pl(allLL)}" fill="none" stroke="${i==null?'#1b56a8':'var(--line)'}" stroke-opacity="${i==null?.55:1}" stroke-width="3" stroke-linejoin="round"/>`;
  const main=['sapporo','kushiro','biei','cts','otaru','asahikawa','obihiro','furano'];
  if(i==null){const shown=new Set();all.forEach(kk=>{if(shown.has(kk))return;shown.add(kk);const[nm,a,b]=T.P[kk];
      g+=`<circle cx="${X(b)}" cy="${Y(a)}" r="${main.includes(kk)?4:3}" fill="#1b56a8" stroke="#fff" stroke-width="1.5"/>`+(main.includes(kk)?`<text x="${X(b)+7}" y="${Y(a)+4}" font-size="12" font-weight="600" fill="currentColor">${esc(nm)}</text>`:'')});
    return `<div class="fig"><svg viewBox="0 0 ${W} ${H}" style="color:var(--ink)" role="img" aria-label="全程路線示意圖">${g}</svg></div><div class="muted">示意圖：依經緯度標出位置，不是實際道路。</div>`}
  // 周邊城市當參考
  main.forEach(kk=>{const[nm,a,b]=T.P[kk];const x=X(b),y=Y(a);if(x<4||x>W-4||y<4||y>H-4)return;g+=`<text x="${x}" y="${y+4}" font-size="11" text-anchor="middle" fill="currentColor" opacity=".35">${esc(nm)}</text>`});
  g+=`<polyline class="rt" pathLength="1" points="${pl(pts.map(p=>p.ll))}" fill="none" stroke="#d4372a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  let n=0;const lbl=[];
  pts.forEach((p,pi)=>{const x=X(p.ll[1]),y=Y(p.ll[0]);const dl=(0.15+1.4*pi/Math.max(1,pts.length-1)).toFixed(2);
    if(p.h){g+=`<g class="pt" style="--d:${dl}s"><rect x="${x-9}" y="${y-9}" width="18" height="18" rx="4" fill="#1b56a8" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+4}" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">宿</text></g>`}
    else{n++;lbl.push([n,p.n]);g+=`<g class="pt" style="--d:${dl}s"><circle cx="${x}" cy="${y}" r="10" fill="#d4372a" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+4}" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">${n}</text></g>`}});
  if(pts.length>1){const P0=pts.map(p=>[X(p.ll[1]),Y(p.ll[0])]);const pathD='M'+P0.map(([a,b])=>a.toFixed(1)+' '+b.toFixed(1)).join(' L');
    g+=`<text class="rcar" font-size="20" text-anchor="middle" y="-6" transform="translate(${P0[0][0].toFixed(1)},${P0[0][1].toFixed(1)})">🚗<animateMotion begin="indefinite" dur="${Math.min(4,1.2+pts.length*.35).toFixed(1)}s" fill="freeze" calcMode="paced" path="${pathD}"/></text>`}
  return `<div class="fig"><svg viewBox="0 0 ${W} ${H}" style="color:var(--ink)" role="img" aria-label="第${i+1}天路線示意圖">${g}</svg></div>${lbl.length?`<div style="font-size:14px;line-height:1.7;margin-top:6px">${lbl.map(([a,b])=>`<span style="display:inline-block;margin-right:10px"><b style="color:var(--red)">${a}</b> ${esc(b)}</span>`).join('')}</div>`:''}<div class="muted">示意圖：依經緯度標出位置，不是實際道路；「宿」是住宿。改了行程會跟著更新。</div>`;
}
/* ============ 今日 ============ */
function stopLinks(s,extra=''){
  const q=s.q||s.n;const place=safeUrl(s.map)||gmap(q);
  return `<div class="links"><a href="${esc(s.q?gdir(s.q):place)}" target="_blank" rel="noopener">導航</a><a href="${esc(place)}" target="_blank" rel="noopener">Google 地點</a><a href="${esc(amap(q))}" target="_blank" rel="noopener">Apple 地圖</a>${safeUrl(s.url)?`<a href="${esc(s.url)}" target="_blank" rel="noopener">官網</a>`:''}${s.tel?`<a href="tel:${esc(s.tel)}">${esc(s.tel)}</a>`:''}${s.mc?`<span class="pill">MAPCODE ${esc(s.mc)}</span>`:''}${extra}</div>`}
function hotelCard(h,title,i){if(!h)return'';
  const prev=i>0?hotelOf(i-1):null;
  return `<div class="card"><h2><span>${title}</span><span class="pill">${esc(h.nights||'')}</span></h2><div style="font-weight:900;font-size:18px">${esc(h.n)}</div><div class="jp addr">${esc(h.jp||'')}<br>${esc(h.addr||'')}</div>
  <dl class="kv"><dt>入住 / 退房</dt><dd>${esc(h.in||'')} ／ ${esc(h.out||'')}</dd>${h.code?`<dt>確認碼</dt><dd class="code">${esc(h.code)}</dd>`:''}${h.room?`<dt>房型</dt><dd>${esc(h.room)}</dd>`:''}${h.tel?`<dt>電話</dt><dd><a href="tel:${esc(h.tel)}">${esc(h.tel)}</a></dd>`:''}${h.park?`<dt>停車</dt><dd>${esc(h.park)}</dd>`:''}${h.note?`<dt>備註</dt><dd>${esc(h.note)}</dd>`:''}</dl>
  <div class="btns"><a class="btn pri" href="${esc(gdir(h.addr||h.n))}" target="_blank" rel="noopener">${I.nav}導航到飯店</a><button class="btn" type="button" data-jp="${esc(h.id)}">給司機看</button></div>
  <div class="links">${prev&&prev.id!==h.id?`<a href="${esc(gdir(h.addr,prev.addr))}" target="_blank" rel="noopener">從 ${esc(prev.n)} 開過來的路線</a>`:''}<a href="${esc(gmap('レストラン '+(h.addr||'')))}" target="_blank" rel="noopener">附近餐廳</a><a href="${esc(gmap('コンビニ '+(h.addr||'')))}" target="_blank" rel="noopener">附近便利商店</a><a href="${esc(gmap('ガソリンスタンド '+(h.addr||'')))}" target="_blank" rel="noopener">附近加油站</a>${i!=null?`<button type="button" data-hoteldays="${i}">換這晚的住宿</button>`:''}</div></div>`}
/* ============ 簡單／完整模式、縮圖、精簡清單 ============ */
let MODE=load('mode')||'simple';const simple=()=>MODE==='simple';
const TYI={'景點':['🏞️','#e3f1e6'],'購物':['🛍️','#f6e9f3'],'餐飲':['🍜','#fbeedd'],'交通':['🚗','#e3edf8'],'住宿':['🏨','#ece8f7'],'其他':['📍','#eef1f4']};
const thumb=(s,big)=>{const c=big?'th big':'th';const ph=(T.PHOTO||{})[s.id];
  if(ph)return `<span class="${c}"><img src="img/${esc(s.id)}.jpg" alt="" loading="lazy"></span>`;
  if(s.img)return `<span class="${c}">${scene(s.img,s.n)}</span>`;
  if(s.tg)return `<span class="${c} ico" style="background:#fff4d6">${esc([...s.tg.split(' ')[0]].join(''))}</span>`;
  const [e,bg]=TYI[s.ty]||TYI['其他'];return `<span class="${c} ico" style="background:${bg}">${e}</span>`};
const openSecs=new Set();
const sec=(id,icon,title,body,extra='')=>`<details class="card more" data-sec="${id}" id="sec-${id}" ${openSecs.has(id)?'open':''}><summary><span class="mi">${icon}</span><span class="mt">${title}</span>${extra}<span class="chev">▾</span></summary><div class="mb">${body}</div></details>`;
function compactList(l,i){
  if(!l.length)return '<p class="empty">這天還沒有排地點</p>';const est=i!=null?planCheck(i).est:{};
  return `<ul class="cl">${l.map(s=>`<li class="${s.done?'done':''}"><button type="button" class="cl-main" data-sview="${esc(s.id)}">${thumb(s)}<span class="cl-tx"><span class="cl-t">${s.t?`<b>${esc(s.t)}</b>`:(est[s.id]!=null?`<b class="est">約 ${m2hm(est[s.id])}</b>`:'<b class="est">未排時間</b>')}${(s.plan||'A')==='B'?' <span class="pill r">備案</span>':''}</span><span class="cl-n">${esc(s.n)}</span>${s.wn?`<span class="cl-w">⚠ ${esc(s.wn)}</span>`:''}${tagCE(s)}</span></button><button type="button" class="ck ${popId===s.id?'pop':''}" aria-label="${s.done?'取消完成':'標記已到達'}" data-done="${esc(s.id)}">${s.done?'<svg class="ckd" viewBox="0 0 24 24"><path pathLength="1" d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button></li>`).join('')}</ul>`}
const tagCE=s=>`${s.cl?'<span class="cl-x">🚫 可能公休・點看詳情</span>':''}${s.ev?'<span class="cl-e">📢 營業／活動資訊</span>':''}`;
const boxCE=s=>`${s.cl?`<div class="warn ce"><b>🚫 公休／店休</b>${esc(s.cl)}</div>`:''}${s.ev?`<div class="evb ce"><b>📢 最新資訊</b>${esc(s.ev)}</div>`:''}`;
const ideas=i=>dayStopsAll(i).filter(s=>(s.plan||'A')==='B'&&!s.lock);
function ideaList(i){const l=ideas(i);if(!l.length)return '';
  return `<p class="muted" style="margin:0 0 8px">當地人推薦、可以替換或順路加點的地方。點一下看詳細資料${simple()?'':'；要整天改用 B，在「天候備案」切換'}。</p><ul class="cl idea">${l.map(s=>`<li><button type="button" class="cl-main" data-sview="${esc(s.id)}">${thumb(s)}<span class="cl-tx"><span class="cl-t">${s.tg?`<span class="pill tg">${esc(s.tg)}</span>`:''}</span><span class="cl-n">${esc(s.n)}</span>${s.hr?`<span class="cl-h">🕘 ${esc(s.hr)}</span>`:''}${tagCE(s)}</span></button></li>`).join('')}</ul>`}
function stopView(id){const s=stops().find(x=>x.id===id);if(!s)return;
  const nav=s.q?gdir(s.q):(safeUrl(s.map)||gdir(s.n));
  sheet(s.n,`${pic(s)||`<div style="text-align:center;font-size:56px">${(TYI[s.ty]||TYI['其他'])[0]}</div>`}
   <div class="tm" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0">${s.t?`<b style="font-size:20px">${esc(s.t)}</b>`:''}<span class="pill">${esc(s.ty||'')}</span>${s.tg?`<span class="pill tg">${esc(s.tg)}</span>`:''}${(s.plan||'A')==='B'?'<span class="pill">B 方案建議</span>':''}${s.lock?'<span class="pill">固定</span>':''}</div>
   ${s.wn?`<div class="warn">⚠ ${esc(s.wn)}</div>`:''}${boxCE(s)}
   <div class="facts">${s.hr?`<div><span>🕘</span><div>${esc(s.hr)}</div></div>`:''}${s.fee?`<div><span>💴</span><div>${esc(s.fee)}</div></div>`:''}${s.eld?`<div><span>👵</span><div>${esc(s.eld)}</div></div>`:''}${s.ds?`<div><span>💡</span><div style="white-space:pre-line">${esc(s.ds)}</div></div>`:''}${s.note?`<div><span>📝</span><div style="white-space:pre-line">${esc(s.note)}</div></div>`:''}${s.tel?`<div><span>📞</span><div><a href="tel:${esc(s.tel)}">${esc(s.tel)}</a></div></div>`:''}</div>
   <div class="btns"><a class="btn pri" style="flex:1" href="${esc(nav)}" target="_blank" rel="noopener">${I.nav}開始導航</a><button class="btn" type="button" data-done="${esc(s.id)}" data-close>${s.done?'取消完成':'已到達 ✓'}</button></div>
   ${stopLinks(s,simple()?'':`<button type="button" data-edit="${esc(s.id)}">編輯 / 備註</button>`)}`)}

function vToday(){
  const i=sel,d=DAYS[i],l=dayStops(i),nx=nextStop(i),dd=dayDoc(i),c=planCheck(i),ho=hotelOf(i);
  let h='';
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
  if(ios&&!standalone&&!load('a2hsHide'))h+=`<div class="warn"><b>請加入主畫面</b>iPhone 會清掉 7 天沒開的網站資料。請按 Safari 下方的「分享」→「加入主畫面」，之後都從主畫面圖示打開（沒網路也能用）。<div class="btns"><button class="btn sm" type="button" data-act="a2hsHide">我加好了，不再顯示</button></div></div>`;
  // 出發前安全確認：早上還沒勾完時放最上面並展開；其他時間收在「更多」
  const safe=dd.safe||{},SI=safeItems(i);const sn=SI.filter(x=>safe[x.id]).length;
  const so=(load('safeOpen')||{})[i];const isMorning=curDayIdx()===i&&jstHM()<'10:00';
  const sOpen=so!==undefined?so:(isMorning&&sn<SI.length);
  const safeHTML=`<details class="card safe" data-safeday="${i}" ${sOpen?'open':''}><summary><h2 style="margin:0"><span>🛡️ 出發前安全確認</span><span style="display:flex;gap:8px;align-items:center"><span class="pill ${SI.length&&sn===SI.length?'g':'r'}">${sn}/${SI.length}</span><span class="lbl">${sOpen?'收起 ▲':'展開 ▼'}</span></span></h2></summary><div style="margin-top:8px">${SI.map(x=>`<div class="chk ${popId===x.id?'pop':''}" data-saferow="${esc(x.id)}"><input type="checkbox" data-safe="${esc(x.id)}" ${safe[x.id]?'checked':''} aria-label="完成"><span style="flex:1">${esc(x.t)}</span>${simple()?'':`<button class="btn sm ghost" type="button" data-safeedit="${esc(x.id)}">改</button><button class="btn sm ghost" type="button" data-safedel="${esc(x.id)}">刪</button>`}</div>`).join('')||'<p class="empty">這天還沒有確認項目</p>'}
   ${simple()?'':`<form class="safeadd" style="display:flex;gap:8px;margin-top:10px"><input name="n" placeholder="新增這天要注意的事，例如：帶冰爪" style="flex:1;min-width:0;min-height:48px;border:1.5px solid var(--line);border-radius:12px;padding:8px 12px;background:var(--card);color:var(--ink);font-size:16px"><button class="btn blue" type="submit">新增</button></form>`}
   <p class="muted" style="margin:6px 0 0">四人共用：一人勾了大家都看得到。駕駛開車時不要操作手機，交給副駕。</p></div></details>`;
  if(sOpen)h+=safeHTML;
  // ① 下一站大卡：照片在最上面
  if(nx){const nav=nx.q?gdir(nx.q):(safeUrl(nx.map)||gdir(nx.n));
    h+=`<div class="card next">${pic(nx)||`<div class="nx-ico">${(TYI[nx.ty]||TYI['其他'])[0]}</div>`}<div class="nx-hd"><span class="tag">下一站</span><span class="pulse" aria-hidden="true"></span>${nx.t?`<b class="nx-t">${esc(nx.t)}</b>`:(c.est[nx.id]!=null?`<b class="nx-t est">約 ${m2hm(c.est[nx.id])}</b>`:'')}</div><div class="nm">${esc(nx.n)}</div>
     ${nx.hr?`<div class="meta"><span>🕘 ${esc(String(nx.hr).split('\n')[0])}</span></div>`:''}${nx.wn?`<div class="warn" style="margin:8px 0 0">⚠ ${esc(nx.wn)}</div>`:''}${boxCE(nx)}
     <div class="btns"><a class="btn pri big" href="${esc(nav)}" target="_blank" rel="noopener">${I.nav}開始導航</a><button class="btn" type="button" data-done="${esc(nx.id)}">已到達 ✓</button></div>
     <div class="btns" style="margin-top:6px"><button class="btn sm ghost" type="button" data-sview="${esc(nx.id)}">ℹ️ 這一站的詳細資料</button></div></div>`}
  else h+=`<div class="card next done-all"><div class="nx-ico yk-hop">${yuki(110,'happy')}</div><div class="nm" style="text-align:center">今天的行程都完成了</div>${ho?`<div class="btns"><a class="btn pri big" href="${esc(gdir(ho.addr||ho.n))}" target="_blank" rel="noopener">${I.bed}導航回 ${esc(ho.n)}</a></div>`:''}</div>`;
  h+=yukiSay(i);
  // ② 四格圖示摘要
  const nW=d.warn.length+c.warns.length+dayStops(i).filter(s=>s.cl).length,hrs=d.noCar?d.driveH:c.driveMin/60;
  h+=`<div class="tiles">
   <button type="button" class="tile ${hrs>4?'bad':''}" data-goto="route"><span class="te">🚗</span><b>${d.noCar?'不開車':Math.round(hrs*10)/10+' 小時'}</b><small>今天開車</small></button>
   <button type="button" class="tile" data-goto="route"><span class="te">🌇</span><b>${d.set?esc(d.set):'—'}</b><small>日落・${d.temp[0]}°/${d.temp[1]}°</small></button>
   <button type="button" class="tile ${nW?'warnt':'okt'}" data-goto="warn"><span class="te">${nW?'⚠️':'✅'}</span><b>${nW?nW+' 項':'沒問題'}</b><small>提醒</small></button>
   <button type="button" class="tile" data-goto="hotel"><span class="te">🏨</span><b class="ell">${ho?esc(ho.n):'不住宿'}</b><small>今晚住宿</small></button></div>`;
  // ③ 今天的站點（縮圖清單，點一下看詳細）
  h+=`<div class="card"><h2><span>📍 今天的行程</span><span class="pill">${l.filter(s=>s.done).length}/${l.length} 完成</span></h2>${dayPlan(i)==='B'?'<div class="warn" style="margin:0 0 8px">☔ 今天用 B 天候備案</div>':''}${compactList(l,i)}<p class="muted" style="margin:8px 0 0">點照片或名稱看詳細資料；右邊方框打勾＝已到達。</p></div>`;
  // ④ 更多（收起來，要用再點）
  let m='';
  if(!sOpen)m+=safeHTML;
  m+=sec('warn','⚠️','今天要注意',`<ul style="margin:0;padding-left:20px">${d.warn.map(w=>`<li>${esc(w)}</li>`).join('')}${dayStops(i).filter(s=>s.cl).map(s=>`<li style="color:var(--red)">🚫 ${esc(s.n)}：${esc(s.cl)}</li>`).join('')}</ul>${checkCard(i,true)}`,nW?`<span class="pill r">${nW}</span>`:'');
  m+=sec('route','🗺️','時間與路線',`${timeline(i)}${driveBar(i)}${routeMap(i)}<div class="muted">原本規劃：${esc(d.drive)}</div>${dayRoute(i)}`);
  {const il=ideaList(i);if(il)m+=sec('ideas','🌟','B 方案建議・在地推薦',il,`<span class="pill">${ideas(i).length}</span>`)}
  if(!simple())m+=sec('ab','☔','天候備案（A／B）',`<div class="seg" role="group" aria-label="行程方案"><button type="button" data-plan="A" class="${dayPlan(i)==='A'?'on':''}">A 正常行程</button><button type="button" data-plan="B" class="${dayPlan(i)==='B'?'on':''}">B 天候備案</button></div><p class="muted" style="margin:0">切換後四人同步。</p>`);
  m+=sec('info','💡','今天的實用資訊',`${d.info.map(([t,txt,...ls])=>`<h3>${esc(t)}</h3><div style="font-size:16px">${esc(txt)}</div>${ls.length?`<div class="links">${ls.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div>`:''}`).join('')}${i>=7?`<div class="btns"><button class="btn sm blue" type="button" data-tool="tax">退稅新制流程</button></div>`:''}`);
  if(ho)m+=sec('hotel','🏨','今晚住宿',hotelCard(ho,ho.n,i).replace(/^<div class="card">/,'<div>'));
  const tx=tixFor(i);if(tx&&!simple())m+=sec('tix','🎫','今天要用的票券',tx);
  if(!simple()){const mine=exps().filter(e=>e.d===d.d);const fd=fund().filter(e=>e.d===d.d&&e.kind!=='in');
    m+=sec('money','💴','今天的花費',`<div class="row2"><div class="stat"><div class="lbl">我自己 <span class="priv">只有我</span></div><div class="v">NT$ ${n0(mine.reduce((a,e)=>a+twd(e),0))}</div></div><div class="stat"><div class="lbl">公基金 <span class="shr">四人</span></div><div class="v">¥ ${n0(fd.reduce((a,e)=>a+jpy(e),0))}</div></div></div><div class="btns"><a class="btn sm" href="#money">去記帳</a></div>`);
    m+=sec('note','📝','今天的備註',`${dd.note?`<div style="white-space:pre-line">${esc(dd.note)}</div>`:'<p class="muted">還沒有備註</p>'}<div class="btns"><button class="btn sm" type="button" data-daynote="${i}">寫備註</button><a class="btn sm" href="#plan">調整行程</a></div>`)}
  h+=`<h3 class="more-h">更多（點一下展開）</h3>${m}`;
  h+=`<p class="muted" style="text-align:center;margin-top:14px">${simple()?'目前是「簡單模式」。要記帳、改行程，請到「工具」切換完整模式。':'目前是「完整模式」。'}</p>`;
  return h;
}
function tixFor(i){const t=[...tickets().filter(x=>+x.day===i),...Object.values(PV.ptix).filter(x=>+x.day===i&&!x.del)];if(!t.length)return'';return `<h3>今天要用的票券</h3><div class="links">${t.map(x=>`<a href="#tix" data-showtix="${esc(x.id)}">${esc(x.k)}・${esc(x.n)}</a>`).join('')}</div>`}
function stopList(l,edit,i){
  if(!l.length)return '<p class="empty">這天還沒有排地點</p>';const est=i!=null?planCheck(i).est:{};
  return `<ul class="tl">${l.map(s=>`<li class="${s.done?'done':''}"><div><div class="tm">${s.t?`<b>${esc(s.t)}</b>`:(est[s.id]!=null?`<b class="est">約 ${m2hm(est[s.id])}</b><span class="est">（預估）</span>`:'<b class="est">未排時間</b>')}<span class="pill">${esc(s.ty||'')}</span>${(s.plan||'A')==='B'?'<span class="pill r">備案</span>':''}${s.lock?'<span class="pill">固定</span>':''}</div><div class="nm">${esc(s.n)}</div>${edit?'':pic(s)}${s.hr?`<div class="ds">營業 ${esc(s.hr)}</div>`:''}${s.fee?`<div class="ds">${esc(s.fee)}</div>`:''}${s.ds?`<div class="ds">${esc(s.ds)}</div>`:''}${s.eld?`<div class="ds">長輩：${esc(s.eld)}</div>`:''}${s.ok?`<div class="ds"><span class="pill g">已確認營業 ${esc(s.ok)}</span></div>`:''}${s.wn?`<div class="wn">⚠ ${esc(s.wn)}</div>`:''}${boxCE(s)}${s.note?`<div class="nt">備註：${esc(s.note)}</div>`:''}${stopLinks(s,`<button type="button" data-edit="${esc(s.id)}">編輯 / 備註</button>`)}</div>
  ${edit?`<div class="mv"><button type="button" aria-label="上移" data-mv="${esc(s.id)}" data-dir="-1">▲</button><button type="button" aria-label="下移" data-mv="${esc(s.id)}" data-dir="1">▼</button></div>`:`<button type="button" class="ck ${popId===s.id?'pop':''}" aria-label="完成" data-done="${esc(s.id)}">${s.done?'<svg class="ckd" viewBox="0 0 24 24"><path pathLength="1" d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</button>`}</li>`).join('')}</ul>`}

/* ============ 行程 ============ */
function vPlan(){
  const pm=load('pmode')||'table',pt=load('ptab')||'days';
  let h=`<div class="seg big" role="group" aria-label="顯示方式"><button type="button" data-pm="table" class="${pm==='table'?'on':''}">📊 總表</button><button type="button" data-pm="day" class="${pm==='day'?'on':''}">🗓️ 每天</button></div>`;
  if(pm==='table'){
    h+=`<div class="seg" role="group" aria-label="總表種類"><button type="button" data-pt="days" class="${pt==='days'?'on':''}">十天總覽</button><button type="button" data-pt="stops" class="${pt==='stops'?'on':''}">全部站點</button></div>`;
    const now=curDayIdx();
    if(pt==='days'){
      h+=`<div class="tbl"><table class="xl"><thead><tr><th>天</th><th>圖</th><th>地點</th><th>主要景點</th><th>🏨 住宿</th><th>🚗 開車</th><th>提醒</th></tr></thead><tbody>${DAYS.map((d,i)=>{const l=dayStops(i),sp=l.filter(s=>s.ty!=='交通'&&s.ty!=='住宿'),c=planCheck(i),ho=hotelOf(i),hrs=d.noCar?d.driveH:c.driveMin/60,f=sp.find(s=>(T.PHOTO||{})[s.id]||s.img)||sp[0]||l[0],nW=c.warns.length;
        return `<tr class="${i===sel?'cur':''} ${i===now?'today':''}" data-goday="${i}"><th><b>${i+1}</b><small>${md(d.d)}（${wd(d.d)}）</small></th><td>${f?thumb(f):''}</td><td><b>${esc(dayDoc(i).city||d.city)}</b>${dayIcons(i)}</td><td>${sp.slice(0,3).map(s=>esc(s.n)).join('、')}${sp.length>3?`<span class="muted"> 等 ${sp.length} 站</span>`:''}${!sp.length?'<span class="muted">—</span>':''}</td><td>${ho?esc(ho.n):'—'}</td><td class="${hrs>4?'bad':''}">${d.noCar?'—':Math.round(hrs*10)/10+' 時'}</td><td>${nW?`<span class="pill r">⚠ ${nW}</span>`:'<span class="pill g">✓</span>'}</td></tr>`}).join('')}</tbody></table></div><p class="muted">表格可以左右滑；點任一列就打開那一天。</p>`;
    }else{
      const est={};DAYS.forEach((_,i)=>Object.assign(est,planCheck(i).est));
      h+=`<div class="tbl"><table class="xl"><thead><tr><th>天</th><th>時間</th><th>圖</th><th>地點</th><th>類型</th><th>營業時間</th><th>注意</th></tr></thead><tbody>${DAYS.map((d,i)=>dayStops(i).map((s,k)=>`<tr class="${i%2?'alt':''}" data-sview="${esc(s.id)}"><th>${k===0?`<b>${i+1}</b><small>${md(d.d)}</small>`:''}</th><td>${s.t?esc(s.t):(est[s.id]!=null?`<span class="muted">約${m2hm(est[s.id])}</span>`:'—')}</td><td>${thumb(s)}</td><td><b>${esc(s.n)}</b>${s.done?' ✅':''}</td><td>${(TYI[s.ty]||TYI['其他'])[0]} ${esc(s.ty||'')}</td><td>${esc(String(s.hr||'—').split('\n')[0])}</td><td>${s.wn?`<span style="color:var(--red)">⚠ ${esc(s.wn)}</span>`:''}${s.cl?`<div style="color:var(--red)">🚫 ${esc(s.cl)}</div>`:''}${s.ev?`<div style="color:#1b56a8">📢 ${esc(s.ev)}</div>`:''}</td></tr>`).join('')).join('')}</tbody></table></div><p class="muted">表格可以左右滑；點任一列看那一站的詳細資料。</p>`;
    }
    return h;
  }
  const mAll=load('planMapAll');
  h+=`<div class="card"><h2><span>${mAll?'全程路線':`第${sel+1}天路線・${md(DAYS[sel].d)}（${wd(DAYS[sel].d)}）`}</span><button class="btn sm" type="button" data-act="mapAll">${mAll?'看選取的這一天':'看全程'}</button></h2>${mAll?routeMap(null):routeMap(sel)+dayRoute(sel)}</div>`;
  const spots=i=>dayStops(i).filter(s=>s.ty!=='交通'&&s.ty!=='住宿').length;
  const day=(i,open)=>{const d=DAYS[i],all=dayStops(i),ho=hotelOf(i),n=spots(i);return `<details class="day" ${open?'open':''}><summary><span><span class="lbl">第${i+1}天・${md(d.d)}（${wd(d.d)}）${dayPlan(i)==='B'?'・備案 B':''}</span><br><b>${esc(dayDoc(i).city||d.city)}</b>${dayIcons(i)}</span><span class="pill" style="white-space:nowrap">${n?`當天景點有 ${n} 站`:'當天沒有排景點'}</span></summary><div class="in">
   <div class="muted">🏨 ${ho?esc(ho.n):'（不住宿）'}・🚗 ${esc(d.drive)}</div>${checkCard(i,true)}${i===sel&&!mAll?'':dayRoute(i)}${simple()?compactList(all,i):stopList(all,true,i)}${ideas(i).length?`<details class="card more ideas-in"><summary><span class="mi">🌟</span><span class="mt">B 方案建議・在地推薦</span><span class="pill">${ideas(i).length}</span><span class="chev">▾</span></summary><div class="mb">${ideaList(i)}</div></details>`:''}
   ${simple()?'':`<div class="btns"><button class="btn sm" type="button" data-addstop="${i}">＋新增地點</button><button class="btn sm" type="button" data-swap="${i}">和別天對調</button><button class="btn sm" type="button" data-hoteldays="${i}">住宿</button><button class="btn sm" type="button" data-daynote="${i}">這天的備註</button></div>`}</div></details>`};
  if(sel>0)h+=`<details class="day earlier"><summary><span><span class="lbl">前面的行程</span><br><b>第 1${sel>1?`–${sel}`:''} 天（點開查看）</b></span><span class="pill" style="white-space:nowrap">共 ${sel} 天</span></summary><div class="in">${DAYS.slice(0,sel).map((_,i)=>day(i,false)).join('')}</div></details>`;
  h+=day(sel,true);
  if(sel<DAYS.length-1)h+=`<h3 style="margin:18px 4px 8px">後面的行程</h3>`+DAYS.slice(sel+1).map((_,k)=>day(sel+1+k,false)).join('');
  if(!simple())h+=`<div class="card"><h2><span>行程調整</span><button class="btn sm" type="button" data-tool="log">${I.hist}修改紀錄 / 復原</button></h2><p class="muted" style="margin:0">點上方日期，下面就會展開那一天。地點可以新增、編輯、刪除、▲▼ 排序；整天可以和別天對調；標「固定」的是已付款或已預約的項目。</p></div>`;
  return h;
}
function stopForm(s){
  const isNew=!s;s=s||{id:'u'+uid(),day:sel,t:'',n:'',ty:'景點',plan:'A',o:(dayStopsAll(sel).slice(-1)[0]?.o??0)+10};
  sheet(isNew?'新增地點':'編輯地點',`<form id="fm">
  ${s.lock?'<div class="warn">這是固定項目（已付款或已預約）。改日期或刪除前請先確認訂單。</div>':''}
  <label class="f"><span>備註（每段行程都可以自己填）</span><textarea name="note" placeholder="例如：雪太大就改去白色戀人公園；這裡停車場在後門">${esc(s.note||'')}</textarea></label>
  <label class="f"><span>日期</span><select name="day">${DAYS.map((d,i)=>`<option value="${i}" ${+s.day===i?'selected':''}>第${i+1}天 ${md(d.d)} ${esc(d.city)}</option>`).join('')}</select></label>
  <div class="row2"><label class="f"><span>時間</span><input type="time" name="t" value="${esc(s.t)}"></label><label class="f"><span>屬於</span><select name="plan"><option value="A" ${(s.plan||'A')==='A'?'selected':''}>A 正常行程</option><option value="B" ${s.plan==='B'?'selected':''}>B 天候備案</option></select></label></div>
  <label class="f"><span>名稱 *</span><input name="n" required value="${esc(s.n)}" placeholder="例如：白色戀人公園"></label>
  <div class="row2"><label class="f"><span>類型</span><select name="ty">${['景點','購物','餐飲','住宿','交通','其他'].map(x=>`<option ${s.ty===x?'selected':''}>${x}</option>`).join('')}</select></label><label class="f"><span>已確認營業（日期）</span><input name="ok" value="${esc(s.ok||'')}" placeholder="例如 12/20 已查官網"></label></div>
  <div class="row2"><label class="f"><span>位置（估算車程用）</span><select name="p"><option value="">${(T.GEO||{})[s.id]?'內建位置':'（請選最近的地方）'}</option>${Object.entries(T.P).filter(([k])=>k!=='tpe').sort((a,b)=>a[1][0].localeCompare(b[1][0],'zh-Hant')).map(([k,v])=>`<option value="${k}" ${s.p===k?'selected':''}>${esc(v[0])}</option>`).join('')}</select></label><label class="f"><span>預計停留（分鐘）</span><input name="stay" type="number" inputmode="numeric" min="0" step="10" value="${esc(s.stay??'')}" placeholder="${STAY[s.ty]??30}"></label></div>
  <label class="f"><span>導航用地址或日文名稱</span><input name="q" value="${esc(s.q||'')}" placeholder="例如：白い恋人パーク"></label>
  <label class="f"><span>Google Maps 連結</span><input name="map" type="url" value="${esc(s.map||'')}" placeholder="https://maps.app.goo.gl/…"></label>
  <label class="f"><span>官網</span><input name="url" type="url" value="${esc(s.url||'')}" placeholder="https://"></label>
  <div class="row2"><label class="f"><span>營業時間</span><input name="hr" value="${esc(s.hr||'')}"></label><label class="f"><span>費用</span><input name="fee" value="${esc(s.fee||'')}"></label></div>
  <div class="row2"><label class="f"><span>電話</span><input name="tel" value="${esc(s.tel||'')}"></label><label class="f"><span>MAPCODE（車機用）</span><input name="mc" value="${esc(s.mc||'')}"></label></div>
  <label class="f"><span>長輩友善（步行、廁所、休息）</span><input name="eld" value="${esc(s.eld||'')}"></label>
  <label class="f"><span>說明</span><textarea name="ds">${esc(s.ds||'')}</textarea></label>
  <label class="f"><span>注意事項（紅字顯示）</span><input name="wn" value="${esc(s.wn||'')}"></label>
  <label class="chk"><input type="checkbox" name="lock" ${s.lock?'checked':''}>固定項目（已付款／已預約，移動前提醒）</label>
  <div class="btns"><button class="btn pri" type="submit">儲存</button>${isNew?'':`<button class="btn" type="button" id="delS">刪除</button>`}</div></form>`,b=>{
    b.querySelector('#fm').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const day=+f.day;f.lock=!!f.lock;
      const o=+s.day===day?s.o:((dayStopsAll(day).slice(-1)[0]?.o??0)+10);
      ['map','url'].forEach(k=>{if(f[k]&&!safeUrl(f[k]))f[k]=''});
      putSh('stops',s.id,{...s,...f,day,o});closeSheet();checkToast(day,'已儲存，旅伴那邊也會更新')};
    const d=b.querySelector('#delS');if(d)d.onclick=()=>{if(d.dataset.sure){putSh('stops',s.id,{...s,del:true});closeSheet();toast('已刪除；可在「修改紀錄」復原')}else{d.dataset.sure=1;d.textContent=s.lock?'固定項目！再按一次確認刪除':'再按一次確認刪除'}}});
}
function swapForm(i){
  sheet(`第${i+1}天 和哪一天對調？`,`<p class="muted">會把兩天「非固定」的地點整批交換（飛機、住宿、還車這類固定項目留在原日期）。</p><div class="links" style="gap:8px">${DAYS.map((d,j)=>j===i?'':`<button type="button" data-swapto="${j}" style="min-height:48px">第${j+1}天 ${md(d.d)} ${esc(d.city)}</button>`).join('')}</div>`,b=>{
    b.onclick=e=>{const j=e.target.closest('[data-swapto]')?.dataset.swapto;if(j===undefined)return;j2(+j)};
    function j2(j){const A=dayStopsAll(i).filter(s=>!s.lock),B=dayStopsAll(j).filter(s=>!s.lock);A.forEach(s=>putSh('stops',s.id,{...s,day:j}));B.forEach(s=>putSh('stops',s.id,{...s,day:i}));closeSheet();const wi=planCheck(i).warns.length,wj=planCheck(j).warns.length;toast(`已對調第${i+1}天和第${j+1}天`+(wi+wj?`。⚠ 有 ${wi+wj} 項要注意，請看「行程」`:''))}
  });
}
function hotelDaysForm(i){
  const hs=Object.values(hotels()).filter(h=>!h.del);const cur=hotelOf(i);
  sheet(`第${i+1}天 ${md(DAYS[i].d)} 住哪裡？`,`<div class="list">${hs.map(h=>`<div class="it"><span class="thumb">${I.bed}</span><div><b>${esc(h.n)}</b><div class="muted">${esc(h.addr||'')}</div></div><div style="display:flex;gap:6px"><button class="btn sm ${cur&&cur.id===h.id?'blue':''}" type="button" data-pickh="${esc(h.id)}">${cur&&cur.id===h.id?'目前':'選這間'}</button><button class="btn sm" type="button" data-edith="${esc(h.id)}">編輯</button></div></div>`).join('')}</div><div class="btns"><button class="btn blue" type="button" data-edith="">＋新增住宿（臨時改住別間）</button><button class="btn" type="button" data-pickh="__none">這晚不住宿</button></div>`,b=>{
    b.onclick=e=>{const p=e.target.closest('[data-pickh]');const ed=e.target.closest('[data-edith]');
      if(p){const id=p.dataset.pickh==='__none'?null:p.dataset.pickh;putSh('days','d'+i,{...dayDoc(i),hotel:id});closeSheet();toast('住宿已更新')}
      else if(ed){hotelForm(ed.dataset.edith?hotels()[ed.dataset.edith]:null,i)}};
  });
}
function hotelForm(h,i){
  const isNew=!h;h=h||{id:'h'+uid(),n:'',jp:'',addr:''};
  sheet(isNew?'新增住宿':'編輯住宿',`<form id="fm">${h.lock?'<div class="warn">這是已預約的住宿；改資料前請先確認訂單。</div>':''}
   <label class="f"><span>名稱 *</span><input name="n" required value="${esc(h.n)}"></label>
   <label class="f"><span>日文名稱</span><input name="jp" value="${esc(h.jp||'')}"></label>
   <label class="f"><span>日文地址（導航、給司機看）</span><input name="addr" value="${esc(h.addr||'')}"></label>
   <div class="row2"><label class="f"><span>入住</span><input name="in" value="${esc(h.in||'')}"></label><label class="f"><span>退房</span><input name="out" value="${esc(h.out||'')}"></label></div>
   <div class="row2"><label class="f"><span>確認碼</span><input name="code" value="${esc(h.code||'')}"></label><label class="f"><span>電話</span><input name="tel" value="${esc(h.tel||'')}"></label></div>
   <label class="f"><span>晚數說明</span><input name="nights" value="${esc(h.nights||'')}" placeholder="例如 12/31–1/3・3晚"></label>
   <label class="f"><span>房型</span><input name="room" value="${esc(h.room||'')}"></label>
   <label class="f"><span>停車</span><input name="park" value="${esc(h.park||'')}"></label>
   <label class="f"><span>備註</span><textarea name="note">${esc(h.note||'')}</textarea></label>
   <div class="btns"><button class="btn pri" type="submit">儲存</button>${isNew?'':'<button class="btn" type="button" id="delH">刪除</button>'}</div></form>`,b=>{
    b.querySelector('#fm').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));putSh('hotels',h.id,{...h,...f});if(isNew&&i!=null)putSh('days','d'+i,{...dayDoc(i),hotel:h.id});closeSheet();toast('住宿已儲存')};
    const d=b.querySelector('#delH');if(d)d.onclick=()=>{if(d.dataset.sure){putSh('hotels',h.id,{...h,del:true});closeSheet()}else{d.dataset.sure=1;d.textContent='再按一次確認刪除'}}});
}
function dayNoteForm(i){const dd=dayDoc(i);
  sheet(`第${i+1}天的備註`,`<form id="fm"><label class="f"><span>今天的標題（可改，例如改去別的城市）</span><input name="city" value="${esc(dd.city||DAYS[i].city)}"></label><label class="f"><span>備註（四人共享）</span><textarea name="note" placeholder="例如：暴風雪，改走 B 案；集合時間 8:00 飯店大廳">${esc(dd.note||'')}</textarea></label><div class="btns"><button class="btn pri" type="submit">儲存</button></div></form>`,b=>{
   b.querySelector('#fm').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));putSh('days','d'+i,{...dd,...f,city:f.city===DAYS[i].city?'':f.city});closeSheet()}})}
async function logSheet(){
  sheet('修改紀錄（共同資料）','<p class="muted">讀取中…</p>');
  try{const j=await api({a:'log',n:40});
    $('#shB').innerHTML=`<p class="muted">誰在什麼時候改了共同行程。按「復原」會回到那次修改之前的樣子；如果之後又有人改過同一筆，後來的修改也會被蓋掉。</p><div class="list">${j.rows.map(r=>`<div class="it"><span class="thumb">${esc({add:'新增',edit:'修改',delete:'刪除'}[r.action]||r.action)}</span><div><b>${esc(r.name||r.id)}</b><div class="muted">${esc(pname(r.by))}・${new Date(r.time).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}・${esc({stops:'行程',hotels:'住宿',tix:'票券',fund:'公基金',days:'每日',shop:'購物清單'}[r.col]||r.col)}</div></div><button class="btn sm" type="button" data-restore="${r.row}">復原</button></div>`).join('')||'<p class="empty">還沒有修改紀錄</p>'}</div>`;
  }catch(e){$('#shB').innerHTML='<p class="empty">要連上網路、用專屬連結打開，才能看修改紀錄。</p>'}
}

/* ============ 票券 ============ */
function vTix(){
  const kinds=['全部','機票','住宿','租車','門票','網卡','其他'];
  const all=[...tickets().map(t=>({...t,sh:1})),...Object.entries(PV.ptix).map(([id,t])=>({...t,id})).filter(t=>!t.del)].sort((a,b)=>(+a.day)-(+b.day));
  const list=tixFilter==='全部'?all:all.filter(t=>t.k===tixFilter);
  let h=`<div class="seg">${kinds.map(k=>`<button type="button" class="${tixFilter===k?'on':''}" data-tf="${k}">${k}</button>`).join('')}</div>
  <div class="card"><h2>離線查看</h2><p class="muted" style="margin:0">雪地收訊可能很差。出發前每個人在自己手機按一次，把票券、發票存到手機裡。</p><div class="btns"><button class="btn blue" type="button" data-act="cacheAll">全部存到本機</button><span class="muted" id="cacheS"></span></div></div>`;
  h+=list.map(t=>`<div class="card" id="tk-${esc(t.id)}"><h2><span>${esc(t.n)}</span><span>${t.sh?'<span class="shr">四人共享</span>':'<span class="priv">只有我</span>'} <span class="pill">${esc(t.k)}</span></span></h2><div class="lbl">第${+t.day+1}天・${md(DAYS[+t.day]?.d||DAYS[0].d)}</div>
   ${t.code?`<div style="margin:6px 0"><span class="lbl">訂單 / 確認碼</span><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="code">${esc(t.code)}</span><button class="btn sm" type="button" data-copy="${esc(t.code)}">複製</button></div></div>`:''}
   ${t.ds?`<div style="white-space:pre-line;font-size:15px">${esc(t.ds)}</div>`:''}
   ${(t.files||[]).length?`<div class="links" style="gap:8px">${t.files.map(f=>fileThumb(f)).join('')}</div>`:''}
   ${safeUrl(t.url)?`<div class="links"><a href="${esc(t.url)}" target="_blank" rel="noopener">官方 / 訂單頁</a></div>`:''}
   <div class="links"><button type="button" data-edittix="${esc(t.id)}" data-sh="${t.sh?1:0}">編輯 / 加附件</button></div></div>`).join('')||'<p class="empty">這個分類還沒有票券</p>';
  h+=`<p class="muted">有些票券是動態 QR Code，要在官方 App 出示才有效，截圖不一定能用。</p>`;
  return h;
}
function tixForm(t,shared){
  const isNew=!t;t=t||{id:'u'+uid(),k:'門票',n:'',day:sel,code:'',ds:'',files:[]};let sh=isNew?true:!!shared;
  let files=[...(t.files||[])];
  const fl=()=>files.map((f,i)=>`<span style="display:inline-flex;flex-direction:column;gap:4px;align-items:center">${fileThumb(f)}<button type="button" class="btn sm ghost" data-rmf="${i}">移除</button></span>`).join('');
  sheet(isNew?'新增票券':'編輯票券',`<form id="fm">
   ${isNew?`<div class="seg"><button type="button" data-scope="1" class="on">四人共享（訂房、租車、團體票）</button><button type="button" data-scope="0">只有我（個人票券）</button></div>`:`<p>${sh?'<span class="shr">四人共享</span>':'<span class="priv">只有我看得到，只存在這支手機</span>'}</p>`}
   <div class="row2"><label class="f"><span>類型</span><select name="k">${['機票','住宿','租車','門票','網卡','其他'].map(x=>`<option ${t.k===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <label class="f"><span>使用日</span><select name="day">${DAYS.map((d,i)=>`<option value="${i}" ${+t.day===i?'selected':''}>${md(d.d)}</option>`).join('')}</select></label></div>
   <label class="f"><span>名稱 *</span><input name="n" required value="${esc(t.n)}"></label>
   <label class="f"><span>訂單編號 / 確認碼</span><input name="code" value="${esc(t.code||'')}"></label>
   <label class="f"><span>預約資訊、使用條件、備註</span><textarea name="ds">${esc(t.ds||'')}</textarea></label>
   <label class="f"><span>連結</span><input name="url" type="url" value="${esc(t.url||'')}"></label>
   <label class="f"><span>附件（圖片 / PDF，可多選）</span><input type="file" id="ff" accept="image/*,application/pdf" multiple></label>
   <div class="links" id="fls" style="gap:10px">${fl()}</div><p class="muted" id="upS"></p>
   <div class="btns"><button class="btn pri" type="submit">儲存</button>${isNew?'':`<button class="btn" type="button" id="delT">刪除</button>`}</div></form>`,b=>{
    b.querySelectorAll('[data-scope]').forEach(x=>x.onclick=()=>{sh=x.dataset.scope==='1';b.querySelectorAll('[data-scope]').forEach(y=>y.classList.toggle('on',y===x))});
    const redraw=()=>{b.querySelector('#fls').innerHTML=fl();hydrate()};
    b.querySelector('#ff').onchange=async e=>{const st=b.querySelector('#upS');for(const f of e.target.files){st.textContent='處理中：'+f.name;files.push(await storeFile(f,sh));redraw()}st.textContent=sh?(files.some(f=>f.pending)?'有檔案還沒上傳（離線），請有網路時重新加一次':'已上傳到共用雲端，並在這支手機存一份'):'只存在這支手機';e.target.value=''};
    b.querySelector('#fls').onclick=e=>{const i=e.target.dataset.rmf;if(i!==undefined){files.splice(+i,1);redraw()}};
    b.querySelector('#fm').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));if(f.url&&!safeUrl(f.url))f.url='';const rec={...t,...f,day:+f.day,files};
      if(sh)putSh('tix',t.id,rec);else putPv('ptix',t.id,rec);closeSheet();toast('票券已儲存')};
    const d=b.querySelector('#delT');if(d)d.onclick=()=>{if(d.dataset.sure){if(sh)putSh('tix',t.id,{...t,del:true});else delPv('ptix',t.id);closeSheet()}else{d.dataset.sure=1;d.textContent='再按一次確認刪除'}};
  });
}
async function cacheAll(){
  const recs=[...tickets().flatMap(t=>t.files||[]),...Object.values(PV.ptix).flatMap(t=>t.files||[]),...fund().map(e=>e.photo).filter(Boolean)];let ok=0;const s=$('#cacheS');
  for(const r of recs){if(await fileBlob(r))ok++;if(s)s.textContent=`已存 ${ok}/${recs.length}`}
  toast(recs.length?`已把 ${ok}/${recs.length} 個檔案存到這支手機`:'目前還沒有附件');
}

/* ============ 記帳 ============ */
function evalExpr(s){const m=(s||'').replace(/−/g,'-').match(/-?[\d.]+|[+-]/g);if(!m)return 0;let t=0,op='+';for(const x of m){if(x==='+'||x==='-'){op=x;continue}const n=parseFloat(x)||0;t=op==='+'?t+n:t-n}return t}
function calcHTML(){
  const v=evalExpr(calc.s),res=calc.dir==='j'?v*rate:v/rate;
  return `<details class="calc" id="calc" ${calc.open?'open':''}><summary><span style="display:flex;align-items:center;gap:10px"><span class="hanko">円<br>元</span>日幣 ⇄ 台幣 計算機</span><span class="lbl">${calc.open?'收起 ▲':'展開 ▼'}</span></summary>
  <div class="cbody"><div class="disp"><div class="rt"><span>匯率 1 円 = NT$</span><input id="rate" inputmode="decimal" value="${rate}" aria-label="匯率"></div>
  <div class="from">${calc.dir==='j'?'¥':'NT$'} ${esc(calc.s||'0')}</div><div class="to">${calc.dir==='j'?'NT$':'¥'} ${calc.dir==='j'?(Math.round(res*10)/10).toLocaleString('zh-TW'):Math.round(res).toLocaleString('zh-TW')}</div></div>
  <div class="keys">${['7','8','9','C','4','5','6','⌫','1','2','3','+','00','0','.','−'].map(k=>`<button type="button" data-k="${k}" class="${'C⌫+−'.includes(k)?'op':''}">${k}</button>`).join('')}
  <button type="button" data-k="tax" class="op" style="font-size:15px">+10% 稅</button><button type="button" data-k="swap" class="op" style="font-size:14px">⇄ ${calc.dir==='j'?'台→日':'日→台'}</button><button type="button" data-k="rec" class="eq" style="grid-column:span 2;font-size:16px">用這個金額記一筆</button></div></div></details>`}
function vMoney(){
  let h=calcHTML();
  h+=`<div class="seg">${[['me','我的花費'],['fund','公基金'],['tax','退稅'],['sum','彙整']].map(([k,n])=>`<button type="button" class="${moneyTab===k?'on':''}" data-mt="${k}">${n}</button>`).join('')}</div>`;
  if(moneyTab==='me')h+=vMine();else if(moneyTab==='fund')h+=vFund();else if(moneyTab==='tax')h+=vTax();else h+=vSum();
  return h;
}
function vMine(){
  const d=DAYS[sel].d,all=exps(),day=all.filter(e=>e.d===d);
  const byDay=DAYS.map(x=>[x,all.filter(e=>e.d===x.d).reduce((a,e)=>a+twd(e),0)]);const mx=Math.max(1,...byDay.map(x=>x[1]));
  let h=`<div class="card"><h2><span>${md(d)}（${wd(d)}）我的花費</span><span class="priv">只有我看得到</span></h2><div class="big">NT$ ${n0(day.reduce((a,e)=>a+twd(e),0))}</div><div class="muted">≈ ¥ ${n0(day.reduce((a,e)=>a+jpy(e),0))}・${day.length} 筆・換天請點最上面的日期</div></div>`;
  h+=expList(day,'這天還沒有記錄。按右下角「＋記一筆」，或「拍發票」直接拍照記帳。');
  h+=`<div class="card"><h2>每天花費</h2>${byDay.map(([x,v])=>`<button type="button" data-day="${DAYS.indexOf(x)}" style="all:unset;cursor:pointer;display:grid;grid-template-columns:3.4em minmax(0,1fr) 6.5em;gap:8px;align-items:center;margin:6px 0;font-size:14px;width:100%"><span>${md(x.d)}</span><div class="bar-h"><i style="width:${v/mx*100}%"></i></div><span class="num">NT$ ${n0(v)}</span></button>`).join('')}<div class="muted">全程合計 NT$ ${n0(all.reduce((a,e)=>a+twd(e),0))}</div></div>`;
  return h;
}
function expList(l,empty){
  if(!l.length)return `<div class="card"><p class="empty">${empty}</p></div>`;
  return `<div class="card"><div class="list">${l.slice().reverse().map(e=>`<div class="it">${e.photo?fileThumb(e.photo):`<span class="thumb">${esc(e.cat||'')}</span>`}
   <button type="button" data-editexp="${esc(e.id)}" style="all:unset;cursor:pointer;display:block"><b>${esc(e.note||e.cat||'')}</b><div class="muted">${esc(e.t||'')}・${esc(e.cat||'')}${e.place?'・'+esc(e.place):''}</div></button>
   <div class="num"><b>${e.cur==='JPY'?'¥':'NT$'} ${n0(e.amt)}</b><div class="muted">${e.cur==='JPY'?'≈ NT$ '+n0(twd(e)):'≈ ¥ '+n0(jpy(e))}</div></div></div>`).join('')}</div></div>`;
}
function settle(){
  const f=fund();const per={};PEOPLE.forEach(p=>per[p.id]={paid:0,share:0});
  for(const e of f){const v=jpy(e);
    if(e.kind==='in'){if(per[e.who])per[e.who].paid+=v}
    else{const sp=(e.split&&e.split.length?e.split:PEOPLE.map(p=>p.id));sp.forEach(id=>{if(per[id])per[id].share+=v/sp.length});if(e.kind==='adv'&&per[e.who])per[e.who].paid+=v}}
  const cashIn=f.filter(e=>e.kind==='in').reduce((a,e)=>a+jpy(e),0),cashOut=f.filter(e=>e.kind==='out').reduce((a,e)=>a+jpy(e),0);
  return{per,cashIn,cashOut,adv:f.filter(e=>e.kind==='adv').reduce((a,e)=>a+jpy(e),0)};
}
function vFund(){
  const s=settle(),f=fund();
  let h=`<div class="card"><h2><span>公基金</span><span class="shr">四人共享</span></h2><div class="lbl">現金餘額</div><div class="big" style="color:${s.cashIn-s.cashOut<0?'var(--red)':'var(--ink)'}">¥ ${n0(s.cashIn-s.cashOut)}</div><div class="muted">≈ NT$ ${n0((s.cashIn-s.cashOut)*rate)}</div>
   <div class="grid3" style="margin-top:10px"><div class="stat"><div class="lbl">入金</div><div class="v">¥${n0(s.cashIn)}</div></div><div class="stat"><div class="lbl">公基金付</div><div class="v">¥${n0(s.cashOut)}</div></div><div class="stat"><div class="lbl">個人代墊</div><div class="v">¥${n0(s.adv)}</div></div></div>
   <h3>結算（日幣）</h3><table><thead><tr><th>旅伴</th><th class="num">已出</th><th class="num">應分攤</th><th class="num">差額</th></tr></thead><tbody>${PEOPLE.map(p=>{const x=s.per[p.id],df=x.paid-x.share;return `<tr><td>${esc(p.n)}</td><td class="num">${n0(x.paid)}</td><td class="num">${n0(x.share)}</td><td class="num" style="color:${df<0?'var(--red)':'var(--ok)'}">${df>=0?'+':''}${n0(df)}</td></tr>`}).join('')}</tbody></table>
   <p class="muted">已出 = 入金 + 個人代墊。差額正數＝最後要拿回，負數＝要補錢。分攤可以每筆指定哪幾個人。</p>
   <div class="btns"><button class="btn blue" type="button" data-fund="in">＋入金</button><button class="btn" type="button" data-fund="out">＋公基金付款</button><button class="btn" type="button" data-fund="adv">＋我先代墊</button></div></div>`;
  const g={};f.forEach(e=>(g[e.d]=g[e.d]||[]).push(e));
  h+=Object.keys(g).sort().reverse().map(d=>`<div class="card"><h2><span>${md(d)}（${wd(d)}）</span></h2><div class="list">${g[d].slice().reverse().map(e=>`<div class="it">${e.photo?fileThumb(e.photo):`<span class="thumb">${esc({in:'入金',out:'支出',adv:'代墊'}[e.kind])}</span>`}<button type="button" data-editfund="${esc(e.id)}" style="all:unset;cursor:pointer;display:block"><b>${esc(e.note||e.cat||'')}</b><div class="muted">${esc(e.t||'')}・${esc(pname(e.who))}・${esc({in:'入金',out:'公基金付',adv:'個人代墊'}[e.kind])}${e.kind!=='in'&&e.split&&e.split.length&&e.split.length<4?'・分攤：'+e.split.map(pname).join('、'):''}</div></button><div class="num"><b>${e.cur==='JPY'?'¥':'NT$'} ${n0(e.amt)}</b></div></div>`).join('')}</div></div>`).join('')||'<div class="card"><p class="empty">還沒有公基金紀錄</p></div>';
  return h;
}
function vTax(){
  const l=Object.entries(PV.tax).map(([id,r])=>({...r,id}));
  const st=['已購買','海關已確認','已退款'];
  let h=`<div class="card"><h2><span>我的退稅追蹤</span><span class="priv">只有我看得到</span></h2><p class="muted" style="margin:0 0 8px">2026/11 起的新制：先付含稅價，出境時讓海關確認，店家才退款。每買一筆免稅商品就記下來，回國後確認有沒有入帳。</p>
   <div class="grid3">${st.map(s=>`<div class="stat"><div class="lbl">${s}</div><div class="v">${l.filter(x=>(x.st||'已購買')===s).length}</div></div>`).join('')}</div>
   <div class="btns"><button class="btn blue" type="button" data-taxadd="">＋記一筆免稅購物</button><button class="btn" type="button" data-tool="tax">新制流程說明</button></div></div>`;
  h+=l.length?`<div class="card"><div class="list">${l.map(x=>`<div class="it"><span class="thumb">${esc((x.st||'已購買').slice(0,2))}</span><button type="button" data-taxadd="${esc(x.id)}" style="all:unset;cursor:pointer;display:block"><b>${esc(x.store||'')}</b><div class="muted">${md(x.d)}・${esc(x.how||'')}・預計退 ¥${n0(x.ref)}</div></button><div class="num"><b>¥ ${n0(x.amt)}</b><div class="muted">${esc(x.st||'已購買')}</div></div></div>`).join('')}</div></div>`:'';
  return h;
}
function vSum(){
  const all=exps(),tot=all.reduce((a,e)=>a+twd(e),0);const s=settle();
  const cats={};all.forEach(e=>cats[e.cat]=(cats[e.cat]||0)+twd(e));const mx=Math.max(1,...Object.values(cats));
  const preTot=T.PRE.reduce((a,p)=>a+p[2],0),prePer=T.PRE.reduce((a,p)=>a+p[3],0);
  let h=`<div class="card"><h2><span>我的旅費彙整</span><span class="priv">只有我看得到</span></h2><div class="big">NT$ ${n0(tot)}</div><div class="muted">共 ${all.length} 筆・另外公基金我的分攤 ¥${n0(s.per[ME]?.share||0)}</div>
   <h3>分類</h3>${Object.keys(cats).sort((a,b)=>cats[b]-cats[a]).map(k=>`<div style="display:grid;grid-template-columns:4em minmax(0,1fr) 6.5em;gap:8px;align-items:center;margin:6px 0;font-size:14px"><span>${esc(k)}</span><div class="bar-h"><i style="width:${cats[k]/mx*100}%"></i></div><span class="num">NT$ ${n0(cats[k])}</span></div>`).join('')||'<p class="empty">還沒有記錄</p>'}
   <div class="btns"><button class="btn blue" type="button" data-act="csv">下載我的記帳（Excel 可開）</button><button class="btn" type="button" data-act="report">下載完整資訊表（含發票照片）</button><button class="btn" type="button" data-act="fundcsv">下載公基金明細</button></div></div>`;
  h+=`<div class="card"><h2>完整資訊表</h2><div class="scroll"><table><thead><tr><th>日期</th><th>時間</th><th>地點</th><th>類別</th><th class="num">金額</th><th class="num">台幣</th><th>備註</th></tr></thead><tbody>${all.map(e=>`<tr><td>${md(e.d)}</td><td>${esc(e.t)}</td><td>${esc(e.place||'')}${e.gps?'<br><a href="'+esc(gmap(e.gps.join(',')))+'" target="_blank" rel="noopener">GPS</a>':''}</td><td>${esc(e.cat)}</td><td class="num">${e.cur==='JPY'?'¥':'NT$'} ${n0(e.amt)}</td><td class="num">${n0(twd(e))}</td><td>${esc(e.note||'')}${e.photo?'（有發票）':''}</td></tr>`).join('')||'<tr><td colspan="7" class="empty">還沒有記錄</td></tr>'}</tbody></table></div></div>`;
  h+=`<div class="card"><h2><span>行前已付費用</span><span class="lbl">來自「旅費」分頁</span></h2><div class="scroll"><table><thead><tr><th>項目</th><th class="num">總計</th><th class="num">單人</th></tr></thead><tbody>${T.PRE.map(p=>`<tr><td>${esc(p[0])}<div class="muted">${esc(p[1])}</div></td><td class="num">${n0(p[2])}</td><td class="num">${n0(p[3])}</td></tr>`).join('')}<tr><td><b>合計</b></td><td class="num"><b>${n0(preTot)}</b></td><td class="num"><b>${n0(prePer)}</b></td></tr></tbody></table></div><p class="muted">單位：台幣，沿用原表單公式。旅平險還沒填。</p></div>`;
  return h;
}
function expForm(e,auto){
  const di=curDayIdx(),dd=di>=0?DAYS[di].d:DAYS[sel].d,city=(DAYS[di>=0?di:sel].city.split('→').pop()||'').trim();
  const isNew=!e;e=e||{id:'e'+uid(),d:dd,t:jstHM(),amt:'',cur:'JPY',cat:'餐飲',place:city,note:'',rate};
  if(auto){const{pick,...a}=auto;Object.assign(e,a)}
  let photo=e.photo||null;
  sheet(isNew?'記一筆（只有我看得到）':'編輯記錄',`<form id="fm"><p><span class="priv">個人花費只存在這支手機，旅伴看不到</span></p>
   <div class="row2"><label class="f"><span>金額 *</span><input name="amt" inputmode="decimal" required value="${esc(e.amt)}" style="font-size:22px;font-weight:900"></label>
   <label class="f"><span>幣別</span><select name="cur"><option value="JPY" ${e.cur==='JPY'?'selected':''}>日幣 ¥</option><option value="TWD" ${e.cur==='TWD'?'selected':''}>台幣 NT$</option></select></label></div>
   <label class="f"><span>類別</span><select name="cat">${T.CATS.map(c=>`<option ${e.cat===c?'selected':''}>${c}</option>`).join('')}</select></label>
   <div class="row2"><label class="f"><span>日期</span><input type="date" name="d" value="${esc(e.d)}"></label><label class="f"><span>時間</span><input type="time" name="t" value="${esc(e.t)}"></label></div>
   <label class="f"><span>地點</span><input name="place" value="${esc(e.place||'')}"></label>
   <label class="f"><span>品項 / 備註</span><input name="note" value="${esc(e.note||'')}" placeholder="例如：豚丼午餐"></label>
   <label class="f"><span>發票 / 收據照片</span><input type="file" id="pf" accept="image/*" capture="environment"></label>
   <div id="ph" class="links">${photo?fileThumb(photo):''}</div><p class="muted" id="phS">${e.gps?`位置：${e.gps[0]}, ${e.gps[1]}`:''}${e.shot?`<br>拍攝時間：${esc(e.shot)}`:''}</p>
   <div class="btns"><button class="btn pri" type="submit">儲存</button>${isNew?'':'<button class="btn" type="button" id="delE">刪除</button>'}</div></form>`,b=>{
    const fm=b.querySelector('#fm'),pf=b.querySelector('#pf');
    pf.onchange=async()=>{const f=pf.files[0];if(!f)return;const st=b.querySelector('#phS');st.textContent='處理照片中…';
      const [x,g]=await Promise.all([f.arrayBuffer().then(exif),geo()]);
      if(x.dt){const[dp,tp]=x.dt.split(' ');e.shot=x.dt;fm.d.value=dp.replace(/:/g,'-');fm.t.value=(tp||'').slice(0,5)}else e.shot=new Date().toLocaleString('zh-TW');
      e.gps=x.gps||g||null;
      photo=await storeFile(f,false);b.querySelector('#ph').innerHTML=fileThumb(photo);hydrate();
      st.innerHTML=`拍攝時間：${esc(e.shot)}`+(e.gps?`<br>位置：${e.gps[0]}, ${e.gps[1]} <a href="${esc(gmap(e.gps.join(',')))}" target="_blank" rel="noopener">看地圖</a>`:'<br>沒有取得位置，地點已帶入今天的城市');};
    fm.onsubmit=ev=>{ev.preventDefault();const f=Object.fromEntries(new FormData(fm));const amt=parseFloat(String(f.amt).replace(/[,，]/g,''));if(!(amt>0)){toast('請輸入金額');return}
      putPv('exp',e.id,{...e,...f,amt,rate:isNew?rate:(e.rate||rate),photo});closeSheet();toast('已記錄（只有你看得到）')};
    const d=b.querySelector('#delE');if(d)d.onclick=()=>{if(d.dataset.sure){delPv('exp',e.id);closeSheet()}else{d.dataset.sure=1;d.textContent='再按一次確認刪除'}};
    if(auto&&auto.pick)setTimeout(()=>pf.click(),60);
  });
}
function fundForm(e,kind){
  const di=curDayIdx(),dd=di>=0?DAYS[di].d:DAYS[sel].d;
  const isNew=!e;e=e||{id:'f'+uid(),kind,d:dd,t:jstHM(),amt:'',cur:'JPY',cat:kind==='in'?'入金':'餐飲',who:ME||'hq',note:'',split:PEOPLE.map(p=>p.id),rate};
  let photo=e.photo||null;const K={in:'入金（放錢進公基金）',out:'公基金付款',adv:'個人先代墊公費'};
  sheet((isNew?'':'編輯：')+K[e.kind],`<form id="fm"><p><span class="shr">四人共享</span></p>
   <div class="row2"><label class="f"><span>金額 *</span><input name="amt" inputmode="decimal" required value="${esc(e.amt)}" style="font-size:22px;font-weight:900"></label>
   <label class="f"><span>幣別</span><select name="cur"><option value="JPY" ${e.cur==='JPY'?'selected':''}>日幣 ¥</option><option value="TWD" ${e.cur==='TWD'?'selected':''}>台幣 NT$</option></select></label></div>
   <label class="f"><span>${e.kind==='in'?'誰放的錢':e.kind==='adv'?'誰先代墊':'經手人'}</span><select name="who">${PEOPLE.map(p=>`<option value="${p.id}" ${e.who===p.id?'selected':''}>${p.n}</option>`).join('')}</select></label>
   ${e.kind==='in'?'':`<label class="f"><span>類別</span><select name="cat">${T.CATS.map(c=>`<option ${e.cat===c?'selected':''}>${c}</option>`).join('')}</select></label>
   <div class="f"><span>誰要分攤</span><div class="cbx">${PEOPLE.map(p=>`<label><input type="checkbox" name="sp" value="${p.id}" ${(e.split||[]).includes(p.id)?'checked':''}>${p.n}</label>`).join('')}</div></div>`}
   <div class="row2"><label class="f"><span>日期</span><input type="date" name="d" value="${esc(e.d)}"></label><label class="f"><span>時間</span><input type="time" name="t" value="${esc(e.t)}"></label></div>
   <label class="f"><span>備註</span><input name="note" value="${esc(e.note||'')}" placeholder="例如：12/31 加油、晚餐 4 人"></label>
   ${e.kind==='in'?'':`<label class="f"><span>收據照片（共享）</span><input type="file" id="pf" accept="image/*" capture="environment"></label><div id="ph" class="links">${photo?fileThumb(photo):''}</div>`}
   <div class="btns"><button class="btn pri" type="submit">儲存</button>${isNew?'':'<button class="btn" type="button" id="delF">刪除</button>'}</div></form>`,b=>{
    const fm=b.querySelector('#fm'),pf=b.querySelector('#pf');
    if(pf)pf.onchange=async()=>{const f=pf.files[0];if(!f)return;b.querySelector('#ph').textContent='上傳中…';photo=await storeFile(f,true);b.querySelector('#ph').innerHTML=fileThumb(photo);hydrate()};
    fm.onsubmit=ev=>{ev.preventDefault();const fd=new FormData(fm);const f=Object.fromEntries(fd);const amt=parseFloat(String(f.amt).replace(/[,，]/g,''));if(!(amt>0)){toast('請輸入金額');return}
      const split=fd.getAll('sp');if(e.kind!=='in'&&!split.length){toast('至少勾一位分攤的人');return}delete f.sp;
      putSh('fund',e.id,{...e,...f,amt,split:e.kind==='in'?[]:split,rate:isNew?rate:(e.rate||rate),photo});closeSheet();toast('公基金已記錄，四人都看得到')};
    const d=b.querySelector('#delF');if(d)d.onclick=()=>{if(d.dataset.sure){putSh('fund',e.id,{...e,del:true});closeSheet()}else{d.dataset.sure=1;d.textContent='再按一次確認刪除'}};
  });
}
function taxForm(x){
  const isNew=!x;x=x||{id:'x'+uid(),d:DAYS[Math.max(0,curDayIdx())].d,store:'',amt:'',ref:'',how:'',st:'已購買',note:''};
  sheet(isNew?'記一筆免稅購物':'編輯退稅紀錄',`<form id="fm"><p><span class="priv">只有我看得到</span></p>
   <label class="f"><span>店家 *</span><input name="store" required value="${esc(x.store)}"></label>
   <div class="row2"><label class="f"><span>購買金額（含稅 ¥）</span><input name="amt" inputmode="numeric" value="${esc(x.amt)}"></label><label class="f"><span>預計退稅（¥）</span><input name="ref" inputmode="numeric" value="${esc(x.ref)}" placeholder="約 10% 或 8%"></label></div>
   <div class="row2"><label class="f"><span>購買日</span><input type="date" name="d" value="${esc(x.d)}"></label><label class="f"><span>退款方式</span><input name="how" value="${esc(x.how)}" placeholder="退到信用卡／現金／App"></label></div>
   <label class="f"><span>進度</span><select name="st">${['已購買','海關已確認','已退款'].map(s=>`<option ${x.st===s?'selected':''}>${s}</option>`).join('')}</select></label>
   <label class="f"><span>備註</span><input name="note" value="${esc(x.note||'')}"></label>
   <div class="btns"><button class="btn pri" type="submit">儲存</button>${isNew?'':'<button class="btn" type="button" id="delX">刪除</button>'}</div></form>`,b=>{
    b.querySelector('#fm').onsubmit=ev=>{ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target));if(!f.ref&&f.amt)f.ref=Math.round(+f.amt/11);putPv('tax',x.id,{...x,...f});closeSheet()};
    const d=b.querySelector('#delX');if(d)d.onclick=()=>{delPv('tax',x.id);closeSheet()}});
}

/* ============ 工具 ============ */
function vTools(){
  const all=[['sos','緊急電話','sos'],['jp','日文情境卡','talk'],['hotels','所有住宿','bed'],['apps','天氣・路況・交通','snow'],['calc','日幣換算','yen'],['tour','使用教學','user'],['tax','退稅新制','tax'],['chk','我的行前清單','list'],['remind','時間提醒','cal'],['car','租車資料卡','car'],['shop','購物代買清單','bag'],['log','修改紀錄','hist'],['me','我的身分與同步','user'],['backup','備份與離線手冊','save']];
  const keep=['sos','jp','hotels','apps','calc','tour','me'];
  const T2=simple()?all.filter(x=>keep.includes(x[0])):all;
  return `<div class="card modecard"><h2>畫面模式</h2><div class="seg" role="group" aria-label="畫面模式"><button type="button" data-mode="simple" class="${simple()?'on':''}">👀 簡單模式</button><button type="button" data-mode="full" class="${simple()?'':'on'}">🧰 完整模式</button></div><p class="muted" style="margin:0">${simple()?'只看行程、導航、緊急電話。要記帳、看票券、改行程，請切到完整模式。':'所有功能都打開：記帳、票券、改行程。'}每支手機各自記住。</p></div>
  <div class="card"><h2>常用工具</h2><div class="grid3">${T2.map(([k,n,i])=>`<button type="button" class="tool" data-tool="${k}">${I[i]||''}${n}</button>`).join('')}</div></div>`+calcHTML();
}
function tool(k){
  if(k==='tour'){location.hash='today';setTimeout(()=>startTour(true),300);return}
  if(k==='calc'){const here=$('#calc');if(here){here.open=true;calc.open=true;save('calcOpen',true);here.scrollIntoView({block:'start'});return}location.hash='money';calc.open=true;save('calcOpen',true);setTimeout(()=>{const c=$('#calc');c&&c.scrollIntoView()},60);return}
  if(k==='sos')return sheet('緊急電話',`<table><tbody>${T.EMERG.map(([n,s,t])=>`<tr><td>${esc(n)}</td><td style="white-space:nowrap">${t?`<a href="tel:${esc(t)}" style="font-size:19px;font-weight:900">${esc(s)}</a>`:`<b>${esc(s)}</b>`}</td></tr>`).join('')}</tbody></table>
   <h3>今晚住宿</h3>${hotelOf(Math.max(0,curDayIdx()))?`<div class="jp addr">${esc(hotelOf(Math.max(0,curDayIdx())).addr)}</div>`:'—'}
   <h3>出事故時</h3><p class="muted">先確保安全、打 110 報警（保險理賠一定要有警察紀錄）、有人受傷打 119，再打給租車公司。人身傷害要有醫生正式診斷。</p>
   <div class="links"><a href="https://www.jnto.go.jp/emergency/" target="_blank" rel="noopener">JNTO 緊急應變</a><a href="https://www.jma.go.jp/bosai/warning/" target="_blank" rel="noopener">氣象廳警報</a><a href="https://www.roc-taiwan.org/jpokd/" target="_blank" rel="noopener">札幌分處官網</a></div><p class="muted">建議每個人都下載觀光廳的「Safety tips」App（有中文地震／大雪警報）。</p>`);
  if(k==='jp')return sheet('日文情境卡',`<p class="muted">點一下放大給對方看。</p><div class="list">${T.JPCARDS.map((c,i)=>`<button type="button" data-card="${i}" style="all:unset;cursor:pointer;display:block;padding:10px 0;border-top:1px solid var(--line)"><div class="jp" style="font-size:18px;font-weight:700">${esc(c[0])}</div><div class="muted">${esc(c[1])}</div></button>`).join('')}</div>`);
  if(k==='tax')return sheet('日本退稅（2026/11 起新制）',`${T.TAXFREE.map(([t,x])=>`<h3>${esc(t)}</h3><p style="margin:0 0 6px">${esc(x)}</p>`).join('')}<div class="links"><a href="https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html" target="_blank" rel="noopener">觀光廳：退稅新制說明</a><a href="https://www.vjw.digital.go.jp/" target="_blank" rel="noopener">Visit Japan Web</a></div><div class="btns"><button class="btn blue" type="button" data-gotax>到「記帳 → 退稅」追蹤</button></div>`,b=>{b.querySelector('[data-gotax]').onclick=()=>{closeSheet();moneyTab='tax';location.hash='money';rerender()}});
  if(k==='chk')return chkSheet();
  if(k==='remind')return sheet('時間提醒',`<p class="muted">網頁沒辦法主動推播。iPhone：按「下載行事曆檔」加進行事曆；Android：每一項按「加到 Google 日曆」。提醒前 1 小時會跳通知。</p><table><tbody>${T.REMIND.map(r=>`<tr><td style="white-space:nowrap">${md(r[0])} <b>${r[1]}</b></td><td>${esc(r[3])}<div class="links"><a href="${esc(gcal(r))}" target="_blank" rel="noopener">加到 Google 日曆</a></div></td></tr>`).join('')}</tbody></table><div class="btns"><button class="btn blue" type="button" data-act="ics">下載行事曆檔（.ics）</button></div><p class="muted">行事曆裡的時間不會跟著工具更新；行程大改時要手動調整。</p>`);
  if(k==='car'){const C=T.CAR||{};return sheet('租車資料卡',`<dl class="kv"><dt>公司</dt><dd class="jp">${esc(C.co)}</dd><dt>訂單</dt><dd class="code">${esc((tickets().find(t=>t.id==='t3')||{}).code||'（用專屬連結連上後顯示）')}</dd><dt>車款</dt><dd>${esc(C.model)}</dd><dt>期間</dt><dd>${esc(C.period)}</dd><dt>電話</dt><dd><a href="tel:${esc(String(C.tel||'').replace(/-/g,''))}">${esc(C.tel)}</a></dd><dt>保險</dt><dd>${esc(C.ins)}</dd><dt>NOC</dt><dd>${esc(C.noc)}</dd><dt>油種</dt><dd>領車時確認（一般是レギュラー）</dd></dl><h3>還車清單</h3><p>加滿油留收據 → 拍油表、里程 → 取出 ETC 卡 → 清空車內 → 清除車機的手機配對與目的地 → 拍車身四周。</p><h3>出事故時</h3><p>一定要報警（110）並取得醫生正式診斷，保險才會理賠。</p>`)}
  if(k==='hotels')return sheet('所有住宿',Object.values(hotels()).filter(h=>!h.del).map(h=>hotelCard(h,'住宿',null)).join('')+`<div class="btns"><button class="btn blue" type="button" data-edith="">＋新增住宿</button></div>`,b=>{b.addEventListener('click',e=>{const ed=e.target.closest('[data-edith]');if(ed)hotelForm(ed.dataset.edith?hotels()[ed.dataset.edith]:null,null)})});
  if(k==='shop')return shopSheet();
  if(k==='apps')return sheet('交通與天氣',`<div class="links" style="gap:8px"><a href="https://www.google.com/maps" target="_blank" rel="noopener">Google Maps</a><a href="https://japantravel.navitime.com/" target="_blank" rel="noopener">Japan Travel by NAVITIME</a><a href="https://world.jorudan.co.jp/mln/zh-tw/" target="_blank" rel="noopener">Jorudan 轉乘</a><a href="https://northern-road.jp/navi/" target="_blank" rel="noopener">北の道ナビ（北海道路況）</a><a href="https://www.driveplaza.com/" target="_blank" rel="noopener">NEXCO 高速公路</a><a href="https://www.jma.go.jp/bosai/warning/" target="_blank" rel="noopener">氣象廳警報</a><a href="https://translate.google.com/?sl=zh-TW&tl=ja" target="_blank" rel="noopener">Google 翻譯</a></div><p class="muted">${esc(T.NORMAL)}</p>`);
  if(k==='log')return logSheet();
  if(k==='me')return sheet('我的身分與同步',`<dl class="kv"><dt>我是</dt><dd><b>${esc(MENAME||'（還沒連上）')}</b></dd><dt>共用資料</dt><dd>${API&&TOKEN?'已連上'+pname('hq')+'的 Google 試算表':'還沒連上（請用專屬連結開一次）'}</dd><dt>最後同步</dt><dd>${lastOk?new Date(lastOk).toLocaleString('zh-TW'):'—'}</dd><dt>待上傳</dt><dd>${Q.length} 筆</dd></dl>
   <h3>哪些資料誰看得到</h3><p><span class="shr">四人共享</span> 共同行程、住宿、共用票券、公基金、每日確認、購物清單</p><p><span class="priv">只有我</span> 我的花費、發票照片、行前清單、個人票券、退稅紀錄（只存在這支手機，不會上傳）</p>
   <p class="muted">換手機或清除瀏覽器資料，「只有我」的資料會不見：請定期到「備份與離線手冊」下載個人備份。專屬連結不要轉給別人。</p>
   <div class="btns"><button class="btn" type="button" id="resync">立即同步</button></div>`,b=>{b.querySelector('#resync').onclick=async()=>{await push();await pull();toast('已同步');closeSheet()}});
  if(k==='backup')return sheet('備份與離線手冊',`<div class="btns" style="flex-direction:column;align-items:stretch">
   <button class="btn blue" type="button" data-act="handbook">離線手冊（可存成 PDF）</button>
   <button class="btn" type="button" data-act="backup">下載我的個人備份（JSON）</button>
   <label class="btn" style="position:relative">匯入個人備份<input type="file" accept="application/json,.json" id="imp" style="position:absolute;inset:0;opacity:0"></label></div>
   <p class="muted">離線手冊包含每天行程、飯店日文地址、確認碼、票券圖片、緊急電話；開啟後可用瀏覽器「分享 → 列印 → 存成 PDF」。個人備份包含你的花費、清單、個人票券、退稅紀錄（不含照片檔）。</p>`);
}
const gcal=r=>{const s=new Date(`${r[0]}T${r[1]}:00${r[2]}`),e=new Date(+s+30*60000),z=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+enc(r[3])+'&dates='+z(s)+'/'+z(e)};
function chkSheet(){
  const l=chkList();
  sheet('我的行前清單',`<p><span class="priv">只有我看得到</span></p><div id="cl">${l.map(c=>`<div class="chk"><input type="checkbox" data-pchk="${esc(c.id)}" ${c.done?'checked':''} aria-label="完成"><span style="flex:1">${esc(c.n)}</span><button class="btn sm ghost" type="button" data-pedit="${esc(c.id)}">改</button><button class="btn sm ghost" type="button" data-pdel="${esc(c.id)}">刪</button></div>`).join('')}</div>
   <form id="fm" style="display:flex;gap:8px;margin-top:10px"><input name="n" placeholder="新增一項，例如：充電線" style="flex:1;min-height:48px;border:1.5px solid var(--line);border-radius:12px;padding:8px 12px;background:var(--card);font-size:16px"><button class="btn blue" type="submit">新增</button></form>
   <p class="muted">${l.filter(c=>c.done).length}/${l.length} 完成</p>`,b=>{
    b.querySelector('#fm').onsubmit=e=>{e.preventDefault();const n=e.target.n.value.trim();if(!n)return;putPv('chk','u'+uid(),{n,o:Date.now()});chkSheet()};
    b.onclick=e=>{const t=e.target;
      if(t.dataset.pdel){const c=l.find(x=>x.id===t.dataset.pdel);putPv('chk',c.id,{...c,del:true});chkSheet()}
      if(t.dataset.pedit){const c=l.find(x=>x.id===t.dataset.pedit);const row=t.closest('.chk');row.innerHTML=`<input value="${esc(c.n)}" style="flex:1;min-height:44px;border:1.5px solid var(--line);border-radius:10px;padding:6px 10px;background:var(--card);font-size:16px"><button class="btn sm blue" type="button">好</button>`;row.querySelector('button').onclick=()=>{putPv('chk',c.id,{...c,n:row.querySelector('input').value.trim()||c.n});chkSheet()}}};
    b.onchange=e=>{const id=e.target.dataset.pchk;if(id){const c=l.find(x=>x.id===id);putPv('chk',id,{...c,done:e.target.checked})}};
  });
}
function shopSheet(){
  const sh=shopItems();
  sheet('購物・代買清單',`<p><span class="shr">四人共享</span></p>${sh.map(p=>`<label class="chk"><input type="checkbox" data-shop="${esc(p.id)}" ${p.got?'checked':''}><span style="flex:1">${esc(p.n)}${p.for?`<span class="muted">（給 ${esc(p.for)}）</span>`:''}</span><span class="num">¥${n0(p.jpy)} × ${esc(p.q)}</span><button class="btn sm ghost" type="button" data-editshop="${esc(p.id)}">改</button></label>`).join('')}
   <div class="muted" style="margin-top:6px">合計 ¥${n0(sh.reduce((a,p)=>a+p.jpy*p.q,0))} ≈ NT$ ${n0(sh.reduce((a,p)=>a+p.jpy*p.q,0)*rate)}</div><div class="btns"><button class="btn sm" type="button" data-editshop="">＋新增品項</button></div>`);
}
function shopForm(p){const isNew=!p;p=p||{id:'u'+uid(),n:'',jpy:0,q:1,for:''};
 sheet(isNew?'新增品項':'編輯品項',`<form id="fm"><label class="f"><span>品項</span><input name="n" required value="${esc(p.n)}"></label><div class="row2"><label class="f"><span>單價（日幣，含稅）</span><input name="jpy" inputmode="numeric" value="${esc(p.jpy)}"></label><label class="f"><span>數量</span><input name="q" inputmode="numeric" value="${esc(p.q)}"></label></div><label class="f"><span>代買對象</span><input name="for" value="${esc(p.for||'')}"></label><div class="btns"><button class="btn pri" type="submit">儲存</button>${isNew?'':'<button class="btn" type="button" id="delP">刪除</button>'}</div></form>`,b=>{
 b.querySelector('#fm').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));putSh('shop',p.id,{...p,...f,jpy:+f.jpy||0,q:+f.q||1});shopSheet()};const d=b.querySelector('#delP');if(d)d.onclick=()=>{putSh('shop',p.id,{...p,del:true});shopSheet()}})}

/* ============ 匯出 ============ */
function saveFile(name,data,type){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('已下載 '+name)}catch(e){toast('這個瀏覽器不能下載')}}
const csvCell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
const csvOut=(n,rows)=>saveFile(n,'﻿'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n'),'text/csv');
function csv(){const rows=[['日期','時間','地點','類別','幣別','金額','台幣','日幣','匯率','備註','發票','拍攝時間','GPS']];exps().forEach(e=>rows.push([e.d,e.t,e.place,e.cat,e.cur,e.amt,Math.round(twd(e)),Math.round(jpy(e)),e.rate,e.note,e.photo?'有':'',e.shot||'',e.gps?e.gps.join(','):'']));csvOut(`北海道記帳-${MENAME||'我'}.csv`,rows)}
function fundcsv(){const rows=[['日期','時間','種類','人','類別','幣別','金額','日幣','分攤','備註']];fund().forEach(e=>rows.push([e.d,e.t,{in:'入金',out:'公基金付',adv:'個人代墊'}[e.kind],pname(e.who),e.cat,e.cur,e.amt,Math.round(jpy(e)),(e.split||[]).map(pname).join('、'),e.note]));csvOut('北海道公基金.csv',rows)}
const ST='<style>body{font:16px/1.6 -apple-system,"PingFang TC","Noto Sans TC",sans-serif;max-width:760px;margin:0 auto;padding:16px;color:#111}h1{font-size:26px;color:#1b56a8}h2{font-size:20px;border-bottom:3px solid #1b56a8;padding-bottom:4px;margin-top:26px;break-after:avoid}table{border-collapse:collapse;width:100%;font-size:14px}td,th{border-bottom:1px solid #ccd;padding:6px;text-align:left;vertical-align:top}.w{background:#fff3cf;padding:8px 10px;border-radius:8px;font-size:14px}.jp{font-size:19px;font-weight:700}.c{font:700 19px Menlo,monospace}img{max-width:100%;border:1px solid #ccd;border-radius:8px;margin:6px 0}.n{text-align:right;white-space:nowrap}</style>';
async function imgData(r){const b=await fileBlob(r);return b&&/^image\//.test(b.type)?await toDataURL(b):''}
async function report(){toast('整理中…');let rows='';
 for(const e of exps()){const im=e.photo?await imgData(e.photo):'';rows+=`<tr><td>${esc(e.d)}<br>${esc(e.t)}</td><td>${esc(e.place||'')}<br>${esc(e.cat)}</td><td class="n">${e.cur==='JPY'?'¥':'NT$'} ${n0(e.amt)}<br>NT$ ${n0(twd(e))}</td><td>${esc(e.note||'')}${e.shot?`<br><small>拍攝 ${esc(e.shot)}</small>`:''}${e.gps?`<br><small>GPS ${e.gps.join(', ')}</small>`:''}${im?`<br><img src="${im}" style="max-width:220px">`:''}</td></tr>`}
 saveFile(`北海道記帳彙整-${MENAME||'我'}.html`,`<!DOCTYPE html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>北海道記帳彙整</title>${ST}<h1>北海道雪國之旅・我的記帳</h1><p>${esc(MENAME)}・產生時間 ${esc(new Date().toLocaleString('zh-TW'))}・合計 NT$ ${n0(exps().reduce((a,e)=>a+twd(e),0))}</p><table><tr><th>日期</th><th>地點／類別</th><th>金額</th><th>備註／發票</th></tr>${rows}</table></html>`,'text/html')}
async function handbook(){
  toast('整理離線手冊中…');let h='';
  DAYS.forEach((d,i)=>{const ho=hotelOf(i);h+=`<h2>第${i+1}天・${md(d.d)}（${wd(d.d)}）${esc(dayDoc(i).city||d.city)}</h2><div class="w">${d.warn.map(esc).join('<br>')}<br>車程：${esc(d.drive)}</div><table>${dayStops(i).map(s=>`<tr><td style="white-space:nowrap"><b>${esc(s.t||'—')}</b></td><td><b>${esc(s.n)}</b>${s.hr?'<br>營業 '+esc(s.hr):''}${s.fee?'<br>'+esc(s.fee):''}${s.ds?'<br>'+esc(s.ds).replace(/\n/g,'<br>'):''}${s.note?'<br>備註：'+esc(s.note):''}${s.q?`<br>導航：${esc(s.q)}`:''}</td></tr>`).join('')}</table>${ho?`<p>住宿：<b>${esc(ho.n)}</b><br><span class="jp">${esc(ho.jp||'')}<br>${esc(ho.addr||'')}</span>${ho.tel?'<br>TEL '+esc(ho.tel):''}${ho.code?`<br>確認碼 <span class="c">${esc(ho.code)}</span>`:''}</p>`:''}`});
  let tk='';for(const t of [...tickets(),...Object.values(PV.ptix).filter(x=>!x.del)]){tk+=`<h3>${esc(t.k)}・${esc(t.n)}</h3>${t.code?`<div class="c">${esc(t.code)}</div>`:''}<p>${esc(t.ds||'').replace(/\n/g,'<br>')}</p>`;for(const f of t.files||[]){const im=await imgData(f);tk+=im?`<img src="${im}">`:`<p>（附件 ${esc(f.n)} 請在工具內查看）</p>`}}
  const html=`<!DOCTYPE html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>北海道離線手冊</title>${ST}<h1>北海道雪國之旅・離線手冊</h1><p>產生時間 ${esc(new Date().toLocaleString('zh-TW'))}</p><h2>緊急電話</h2><p>${T.EMERG.map(([n,s])=>esc(n)+' '+esc(s)).join('<br>')}</p>${h}<h2>票券</h2>${tk}<h2>日文情境卡</h2>${T.JPCARDS.map(c=>`<p><span class="jp">${esc(c[0])}</span><br>${esc(c[1])}</p>`).join('')}<h2>退稅新制</h2>${T.TAXFREE.map(([a,b])=>`<p><b>${esc(a)}</b>：${esc(b)}</p>`).join('')}</html>`;
  saveFile('北海道離線手冊.html',html,'text/html');
  const w=window.open('','_blank');if(w){w.document.write(html);w.document.close();setTimeout(()=>{try{w.print()}catch(e){}},600)}
}
function ics(){const z=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const ev=T.REMIND.map((r,i)=>{const s=new Date(`${r[0]}T${r[1]}:00${r[2]}`);return['BEGIN:VEVENT','UID:hkd27-'+i+'@trip','DTSTAMP:'+z(new Date()),'DTSTART:'+z(s),'DTEND:'+z(new Date(+s+30*60000)),'SUMMARY:'+r[3],'BEGIN:VALARM','TRIGGER:-PT60M','ACTION:DISPLAY','DESCRIPTION:'+r[3],'END:VALARM','END:VEVENT'].join('\r\n')});
 saveFile('北海道提醒.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//hkd27//trip//ZH','CALSCALE:GREGORIAN',...ev,'END:VCALENDAR'].join('\r\n'),'text/calendar')}
function backup(){saveFile(`北海道個人備份-${MENAME||'我'}-${jstDate()}.json`,JSON.stringify({v:2,me:ME,at:new Date().toISOString(),pv:PV},null,1),'application/json')}
async function importJSON(f){try{const j=JSON.parse(await f.text());const d=j.pv||{};let n=0;
 for(const c of PVC)for(const[id,r]of Object.entries(d[c]||{})){if(!PV[c][id]||(r.u||0)>(PV[c][id].u||0)){PV[c][id]=r;n++}}
 PVC.forEach(c=>save('pv:'+c,PV[c]));rerender();toast(`匯入 ${n} 筆（較新的才覆蓋）`)}catch(e){toast('檔案格式不對')}}

/* ============ 面板 ============ */
function sheet(t,html,mount){$('#shT').textContent=t;$('#shB').innerHTML=html;$('#sheet').classList.add('open');document.body.style.overflow='hidden';mount&&mount($('#shB'));hydrate()}
function closeSheet(){$('#sheet').classList.remove('open');document.body.style.overflow='';rerender()}
function full(t,html){$('#fuT').textContent=t;$('#fuB').innerHTML=html;$('#full').classList.add('open')}
$('#fuX').onclick=()=>$('#full').classList.remove('open');
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet'||e.target.closest('[data-close]'))closeSheet()});

/* ============ 事件 ============ */
document.addEventListener('click',async e=>{
  const tr=e.target.closest('tr[data-goday],tr[data-sview]');if(tr&&!e.target.closest('a,button')){if(tr.dataset.goday!==undefined){sel=+tr.dataset.goday;save('pmode','day');render();scrollTo(0,0)}else stopView(tr.dataset.sview);return}
  const t=e.target.closest('button,a,[data-day]');if(!t)return;const ds=t.dataset;
  // 底部分頁：點一下打開，再點一下同一個就收起來、回到原本的畫面
  if(t.closest('#tabs')){const k=(t.getAttribute('href')||'').slice(1);if(k===view){e.preventDefault();if(view==='today'){scrollTo(0,0)}else if(view!==prevView){route.back=true;location.hash=prevView}else if(view!=='today'){route.back=true;location.hash='today'}}return}
  if(ds.yuki!==undefined){const b=t.closest('[data-yuki]');b.classList.remove('wave');void b.offsetWidth;b.classList.add('wave');return}
  if(ds.day!==undefined&&!t.closest('#sheet')){sel=+ds.day;render();return}
  if(ds.sview){stopView(ds.sview);return}
  if(ds.goto){openSecs.add(ds.goto);const el=document.getElementById('sec-'+ds.goto);if(el){el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'})}return}
  if(ds.mode){MODE=ds.mode;save('mode',MODE);toast(MODE==='simple'?'已切換到簡單模式':'已切換到完整模式：記帳、票券、改行程都打開了');render();return}
  if(ds.pm){save('pmode',ds.pm);render();return}
  if(ds.pt){save('ptab',ds.pt);render();return}
  if(ds.safedel){if(t.dataset.sure!=='1'){t.dataset.sure='1';t.textContent='確定刪？';setTimeout(()=>{t.dataset.sure='';t.textContent='刪'},3000);return}putSafe(sel,safeItems(sel).filter(x=>x.id!==ds.safedel));toast('已刪除這一項');return}
  if(ds.safeedit){const x=safeItems(sel).find(y=>y.id===ds.safeedit);const row=t.closest('.chk');if(!x||!row)return;row.innerHTML=`<input value="${esc(x.t)}" style="flex:1;min-width:0;min-height:44px;border:1.5px solid var(--line);border-radius:10px;padding:6px 10px;background:var(--card);color:var(--ink);font-size:16px"><button class="btn sm blue" type="button">好</button>`;const inp=row.querySelector('input');inp.focus();row.querySelector('button').onclick=()=>{const v=inp.value.trim();if(v)putSafe(sel,safeItems(sel).map(y=>y.id===x.id?{...y,t:v}:y));else rerender()};return}
  if(ds.done){const s=stops().find(x=>x.id===ds.done);if(s&&!s.done){popIt(s.id);arriveFx(t.closest('button'));const rest=dayStops(s.day).filter(x=>!x.done&&x.id!==s.id);if(+s.day===sel&&!rest.length)setTimeout(()=>{snowfall.quiet=1;snowfall();snowfall.quiet=0},500)}if(s)putSh('stops',s.id,{...s,done:!s.done});return}
  if(ds.edit){stopForm(stops().find(x=>x.id===ds.edit));return}
  if(ds.addstop!==undefined){sel=+ds.addstop;stopForm();return}
  if(ds.swap!==undefined){swapForm(+ds.swap);return}
  if(ds.hoteldays!==undefined){hotelDaysForm(+ds.hoteldays);return}
  if(ds.daynote!==undefined){dayNoteForm(+ds.daynote);return}
  if(ds.plan){putSh('days','d'+sel,{...dayDoc(sel),plan:ds.plan});toast(ds.plan==='B'?'已切換到備案 B，四人同步':'回到 A 正常行程');return}
  if(ds.mv){const s=stops().find(x=>x.id===ds.mv);const l=dayStopsAll(+s.day);const i=l.indexOf(s),j=i+ +ds.dir;if(j<0||j>=l.length)return;const o=l[j];
    if((s.lock||o.lock)&&t.dataset.sure!=='1'){t.dataset.sure='1';toast('這是固定項目（已預約），再按一次確定移動');return}
    const a=s.o,b=o.o===a?a+ +ds.dir:o.o;putSh('stops',s.id,{...s,o:b});putSh('stops',o.id,{...o,o:a});checkToast(s.day,'已移動');return}
  if(ds.restore){try{await api(null,{a:'restore',row:+ds.restore});since=0;await pull();toast('已復原');logSheet()}catch(err){toast('復原失敗，請確認網路')}return}
  if(ds.tf){tixFilter=ds.tf;render();return}
  if(ds.showtix){tixFilter='全部';setTimeout(()=>{const el=document.getElementById('tk-'+ds.showtix);el&&el.scrollIntoView({block:'start'})},120);return}
  if(ds.edittix){const sh=ds.sh==='1';tixForm(sh?tickets().find(x=>x.id===ds.edittix):{...PV.ptix[ds.edittix],id:ds.edittix},sh);return}
  if(ds.copy){try{await navigator.clipboard.writeText(ds.copy);toast('已複製 '+ds.copy)}catch(err){toast('請長按號碼自行複製')}return}
  if(ds.open){e.preventDefault();const r=FREG[ds.open];if(!r)return;const u=await fileURL(r);if(!u){toast('檔案還沒下載，請連網後再試');return}
    if(/pdf/.test(r.t))full(r.n,`<div style="text-align:center"><p>PDF：${esc(r.n)}</p><a class="btn blue" href="${esc(u)}" target="_blank" rel="noopener">開啟 PDF</a></div>`);else full(r.n,`<img src="${esc(u)}" alt="">`);return}
  if(ds.jp){const h=hotels()[ds.jp];if(h)full(h.n,`<div class="jpcard">${esc(h.jp||h.n)}<br>${esc(h.addr||'')}<small>麻煩載我到這裡・ここまでお願いします</small></div>`);return}
  if(ds.card!==undefined){const c=T.JPCARDS[+ds.card];full('日文情境卡',`<div class="jpcard">${esc(c[0])}<small>${esc(c[1])}</small></div>`);return}
  if(ds.mt){moneyTab=ds.mt;render();return}
  if(ds.editexp){expForm({...PV.exp[ds.editexp],id:ds.editexp});return}
  if(ds.editfund){fundForm({...SH.fund[ds.editfund],id:ds.editfund});return}
  if(ds.fund){fundForm(null,ds.fund);return}
  if(ds.taxadd!==undefined){taxForm(ds.taxadd?{...PV.tax[ds.taxadd],id:ds.taxadd}:null);return}
  if(ds.editshop!==undefined){shopForm(shopItems().find(p=>p.id===ds.editshop));return}
  if(ds.tool){tool(ds.tool);return}
  if(ds.k){const k=ds.k;
    if(k==='C')calc.s='';else if(k==='⌫')calc.s=calc.s.slice(0,-1);else if(k==='swap')calc.dir=calc.dir==='j'?'t':'j';
    else if(k==='tax')calc.s=String(Math.round(evalExpr(calc.s)*1.1));
    else if(k==='rec'){const v=evalExpr(calc.s);expForm(null,{amt:v>0?v:'',cur:calc.dir==='j'?'JPY':'TWD'});return}
    else if(k==='+'||k==='−'){if(calc.s&&!/[+−]$/.test(calc.s))calc.s+=k}
    else if(calc.s.length<16)calc.s+=k;
    const c=$('#calc');if(c)c.outerHTML=calcHTML();return}
  if(ds.act){({addExp:()=>expForm(),addExpPhoto:()=>expForm(null,{pick:1}),addTix:()=>tixForm(),addStop:()=>stopForm(),cacheAll,csv,fundcsv,report,handbook,ics,backup,a2hsHide:()=>{save('a2hsHide',1);rerender()},mapAll:()=>{save('planMapAll',!load('planMapAll'));rerender()}})[ds.act]?.()}
});
document.addEventListener('toggle',e=>{if(e.target.open&&e.target.querySelector&&e.target.querySelector('.rcar'))setTimeout(()=>driveCars(e.target),150);if(e.target.dataset&&e.target.dataset.sec){e.target.open?openSecs.add(e.target.dataset.sec):openSecs.delete(e.target.dataset.sec)}if(e.target.dataset&&e.target.dataset.safeday!==undefined){const m=load('safeOpen')||{};m[e.target.dataset.safeday]=e.target.open;save('safeOpen',m);const l=e.target.querySelector('summary .lbl');if(l)l.textContent=e.target.open?'收起 ▲':'展開 ▼';return}if(e.target.id==='calc'){calc.open=e.target.open;save('calcOpen',calc.open);const s=e.target.querySelector('summary .lbl');if(s)s.textContent=calc.open?'收起 ▲':'展開 ▼'}},true);
document.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.safe!==undefined){const dd=dayDoc(sel),sf={...(dd.safe||{}),[t.dataset.safe]:t.checked};if(t.checked){popIt(t.dataset.safe);const SI=safeItems(sel);if(SI.length&&SI.every(x=>sf[x.id]))setTimeout(snowfall,250)}putSh('days','d'+sel,{...dd,safe:sf});return}
  if(t.dataset.shop){const p=shopItems().find(x=>x.id===t.dataset.shop);putSh('shop',p.id,{...p,got:t.checked});return}
  if(t.id==='rate'){const v=parseFloat(t.value);if(v>0&&v<1){rate=v;save('rate',rate);const c=$('#calc');if(c)c.outerHTML=calcHTML()}return}
  if(t.id==='imp'&&t.files[0]){importJSON(t.files[0]);t.value=''}
});
document.addEventListener('submit',e=>{if(!e.target.classList.contains('safeadd'))return;e.preventDefault();const v=e.target.n.value.trim();if(!v)return;putSafe(sel,[...safeItems(sel),{id:'u'+uid(),t:v}]);toast('已新增，四人同步')});
$('#sync').onclick=()=>tool('me');

/* ============ 啟動 ============ */
route();pull().then(push);startPoll();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
setInterval(()=>{if(view==='today'&&!sheetOpen())renderHead()},60000);
}
