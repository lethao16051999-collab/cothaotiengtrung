/* ===== Lưu bài đã nộp trên máy học sinh (thêm 10/12/2026) =====
   Trước đây nộp xong thì thấy lỗi sai, thoát ra vào lại là mất. Giờ mỗi lần nộp được lưu trên máy (localStorage),
   lần sau mở lại xem được bài làm + lỗi sai.
   - Test nhanh (cả bản thường và bản gộp đề SBT HSK3): giữ 5 lần nộp gần nhất mỗi bài, khóa ct_hsk{cấp}_kq{bài}.
     Danh sách hiện ở đầu trang giới thiệu bài test và trong thẻ "Test nhanh" của bài.
   - Trắc nghiệm ngữ pháp + Nghe chép trong bài học: giữ bài nộp gần nhất, khóa ct_hsk{cấp}_kx{bài};
     mở lại bài là thấy kết quả cũ, bấm "Làm lại" mới xóa.
   - Ngữ pháp dạng mới (cham.js) đã tự lưu bài đã nộp từ trước, không đụng tới.
   Khóa không khớp ct_hsk{n}_b{n} nên KHÔNG gửi lên Sheet, chỉ nằm trên máy. Trang hsk1/ tự đổi ct_hsk1_ → ct_hsk6_ nên không lẫn.
   Nạp SAU app.js, sbt3.js, cham.js (cuối danh sách, trước router.js). ===== */
(function(){
const KQN=5;
const jp=s=>{try{return JSON.parse(s)}catch(e){return null}};
const kqK=n=>"ct_hsk"+olLv+"_kq"+n,kxK=n=>"ct_hsk"+olLv+"_kx"+n;
const kqLd=n=>{try{const a=jp(localStorage.getItem(kqK(n)));return Array.isArray(a)?a:[]}catch(e){return []}};
const kqSv=(n,a)=>{try{localStorage.setItem(kqK(n),JSON.stringify(a))}catch(e){
 /* máy đầy bộ nhớ: bớt lần cũ rồi thử lại */
 while(a.length>1){a.pop();try{localStorage.setItem(kqK(n),JSON.stringify(a));return}catch(e2){}}}};
const kxGet=n=>{try{return jp(localStorage.getItem(kxK(n)))||{}}catch(e){return {}}};
const kxPut=(n,f,v)=>{const o=kxGet(n);if(v==null)delete o[f];else o[f]=v;try{localStorage.setItem(kxK(n),JSON.stringify(o))}catch(e){}};
const p2=x=>String(x).padStart(2,"0");
const when=ms=>{const d=new Date(ms);return `${p2(d.getHours())}:${p2(d.getMinutes())} ${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`};
const f10=(x,n)=>n?String(Math.round(x/n*100)/10).replace(".",","):"0";

/* tóm tắt điểm một lần nộp (hiện trong danh sách) */
function kqSum(t){const r=t.res||{};const nv=(t.vw||[]).length,v=r.v||0,a=[];
 if(t.sbt){if(nv)a.push(`Chữ Hán ${f10(v,nv)}`);a.push(`${t.md=="2"?"Nghe":"Nghe–Đọc–Viết"} ${f10(r.sb||0,r.sbn||0)}`);a.push(`Nói ${f10(r.c||0,(t.sp||[]).length)}`)}
 else{a.push(`Nghe–nói–câu ${f10((r.a||0)+(r.b||0)+(r.c||0),15)}`);if(nv)a.push(`Chữ Hán ${f10(v,nv)}`)}
 return a.join(" · ")+" (điểm/10)"}

/* ---- Test nhanh: lưu khi nộp ---- */
const _sub=tSubmit;
tSubmit=function(){const was=!!(T&&T.done);const r=_sub.apply(this,arguments);
 try{if(T&&T.done&&!was&&!T.kqv&&tcur){const at=T.at?new Date(T.at).getTime():Date.now(),s=JSON.stringify(T);
  const a=kqLd(tcur);a.unshift({at,md:T.sbt?T.md:"",sum:kqSum(T),s});kqSv(tcur,a.slice(0,KQN))}}catch(e){}
 return r};

/* mở lại một lần nộp */
window.kqXem=function(n,i){const it=kqLd(n)[i];if(!it)return;const t=jp(it.s);if(!t)return;
 tStop();if(tcur!=n){tcur=n}t.done=true;t.kqv=1;t.at=new Date(t.at||it.at);t.showErr=true;T=t;
 try{rr();scrollTo(0,0)}catch(e){T=null;rr();ask("Bài làm này không mở lại được (đề đã được cô cập nhật). Em làm bài mới nhé.",null,1)}};
window.kqXoa=function(n,i){ask("Xóa lần nộp này khỏi máy?",()=>{const a=kqLd(n);a.splice(i,1);kqSv(n,a);rr()})};
window.kqBack=function(){tStop();T=null;rr();scrollTo(0,0)};

function kqList(n){const a=kqLd(n);if(!a.length)return "";
 return `<div class="card kqls"><b>📋 Bài em đã nộp</b> <small class="ctx">(lưu trên máy này, ${a.length} lần gần nhất)</small>
<ol>${a.map((x,i)=>`<li><span><b>${when(x.at)}</b>${x.md?` · ${x.md=="2"?"2 kỹ năng":"4 kỹ năng"}`:""}<br><small>${esc(x.sum||"")}</small></span><span class="kqbt"><button class="btn sm" onclick="kqXem(${n},${i})">👁 Xem lại lỗi sai</button><button class="snd sm" title="Xóa lần nộp này" onclick="kqXoa(${n},${i})">🗑</button></span></li>`).join("")}</ol></div>`}

const _ti=tIntro;
tIntro=function(L){return kqList(tcur)+_ti(L)};

const _tr=tResult;
tResult=function(L){const h=_tr(L);if(!T||!T.kqv)return h;
 return `<div class="card kqban"><span>📋 Em đang xem lại bài đã nộp lúc <b>${when(new Date(T.at).getTime())}</b> (lưu trên máy này).</span><button class="btn o sm" onclick="kqBack()">← Về trang bài test</button></div>`+h};

const _tn=vTn;
vTn=function(L,r){const h=_tn(L,r),a=kqLd(cur);if(!a.length)return h;
 return h.replace('<div class="row c">',`<div class="row c"><button class="btn o" onclick="sub('ts');openTest(${cur});kqXem(${cur},0)">📋 Xem lại bài làm lần trước (${when(a[0].at)})</button>`)};

/* ---- Trắc nghiệm trong bài (QS/QA/QD): giữ bài nộp gần nhất ---- */
const qN=key=>key[0]=="g"?cur:+key.slice(1);
const _qd=qDone;
qDone=function(key){_qd.apply(this,arguments);try{if(QD[key]){const n=qN(key);if(n)kxPut(n,"q_"+key,{qs:QS[key],a:QA[key]})}}catch(e){}};
const _pq=prepQ;
prepQ=function(key,src){if(!QS[key]){const n=qN(key),s=n&&kxGet(n)["q_"+key];
  if(s&&s.qs&&s.qs.length==src.length){QS[key]=s.qs;QA[key]=s.a||{};QD[key]=true;return QS[key]}}
 return _pq(key,src)};
window.kqQRedo=function(key){const n=qN(key);if(n)kxPut(n,"q_"+key,null);delete QS[key];rr()};
const _qh=quizHtml;
quizHtml=function(key,src){return _qh(key,src).replace(`onclick="delete QS['${key}'];rr()"`,`onclick="kqQRedo('${key}')"`)};

/* ---- Nghe chép: giữ bài chấm gần nhất ---- */
const _dc=dtCheck;
dtCheck=function(){_dc.apply(this,arguments);try{if(DTD&&cur)kxPut(cur,"dt",{v:DTV,r:DTR})}catch(e){}};
const _vd=vDt;
vDt=function(L,r){if(!DTD&&!Object.keys(DTV).length&&cur){const s=kxGet(cur).dt;if(s&&s.v){DTV=s.v;DTR=s.r||{};DTD=true}}
 return _vd(L,r).replace(`onclick="DTV={};DTR={};DTD=false;rr()"`,`onclick="kqDtRedo()"`)};
window.kqDtRedo=function(){if(cur)kxPut(cur,"dt",null);DTV={};DTR={};DTD=false;rr()};

const css=document.createElement("style");css.textContent=`
.kqls ol{margin:8px 0 0;padding-left:1.4em}.kqls li{padding:6px 0;border-bottom:1px dashed var(--b)}.kqls li:last-child{border-bottom:0}
.kqls li{display:list-item}.kqls li>span:first-child{display:inline-block;min-width:55%;vertical-align:middle}
.kqbt{display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap;vertical-align:middle}
.kqban{border:2px solid var(--g,#c9a227);background:color-mix(in srgb,var(--g,#c9a227) 12%,var(--c,#fff));display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}
@media(max-width:600px){.kqls li>span:first-child{display:block}}`;document.head.appendChild(css);
})();
