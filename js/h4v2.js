/* ===== HSK4 khung mới (22/12/2026, cô Thảo duyệt thử ở Bài 1) · chỉ bật cho bài có L.v2 =====
   - Màn hình "📌 Hướng dẫn" trước khi vào bài (lần đầu mở bài; sau đó mở lại bằng nút 📌).
   - Bỏ Khởi động; phần 1 = Từ vựng. Bài khóa thêm bước Luyện đọc (js/read.js, điểm r.rd).
   - Ngữ pháp chia bước: Lý thuyết → Bài tập A → Bài tập B → Bài đã nộp (thanh bước luôn hiện ở đầu).
   - Nói: mức 1 đóng vai (r.nk) + mức 2 nói dịch câu Việt → Trung (L.nt, r.nt = {câu: 0/1}). r.ns = mức thấp hơn.
   - Viết: nộp cô chấm qua "✍ Chấm bài" (vnop / vkq như js/cham.js): p0… = tranh, v0 = đoạn văn. Bản nộp lưu máy ct_gxv_{cấp}_{bài}.
     Câu cô chấm ½ / ✗ thì sửa, nộp lại (mã R{lần}-…). r.vt = phần thấp hơn (tranh / đoạn văn), r.vtc = điểm cô chấm.
   - Test nhanh: phần 1 gõ phiên âm chữ Hán (r.tvw); các phần khác đang soạn.
   Đạt = từ 80% ở mỗi kĩ năng. Nạp SAU js/cham4.js. Bài không có v2 giữ nguyên. ===== */
(function(){
if(typeof h4View!="function"||typeof chPost!="function")return;
const OKP=80,V=()=>{const L=cur&&olLv>=4&&HL();return L&&L.v2?L:null};
const E=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const plain=s=>String(s).replace(/<[^>]+>/g,"");
const top=id=>setTimeout(()=>{const e=$(id||"lbody");if(e){const y=e.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hdr"))||70)-((document.querySelector("#learn .pvbar")||{}).offsetHeight||0)-20;scrollTo({top:Math.max(0,y)})}},30);
/* thanh bước ở đầu phần */
const steps=(a,on,fn)=>`<div class="v2st" role="tablist">${a.map((x,i)=>`<button role="tab" aria-selected="${x[0]==on}" class="${x[0]==on?"on":""} ${x[3]?"ok":""}" onclick="${fn}('${x[0]}')"><i>${x[3]?"✓":i+1}</i><span><b>${x[1]}</b><small>${x[2]}</small></span></button>`).join("")}</div>`;
const badge=v=>v==null?"":`<b class="${v>=OKP?"okt":"bad"}">${v}%</b>`;

/* ---------- mục lục ---------- */
const BASE=H4T.map(t=>t.slice());
const TV2=[["tv","🃏 Từ vựng"],["bk","📖 Bài khóa"],["gp","📐 Ngữ pháp + Bài tập"],["nd","🎧 Nghe – Đọc"],["ns","🗣 Nói"],["vt","✍️ Viết (cô chấm)"],["tn","📝 Test nhanh"],["sum","📈 Xem tiến độ hiện tại"]];
const _tabs=h4Tabs;
h4Tabs=function(L){H4T.length=0;if(L&&L.v2){delete L.nv;TV2.forEach(t=>H4T.push(t));H4K.bk="rd";H4K.tn="tvw"}else{BASE.forEach(t=>H4T.push(t));delete H4K.bk;delete H4K.tn;_tabs(L)}};
const _draw=drawOl;drawOl=function(){if(!cur&&olLv>=4)h4Tabs(null);return _draw.apply(this,arguments)};
const hdK=()=>"ct_h4hd_"+olLv+"_"+cur;
const _reset=h4Reset;
h4Reset=function(){_reset();const L=V();if(!L)return;let s=null;try{s=localStorage.getItem(hdK())}catch(e){}if(!s)H.t="hd";H.bs="q";H.gs="";H.gi=0;H.nl="1";H.ntR={};H.ntH={};H.ntM={};H.tt={v:[],done:false};wLoad()};

/* ---------- điểm: tính lại từ kết quả từng câu (chạy lại nhiều lần không đổi) ---------- */
function s1Of(L,r){const nk=r.nk||{};let ok=0,n=0;for(let a=0;a<L.rp.length;a++){let best=null;L.roles[a].forEach(p=>{const ks=L.texts[L.rp[a]].l.map((y,j)=>h4Mine(y[0],p)?L.rp[a]+"-"+j:null).filter(Boolean);
  if(ks.every(k=>nk[k]!=null)){const o=ks.filter(k=>nk[k]===1).length;if(!best||o/ks.length>best[0]/best[1])best=[o,ks.length]}});if(!best)return null;ok+=best[0];n+=best[1]}return pct(ok,n)}
function s2Of(L,r){const k=r.nt||{},n=L.nt.q.length;return Object.keys(k).length>=n?pct(Object.values(k).filter(x=>x===1).length,n):null}
function sync(){const L=V();if(!L)return;const r=ldN(cur),b=JSON.stringify(r),a=s1Of(L,r),c=s2Of(L,r);
 if(a!=null&&c!=null)r.ns=Math.min(a,c);else delete r.ns;
 if(r.vtc!=null)r.vt=r.vtc;else delete r.vt;
 if(JSON.stringify(r)!=b)svN(cur,r)}
const _rp=h4RpScore;h4RpScore=function(){V()?sync():_rp()};

/* ---------- khung bài ---------- */
const _view=h4View;
h4View=function(){const L=V();if(!L)return _view();sync();const h=_view();
 return H.t=="hd"?h.replace('<div class="pvbar">','<div class="pvbar" style="display:none">'):h.replace('<div class="pvbar">',`<div class="pvbar"><button class="tg v2hd" onclick="h4t('hd')">📌 Hướng dẫn</button>`)};

const _h4t=h4t;h4t=function(t){_h4t(t);if(V()&&t!="hd")top()};

/* ---------- 📌 Hướng dẫn trước khi vào bài ---------- */
window.h4Hd=function(L){
 const R=[["🃏","Từ vựng",`${L.words.length} thẻ từ, sau đó ${L.cz?`làm bài điền từ vào chỗ trống (${L.cz.q.length} câu)`:"làm test cụm từ"}.`,"Máy chấm"],
  ["📖","Bài khóa","Nghe trước, trả lời câu hỏi, rồi luyện đọc từng câu vào micro.","Máy chấm"],
  ["📐","Ngữ pháp + Bài tập",`Học ${L.gp.length} điểm ngữ pháp${LXN(L)?` (mỗi điểm có phần 练一练 tự luyện)`:""}, <b>rồi làm bài tập A (sắp xếp ${L.so.length} câu) và B (dịch ${L.tr.length} câu)</b>, bấm Nộp bài.`,"Máy + cô chấm"],
  ["🎧","Nghe – Đọc",L.d1?"Nghe điền từ, chép câu, chọn từ điền chỗ trống.":"Nghe điền từ, chép câu, chọn vế câu hoàn thành đoạn văn.","Máy chấm"],
  ["🗣","Nói",`Mức 1 đóng vai theo bài khóa. Mức 2 nhìn câu tiếng Việt, nói câu tiếng Trung (${L.nt.q.length} câu).`,"Máy chấm"],
  ["✍️","Viết",`Nhìn ${L.v1.length} tranh đặt câu và viết 1 đoạn văn, bấm Nộp bài.`,"Cô chấm"],
  ["📝","Test nhanh","Nhìn chữ Hán, gõ phiên âm.","Máy chấm"]];
 return `<div class="card v2hdc"><h3>📌 Hướng dẫn trước khi học</h3>
<ol class="v2ls">${R.map(x=>`<li><span class="v2ic">${x[0]}</span><div><b>${x[1]}</b><p>${x[2]}</p></div><em class="${/cô/i.test(x[3])?"c":""}">${x[3]}</em></li>`).join("")}</ol></div>
<div class="card"><h3>✅ Thế nào là đạt?</h3><p>Mỗi kĩ năng đạt từ <b>${OKP}%</b> trở lên. Phần nào chưa đạt thì em làm lại câu sai. Xem điểm ở mục <b>📈 Xem tiến độ hiện tại</b>.</p></div>
<div class="card"><h3>🔧 Chuẩn bị</h3><ul class="v2ul"><li><b>Nhập mã học viên</b> để lưu kết quả và nộp bài cho cô.${typeof trkIn=="function"&&trkIn()?" <span class='okt'>✓ Em đã nhập mã.</span>":` <button class="btn sm" onclick="trkOpen()">🔑 Nhập mã</button>`}</li>
<li><b>Micro:</b> mở trang bằng Chrome hoặc Edge (iPhone, iPad dùng Safari) và cho phép micro. Đừng mở trang trong Zalo.</li>
<li><b>Bàn phím tiếng Trung</b> để gõ chữ Hán ở phần Ngữ pháp, Nghe – Đọc và Viết.</li>
<li><b>Phiên âm và nghĩa đang ẩn.</b> Cần xem thì bật <b>☐ Pinyin</b>, <b>☐ Tiếng Việt</b> ở thanh Hiển thị đầu trang.</li>
<li>Chuyển phần bằng nút <b>☰ Mục lục</b> hoặc nút <b>Tiếp</b> ở cuối mỗi phần.</li></ul></div>
<div class="card"><h3>🎯 Mục tiêu bài học</h3><ol class="h4goal">${L.goals.map(g=>`<li><span>${g.vi}</span></li>`).join("")}</ol></div>
<div class="row c"><button class="btn v2go" onclick="v2Start()">▶ Bắt đầu học: Từ vựng</button></div>`};
window.v2Start=function(){try{localStorage.setItem(hdK(),"1")}catch(e){}h4t("tv")};

/* ---------- 2. Bài khóa: nghe – trả lời → luyện đọc ---------- */
const _bk=h4Bk;
h4Bk=function(L,r){if(!L.v2)return _bk(L,r);const bq=r.bq||{},n=L.texts.reduce((a,x)=>a+x.q.length,0),dn=L.texts.reduce((a,x,i)=>a+x.q.filter((q,j)=>bq[i+"-"+j]!=null).length,0),s=rdScore(L,r);
 const st=steps([["q","Nghe và trả lời",`${dn}/${n} câu hỏi`,dn>=n],["d","Luyện đọc",`đạt ${s.ok}/${s.all} câu`,r.rd>=OKP]],H.bs,"v2Bs");
 if(H.bs=="d")return st+rdHtml(L,r)+h4Next("bk");
 const o=_bk(L,r),nx=h4Next("bk");return st+(o.endsWith(nx)?o.slice(0,-nx.length):o)+`<div class="row"><button class="btn" onclick="v2Bs('d')">Tiếp: 🎙 Luyện đọc bài khóa →</button></div>`};
window.v2Bs=s=>{H.bs=s;rr();top()};

/* ---------- 3. Ngữ pháp chia bước ---------- */
const LXN=L=>L.gp.some(g=>g.lx);
const MA='<div class="card note"><b>Dạng A',MB='<div class="card note"><b>Dạng B';
function gpCard(L,i,r){const g=L.gp[i],n=L.gp.length;
 return `<div class="v2pt">${L.gp.map((x,k)=>`<button class="${k==i?"on":""}" onclick="v2Gi(${k})">${plain(x.h)}</button>`).join("")}</div>
<div class="card gpb v2gp"><small class="ctx">Điểm ${i+1}/${n}</small><h4>${g.h.replace(/^\d+\.\s*/,"")}</h4>
<div class="v2lb">📐 Công thức</div><div class="fm">${g.f[0]}<small>${g.f[1]}</small></div>
<div class="v2lb">🎯 Cách dùng</div><p>${g.d}</p>
<div class="v2lb">💬 Ví dụ <small>(chạm để nghe)</small></div><ul>${g.ex.map(e=>`<li onclick="spk(${S(e[0])})" style="cursor:pointer">${Z(e[0],e[1])} 🔊<div class="h4vi">${e[2]}</div></li>`).join("")}</ul>
<div class="v2lb">⚠️ Lỗi hay gặp</div><p class="warn">${g.w.replace(/^⚠️\s*Lỗi hay gặp:\s*/,"")}</p>${g.lx?h4LxHtml(g,i,r):""}</div>${LXN(L)&&i==n-1?h4LxCopy(L):""}
<div class="row">${i?`<button class="btn o" onclick="v2Gi(${i-1})">← Điểm ${i}</button>`:""}${i<n-1?`<button class="btn" onclick="v2Gi(${i+1})">Điểm ${i+2} →</button>`:""}<button class="btn ${i<n-1?"o":""}" onclick="v2Gs('${H.gdn?"kq":"a"}')">${H.gdn?"📤 Xem bài đã nộp":"✍️ Làm bài tập"} →</button></div>`}
const _gp=h4Gp;
h4Gp=function(L,r){if(!L.v2)return _gp(L,r);
 const o=_gp(L,r),i=o.indexOf("<!--TH-->"),rest=(i<0?o:o.slice(i+9)).replace(LXN(L)?h4LxCopy(L):"",""),a=rest.indexOf(MA),b=rest.indexOf(MB),done=a<0;H.gdn=done;
 if(!H.gs)H.gs=done?"kq":"lt";
 if(done&&(H.gs=="a"||H.gs=="b"))H.gs="kq";if(!done&&H.gs=="kq")H.gs=H.redo?"b":"a";
 const sod=L.so.map((_,k)=>(r.so||{})[k]!=null).filter(Boolean).length,trd=L.tr.filter((_,k)=>H.trS[k]&&H.trS[k]!="hint").length;
 const st=steps([["lt","Học ngữ pháp",L.gp.length+" điểm",0]].concat(done?[["kq","Bài đã nộp",r.gp!=null?"điểm "+r.gp+"%":"xem kết quả",r.gp>=OKP]]:[["a","Bài tập A","Sắp xếp câu "+sod+"/"+L.so.length,sod>=L.so.length],["b","Bài tập B","Dịch và nộp bài "+trd+"/"+L.tr.length,trd>=L.tr.length]]),H.gs,"v2Gs");
 if(H.gs=="lt")return st+gpCard(L,H.gi||0,r);
 if(done)return st+rest;
 const ban=rest.slice(0,a);
 return st+ban+(H.gs=="a"?rest.slice(a,b)+`<div class="row"><button class="btn" onclick="v2Gs('b')">Tiếp: Bài tập B · Dịch câu →</button></div>`:rest.slice(b))};
window.v2Gs=s=>{H.gs=s;rr();top()};window.v2Gi=i=>{H.gi=i;rr();top()};

/* ---------- 4. Nghe – Đọc: làm lại câu sai ---------- */
const _nd=h4Nd;
h4Nd=function(L,r){const o=_nd(L,r);if(!L.v2)return o;const w=Object.values(r.nd||{}).filter(x=>x===0).length;if(!w)return o;
 const nx=h4Next("nd"),c=`<div class="card note">🔁 Còn <b>${w} câu sai</b>. Em xem lại đáp án rồi làm lại, làm đúng thì được tính điểm. <button class="btn sm" onclick="v2NdRe()">Làm lại câu sai</button></div>`;
 return o.endsWith(nx)?o.slice(0,-nx.length)+c+nx:o+c};
window.v2NdRe=function(){const nd=ldN(cur).nd||{};let d2=0;Object.keys(nd).filter(k=>nd[k]===0).forEach(k=>{const[p,i]=k.split("-");
  if(p=="n1"){delete H.n1[i];delete H.n1D[i]}else if(p=="n2"){delete H.n2[i];delete H.n2D[i]}else if(p=="d1")delete H.d1[i];else if(p=="d2")d2=1});
 if(d2){H.d2=[null,null,null,null];H.d2D=false}rr();top()};

/* ---------- 5. Nói ---------- */
const _ns=h4Ns;
h4Ns=function(L,r){if(!L.v2)return _ns(L,r);const a=s1Of(L,r),c=s2Of(L,r),k=r.nt||{},N=L.nt,n=N.q.length,ok=Object.values(k).filter(x=>x===1).length;
 const need=h4RpNeed(L),d1=need.filter(x=>(r.nk||{})[x]===1).length;
 let h=steps([["1","Mức 1 · Đóng vai",a!=null?a+"%":`đạt ${d1}/${need.length} lượt`,a>=OKP],["2","Mức 2 · Nói câu tiếng Trung",c!=null?c+"%":`đạt ${ok}/${n} câu`,c>=OKP]],H.nl,"v2Nl")+(srWarn()?`<p>${srWarn()}</p>`:"");
 const kq=`<p>${r.ns!=null?`Điểm nói: ${badge(r.ns)} <small class="ctx">(lấy mức thấp hơn: mức 1 ${a}%, mức 2 ${c}%)</small>`:`<span class="ctx">Nói đủ cả hai mức thì có điểm. Mỗi câu giống mẫu từ 70% là đạt, chưa đạt thì nói lại.</span>`}</p>`;
 if(H.nl=="1"){const o=_ns(L,r),i=o.indexOf('<div class="card"><h3>Mức 1'),e=o.indexOf("<p>Mức 1: đạt");
  return h+(i>=0&&e>i?o.slice(i,e):o)+kq+`<div class="row"><button class="btn" onclick="v2Nl('2')">Tiếp: Mức 2 →</button></div>`}
 h+=`<div class="card note"><b>Chủ đề:</b> <span class="zh hd">${N.title}</span><small class="h4py apy apyb">${N.tp}</small><div class="h4vi">${N.vi}</div><p>Đọc câu tiếng Việt, bấm <b>🎤 Nói</b> rồi nói cả câu bằng tiếng Trung. Nói lần lượt ${n} câu là thành một bài nói hoàn chỉnh.</p></div>`;
 h+=N.g.map(g=>`<h3 class="ab-h">${g[0]}</h3>`+N.q.slice(g[1],g[2]).map((q,j)=>{const i=g[1]+j,s=k[i];
  return `<div class="card ns ${s===1?"ok":s===0?"no":""}" id="v2n${i}"><div class="goal"><b>${i+1}.</b> ${q[0]}</div>
<div class="row"><button class="btn sm mic ${recOn==="nt"+i?"rec":""}" onclick="v2Rec(${i})">${recOn==="nt"+i?"⏹ Nói xong":"🎤 Nói"}</button><button class="snd" onclick="H.ntH[${i}]=!H.ntH[${i}];rr()">💡 ${H.ntH[i]?"Ẩn":"Xem"} gợi ý</button><button class="snd" onclick="H.ntM[${i}]=!H.ntM[${i}];rr()">👁 ${H.ntM[i]?"Ẩn":"Xem"} mẫu</button></div>
${H.ntH[i]?`<div class="hints">${q[3].map(x=>{const[w,p]=x.split("|");return `<span><b class="v2zh">${w}</b><small class="v2py">${p}</small></span>`}).join("")}</div>`:""}
${H.ntM[i]?`<div class="bub ref"><div class="zh hd">${q[1]}</div><small class="v2py">${q[2]}</small>${bS(q[1],"🔊 Nghe mẫu")}</div>`:""}
<div class="out">${H.ntR[i]||(s===1?`<span class="okt">✓ Đã đạt</span>`:"")}</div></div>`}).join("")).join("");
 return h+kq+h4Next("ns")};
window.v2Nl=s=>{if(curRec)try{curRec.stop()}catch(e){}H.nl=s;rr();top()};
window.v2Rec=function(i){if(curRec){try{curRec.stop()}catch(e){}return}
 const b=cur,q=HL().nt.q[i],refs=[q[1]].concat(q[4]||[]);recOn="nt"+i;H.ntR[i]=srLiveHtml();rr();
 srListen((t,a)=>{if(cur!==b)return;let tg=refs[0],m=-1;refs.forEach(x=>{const p=sayPct(t,x,a);if(p>m){m=p;tg=x}});const ok=m>=70;
  H.ntR[i]=`<div>Máy nghe được: <span class="zh hd">${sayHeard(t,tg,a)}</span></div><div>So với mẫu: <span class="zh hd">${sayMark(tg,t,a)}</span> <small>(đỏ: thiếu hoặc sai âm · cam: đúng âm, sai thanh)</small></div><div class="${ok?"okt":"bad"}">${ok?"✓ Đạt!":"✗ Chưa đạt, em nói lại nhé"} · giống câu mẫu ${m}%</div>`;
  h4Save(r=>{r.nt=r.nt||{};if(r.nt[i]!==1)r.nt[i]=ok?1:0});if(!ok&&typeof trkErr=="function")trkErr("Luyện nói",q[0],t,q[1]);sync();rr()},
 x=>{if(cur!==b)return;H.ntR[i]=srMsg(x);rr()})};

/* ---------- 6. Viết: nộp cô chấm ---------- */
const wK=()=>"ct_gxv_"+olLv+"_"+cur,wDK=()=>"ct_gxvd_"+olLv+"_"+cur;
const wLd=k=>{const r=chJ(k,null);return r&&chMe()&&r.code==TRKME.code?r:null};
const wIds=L=>L.v1.map((_,i)=>"p"+i).concat("v0");
function wLoad(){H.w=Object.assign({},chJ(wDK(),{}));H.wS=0}
const wRec=()=>wLd(wK());
const wOk=x=>x&&x.st!="cho"&&+x.g>=1;
const wLock=x=>x&&(x.st=="cho"||wOk(x));
function wScore(L,rec){if(!rec)return null;const it=wIds(L).map(k=>rec.it[k]);if(it.some(x=>!x||x.st=="cho"))return null;
 const p=it.slice(0,-1);return Math.min(Math.round(p.reduce((a,x)=>a+ +x.g,0)/p.length*100),Math.round(+it[it.length-1].g*100))}
/* ghi điểm vào tiến trình của đúng bài (có thể đang mở bài khác) */
function wSave(rec){const L=(LDS[rec.lv]||{})[rec.b];if(!L)return;const s=wScore(L,rec);if(s==null)return;const k="ct_hsk"+rec.lv+"_b"+rec.b,r=chJ(k,{})||{};if(r.vtc===s&&r.vt===s)return;r.vtc=s;r.vt=s;
 try{localStorage.setItem(k,JSON.stringify(r))}catch(e){}if(typeof trkEv=="function")trkEv({t:"Kết quả Viết",lv:rec.lv,b:rec.b,s:`${s}% · ${s>=OKP?"Đạt":"Chưa đạt"}`})}
window.v2W=function(k,el){H.w[k]=el.value;chPut(wDK(),H.w);const L=HL();
 if(k=="v0"){const d=$("v2pl");if(d)d.innerHTML=wPl(L)}else{const d=$("v2c"+k);if(d)d.innerHTML=wPill(L.v1[+k.slice(1)],el.value)}wBtn(L)};
const wPill=(it,v)=>{const ok=String(v||"").includes(it.w);return `<span class="pill ${ok?"ok":""}">${ok?"✓ Đã dùng":"○ Chưa có từ"} <span class="v2zh">${it.w}</span></span>`};
const wPl=L=>{const P=L.para,v=H.w.v0||"",c=hanN(v);return `<div>Số chữ Hán: <b class="${c>=P.min?"okt":""}">${c}</b> / tối thiểu ${P.min}</div><div>${P.req.map(q=>{const ok=grpOk(v,q.slice(1));return `<span class="pill ${ok?"ok":""}">${ok?"✓":"○"} <span class="v2zh">${q[0]}</span></span>`}).join("")}</div>`};
/* câu có thể nộp: chưa nộp hoặc cô chấm chưa đúng, có chữ Hán, khác bài lần trước */
function wReady(L){const rec=wRec();return wIds(L).filter(k=>{const x=rec&&rec.it[k],v=(H.w[k]||"").trim();return !wLock(x)&&hanN(v)&&!(x&&chKey(x.v)==chKey(v))})}
function wBtn(L){const b=$("v2nop");if(b){const n=wReady(L).length;b.disabled=!n}}
const wBadge=x=>x.st=="cho"?`<span class="chb wt">⏳ ${x.sent?"Chờ cô chấm":"Đang gửi cho cô"}</span>`:`<span class="chb ${+x.g>=1?"ok":+x.g>0?"mid":"no"}">${chG(+x.g)} Cô chấm</span>`;
function wItem(k,rec,pass,ref,box){const x=rec&&rec.it[k];if(!x)return box;
 const nx=x.nx?`<div class="chnx">💬 Cô nhận xét: ${E(x.nx)}</div>`:"",my=`<div class="chmy"><small>Bài em${x.lan>1?" (lần "+x.lan+")":""}:</small> <div class="v2zh v2my">${E(x.v)}</div></div>${wBadge(x)}${nx}`;
 if(wLock(x))return my+(wOk(x)||pass?ref:"");
 return my+(pass?ref:`<p class="ctx">🔁 Em sửa lại theo nhận xét rồi nộp lần ${(x.lan||1)+1}.</p>`+box)}
const _vt=h4Vt;
h4Vt=function(L,r){if(!L.v2)return _vt(L,r);if(!H.w)wLoad();const rec=wRec(),P=L.para,s=wScore(L,rec),pass=s!=null&&s>=OKP,wait=rec?wIds(L).filter(k=>rec.it[k]&&rec.it[k].st=="cho").length:0;
 const ta=(k,rows,ph)=>`<textarea class="tin h4ta" rows="${rows}" lang="zh" oninput="v2W('${k}',this)" placeholder="${ph}">${E(H.w[k]||"")}</textarea>`;
 let h=`<div class="card note">✍️ Phần này <b>cô Thảo chấm</b>. Em viết bằng chữ Hán rồi bấm <b>📤 Nộp bài cho cô</b> ở cuối. Bài đang viết tự lưu trên máy.</div>`;
 if(s!=null)h+=`<div class="card chsum"><p>Điểm viết: ${badge(s)} · ${pass?"✓ Đạt":"Chưa đạt. Em sửa các câu ½ và ✗ rồi nộp lại."}</p></div>`;
 else if(wait)h+=`<div class="card note">⏳ Còn <b>${wait} câu</b> chờ cô chấm. <button class="btn o sm" onclick="v2Poll(1)">↻ Xem cô đã chấm chưa</button></div>`;
 h+=`<h3 class="ab-h">Dạng 1 · Nhìn tranh, dùng từ cho sẵn đặt câu</h3><div class="v2pics">${L.v1.map((it,i)=>{const k="p"+i;
  return `<div class="card v2pic"><img src="${it.img}" alt="${E(it.sc)}" width="720" height="480"><div class="v2w"><b>${i+1}. <span class="v2zh">${it.w}</span></b> <small class="h4py">${it.py}</small> ${bS(it.w)}</div>
${wItem(k,rec,pass,`<div class="ans"><b>Câu tham khảo:</b>${it.r.map(x=>`<div class="v2zh">${x[0]} ${bS(x[0])}</div><small class="h4py">${x[1]}</small>`).join("")}</div>`,ta(k,2,"Viết một câu có từ "+it.w)+`<div id="v2c${k}">${wPill(it,H.w[k])}</div>`)}</div>`}).join("")}</div>`;
 h+=`<h3 class="ab-h">Dạng 2 · Viết đoạn văn</h3><div class="card"><h3><span class="zh">${P.title}</span></h3><p>${P.vi}</p>
${wItem("v0",rec,pass,`<details><summary>Bài tham khảo</summary><div class="v2zh v2my">${P.m[0]} ${bS(P.m[0])}</div><div class="ctx h4vi">${P.m[1]}</div>${P.m[2]?`<small class="h4py">${P.m[2]}</small>`:""}</details>`,
 `<details><summary>💡 Tự kiểm tra trước khi nộp</summary><ul class="v2ul">${P.self.map(x=>`<li>${x}</li>`).join("")}</ul></details>`+ta("v0",7,"Viết đoạn văn bằng chữ Hán…")+`<div id="v2pl">${wPl(L)}</div>`)}</div>`;
 if(wIds(L).some(k=>!wLock(rec&&rec.it[k]))&&!pass){const n=wReady(L).length;
  h+=`<div class="card res chnop"><div class="row c"><button class="btn" id="v2nop" onclick="v2Nop()" ${n?"":"disabled"}>📤 Nộp bài cho cô</button></div>${chMe()?`<small class="ctx">Chưa viết hết vẫn nộp được, phần còn lại nộp sau.</small>`:`<small class="ctx">Cần <b>mã học viên</b> cô Thảo đã gửi. Bấm nộp rồi nhập mã, bài em viết vẫn giữ nguyên.</small>`}</div>`}
 if(rec&&rec.msg)h+=`<p class="bad">${rec.msg}</p>`;
 return h+h4Next("vt")};
window.v2Nop=function(){const L=V();if(!L)return;if(!chMe()){if(typeof trkOn=="function"&&trkOn())trkOpen();return}
 const ks=wReady(L);if(!ks.length)return ask("Em viết ít nhất một câu mới rồi hãy nộp nhé.",null,1);
 const rec=wRec(),miss=wIds(L).filter(k=>!ks.includes(k)&&!wLock(rec&&rec.it[k])).length,noW=ks.filter(k=>k[0]=="p"&&!H.w[k].includes(L.v1[+k.slice(1)].w)).map(k=>"tranh "+(+k.slice(1)+1)),c=ks.includes("v0")?hanN(H.w.v0):null;
 const w=[noW.length?`Câu ở <b>${noW.join(", ")}</b> chưa dùng từ cho sẵn.`:"",c!=null&&c<L.para.min?`Đoạn văn mới có <b>${c}/${L.para.min} chữ</b>.`:"",miss?`Còn <b>${miss} phần</b> chưa làm, em nộp sau được.`:""].filter(Boolean);
 ask(`Nộp ${ks.length} phần cho cô? Nộp rồi thì không sửa được đến khi cô chấm xong.${w.length?"<br>"+w.join("<br>"):""}`,()=>wGo(L,ks))};
function wGo(L,ks){let rec=wRec()||{code:TRKME.code,lv:olLv,b:cur,ten:chTen(),it:{},parts:{}};const sids={},now=Date.now();
 ks.forEach(k=>{const o=rec.it[k],lan=o?(o.lan||1)+1:1,sid=sids[lan]=sids[lan]||(lan>1?"R"+lan+"-":"W")+trkId(),v=H.w[k].trim();
  rec.it[k]={v,st:"cho",g:null,nx:"",lan,sid,sent:0,at:now};delete H.w[k]});
 rec.msg="";chPut(wK(),rec);chPut(wDK(),H.w);rr();top();wUp(rec)}
let WB=false;
async function wUp(rec){if(!chMe()||rec.code!=TRKME.code||WB)return;WB=true;const L=(LDS[rec.lv]||{})[rec.b];
 try{if(L){const by={};Object.keys(rec.it).forEach(k=>{const x=rec.it[k];if(!x.sent)(by[x.sid]=by[x.sid]||[]).push(k)});
  for(const sid of Object.keys(by)){const it=by[sid].map(k=>{const x=rec.it[k],p=k[0]=="p",d=p?L.v1[+k.slice(1)]:L.para;
    return p?{k,d:"pc",de:`Nhìn tranh, dùng từ ${d.w} đặt câu`,ref:d.r[0][0],rp:d.r[0][1],img:d.img,v:x.v,key:chKey(x.v),st:"cho"}
     :{k,d:"tr",de:`${d.title} (từ ${d.min} chữ)`,ref:d.m[0],rp:"",img:"",v:x.v,key:chKey(x.v),st:"cho"}});
   try{const r=await chPost({a:"vnop",code:TRKME.code,sid,lv:rec.lv,b:rec.b,ten:rec.ten,so:{ok:0,n:0,all:0},it});
    if(r&&r.ok&&r.v){by[sid].forEach(k=>rec.it[k].sent=1);rec.msg="";wTake(rec,sid,r.it);trkEv({t:"Nộp bài Viết",lv:rec.lv,b:rec.b,s:`gửi ${it.length} phần cho cô chấm`})}
    else rec.msg=r&&r.err=="no_code"?"Mã học viên chưa đúng, bài chưa gửi được.":"Bài chưa gửi được, trang sẽ tự gửi lại."}
   catch(e){rec.msg="Bài chưa gửi được (mạng yếu), trang sẽ tự gửi lại."}}
  chPut("ct_gxv_"+rec.lv+"_"+rec.b,rec);wSave(rec)}}finally{WB=false}
 if(V()&&H.t=="vt")rr()}
function wTake(rec,sid,a){let ch=0;(a||[]).forEach(s=>{const x=rec.it[s.k];if(!x||x.sid!=sid||s.st=="cho")return;const nx=s.nx||"";if(x.st!="cho"&&+x.g===+s.g&&x.nx===nx)return;x.st=s.st;x.g=+s.g;x.nx=nx;ch++;
  if(+s.g<1&&typeof trkErr=="function"){const L=(LDS[rec.lv]||{})[rec.b];if(L)trkErr("Viết",s.k[0]=="p"?"Đặt câu với "+L.v1[+s.k.slice(1)].w:L.para.title,x.v,nx||"Cô chấm "+chG(+s.g),rec.b)}});return ch}
window.v2Poll=async function(force){if(!chMe()||!chSrv())return;
 try{if(!force&&Date.now()-(+sessionStorage.getItem("ct_v2p")||0)<3e5)return;sessionStorage.setItem("ct_v2p",Date.now())}catch(e){}
 const recs=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^ct_gxv_\d+_\d+$/.test(k)){const r=wLd(k);if(r)recs.push(r)}}if(!recs.length)return;
 for(const r of recs){if(typeof napLv=="function"&&!napOk(r.lv))try{await napLv(r.lv)}catch(e){}if(Object.values(r.it).some(x=>!x.sent))await wUp(r)}
 const sids=[...new Set([].concat(...recs.map(r=>Object.values(r.it).filter(x=>x.sent&&(x.st=="cho"||Date.now()-x.at<7*864e5)).map(x=>x.sid))))];if(!sids.length)return;
 try{const q=await chPost({a:"vkq",code:TRKME.code,sids});if(!q||!q.ok||!q.v)return;const nw=[];
  recs.forEach(r=>{let ch=0;[...new Set(Object.values(r.it).map(x=>x.sid))].forEach(s=>ch+=wTake(r,s,q.kq&&q.kq[s]));if(ch){chPut("ct_gxv_"+r.lv+"_"+r.b,r);wSave(r);nw.push(r)}});
  if(nw.length){rr();ask(`🎉 Cô đã chấm bài Viết: ${nw.map(r=>`<b>${lvN(r.lv)} · Bài ${r.b}</b>`).join(", ")}. Em mở phần ✍️ Viết để xem nhận xét.`,null,1)}
  else if(force)ask("Cô chưa chấm bài này. Em quay lại xem sau nhé.",null,1)}catch(e){if(force)ask("Chưa kết nối được. Em kiểm tra mạng rồi thử lại.",null,1)}};
setTimeout(()=>v2Poll(),9000);

/* ---------- 7. Test nhanh: phần 1 gõ phiên âm ---------- */
const tnPick=L=>L.words.map((_,i)=>i);
const _tn=h4Tn;
h4Tn=function(L,r){if(!L.v2)return _tn(L,r);const T2=H.tt,d=T2.done,ws=tnPick(L),n=ws.length;
 let h=`<div class="card note"><b>Phần 1 · Điền phiên âm cho chữ Hán đã học</b> (${n} từ)${r.tvw!=null?` · Điểm cao nhất: ${badge(r.tvw)}`:""}<br>Đúng cả âm và thanh được 1 điểm, đúng âm sai thanh được ½ điểm. Đạt từ ${OKP}%.</div>`;
 if(d){const w=ws.filter((_,k)=>T2.sc[k]<2);h+=`<div class="card res"><div class="big ${T2.p>=OKP?"ok":"no"}">${T2.p}%</div><p style="text-align:center">${T2.p>=OKP?"✓ Đạt":"Chưa đạt, em ôn lại thẻ từ rồi làm lại nhé."}${w.length?` Còn ${w.length} từ chưa đúng hẳn, chép mỗi từ 3 dòng vào vở.`:""}</p><div class="row c"><button class="btn o" onclick="H.tt={v:[],done:false};rr();scrollTo(0,0)">↻ Làm lại</button></div></div>`}
 else h+=`<details class="card"><summary>⌨️ Cách gõ phiên âm</summary>${PYGUIDE}</details>`;
 h+=`<div class="tvgrid">${ws.map((wi,k)=>{const w=L.words[wi],s=d?T2.sc[k]:null;return `<div class="tvi ${d?(s==2?"ok":s==1?"half":"no"):""}"><div class="tvh v2zh">${w[0]}</div>${d?`<div class="tvans">${T2.v[k]?E(T2.v[k]):"<i>(bỏ trống)</i>"}</div><div class="${s==2?"okt":s==1?"half":"bad"}">${s==2?"✓ Đúng":s==1?"½ Sai thanh điệu":"✗ Sai"}</div>${s<2?`<div class="v2py">${pyClean(w[1])}</div>`:""}<small>${w[3]}</small>`
  :`<input class="tin tvin" id="v2t${k}" aria-label="Phiên âm của ${w[0]}" value="${E(T2.v[k]||"")}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="pinyin" oninput="pyLive(this);H.tt.v[${k}]=this.value" onkeydown="if(event.key=='Enter'&&!event.isComposing){event.preventDefault();const n=$('v2t${k+1}');n?n.focus():this.blur()}">`}</div>`}).join("")}</div>`;
 if(!d)h+=`<div class="row c"><button class="btn" onclick="v2Tn()">Nộp bài</button></div>`;
 return h+`<div class="card note">📝 Các phần khác của Test nhanh (nghe, đọc, viết theo dạng đề HSK 4) <b>đang được cô Thảo soạn</b>.</div>`+h4Next("tn")};
window.v2Tn=function(f){const L=V(),ws=tnPick(L),e=ws.filter((_,k)=>!(H.tt.v[k]||"").trim()).length;if(e&&!f)return ask(`Còn ${e} từ chưa gõ. Vẫn nộp bài?`,()=>v2Tn(1));
 const sc=ws.map((wi,k)=>pyScore(L.words[wi][1],H.tt.v[k],L.words[wi][0])),p=Math.round(sc.reduce((a,b)=>a+b,0)/2/ws.length*100);Object.assign(H.tt,{sc,p,done:true});
 h4Save(r=>{r.tvw=Math.max(r.tvw||0,p)});
 if(typeof trkIn=="function"&&trkIn()){ws.forEach((wi,k)=>{if(sc[k]<2){const w=L.words[wi];trkErr("Test · Gõ phiên âm",w[0],H.tt.v[k]||"(bỏ trống)",w[1]+" · "+w[3])}});trkEv({t:"Nộp test",lv:trkLv(),b:cur,s:`Chữ Hán ${String(Math.round(p)/10).replace(".",",")}/10`})}
 rr();scrollTo(0,0)};

/* ---------- 8. Tiến độ theo kĩ năng ---------- */
const _sum=h4Sum;
h4Sum=function(L,r){if(!L.v2)return _sum(L,r);const rec=wRec(),wait=rec&&Object.values(rec.it).some(x=>x.st=="cho"),bq=r.bq||{},Q=L.texts.flatMap((x,i)=>x.q.map((q,j)=>[bq[i+"-"+j],q.a])),qd=Q.filter(q=>q[0]!=null);
 const R=[["Từ vựng","Máy chấm",r.fc,"tv",""],["Đọc bài khóa","Máy chấm",r.rd,"bk",""],["Ngữ pháp","Máy + cô chấm",r.gp,"gp",r.gps=="cho"?"chờ cô chấm":""],["Nghe – Đọc","Máy chấm",r.dt,"nd",""],["Nói","Máy chấm",r.ns,"ns",""],["Viết","Cô chấm",r.vt,"vt",wait?"chờ cô chấm":""]];
 const ok=R.filter(x=>x[2]>=OKP).length,all=ok==R.length,nd=(r.nd||{});
 return `<div class="card"><div class="big ${all?"ok":"no"}">${ok}/${R.length}</div><p style="text-align:center">${all?`🎉 Em đã đạt cả ${R.length} kĩ năng của Bài ${cur}!`:`kĩ năng đã đạt. Mỗi kĩ năng cần từ <b>${OKP}%</b>.`}</p></div>
<div class="card">${R.map(x=>{const v=x[2];return `<div class="bar"><span>${x[0]}<br><small class="ctx">${x[1]}</small></span><div class="tr"><i style="width:${v||0}%" class="${v>=OKP?"ok":"no"}"></i></div><b>${v==null?x[4]||"chưa xong":v+"%"}</b>${v>=OKP?"<span class='okt'>✓ Đạt</span>":`<button class="btn o sm" onclick="h4t('${x[3]}')">${x[4]?"Xem":v==null?"Làm":"Ôn lại"}</button>`}</div>`}).join("")}</div>
<div class="card"><b>Tham khảo thêm</b> <small class="ctx">(không tính vào điều kiện đạt)</small><p>Câu hỏi bài khóa: ${qd.length?`đúng <b>${qd.filter(q=>q[0]===q[1]).length}/${Q.length}</b> câu`:"chưa làm"} · Test phiên âm: ${r.tvw!=null?badge(r.tvw):"chưa làm"}</p></div>`};

const st=document.createElement("style");st.textContent=`
.v2st{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
.v2st button{flex:1 1 150px;display:flex;align-items:center;gap:10px;text-align:left;background:var(--c);color:var(--t);border:2px solid var(--b);border-radius:14px;padding:10px 12px;font:inherit;cursor:pointer;min-width:0}
.v2st i{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--k);color:var(--m);font-style:normal;font-weight:800}
.v2st b{display:block;font-size:.98rem;line-height:1.25}.v2st small{color:var(--sub);font-size:.84rem}
.v2st button.on{border-color:var(--m);background:var(--k)}.v2st button.on i{background:var(--m);color:#fff}.v2st button.ok i{background:#2e7d4f;color:#fff}
.v2ls{list-style:none;margin:0;padding:0}.v2ls li{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--b)}.v2ls li:last-child{border:0}
.v2ls li>div{flex:1;min-width:0}.v2ls p{margin:2px 0 0;color:var(--sub)}.v2ic{font-size:1.5rem;line-height:1.2}
.v2ls em{flex:none;font-style:normal;font-size:.8rem;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--k);color:var(--sub);white-space:nowrap}.v2ls em.c{background:#f3e3b0;color:#5c1730}
.v2ul{margin:6px 0;padding-left:20px}.v2ul li{margin:7px 0}.v2go{font-size:1.1rem;padding:14px 26px}
.v2pt{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.v2pt button{background:var(--c);color:var(--t);border:1px solid var(--b);border-radius:999px;padding:7px 13px;font:600 .9rem var(--ui,sans-serif);cursor:pointer;text-align:left}.v2pt button.on{background:var(--m);color:#fff;border-color:var(--m)}
.v2gp h4{margin:2px 0 6px}.v2lb{font-weight:800;color:var(--m);margin:16px 0 6px}.v2lb small{font-weight:400;color:var(--sub)}
.v2pics{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}.v2pic{margin:0}.v2pic img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:12px;display:block}
.v2w{margin:10px 0 4px;font-size:1.2rem}.v2my{white-space:pre-line;font-size:1.15rem;line-height:1.8}.v2zh{font-family:var(--han,"Noto Serif SC"),serif}
#lbody.h4.h4 .v2py,#lbody.h4.hidepy .hints .v2py{display:block!important;color:var(--m)}#v2nop[disabled]{opacity:.5;cursor:not-allowed}
@media(max-width:600px){.v2st{gap:6px}.v2st button{flex:1 1 0;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:8px 5px}.v2st b{font-size:.86rem}.v2st small{font-size:.76rem;line-height:1.25;display:block}.v2ls li{flex-wrap:wrap}.v2ls li>div{flex-basis:calc(100% - 50px)}.v2ls em{margin-left:42px}}`;document.head.appendChild(st);
})();
