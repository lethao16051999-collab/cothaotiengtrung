/* ===== Test nhanh HSK3 gộp đề SBT (từ 10/12/2026) =====
   Bài có SBT3[bài] (data/hsk3/sbt.js): Chữ Hán → Nghe → Đọc → Viết (đề SBT) → Nói (5 lượt thu âm, máy chấm).
   Mỗi phần có đồng hồ riêng như thi thật; hết giờ tự khóa phần đó và sang phần sau, không quay lại.
   Kết quả 3 điểm /10: Chữ Hán · Nghe–Đọc–Viết · Nói. Câu đặt câu 28–30 gửi cô chấm, không tính điểm máy. */
(function(){
const SB=()=>olLv==3&&window.SBT3&&tcur&&SBT3[tcur];
const PH=[["vw","Chữ Hán"],["ng","Nghe"],["dc","Đọc"],["vt","Viết"],["sp","Nói"]];
const pMin=(L,p)=>p=="vw"?Math.max(3,Math.ceil(tVPick(L).length/4)):p=="sp"?5:SB().t[p];
const sMin=L=>PH.reduce((a,[p])=>a+(p=="vw"&&!tHasV(L)?0:pMin(L,p)),0);
const LX=L=>Object.assign({},L,{tsort:[],tlis:[]});
const ABC="ABCDEF";
let SBA=null;
const o={testView,tIntro,tStart,tBody,tSubmit,tStop,tVDone};
/* danh sách câu tự chấm của đề */
const sbQ=S=>{const a=[];["ng","dc"].forEach(s=>S[s].forEach(p=>p.q.forEach(q=>a.push({s,n:q[0],k:q[3],q,p}))));S.vt.forEach(q=>a.push({s:"vt",n:q[0],k:q[4],q}));return a};
const sbOk=(x)=>{const v=String(T.sb[x.n]||"").replace(/\s/g,"");return v===x.k};

const css=document.createElement("style");css.textContent=`
.sbtb{border-collapse:collapse;margin:6px 0}.sbtb td,.sbtb th{font-size:.95rem;font-weight:400;color:inherit;padding:5px 12px;border-bottom:1px solid #e6d8bb;text-align:left}.sbtb th{font-weight:700}
.sbst{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 10px}.sbst span{padding:4px 12px;border-radius:99px;background:#f1e6d4;font-size:.9rem}.sbst .on{background:var(--m,#8e2a4f);color:#fff;font-weight:700}.sbst .ok{opacity:.5}
.sbpic{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:8px 0}.sbpic figure{margin:0;display:flex;gap:6px;align-items:center}.sbpic img{width:100%;max-height:150px;object-fit:contain;border-radius:6px}
.sbbank{border:1px dashed #d9c9a8;border-radius:10px;padding:10px 14px;font-size:1.15rem;line-height:1.9;margin:6px 0}
.sbp{background:#fbf3e4;border-radius:10px;padding:10px 14px;font-size:1.12rem;line-height:1.8;margin:6px 0}
.sbq{font-size:1.2rem}.sbo{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px}
.sbo button{border:2px solid #e3d6bd;background:#fff;border-radius:10px;padding:8px 14px;min-height:44px;font-size:1.1rem}.sbo button.sel{border-color:var(--m,#8e2a4f);background:#f7e6ec;font-weight:700}
.sbo button.right{border-color:#2e7d4f;background:#e5f4ea}.sbo button:disabled{cursor:default;color:inherit;opacity:1}.sbo button.x{opacity:.35}
.sbin{font:1.2rem "Noto Sans SC",sans-serif;width:4.2em;text-align:center;border:2px solid #e3d6bd;border-radius:8px;padding:4px}
.sbdat{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px;align-items:center}.sbdat img{width:150px;border-radius:6px}
.sbdat input{width:100%;font:1.1rem "Noto Sans SC",sans-serif;border:2px solid #e3d6bd;border-radius:8px;padding:8px}
.sbau{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.sbbar{flex:1;min-width:120px;height:8px;background:#eadfcb;border-radius:9px;overflow:hidden}.sbbar i{display:block;height:100%;width:0;background:var(--m,#8e2a4f)}
@media(max-width:600px){.sbpic,.sbdat{grid-template-columns:minmax(0,1fr)}}`;document.head.appendChild(css);

function auStop(){if(SBA){try{SBA.pause()}catch(e){}}}
window.sbPlay=function(){const S=SB();if(!S||!T||T.aud)return;SBA=new Audio(S.au);
 SBA.ontimeupdate=()=>{const b=$("sbpb");if(b&&SBA.duration)b.style.width=(SBA.currentTime/SBA.duration*100)+"%"};
 SBA.onended=()=>{const t=$("sbat");if(t)t.textContent="Đã nghe xong. Em kiểm tra lại đáp án."};
 SBA.play().then(()=>{T.aud=1;rr()}).catch(()=>{const t=$("sbat");if(t)t.textContent="Chưa phát được, em bấm lại."})};
window.sbPick=function(n,v){if(!T||T.done)return;T.sb[n]=v;rr()};
window.sbIn=function(n,el){if(T&&!T.done)T.sb[n]=el.value};

/* chuyển phần: khóa phần đang làm, đặt lại đồng hồ */
function sbNext(){const L=LD[tcur];if(PH[T.pi][0]=="vw")T.vok=true;if(PH[T.pi][0]=="ng")auStop();
 T.pi++;if(T.pi>=PH.length)return tSubmit(true,1);T.left=pMin(L,PH[T.pi][0])*60;rr();scrollTo(0,0)}
window.sbGo=function(){const nm=PH[T.pi][1];ask(`Nộp phần ${nm}? Nộp rồi không quay lại được.`,sbNext)};

testView=function(){const L=LD[tcur];if(!SB())return o.testView();return o.testView().replace(`· ${tMin(L)} phút</div>`,`· ${sMin(L)} phút</div>`)};
tIntro=function(L){if(!SB())return o.tIntro(L);const S=SB(),hv=tHasV(L),nv=hv?tVPick(L).length:0;
 return o.tIntro(L).replace(/<b>Bài kiểm tra[\s\S]*?Hết giờ bài tự nộp\.<\/p>/,`<b>Bài kiểm tra Bài ${tcur} · ${sMin(L)} phút</b>
<p>Làm lần lượt 5 phần, mỗi phần có đồng hồ riêng như thi thật. Hết giờ phần nào thì tự chuyển sang phần sau, <b>không quay lại được</b>.</p>
<table class="sbtb"><tr><th>Phần</th><th>Nội dung</th><th>Thời gian</th></tr>
${hv?`<tr><td>Chữ Hán</td><td>Nhìn chữ Hán, gõ phiên âm ${nv} từ mới</td><td>${pMin(L,"vw")} phút</td></tr>`:""}
<tr><td>Nghe</td><td>Câu 1–10 (đề sách bài tập, nghe 1 lượt)</td><td>${S.t.ng} phút</td></tr>
<tr><td>Đọc</td><td>Câu 11–24</td><td>${S.t.dc} phút</td></tr>
<tr><td>Viết</td><td>Câu 25–30</td><td>${S.t.vt} phút</td></tr>
<tr><td>Nói</td><td>5 lượt, không gợi ý, mỗi lượt nói tối đa 2 lần</td><td>5 phút</td></tr></table>
<p>Chấm 3 điểm /10: <b>Chữ Hán · Nghe–Đọc–Viết · Nói</b>, mỗi phần đạt từ 8/10. Câu 28–30 (đặt câu) cô chấm riêng.</p>`).replace(/<p><b>Em chọn cách làm bài:[\s\S]*?<\/div>/,"")};
tStart=function(){o.tStart();if(!SB()||!T||T.done)return;const L=LD[tcur];
 Object.assign(T,{sbt:1,sb:{},pi:tHasV(L)?0:1,so:[],li:[],aud:0});T.left=pMin(L,PH[T.pi][0])*60;rr()};
tStop=function(){o.tStop();auStop()};
tVDone=function(){if(T&&T.sbt)return sbGo();return o.tVDone()};
tSubmit=function(auto,f){if(!T||!T.sbt||T.done)return o.tSubmit(auto,f);
 if(auto&&!f&&T.pi<PH.length-1)return sbNext();
 if(!auto&&!f){const miss=T.sp.filter((_,k)=>T.spk[k]==null).length;if(miss)return ask(`Còn ${miss} lượt nói chưa làm. Vẫn nộp bài?`,()=>tSubmit(false,1))}
 tStop();if(curRec){try{curRec.stop()}catch(e){}}const L=LD[tcur],S=SB(),Q=sbQ(S);
 T.vsc=T.vw.map((wi,k)=>pyScore(L.words[wi][1],T.vin[k],L.words[wi][0]));const v=T.vsc.reduce((x,y)=>x+y,0)/2;
 const ok=Q.filter(sbOk).length,c=T.sp.filter((_,k)=>T.spk[k]===true).length;
 T.res={a:0,b:0,c,v,auto,sb:ok,sbn:Q.length};T.done=true;T.at=new Date();
 const r=ldN(tcur);r.test=Math.round((ok+c)/(Q.length+5)*100);r.tsb=Math.round(ok/Q.length*100);if(T.vw.length)r.tvw=Math.round(v/T.vw.length*100);svN(tcur,r);
 try{if(typeof trkIn=="function"&&trkIn()){const b=tcur,all=nsAll(L);
  T.vw.forEach((wi,k)=>{if(T.vsc[k]<2){const w=L.words[wi];trkErr("Test · Gõ phiên âm",w[0],T.vin[k]||"(bỏ trống)",w[1]+" · "+w[3],b)}});
  Q.forEach(x=>{if(!sbOk(x))trkErr("Test · SBT "+({ng:"Nghe",dc:"Đọc",vt:"Viết"})[x.s],"Câu "+x.n+(x.q[1]?": "+x.q[1].replace(/<[^>]+>/g," "):""),T.sb[x.n]||"(bỏ trống)",x.k,b)});
  S.dat.forEach(d=>trkErr("Test · Đặt câu (cô chấm)","Câu "+d[0]+" · dùng từ "+d[1],T.sb[d[0]]||"(bỏ trống)","Câu mẫu: "+d[3],b));
  T.sp.forEach((ix,k)=>{if(T.spk[k]!==true){const t=all[ix].t;trkErr("Test · Nói",t.vi,T.spr[k]?(TRKHEARD["t"+k]||""):"(chưa nói)",t.r[0],b)}});
  const f1=n=>String(Math.round(n*10)/10).replace(".",",");
  trkEv({t:"Nộp test",lv:trkLv(),b,s:(T.vw.length?`Chữ Hán ${f1(v/T.vw.length*10)}/10 · `:"")+`NĐV ${f1(ok/Q.length*10)}/10 · Nói ${f1(c*2)}/10`})}}catch(e){}
 T.trkDone=1;rr();scrollTo(0,0)};

/* đề SBT: vẽ một phần (ng/dc/vt) */
function sbSec(s,d){const S=SB();let h="";
 if(s=="ng"&&!d)h+=`<div class="card sbau"><button class="btn" ${T.aud?"disabled":""} onclick="sbPlay()">${T.aud?"🔊 Đang phát…":"▶ Bắt đầu nghe"}</button><div class="sbbar"><i id="sbpb"></i></div><span class="ctx" id="sbat">Bài nghe chỉ phát 1 lượt, mỗi câu đọc 2 lần.</span></div>`;
 if(s=="vt"){h+=`<h3 class="ab-h">第一部分 · Câu 25–27</h3><p class="ctx">Viết chữ Hán theo pinyin (dùng bàn phím tiếng Trung).</p>`;
  S.vt.forEach(([n,a,py,b,k])=>{const v=T.sb[n]||"",ok=v.replace(/\s/g,"")===k;
   h+=`<div class="card q ${d?(ok?"ok":"no"):""}"><span class="sbq zh">${n}. ${a}<input class="sbin" ${d?"disabled":""} value="${esc(v)}" placeholder="${py}" oninput="sbIn(${n},this)">${b}</span>${d?`<div class="${ok?"okt":"bad"}">${ok?"✓ Đúng":"✗ Đáp án: "+k}</div>`:""}</div>`});
  h+=`<h3 class="ab-h">第二部分 · Câu 28–30</h3><p class="ctx">Nhìn tranh, dùng từ cho sẵn đặt câu. Phần này cô chấm.</p>`;
  S.dat.forEach(([n,w,img,mau])=>{h+=`<div class="card q sbdat"><img src="${img}" alt="Tranh câu ${n}" loading="lazy"><div><div class="sbq">${n}. <b class="zh">${w}</b></div>${d?`<div class="zh">${esc(T.sb[n]||"(bỏ trống)")}</div><small class="ex">Câu mẫu: <span class="zh">${mau}</span></small>`:`<input class="zh" value="${esc(T.sb[n]||"")}" placeholder="Viết câu có từ ${w}" oninput="sbIn(${n},this)">`}</div></div>`});
  return h}
 S[s].forEach(p=>{h+=`<h3 class="ab-h">${p.h}</h3><p class="ctx">${p.i}</p>`;
  if(p.pic)h+=`<div class="sbpic">${p.pic.map((u,i)=>`<figure><b>${ABC[i]}</b><img src="${u}" alt="Tranh ${ABC[i]}"></figure>`).join("")}</div>`;
  if(p.bank)h+=`<div class="sbbank zh">${p.bank}</div>`;
  p.q.forEach(([n,t,op,k,x])=>{const v=T.sb[n],ok=v===k,L=typeof op=="string"?[...op].map(c=>[c,c]):op.map((z,i)=>[ABC[i],ABC[i]+" "+z]);
   h+=`<div class="card q ${d?(ok?"ok":"no"):""}"><div class="sbq zh">${n}. ${t}</div><div class="sbo">${L.map(([c,lb])=>`<button class="${v===c?"sel":""} ${d&&c===k?"right":""} ${c===x?"x":""}" ${d||c===x?"disabled":""} onclick="sbPick(${n},'${c}')"><span class="zh">${lb}</span></button>`).join("")}</div>${d?`<div class="${ok?"okt":"bad"}">${ok?"✓ Đúng":`✗ ${v?"Em chọn "+v+" · ":"Bỏ trống · "}đáp án ${k}`}</div>`:""}</div>`})});
 return h}
const strip=h=>h.replace(/<h3 class="ab-h">Phần 1[AB][^<]*<\/h3><p class="ctx">[\s\S]*?<\/p>/g,"").replace("Phần 2 · Nói theo tình huống","Phần Nói");

tBody=function(L){if(!T||!T.sbt)return o.tBody(L);const d=T.done,Lx=LX(L);
 if(d){const h=strip(o.tBody(Lx));
  return h.replace('<h3 class="ab-h">Phần Nói',`<h2 class="ab-h">Đề sách bài tập</h2><h3 class="ab-h">一、听力 Nghe</h3>${sbSec("ng",1)}<h3 class="ab-h">二、阅读 Đọc</h3>${sbSec("dc",1)}<h3 class="ab-h">三、书写 Viết</h3>${sbSec("vt",1)}<h3 class="ab-h">Phần Nói`)}
 const ph=PH[T.pi][0],step=`<div class="sbst">${PH.filter(([p])=>p!="vw"||T.vw.length).map(([p,n])=>{const i=PH.findIndex(z=>z[0]==p);return `<span class="${i==T.pi?"on":i<T.pi?"ok":""}">${n}</span>`}).join("")}</div>`;
 if(ph=="vw")return o.tBody(L).replace('<div class="timer"',step+'<div class="timer"');
 if(ph=="sp"){const vw=T.vw;T.vw=[];const h=strip(o.tBody(Lx));T.vw=vw;return h.replace('<div class="timer" id="tm">',step+'<div class="timer" id="tm">')}
 const nm={ng:"一、听力 · Nghe",dc:"二、阅读 · Đọc",vt:"三、书写 · Viết"}[ph];
 return `${step}<div class="timer" id="tm">${tClock()}</div><h2 class="ab-h">${nm}</h2>${sbSec(ph,0)}<div class="row c"><button class="btn" onclick="sbGo()">Nộp phần ${PH[T.pi][1]} → làm tiếp</button></div>`};

/* kết quả: 3 điểm Chữ Hán · Nghe–Đọc–Viết · Nói */
const _tr=tResult;
tResult=function(L){if(!T||!T.sbt)return _tr(L);const {c,v,auto,sb,sbn}=T.res,nv=T.vw.length,S=SB(),Q=sbQ(S);
 const sH=nv?t10(v,nv):null,sN=t10(sb,sbn),sS=t10(c,5),pass=sN>=8&&sS>=8&&(sH==null||sH>=8);
 const at=T.at||new Date(),p2=x=>String(x).padStart(2,"0"),when=`${p2(at.getHours())}:${p2(at.getMinutes())} ${p2(at.getDate())}/${p2(at.getMonth()+1)}/${at.getFullYear()}`;
 const tile=(s,n)=>`<div class="tr-t ${s>=8?"g":"r"}"><b>${nfmt(s)} <small>điểm/10</small></b><span>${n}</span></div>`;
 const cnt=k=>{const z=Q.filter(x=>x.s==k);return [z.filter(sbOk).length,z.length]};
 const part=(n,[a,m])=>`<div class="tr-p"><b>${n}</b><span><span class="okt">${a} đúng</span> · <span class="bad">${m-a} sai/trống</span> / ${m}</span></div>`;
 const vOk=T.vsc.filter(x=>x==2).length;
 const weak=[];if(nv&&sH<8)weak.push(["fc","Chữ Hán → ôn Flashcard"]);if(sN<8)weak.push(["bk","Nghe–Đọc–Viết → ôn Bài khóa"]);if(sS<8)weak.push(["ns","Nói → ôn Luyện nói"]);
 return `<div class="card res trs">${auto?`<p class="bad" style="margin:0 0 6px">⏰ Hết giờ, bài đã tự nộp.</p>`:""}
<h3 class="tr-h">Kết quả của ${esc(T.name)} · HSK 3 - Bài ${tcur}</h3><div class="tr-when">${when}</div>
<div class="tr-st">${nv?tile(sH,"Chữ Hán"):""}${tile(sN,"Nghe – Đọc – Viết")}${tile(sS,"Nói")}</div>
<div class="tr-ps">${nv?part("Chữ Hán",[vOk,nv]):""}${part("Nghe",cnt("ng"))}${part("Đọc",cnt("dc"))}${part("Viết (25–27)",cnt("vt"))}${part("Nói",[c,5])}</div>
<p class="tr-note">Câu 28–30 (đặt câu) đã gửi cô chấm, không tính vào điểm máy.</p>
<div class="tr-zl">📸 Em chụp lại ảnh kết quả này gửi cô qua <a href="https://zalo.me/0366534081" target="_blank">Zalo</a>.</div>
<div class="tr-sum"><p><b>${pass?(Math.min(sN,sS,sH==null?10:sH)>=9.5?"Xuất sắc! 🎉":"Đạt. Kéo xuống xem các câu sai nhé."):"Chưa đạt 8/10 ở một phần. Em ôn lại rồi làm lại bài nhé."}</b></p></div>
${weak.length?`<div class="row c">${weak.map(w=>`<button class="btn o sm" onclick="tStop();T=null;sub('ol');openL(${tcur});lt('${w[0]}')">${w[1]}</button>`).join("")}</div>`:""}
${typeof trkIn=="function"&&trkIn()?`<p class="ctx" style="text-align:center">✅ Kết quả đã tự lưu cho cô (mã ${esc(TRKME.code)}).</p>`:`<p class="bad" style="text-align:center">⚠️ Em chưa nhập mã học viên nên kết quả chưa gửi cho cô.</p>`}</div>`};
})();
