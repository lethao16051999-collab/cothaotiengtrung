/* ===== Test nhanh HSK3 gộp đề SBT (từ 10/12/2026) =====
   Bài có trong SBT3N (data/hsk3/sbt.js); đề bài N ở data/hsk3/sbt/bNN.js, tải khi cần (sbNeed). Học sinh chọn cách làm:
   - 2 kỹ năng Nghe–Nói: Nghe (có nút bật pinyin) → Nói 10 câu. Không có phần Chữ Hán.
   - 4 kỹ năng: Chữ Hán → Nghe–Đọc–Viết (một trang, một đồng hồ) → Nói 5 câu. Không có pinyin.
   Mỗi phần có đồng hồ riêng như thi thật; hết giờ tự khóa phần đó và sang phần sau.
   Bài làm tự lưu trên máy mỗi 5 giây; nút "Lưu bài" dừng đồng hồ, lưu cả lên tiến trình (học viên có mã thì làm tiếp được trên máy khác).
   Câu đặt câu 28–30 gửi về Bảng theo dõi › ✍ Chấm bài (như Miêu tả tranh), không tính điểm máy.
   Câu mẫu (dat[3]) CHỈ để cô tham khảo khi chấm — không hiện cho học sinh (11/12/2026). */
(function(){
const SB=n=>olLv==3&&window.SBT3&&SBT3[n||tcur];
/* đề từng bài nằm ở file riêng data/hsk3/sbt/bNN.js, chỉ tải khi mở bài / mở Test nhanh bài đó (10/12/2026, cho trang nhẹ) */
const sbHas=n=>olLv==3&&window.SBT3N&&SBT3N.includes(+n);
const SBP={};
function sbNeed(n){if(!sbHas(n)||(window.SBT3&&SBT3[n]))return Promise.resolve();if(SBP[n])return SBP[n];
 return SBP[n]=new Promise((ok,no)=>{const s=document.createElement("script");s.src="data/hsk3/sbt/b"+String(n).padStart(2,"0")+".js?v="+(window.SBT3V||1);
  s.onload=ok;s.onerror=()=>{delete SBP[n];s.remove();no()};document.head.appendChild(s)})}
window.sbNeed=sbNeed;
const NM={vw:"Chữ Hán",ng:"Nghe",dc:"Đọc",vt:"Viết",nd:"Nghe – Đọc – Viết",sp:"Nói"};
const PHS=md=>md=="2"?["ng","sp"]:["vw","nd","sp"];
const SECS=md=>md=="2"?["ng"]:["ng","dc","vt"];
const NSP=md=>md=="2"?10:5;
let SBM=(()=>{try{return localStorage.getItem("ct_sbt_md")||""}catch(e){return ""}})();
const pMin=(L,p,md)=>{md=md||(T&&T.md)||SBM;const t=(SB()||SB(cur)).t;return p=="vw"?Math.max(3,Math.ceil(tVPick(L).length/4)):p=="sp"?NSP(md):p=="nd"?t.ng+t.dc+t.vt:t[p]};
const sMin=(L,md)=>PHS(md).reduce((a,p)=>a+(p=="vw"&&!tHasV(L)?0:pMin(L,p,md)),0);
const LX=L=>Object.assign({},L,{tsort:[],tlis:[]});
const ABC="ABCDEF";
let SBA=null;
const o={testView,tIntro,tStart,tBody,tSubmit,tStop,tVDone,vTn};
const sbQ=(S,ph)=>{const a=[];["ng","dc"].forEach(s=>S[s].forEach(p=>p.q.forEach(q=>a.push({s,n:q[0],k:q[3],q,p}))));S.vt.forEach(q=>a.push({s:"vt",n:q[0],k:q[4],q}));return ph?a.filter(x=>ph.includes(x.s)):a};
const sbOk=x=>String(T.sb[x.n]||"").replace(/\s/g,"")===x.k;
const cph=()=>T.ph[T.pi];

const css=document.createElement("style");css.textContent=`
.sbtb{border-collapse:collapse;margin:6px 0}.sbtb td,.sbtb th{border-color:var(--b);font-size:.95rem;font-weight:400;color:inherit;padding:5px 12px;border-bottom:1px solid #e6d8bb;text-align:left}.sbtb th{font-weight:700}
.sbmd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:8px 0 12px}.sbmd button{border:2px solid var(--b);background:var(--c);color:var(--t);border-radius:12px;padding:12px;text-align:left;font:inherit}.sbmd button b{display:block;font-size:1.05rem}.sbmd button.on{border-color:var(--m);background:color-mix(in srgb,var(--m) 16%,var(--c))}
.sbls{margin:6px 0 8px;padding-left:1.4em;line-height:1.9}.sbgd{margin:8px 0;border:1px solid var(--b);border-radius:10px;padding:8px 12px}.sbgd summary{cursor:pointer;font-weight:700}.sbstp{text-align:center;margin:0 0 6px;font-weight:700;color:var(--m)}
body:has(.sbtest) #crumb,body:has(.sbtest) #lebn{display:none}
.sbdr{border:2px solid var(--g);background:color-mix(in srgb,var(--g) 12%,var(--c));border-radius:12px;padding:12px 14px;margin:0 0 12px}
.sbst{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 8px}.sbst span{padding:4px 12px;border-radius:99px;background:#f1e6d4;font-size:.9rem}.sbst .on{background:var(--m,#8e2a4f);color:#fff;font-weight:700}.sbst .ok{opacity:.5}
.sbtl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 8px}
.sbpic{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:8px 0}.sbpic figure{margin:0;display:flex;gap:6px;align-items:center}.sbpic img{width:100%;max-height:150px;object-fit:contain;border-radius:6px}
.sbbank{border:1px dashed var(--b);border-radius:10px;padding:10px 14px;font-size:1.15rem;line-height:1.9;margin:6px 0}
.sbp{background:color-mix(in srgb,var(--g) 12%,var(--c));border-radius:10px;padding:10px 14px;font-size:1.12rem;line-height:1.8;margin:6px 0}
.sbq{font-size:1.2rem}.sbo{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px}
.sbo button{border:2px solid var(--b);background:var(--c);color:var(--t);border-radius:10px;padding:8px 14px;min-height:44px;font-size:1.1rem}.sbo button.sel{border-color:var(--m);background:color-mix(in srgb,var(--m) 22%,var(--c));font-weight:700}
.sbo button.right{border-color:#2e9d5f;background:color-mix(in srgb,#2e9d5f 22%,var(--c))}.sbo button:disabled{cursor:default;color:var(--t);opacity:1}.sbo button.x{opacity:.35}
.sbpy ruby{ruby-position:over;margin:0 .1em}.sbpy rt{font:600 .74em "Be Vietnam Pro",sans-serif;color:var(--m)}.sbpy .sbq,.sbpy .sbo button{line-height:2.1}
.sbin{font:1.2rem "Noto Sans SC",sans-serif;width:4.2em;text-align:center;border:2px solid var(--b);background:var(--c);color:var(--t);border-radius:8px;padding:4px}
.sbdat{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px;align-items:center}.sbdat img{width:150px;border-radius:6px}
.sbdat input{width:100%;font:1.1rem "Noto Sans SC",sans-serif;border:2px solid var(--b);background:var(--c);color:var(--t);border-radius:8px;padding:8px}
.sbau{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.sbbar{flex:1;min-width:120px;height:8px;background:var(--b);border-radius:9px;overflow:hidden}.sbbar i{display:block;height:100%;width:0;background:var(--m)}
@media(max-width:600px){.sbpic,.sbdat,.sbmd{grid-template-columns:minmax(0,1fr)}}`;document.head.appendChild(css);

/* pinyin trên chữ Hán (chế độ 2 kỹ năng) */
function rb(s){const S=SB();if(!T||!T.py||!S||!S.py)return s;
 return s.replace(/[一-鿿]+/g,r=>{const p=(S.py[r]||"").split(" ");return p.length==r.length?[...r].map((c,i)=>`<ruby>${c}<rt>${p[i]}</rt></ruby>`).join(""):r})}
window.sbPy=function(){if(T){T.py=!T.py;rr()}};

/* ---- lưu bài làm dở ---- */
const DK=n=>"ct_sbtd_"+olLv+"_"+(n||tcur);
const jp=s=>{try{return JSON.parse(s)}catch(e){return null}};
function sbSave(sync){if(!T||!T.sbt||T.done)return;if(SBA&&!SBA.paused)T.aut=SBA.currentTime;const s=JSON.stringify(T),ts=Date.now();
 try{localStorage.setItem(DK(),JSON.stringify({ts,s}))}catch(e){}
 if(sync){const r=ldN(tcur);r.sbd={ts,end:(r.sbd&&r.sbd.end)||0,s};svN(tcur,r)}}
function sbDraft(n){let loc=null;try{loc=jp(localStorage.getItem(DK(n)))}catch(e){}const c=ldN(n||tcur).sbd,end=(c&&c.end)||0;
 const a=loc&&loc.s&&loc.ts>end?loc:null,b=c&&c.s&&c.ts>end?c:null,d=a&&b?(a.ts>=b.ts?a:b):(a||b);const t=d?jp(d.s):null;return t&&t.v==2?t:null}
function sbClear(){try{localStorage.removeItem(DK())}catch(e){}const r=ldN(tcur);if(r.sbd){r.sbd={ts:r.sbd.ts,end:Date.now(),s:""};svN(tcur,r)}}
setInterval(()=>sbSave(),5000);
document.addEventListener("visibilitychange",()=>{if(document.hidden)sbSave()});
addEventListener("pagehide",()=>sbSave());
function tick(){TIV=setInterval(()=>{if(!T||T.done)return tStop();T.left--;const e=$("tm");if(e){e.textContent=tClock();e.classList.toggle("low",T.left<=120)}if(T.left<=0)tSubmit(true)},1000)}
window.sbPause=function(){if(!T)return;sbSave(1);tStop();T=null;rr();scrollTo(0,0)};
window.sbResume=function(){const d=sbDraft();if(!d)return rr();T=d;T.done=false;if((cph()=="ng"||cph()=="nd")&&T.aud&&!T.aue)T.aup=1;tStop();tick();rr();scrollTo(0,0)};
const _sbOL=openL;openL=function(n){_sbOL(n);if(sbHas(n))sbNeed(n).catch(()=>{})};
window.sbMode=function(m){SBM=m;try{localStorage.setItem("ct_sbt_md",m)}catch(e){}rr()};

/* ---- bài nghe: 1 lượt, lưu được chỗ đang nghe ---- */
function auStop(){if(SBA){try{if(T&&!SBA.paused)T.aut=SBA.currentTime;SBA.pause()}catch(e){}}}
window.sbPlay=function(){const S=SB();if(!S||!T||(T.aud&&!T.aup))return;const st=T.aup?Math.max(0,(T.aut||0)-2):0;
 SBA=new Audio(S.au+(st?"#t="+st.toFixed(1):""));
 SBA.ontimeupdate=()=>{if(T)T.aut=SBA.currentTime;const b=$("sbpb");if(b&&SBA.duration)b.style.width=(SBA.currentTime/SBA.duration*100)+"%"};
 SBA.onended=()=>{if(T)T.aue=1;const t=$("sbat");if(t)t.textContent="Đã nghe xong. Em kiểm tra lại đáp án."};
 SBA.play().then(()=>{T.aud=1;T.aup=0;rr()}).catch(()=>{const t=$("sbat");if(t)t.textContent="Chưa phát được, em bấm lại."})};
window.sbPick=function(n,v){if(!T||T.done)return;T.sb[n]=v;rr()};
window.sbIn=function(n,el){if(T&&!T.done)T.sb[n]=el.value};

/* ---- chuyển phần ---- */
function sbNext(){const L=LD[tcur];if(cph()=="vw")T.vok=true;if(cph()=="ng"||cph()=="nd")auStop();
 T.pi++;if(T.pi>=T.ph.length)return tSubmit(true,1);T.left=pMin(L,cph())*60;sbSave(1);rr();scrollTo(0,0)}
window.sbGo=function(){ask(`Nộp phần ${NM[cph()]}? Nộp rồi không quay lại được.`,sbNext)};

vTn=function(L,r){const h=o.vTn(L,r);if(!SB(cur)){if(sbHas(cur))sbNeed(cur).then(()=>{if(ltab=="tn")rr()},()=>{});return h}const d=sbDraft(cur);
 return h.replace(/<p>Kiểm tra vận dụng toàn bài[\s\S]*?<\/p>/,`<p>Đề kiểm tra theo sách bài tập, tính giờ như thi thật: <b>2 kỹ năng Nghe–Nói</b> (${sMin(L,"2")} phút) hoặc <b>4 kỹ năng</b> (${sMin(L,"4")} phút). Làm dở được lưu lại.</p>`)
  .replace(/(<div class="row c">)(<button class="btn" onclick="sub\('ts'\);openTest)/,d?`$1<button class="btn" onclick="sub('ts');openTest(${cur});sbResume()">▶ Làm tiếp bài đang dở (phần ${NM[d.ph[d.pi]]})</button>$2`:"$1$2")};
testView=function(){const L=LD[tcur];
 if(sbHas(tcur)&&!SB()){const n=tcur;sbNeed(n).then(()=>{if(tcur==n)rr()},()=>{const e=$("sbld");if(e)e.innerHTML=`Chưa tải được đề Bài ${n}. Em kiểm tra mạng rồi <button class="btn sm" onclick="rr()">Thử lại</button>`});
  return `<button class="btn o sm" onclick="const q=()=>{tStop();tcur=null;T=null;rr()};(!T||T.done)?q():ask('Thoát sẽ hủy bài đang làm. Thoát?',q)">← Danh sách bài</button><div class="card napbox" id="sbld" role="status"><span class="napsp" aria-hidden="true"></span>Đang tải đề Bài ${n}…</div>`}
 if(!SB())return o.testView();const md=T&&T.md||SBM;return '<i class="sbtest" hidden></i>'+o.testView().replace(`· ${tMin(L)} phút</div>`,md?`· ${sMin(L,md)} phút</div>`:"</div>")};
tIntro=function(L){if(!SB())return o.tIntro(L);const S=SB(),hv=tHasV(L),md=SBM,d=sbDraft();let nm="";try{nm=localStorage.getItem("ct_name")||""}catch(e){}
 const ph=md?PHS(md).filter(p=>p!="vw"||hv):[];
 const ds={vw:`gõ phiên âm ${hv?tVPick(L).length:0} từ mới`,ng:"câu 1–10 sách bài tập, có nút bật pinyin",nd:"câu 1–30 sách bài tập",sp:`${NSP(md)} câu thu âm, không gợi ý`};
 return `<div class="card">${d?`<div class="sbdr"><b>Em đang làm dở bài này</b> · phần ${NM[d.ph[d.pi]]}, còn ${Math.floor(d.left/60)} phút.<div class="row" style="margin-top:8px"><button class="btn" onclick="sbResume()">▶ Làm tiếp</button></div></div>`:""}
<b>Em chọn cách học:</b><div class="sbmd"><button class="${md=="2"?"on":""}" onclick="sbMode('2')"><b>🎧 Tôi học 2 kỹ năng</b>Nghe – Nói (học phiên âm)</button><button class="${md=="4"?"on":""}" onclick="sbMode('4')"><b>📚 Tôi học 4 kỹ năng</b>Nghe – Nói – Đọc – Viết (học chữ Hán)</button></div>
${md?`<ol class="sbls">${ph.map(p=>`<li><b>${NM[p]}</b> · ${pMin(L,p,md)} phút <small>(${ds[p]})</small></li>`).join("")}</ol>
<p>Tổng <b>${sMin(L,md)} phút</b>. Mỗi phần đạt từ 8/10. Muốn nghỉ giữa chừng thì bấm <b>💾 Lưu bài</b>, lần sau làm tiếp.</p>
${hv&&md=="4"?`<details class="sbgd"><summary>⌨️ Cách gõ phiên âm</summary>${PYGUIDE}</details>`:""}
<label><b>Họ và tên học sinh <span class="bad">*</span></b></label><input class="tin" id="tname" value="${esc(nm)}" placeholder="Nhập họ và tên của em" autocomplete="name" oninput="try{localStorage.setItem('ct_name',this.value)}catch(e){};$('tnerr').hidden=true"><div class="bad" id="tnerr" hidden>Em cần điền họ và tên trước khi bắt đầu.</div>
<div class="row c" style="margin-top:12px"><button class="btn" onclick="tStart()">▶ ${d?"Làm lại từ đầu":"Bắt đầu làm bài"}</button></div>
<p class="ctx">Phần nói cần Google Chrome hoặc Microsoft Edge và cho phép dùng micro.</p>`:""}</div>`};
tStart=function(){if(SB()&&!SBM){alert0();return}o.tStart();if(!SB()||!T||T.done)return;const L=LD[tcur];
 try{localStorage.removeItem(DK())}catch(e){}const r=ldN(tcur);if(r.sbd){r.sbd.end=Date.now();r.sbd.s="";svN(tcur,r)}
 const ph=PHS(SBM).filter(p=>p!="vw"||tHasV(L)),n=NSP(SBM);
 if(T.sp.length<n){const all=nsAll(L),seen=new Set(),pool=[];shuf(all.map((_,i)=>i)).forEach(i=>{const x=all[i].t.r[0];if(np(x).length>=3&&!seen.has(x)){seen.add(x);pool.push(i)}});T.sp=pool.slice(0,n)}
 if(!ph.includes("vw")){T.vw=[];T.vin=[];T.vok=true}
 Object.assign(T,{v:2,sbt:1,md:SBM,ph,secs:SECS(SBM),pi:0,sb:{},so:[],li:[],aud:0,py:0});T.left=pMin(L,ph[0])*60;sbSave(1);rr()};
function alert0(){ask("Em chọn cách học trước: 2 kỹ năng (Nghe–Nói) hay 4 kỹ năng (Nghe–Nói–Đọc–Viết).",()=>{})}
tStop=function(){o.tStop();auStop()};
tVDone=function(){if(T&&T.sbt)return sbGo();return o.tVDone()};
tSubmit=function(auto,f){if(!T||!T.sbt||T.done)return o.tSubmit(auto,f);
 if(auto&&!f&&T.pi<T.ph.length-1)return sbNext();
 if(!auto&&!f){const miss=T.sp.filter((_,k)=>T.spk[k]==null).length;if(miss)return ask(`Còn ${miss} lượt nói chưa làm. Vẫn nộp bài?`,()=>tSubmit(false,1))}
 tStop();if(curRec){try{curRec.stop()}catch(e){}}const L=LD[tcur],S=SB(),Q=sbQ(S,T.secs);
 T.vsc=T.vw.map((wi,k)=>pyScore(L.words[wi][1],T.vin[k],L.words[wi][0]));const v=T.vsc.reduce((x,y)=>x+y,0)/2;
 const ok=Q.filter(sbOk).length,c=T.sp.filter((_,k)=>T.spk[k]===true).length;
 T.res={a:0,b:0,c,v,auto,sb:ok,sbn:Q.length};T.done=true;T.at=new Date();sbClear();
 const r=ldN(tcur);r.test=Math.round((ok+c)/(Q.length+T.sp.length)*100);r.tsb=Math.round(ok/Q.length*100);if(T.vw.length)r.tvw=Math.round(v/T.vw.length*100);svN(tcur,r);
 try{if(typeof trkIn=="function"&&trkIn()){const b=tcur,all=nsAll(L);
  T.vw.forEach((wi,k)=>{if(T.vsc[k]<2){const w=L.words[wi];trkErr("Test · Gõ phiên âm",w[0],T.vin[k]||"(bỏ trống)",w[1]+" · "+w[3],b)}});
  Q.forEach(x=>{if(!sbOk(x))trkErr("Test · SBT "+NM[x.s],"Câu "+x.n+(x.q[1]?": "+x.q[1].replace(/<[^>]+>/g," "):""),T.sb[x.n]||"(bỏ trống)",x.k,b)});
  if(T.secs.includes("vt"))S.dat.forEach(d=>trkErr("Test · Đặt câu (cô chấm)","Câu "+d[0]+" · dùng từ "+d[1],T.sb[d[0]]||"(bỏ trống)","Câu mẫu: "+d[3],b));
  if(T.secs.includes("vt"))sbNopAdd(b,S);
  T.sp.forEach((ix,k)=>{if(T.spk[k]!==true){const t=all[ix].t;trkErr("Test · Nói",t.vi,T.spr[k]?(TRKHEARD["t"+k]||""):"(chưa nói)",t.r[0],b)}});
  const f1=n=>String(Math.round(n*10)/10).replace(".",",");
  trkEv({t:"Nộp test",lv:trkLv(),b,s:(T.md=="2"?"[2 kỹ năng] ":"[4 kỹ năng] ")+(T.vw.length?`Chữ Hán ${f1(v/T.vw.length*10)}/10 · `:"")+`${T.md=="2"?"Nghe":"NĐV"} ${f1(ok/Q.length*10)}/10 · Nói ${f1(c/T.sp.length*10)}/10`})}}catch(e){}
 T.trkDone=1;rr();scrollTo(0,0)};

/* ---- câu 28–30 (đặt câu với tranh) → gửi vào Bảng theo dõi › ✍ Chấm bài (sửa 10/12/2026) ----
   Trước đây chỉ ghi vào sổ lỗi nên cô không thấy. Giờ nộp như bài Miêu tả tranh (mã câu p27–p29 = Tranh 28–30),
   gộp chung với bài Ngữ pháp cùng bài. Gửi không được thì xếp hàng, mở trang lần sau tự gửi lại. */
const NQ="ct_sbt_nop";
const nqLd=()=>{try{return JSON.parse(localStorage.getItem(NQ)||"[]")}catch(e){return []}};
const nqSv=q=>{try{localStorage.setItem(NQ,JSON.stringify(q))}catch(e){}};
function sbNopAdd(b,S){try{const lv=typeof trkLv=="function"?trkLv():olLv,g=v=>typeof gH=="function"?gH(v):String(v).replace(/\s/g,"");
 const it=S.dat.filter(d=>String(T.sb[d[0]]||"").trim()).map(([n,w,img,mau])=>{const v=String(T.sb[n]).trim();
  return {k:"p"+(n-1),d:"pc",de:`Test nhanh · Câu ${n}: nhìn tranh, dùng từ ${w} đặt câu`,ref:mau,rp:"",img,v,key:typeof chKey=="function"?chKey(v):g(v),st:g(v)===g(mau)?"ok":"cho"}});
 if(!it.length)return;let ten="";try{const t=LTS[olLv]&&LTS[olLv][b-1];ten=t?t.split("|")[0]:""}catch(e){}
 const q=nqLd();q.push({sid:"T"+trkId(),lv,b,ten,it});nqSv(q);setTimeout(sbNopFlush,300)}catch(e){}}
let NQB=false;
async function sbNopFlush(){if(NQB||typeof TRK_API=="undefined"||!TRK_API||!(typeof trkIn=="function"&&trkIn()))return;const q=nqLd();if(!q.length)return;NQB=true;
 for(const x of q){try{const r=await fetch(TRK_API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},redirect:"follow",
   body:JSON.stringify({a:"vnop",code:TRKME.code,sid:x.sid,lv:x.lv,b:x.b,ten:x.ten,so:{ok:0,n:0,all:0},it:x.it})}).then(r=>r.json());
  if(r&&r.ok){x.sent=1;if(typeof trkEv=="function")trkEv({t:"Nộp đặt câu (Test nhanh)",lv:x.lv,b:x.b,s:`gửi ${x.it.length} câu cho cô chấm`})}}catch(e){}}
 nqSv(nqLd().filter(y=>!q.some(x=>x.sent&&x.sid==y.sid)));NQB=false}
window.sbNopFlush=sbNopFlush;
setTimeout(sbNopFlush,8000);

/* ---- vẽ một phần đề SBT (ng/dc/vt) ---- */
function sbSec(s,d){const S=SB();let h="";
 if(s=="ng"&&!d)h+=`<div class="card sbau"><button class="btn" ${T.aud&&!T.aup?"disabled":""} onclick="sbPlay()">${T.aud&&!T.aup?(T.aue?"✓ Đã nghe xong":"🔊 Đang phát…"):T.aup?"▶ Nghe tiếp":"▶ Bắt đầu nghe"}</button><div class="sbbar"><i id="sbpb"></i></div><span class="ctx" id="sbat">Bài nghe chỉ phát 1 lượt, mỗi câu đọc 2 lần.</span></div>`;
 if(s=="vt"){h+=`<h3 class="ab-h">第一部分 · Câu 25–27</h3><p class="ctx">Viết chữ Hán theo pinyin (dùng bàn phím tiếng Trung).</p>`;
  S.vt.forEach(([n,a,py,b,k])=>{const v=T.sb[n]||"",ok=v.replace(/\s/g,"")===k;
   h+=`<div class="card q ${d?(ok?"ok":"no"):""}"><span class="sbq zh">${n}. ${a}<input class="sbin" ${d?"disabled":""} value="${esc(v)}" placeholder="${py}" oninput="sbIn(${n},this)">${b}</span>${d?`<div class="${ok?"okt":"bad"}">${ok?"✓ Đúng":"✗ Đáp án: "+k}</div>`:""}</div>`});
  h+=`<h3 class="ab-h">第二部分 · Câu 28–30</h3><p class="ctx">Nhìn tranh, dùng từ cho sẵn đặt câu. Bài làm gửi về cô chấm.</p>`;
  S.dat.forEach(([n,w,img,mau])=>{h+=`<div class="card q sbdat"><img src="${img}" alt="Tranh câu ${n}" loading="lazy"><div><div class="sbq">${n}. <b class="zh">${w}</b></div>${d?`<div class="zh">${esc(T.sb[n]||"(bỏ trống)")}</div><small class="ex">✍ Cô sẽ chấm câu này.</small>`:`<input class="zh" value="${esc(T.sb[n]||"")}" placeholder="Viết câu có từ ${w}" oninput="sbIn(${n},this)">`}</div></div>`});
  return h}
 S[s].forEach(p=>{h+=`<h3 class="ab-h">${p.h}</h3><p class="ctx">${p.i}</p>`;
  if(p.pic)h+=`<div class="sbpic">${p.pic.map((u,i)=>`<figure><b>${ABC[i]}</b><img src="${u}" alt="Tranh ${ABC[i]}"></figure>`).join("")}</div>`;
  if(p.bank)h+=`<div class="sbbank zh">${rb(p.bank)}</div>`;
  p.q.forEach(([n,t,op,k,x])=>{const v=T.sb[n],ok=v===k,L=typeof op=="string"?[...op].map(c=>[c,c]):op.map((z,i)=>[ABC[i],ABC[i]+" "+rb(z)]);
   h+=`<div class="card q ${d?(ok?"ok":"no"):""}"><div class="sbq zh">${n}. ${rb(t)}</div><div class="sbo">${L.map(([c,lb])=>`<button class="${v===c?"sel":""} ${d&&c===k?"right":""} ${c===x?"x":""}" ${d||c===x?"disabled":""} onclick="sbPick(${n},'${c}')"><span class="zh">${lb}</span></button>`).join("")}</div>${d?`<div class="${ok?"okt":"bad"}">${ok?"✓ Đúng":`✗ ${v?"Em chọn "+v+" · ":"Bỏ trống · "}đáp án ${k}`}</div>`:""}</div>`})});
 return `<div class="${T.py?"sbpy":""}">${h}</div>`}
const strip=h=>h.replace(/<h3 class="ab-h">Phần 1[AB][^<]*<\/h3><p class="ctx">[\s\S]*?<\/p>/g,"").replace(/Phần 2 · Nói theo tình huống( \(\d+ điểm\))?/,()=>`Phần Nói (${T.sp.length} câu)`);
const pyBtn=()=>T.md=="2"?`<button class="btn sm ${T.py?"":"o"}" onclick="sbPy()">${T.py?"✓ Đang bật pinyin":"Bật pinyin"}</button>`:"";
const big={ng:"一、听力 · Nghe",dc:"二、阅读 · Đọc",vt:"三、书写 · Viết"};
const secs=d=>T.secs.map(p=>`<h2 class="ab-h">${big[p]}</h2>${sbSec(p,d)}`).join("");

tBody=function(L){if(!T||!T.sbt)return o.tBody(L);const d=T.done,Lx=LX(L);
 if(d){const h=strip(o.tBody(Lx));
  return h.replace('<h3 class="ab-h">Phần Nói',`${T.md=="2"?`<div class="sbtl">${pyBtn()}</div>`:""}${secs(1)}<h3 class="ab-h">Phần Nói`)}
 const ph=cph(),head=`<p class="sbstp">Phần ${T.pi+1}/${T.ph.length} · ${NM[ph]}</p><div class="sbtl">${ph=="ng"?pyBtn():""}<button class="btn sm o" onclick="sbPause()">💾 Lưu bài, làm tiếp sau</button></div>`;
 if(ph=="vw")return o.tBody(L).replace('<div class="timer"',head+'<div class="timer"');
 if(ph=="sp"){const vw=T.vw;T.vw=[];const h=strip(o.tBody(Lx));T.vw=vw;return h.replace('<div class="timer" id="tm">',head+'<div class="timer" id="tm">')}
 return `${head}<div class="timer" id="tm">${tClock()}</div>${secs(0)}<div class="row c"><button class="btn" onclick="sbGo()">Nộp phần ${NM[ph]} → làm tiếp</button></div>`};

/* ---- kết quả ---- */
const _tr=tResult;
tResult=function(L){if(!T||!T.sbt)return _tr(L);const {c,v,auto,sb,sbn}=T.res,nv=T.vw.length,S=SB(),Q=sbQ(S,T.secs),four=T.md!="2";
 const sH=nv?t10(v,nv):null,sN=t10(sb,sbn),sS=t10(c,T.sp.length),pass=sN>=8&&sS>=8&&(sH==null||sH>=8);
 const at=new Date(T.at||Date.now()),p2=x=>String(x).padStart(2,"0"),when=`${p2(at.getHours())}:${p2(at.getMinutes())} ${p2(at.getDate())}/${p2(at.getMonth()+1)}/${at.getFullYear()}`;
 const tile=(s,n)=>`<div class="tr-t ${s>=8?"g":"r"}"><b>${nfmt(s)} <small>điểm/10</small></b><span>${n}</span></div>`;
 const cnt=k=>{const z=Q.filter(x=>x.s==k);return [z.filter(sbOk).length,z.length]};
 const part=(n,[a,m])=>`<div class="tr-p"><b>${n}</b><span><span class="okt">${a} đúng</span> · <span class="bad">${m-a} sai/trống</span> / ${m}</span></div>`;
 const vOk=T.vsc.filter(x=>x==2).length,nl=four?"Nghe – Đọc – Viết":"Nghe";
 const weak=[];if(nv&&sH<8)weak.push(["fc","Chữ Hán → ôn Flashcard"]);if(sN<8)weak.push(["bk",nl+" → ôn Bài khóa"]);if(sS<8)weak.push(["ns","Nói → ôn Luyện nói"]);
 return `<div class="card res trs">${auto?`<p class="bad" style="margin:0 0 6px">⏰ Hết giờ, bài đã tự nộp.</p>`:""}
<h3 class="tr-h">Kết quả của ${esc(T.name)} · HSK 3 - Bài ${tcur} · ${four?"4 kỹ năng":"2 kỹ năng Nghe–Nói"}</h3><div class="tr-when">${when}</div>
<div class="tr-st">${nv?tile(sH,"Chữ Hán"):""}${tile(sN,nl)}${tile(sS,"Nói")}</div>
<div class="tr-ps">${nv?part("Chữ Hán",[vOk,nv]):""}${part("Nghe",cnt("ng"))}${four?part("Đọc",cnt("dc"))+part("Viết (25–27)",cnt("vt")):""}${part("Nói",[c,T.sp.length])}</div>
${four?`<p class="tr-note">Câu 28–30 (đặt câu) đã gửi về cô chấm, không tính vào điểm máy.</p>`:""}
<div class="tr-zl">📸 Em chụp lại ảnh kết quả này gửi cô qua <a href="https://zalo.me/0366534081" target="_blank">Zalo</a>.</div>
<div class="tr-sum"><p><b>${pass?(Math.min(sN,sS,sH==null?10:sH)>=9.5?"Xuất sắc! 🎉":"Đạt. Kéo xuống xem các câu sai nhé."):"Chưa đạt 8/10 ở một phần. Em ôn lại rồi làm lại bài nhé."}</b></p></div>
${weak.length?`<div class="row c">${weak.map(w=>`<button class="btn o sm" onclick="tStop();T=null;sub('ol');openL(${tcur});lt('${w[0]}')">${w[1]}</button>`).join("")}</div>`:""}
${typeof trkIn=="function"&&trkIn()?`<p class="ctx" style="text-align:center">✅ Kết quả đã tự lưu cho cô (mã ${esc(TRKME.code)}).</p>`:`<p class="bad" style="text-align:center">⚠️ Em chưa nhập mã học viên nên kết quả chưa gửi cho cô.</p>`}</div>`};
})();
