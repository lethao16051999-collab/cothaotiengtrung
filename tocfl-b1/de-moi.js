/* ===== TOCFL B1 · Giao diện đề mới: chọn chế độ Học viên / Giáo viên (12/12/2026, thử ở Bài 5) =====
   Giữ nguyên đề 50 câu (25 nghe + 25 đọc), chỉ đổi cách trình bày:
   - Trang đề: tiêu đề "Đề số N", nguồn, các nhãn (60 phút · 50 câu · Nghe 25 · Đọc 25), 2 thẻ chọn chế độ, hướng dẫn chi tiết.
   - 🎓 Thi thử · Học viên: đếm ngược 60 phút, phần Nghe tự phát 1 lần liền mạch (không dừng, không tua, không nghe lại),
     phần Đọc mở khi nghe xong, theo dõi rời trang; nộp xong xem điểm, đáp án, giải thích, lời nghe (dùng showResult + lamlai.js).
     Làm lại câu sai (lamlai.js) vẫn nghe từng đoạn như cũ.
   - 🧑‍🏫 Chữa bài · Giáo viên: trình chiếu từng câu toàn màn hình, A−/A+, hiện đáp án từng câu hoặc cả đề, giải thích,
     lời nghe tô vàng từ khóa, điều khiển phần nghe (phát/dừng, lùi/tới 1 câu, nghe lại, tốc độ), 📌 ghim bài đọc.
   Cô Thảo đã duyệt 12/12/2026 → bật cho mọi đề (DM_BAI="all"). Thời gian giữ 60 phút, không làm nút Pinyin. Nạp SAU lamlai.js. ===== */
(function(){
if(typeof paneExam!="function"||typeof examView!="function")return;
const DM_BAI="all";  /* đã duyệt 12/12/2026: dùng cho mọi đề. Muốn giới hạn: ghi mảng số bài, vd [5] */
const on=()=>DM_BAI==="all"||DM_BAI.includes(+N);
const J=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const P=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}};

const st=document.createElement("style");st.textContent=`
.dm-top{padding:1.2rem 1.3rem}
.dm-top h2{font-size:1.9rem;margin:.1rem 0 .2rem;color:var(--ink)}
.dm-src{color:var(--mut);margin:0 0 .8rem}
.dm-chips{display:flex;gap:.5rem;flex-wrap:wrap;margin:.2rem 0 1rem}
.dm-chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:.3rem .85rem;font-weight:600;font-size:.95rem}
.dm-chip.h{background:var(--pink);border-color:#efc9d4;color:var(--p1)}
.dm-modes{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
@media(max-width:760px){.dm-modes{grid-template-columns:1fr}}
.dm-mode{border:2px solid var(--line);border-radius:1rem;padding:1rem 1.1rem;background:#fff;display:flex;flex-direction:column}
.dm-mode.hv{border-color:var(--p2)}
.dm-mode.gv{background:#fbf7ee}
.dm-mode h3{margin:0 0 .2rem;font-size:1.2rem;color:var(--p1)}
.dm-mode ul{margin:.5rem 0 1rem;padding-left:1.2rem;line-height:1.65}
.dm-mode .row-flex{margin-top:auto}
.dm-btn{border:0;border-radius:999px;padding:.7rem 1.4rem;font-size:1.05rem;font-weight:700;cursor:pointer}
.dm-btn.p{background:var(--p2);color:#fff}.dm-btn.p:hover{background:var(--p1)}
.dm-btn.k{background:#2b1a20;color:#fff}
.dm-btn.o{background:#fff;border:1.5px solid var(--line);color:var(--ink)}
.dm-guide{margin-top:1rem;background:#fbf7ee;border-radius:.8rem;padding:.6rem .9rem}
.dm-guide summary{cursor:pointer;font-weight:700}
.dm-guide h4{margin:.7rem 0 .2rem;color:var(--p1)}
.dm-guide ul{margin:.2rem 0;padding-left:1.2rem;line-height:1.6}
.dm-lbar{position:sticky;top:3.1rem;z-index:24;background:#fff8e6;border:1.5px solid var(--g);border-radius:.75rem;padding:.55rem .8rem;margin:.5rem 0;display:flex;gap:.7rem;align-items:center;flex-wrap:wrap}
.dm-lbar .bar{flex:1;min-width:120px}
.dm-lbar b{color:var(--p1)}
.grp.dm-now{box-shadow:0 0 0 3px var(--g);background:#fffdf3}
.exam-head .tabs button:disabled{opacity:.55;cursor:not-allowed}
.dm-info{background:transparent;border:1.5px solid rgba(255,255,255,.55);color:#fff;border-radius:.5rem;padding:.1rem .5rem;cursor:pointer}
/* ----- chế độ giáo viên ----- */
#dmT{position:fixed;inset:0;z-index:1000;background:var(--c);display:flex;flex-direction:column;--tz:1.35}
#dmT .tb{background:var(--p1);color:#fff;display:flex;gap:.45rem;align-items:center;flex-wrap:wrap;padding:.45rem .7rem}
#dmT .tb .t{font-weight:700;margin-right:.4rem}
#dmT .tb button,#dmT .tb select{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:.5rem;padding:.3rem .6rem;font-size:.9rem;cursor:pointer}
#dmT .tb button.on{background:var(--g);color:var(--p1);border-color:var(--g);font-weight:700}
#dmT .tb .sp{flex:1}
#dmT .bd{flex:1;overflow:auto;padding:1rem 1.2rem}
#dmT .bd.pin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1rem;overflow:hidden}
#dmT .bd.pin>.ps{overflow:auto;margin:0}
#dmT .bd.pin>.qa{overflow:auto}
#dmT .ft{display:flex;gap:.5rem;align-items:center;padding:.5rem .8rem;border-top:1px solid var(--line);background:#fff}
#dmT .ft button{border:1.5px solid var(--line);background:#fff;border-radius:.6rem;padding:.45rem 1rem;font-size:1rem;cursor:pointer}
#dmT .ft .nx{background:var(--p2);color:#fff;border-color:var(--p2);font-weight:700}
#dmT .lab{color:var(--p2);font-weight:700;font-size:calc(var(--tz)*.75rem);margin-bottom:.4rem}
#dmT .qq{font-size:calc(var(--tz)*1.25rem);line-height:1.6;margin:.3rem 0 .8rem;font-weight:600}
#dmT .op{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
@media(max-width:700px){#dmT .op{grid-template-columns:1fr}#dmT .bd.pin{display:block;overflow:auto}}
#dmT .op div{border:2px solid #d9c9a6;background:#fff;border-radius:.8rem;padding:.6rem .8rem;font-size:calc(var(--tz)*1.15rem);line-height:1.5;display:flex;gap:.6rem;align-items:flex-start}
#dmT .op div .l{background:var(--p2);color:#fff;border-radius:.4rem;padding:0 .45rem;font-weight:700;flex:none;font-size:.8em}
#dmT .op div.ok{border-color:var(--ok);background:var(--okb)}#dmT .op div.ok .l{background:var(--ok)}
#dmT .ex{margin-top:1rem;background:#fff;border-left:5px solid var(--ok);border-radius:.6rem;padding:.7rem .9rem;font-size:calc(var(--tz)*.95rem);line-height:1.65}
#dmT .ex b.k{color:var(--ok)}
#dmT .ps{background:#fff;border:1px solid var(--line);border-radius:.8rem;padding:.8rem 1rem;margin-bottom:1rem;font-size:calc(var(--tz)*1.05rem);line-height:1.8}
#dmT .ps .doc,#dmT .ps .passage{font-size:1em}
#dmT .ps .doc table{font-size:1em}
#dmT .ps .ph{display:flex;justify-content:space-between;align-items:center;gap:.5rem;font-size:.8rem;color:var(--mut);margin-bottom:.3rem}
#dmT .ps .ph button{border:1px solid var(--line);background:#fbf7ee;border-radius:.5rem;padding:.2rem .6rem;cursor:pointer;font-size:.85rem}
#dmT .au{display:flex;gap:.4rem;align-items:center;flex-wrap:wrap;background:#fff8e6;border:1.5px solid var(--g);border-radius:.7rem;padding:.5rem .7rem;margin-bottom:.8rem}
#dmT .au button{border:1px solid #d9c49a;background:#fff;border-radius:.5rem;padding:.3rem .7rem;font-size:1rem;cursor:pointer}
#dmT .au button.pl{background:var(--p2);color:#fff;border-color:var(--p2);font-weight:700;min-width:5.5rem}
#dmT .au .cur{font-size:.9rem;color:var(--mut);flex-basis:100%}
#dmT .sc{background:#fff;border:1px dashed #d9c49a;border-radius:.7rem;padding:.6rem .9rem;margin-top:.8rem;font-size:calc(var(--tz)*1rem);line-height:1.8}
#dmT .sc div.now{background:#fff3c4;border-radius:.3rem}
#dmT mark{background:#ffe66d;padding:0 .1em;border-radius:.2em}
#dmT .grid{position:absolute;left:50%;top:3.2rem;transform:translateX(-50%);background:#fff;border:1px solid var(--line);border-radius:.8rem;box-shadow:0 10px 30px rgba(0,0,0,.2);padding:.8rem;z-index:5;max-width:94vw}
#dmT .grid h4{margin:.3rem 0}
#dmT .grid .g{display:flex;flex-wrap:wrap;gap:.3rem}
#dmT .grid button{width:2.4rem;height:2.1rem;border:1px solid var(--line);background:#fbf7ee;border-radius:.4rem;cursor:pointer}
#dmT .grid button.cur{background:var(--p2);color:#fff}
#dmT .grid button.sh{border-color:var(--ok)}
`;
document.head.appendChild(st);

/* ---------------- TRANG ĐỀ ---------------- */
const lessonInfo=()=>(D.lessons.find(x=>+x[0]===+N)||[N,"",""]);
function guideHTML(){return `
 <h4>🎓 Thi thử · Học viên</h4>
 <ul>
  <li>Điền họ tên, bấm <b>🔈 Thử loa</b> để chắc chắn nghe được giọng nam, giọng nữ và người đọc. Máy tính nên mở bằng <b>Microsoft Edge</b> để có giọng Đài Loan rõ nhất.</li>
  <li>Bấm <b>▶ Bắt đầu thi</b>: đồng hồ <b>60 phút</b> chạy, phần Nghe tự phát từ câu 1 đến câu 25 <b>một lần liền mạch</b>. Không dừng, không tua, không nghe lại. Em vừa nghe vừa chọn đáp án.</li>
  <li>Nghe xong, phần <b>Đọc</b> (25 câu) tự mở. Em được quay lại sửa đáp án phần Nghe nhưng không nghe lại.</li>
  <li>Không chuyển sang tab hay ứng dụng khác trong lúc thi: máy ghi lại số lần rời trang và báo trên phiếu điểm.</li>
  <li>Hết giờ máy tự nộp. Nộp xong em có điểm Nghe – Đọc, Đạt/Chưa đạt (cần 40/50), đáp án, giải thích, lời nghe. Chưa đạt thì làm lại các câu sai.</li>
  <li>Bài làm được lưu trên máy này, mở lại bằng nút <b>📖 Xem lại</b> ở cuối trang.</li>
 </ul>
 <h4>🧑‍🏫 Chữa bài · Giáo viên</h4>
 <ul>
  <li>Mở toàn màn hình, mỗi màn hình một câu. Chuyển câu bằng nút <b>← →</b> hoặc phím mũi tên; <b>☰</b> để nhảy tới câu bất kỳ.</li>
  <li><b>Phím cách</b> hoặc nút <b>👁 Đáp án</b>: hiện đáp án + giải thích câu đang chiếu. <b>Cả đề</b>: hiện đáp án tất cả các câu.</li>
  <li>Phần nghe: <b>▶ / ⏸</b> phát – dừng, <b>⏪ ⏩</b> lùi – tới một câu thoại, <b>↺</b> nghe lại từ đầu, chọn tốc độ đọc.</li>
  <li><b>📝 Lời nghe</b>: hiện lời đoạn nghe, từ khóa chứa đáp án được tô vàng.</li>
  <li>Bài đọc: nút <b>📌 Ghim</b> giữ bài đọc cố định bên trái khi chữa các câu của cùng bài.</li>
  <li><b>A− / A+</b> phóng to, thu nhỏ chữ; <b>⛶</b> toàn màn hình khi chiếu hoặc chia sẻ màn hình Zoom. Chế độ này không tính giờ, không lưu điểm.</li>
 </ul>`}
function guideModal(){const d=document.createElement("div");d.className="modal";d.onclick=e=>{if(e.target===d)d.remove()};d.innerHTML=`<div class="box" style="max-width:640px;max-height:85vh;overflow:auto"><h3 style="margin-top:0">📘 Hướng dẫn làm bài</h3>${guideHTML()}<div class="row-flex"><button class="btn">Đã hiểu</button></div></div>`;document.body.appendChild(d);d.querySelector("button").onclick=()=>d.remove()}
function testSpeaker(btn){
 if(!window.speechSynthesis){alert("Trình duyệt này không đọc được tiếng Trung. Em mở bằng Microsoft Edge hoặc Chrome nhé.");return}
 btn.disabled=true;const old=btn.textContent;btn.textContent="🔈 Đang phát…";
 seq([["F","你好，我是女生的聲音。",400],["M","你好，我是男生的聲音。",400],["N","第一題。請聽對話。",300]]).then(()=>{btn.disabled=false;btn.textContent=old});
}

const _paneExam=paneExam;
paneExam=function(){
 _paneExam();
 if(!on())return;
 const p=$("#pane");
 const redo=p.querySelector(".llbox"), hist=[...p.querySelectorAll("section.card")].find(s=>s.querySelector("[data-hv]"));
 const [n,z]=lessonInfo();
 const nm=esc(store.get("tb_name",""));
 p.innerHTML=`<section class="card dm-top">
  <h2>Đề số ${n}</h2>
  <p class="dm-src">Nguồn: TOCFL Band B 進階級 · 當代中文課程 3 · Bài ${n}〈<span class="zh">${esc(z)}</span>〉</p>
  <div class="dm-chips"><span class="dm-chip h">⏱ 60 phút</span><span class="dm-chip h">50 câu</span><span class="dm-chip">Nghe: 25 câu</span><span class="dm-chip">Đọc: 25 câu</span></div>
  <h3 style="margin:.2rem 0 .6rem">Chọn chế độ</h3>
  <div class="dm-modes">
   <div class="dm-mode hv">
    <h3>🎓 Thi thử · Học viên</h3>
    <div class="muted">Làm bài như trong phòng thi thật.</div>
    <ul>
     <li>Đếm ngược 60 phút, hết giờ tự nộp bài.</li>
     <li>Phần nghe tự phát <b>1 lần liền mạch</b>: không dừng, không tua, không nghe lại.</li>
     <li>Phần Đọc mở khi nghe xong.</li>
     <li>Nộp bài mới xem điểm, đáp án, lời nghe.</li>
    </ul>
    <input class="inp" id="nm" placeholder="Họ và tên (bắt buộc)" value="${nm}" style="margin-bottom:.7rem">
    <div class="row-flex"><button class="dm-btn p" id="go">▶ Bắt đầu thi</button><button class="dm-btn o" id="dmtl">🔈 Thử loa</button><button class="btn o s" id="vt" title="Chọn giọng nam, nữ, người đọc">🎙 Chọn giọng</button></div>
    <span id="nmw" class="muted"></span>
   </div>
   <div class="dm-mode gv">
    <h3>🧑‍🏫 Chữa bài · Giáo viên</h3>
    <div class="muted">Mở hết thao tác để giảng trên lớp / qua Zoom.</div>
    <ul>
     <li>Phần nghe: dừng, lùi/tới từng câu thoại, đổi tốc độ, nghe lại.</li>
     <li>Hiện đáp án từng câu hoặc cả đề, kèm giải thích, lời nghe.</li>
     <li>Trình chiếu từng câu, phóng to chữ. Không tính giờ.</li>
    </ul>
    <div class="row-flex"><button class="dm-btn k" id="dmgv">Mở chế độ chữa bài</button></div>
   </div>
  </div>
  <details class="dm-guide"><summary>📘 Hướng dẫn chi tiết (xem lại được trong lúc làm bài bằng nút ℹ️)</summary>${guideHTML()}</details>
 </section>`;
 if(redo){redo.style.margin="0 0 1rem";p.querySelector(".dm-mode.hv .row-flex").after(redo);$("#go").style.display="none"}
 if(hist)p.appendChild(hist);
 $("#vt").onclick=voiceModal;
 $("#dmtl").onclick=e=>testSpeaker(e.currentTarget);
 $("#dmgv").onclick=teacher;
 $("#go").onclick=()=>{
  const v=$("#nm").value.trim();
  if(!v){$("#nmw").textContent="Em điền họ tên trước nhé.";$("#nm").focus();return}
  store.set("tb_name",v);
  Object.assign(EX,{on:true,name:v,mode:"that",ans:{},played:{},t0:Date.now(),sec:"L",warned:0,dm:1,leave:0,ldone:false,redo:0});
  examView();
 };
};

/* ---------------- THI THỬ: NGHE LIỀN MẠCH ---------------- */
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&EX.on&&EX.dm&&$("#tm"))EX.leave=(EX.leave||0)+1});
const _examView=examView;
examView=function(){
 _examView();
 if(!on()||!EX.dm||EX.redo||EX.mode!=="that")return;
 const p=$("#pane");
 $$(".play",p).forEach(b=>b.style.display="none");
 $$("[class^='st-'],[class*=' st-']",p).forEach(s=>s.style.display="none");
 const toR=p.querySelector("#secL > .row-flex");if(toR)toR.style.display="none";
 const head=$(".exam-head");
 head.insertAdjacentHTML("beforeend",`<button class="dm-info" id="dminfo" title="Hướng dẫn">ℹ️</button>`);
 $("#dminfo").onclick=guideModal;
 const tabR=head.querySelector("[data-s=R]"),tabL=head.querySelector("[data-s=L]");
 const go=s=>{EX.sec=s;$("#secL").classList.toggle("hide",s!=="L");$("#secR").classList.toggle("hide",s!=="R");tabL.classList.toggle("on",s==="L");tabR.classList.toggle("on",s==="R");window.scrollTo(0,$("#pane").offsetTop-10)};
 const lock=()=>{tabR.disabled=!EX.ldone;tabR.textContent=EX.ldone?"閱讀 Đọc":"🔒 閱讀 Đọc";};
 tabL.onclick=()=>go("L");tabR.onclick=()=>{if(EX.ldone)go("R")};
 lock();
 const bar=document.createElement("div");bar.className="dm-lbar";
 bar.innerHTML=`<span>🎧</span><b id="dmlt">Phần Nghe đang phát</b><div class="bar"><i id="dmlp" style="width:0%"></i></div><span class="muted" id="dmls"></span>`;
 head.after(bar);
 const done=(msg)=>{EX.ldone=true;lock();$$(".grp.dm-now").forEach(g=>g.classList.remove("dm-now"));$("#dmlt").textContent="Phần Nghe đã kết thúc";$("#dmlp").style.width="100%";$("#dmls").innerHTML=msg||`Phần Đọc đã mở. <button class="btn s" id="dmtoR">Sang phần Đọc →</button>`;const b=$("#dmtoR");if(b)b.onclick=()=>go("R")};
 if(EX.ldone){done();return}
 if(!window.speechSynthesis){done(`⚠ Trình duyệt không đọc được tiếng Trung nên không phát được phần Nghe. Phần Đọc đã mở. Em nên mở lại bằng Microsoft Edge để thi đủ.`);return}
 /* dựng chuỗi phát cả 25 câu */
 const items=[];let n=0;const groups=C.listen.length;
 items.push(["N","第一部分，對話。",900,null,0]);
 C.listen.forEach((g,gi)=>{
  if(g.part===2&&C.listen[gi-1]&&C.listen[gi-1].part===1)items.push(["N","第二部分，段落。",900,null,gi]);
  const el=p.querySelector(`.grp[data-g="${gi}"]`);
  if(g.intro)items.push(["N",g.intro,600,el,gi]);
  g.lines.forEach(([w,t])=>items.push([w==="M"?"M":w==="F"?"F":"N",t,500,el,gi]));
  g.qs.forEach(q=>{n++;items.push(["N","第"+n+"題。"+q.q,700,el,gi]);q.o.forEach((o,j)=>items.push(["N",L[j]+"，"+o,350,el,gi]));items.push(["N","",2500,el,gi])});
 });
 stopAll();const my=stopFlag;
 (async()=>{
  for(let i=0;i<items.length;i++){
   if(stopFlag!==my||!$("#dmlt"))return;
   const [w,t,pause,el,gi]=items[i];
   if(el&&!el.classList.contains("dm-now")){$$(".grp.dm-now").forEach(g=>g.classList.remove("dm-now"));el.classList.add("dm-now");if(EX.sec==="L")el.scrollIntoView({block:"start",behavior:"smooth"})}
   const first=QS.find(q=>q.sk==="L"&&q.gi===gi);
   $("#dmls").textContent=first?`Đoạn ${gi+1}/${groups} · câu ${first.n}${C.listen[gi].qs.length>1?"–"+(first.n+C.listen[gi].qs.length-1):""}`:"";
   $("#dmlp").style.width=Math.round(i/items.length*100)+"%";
   if(t)await utter(t,w);
   showWho(null);
   await new Promise(r=>setTimeout(r,pause||350));
  }
  if(stopFlag===my&&$("#dmlt"))done();
 })();
};

/* phiếu điểm: trạng thái rời trang */
const _showResult=showResult;
showResult=function(rec,saved){
 if(!saved&&on()&&EX.dm&&rec&&rec.leave==null&&!rec.dmx){rec.leave=EX.leave||0;rec.dmx=1;const H=J("tb_hist"+N,null);
  /* store.get/set của trang chính có thể có tiền tố riêng → cập nhật qua chính hàm của trang */
  const H2=store.get("tb_hist"+N,[]);if(H2[0]&&H2[0].time===rec.time){H2[0].leave=rec.leave;store.set("tb_hist"+N,H2)}
  EX.dm=0}
 _showResult(rec,saved);
 if(rec&&rec.leave!=null){const m=$("#pane .card .muted");if(m)m.insertAdjacentHTML("afterend",`<div style="margin-top:.35rem">${rec.leave?`<span class="badge bad">⚠ Đã rời trang bài thi ${rec.leave} lần</span>`:`<span class="badge ok">✔ Không rời trang bài thi</span>`}</div>`)}
};

/* ---------------- CHỮA BÀI · GIÁO VIÊN ---------------- */
function phrases(e){const out=[];(String(e||"").match(/「([^」]+)」/g)||[]).forEach(s=>s.slice(1,-1).split(/[…⋯]+|\.\.\./).forEach(x=>{x=x.trim();if(x.length>=2)out.push(x)}));return [...new Set(out)].sort((a,b)=>b.length-a.length)}
function markIn(root,ph){if(!ph.length)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(t=>{if(t.parentNode.closest("mark,button"))return;let s=t.nodeValue,hit=false;
  const parts=[];let i=0;
  while(i<s.length){let f=null;for(const x of ph){if(s.startsWith(x,i)){f=x;break}}
   if(f){parts.push([1,f]);i+=f.length;hit=true}else{if(parts.length&&parts[parts.length-1][0]===0)parts[parts.length-1][1]+=s[i];else parts.push([0,s[i]]);i++}}
  if(!hit)return;const fr=document.createDocumentFragment();parts.forEach(([m,x])=>{if(m){const k=document.createElement("mark");k.textContent=x;fr.appendChild(k)}else fr.appendChild(document.createTextNode(x))});t.replaceWith(fr)})}

function teacher(){
 stopAll();
 const S=allQ();
 const T={i:+(sessionStorage.getItem("dm_i"+N)||0),all:false,shown:{},pin:false,script:false,z:+(J("dm_tz",1.35)),rate0:VS.rate,rate:VS.rate,grid:false,ai:0,playing:false,withQ:true,tok:0};
 if(T.i>=S.length)T.i=0;
 const o=document.createElement("div");o.id="dmT";document.body.appendChild(o);
 document.body.style.overflow="hidden";
 const close=()=>{T.tok++;stopAll();VS.rate=T.rate0;document.removeEventListener("keydown",key);if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});o.remove();document.body.style.overflow=""};
 const key=e=>{if(e.target.matches("input,select,textarea"))return;
  if(e.key==="ArrowRight"){e.preventDefault();nav(1)}else if(e.key==="ArrowLeft"){e.preventDefault();nav(-1)}
  else if(e.key===" "){e.preventDefault();toggleAns()}else if(e.key==="Escape"&&!document.fullscreenElement)close()};
 document.addEventListener("keydown",key);
 const nav=d=>{const j=T.i+d;if(j<0||j>=S.length)return;stopT();T.i=j;T.ai=0;sessionStorage.setItem("dm_i"+N,j);draw()};
 const cur=()=>S[T.i];
 const isShown=x=>T.all||T.shown[x.id];
 const toggleAns=()=>{const x=cur();T.shown[x.id]=!isShown(x);if(T.all&&!T.shown[x.id])T.all=false;draw()};
 /* phần nghe */
 const audioItems=x=>{const g=x.g,it=[];if(g.intro)it.push(["N",g.intro]);g.lines.forEach(([w,t])=>it.push([w==="M"?"M":w==="F"?"F":"N",t,true]));
  if(T.withQ){it.push(["N","第"+x.n+"題。"+x.q.q]);x.q.o.forEach((op,j)=>it.push(["N",L[j]+"，"+op]))}return it};
 const stopT=()=>{T.tok++;T.playing=false;stopAll()};
 const play=async()=>{const x=cur();if(x.sk!=="L")return;stopAll();const my=++T.tok;T.playing=true;VS.rate=T.rate;upAu();
  const it=audioItems(x);
  while(T.ai<it.length){if(my!==T.tok)return;upAu();const [w,t]=it[T.ai];await utter(t,w);showWho(null);if(my!==T.tok)return;await new Promise(r=>setTimeout(r,400));if(my!==T.tok)return;T.ai++}
  T.playing=false;T.ai=0;upAu()};
 const upAu=()=>{const x=cur();if(x.sk!=="L")return;const it=audioItems(x),b=o.querySelector(".pl"),c=o.querySelector(".cur");
  if(b)b.textContent=T.playing?"⏸ Dừng":"▶ Phát";
  if(c){const a=it[Math.min(T.ai,it.length-1)];c.textContent=`Câu ${Math.min(T.ai+1,it.length)}/${it.length}: ${a[0]==="M"?"👨 ":a[0]==="F"?"👩 ":"📢 "}${a[1]}`}
  const lines=o.querySelectorAll(".sc [data-li]");lines.forEach(d=>d.classList.toggle("now",T.playing&&+d.dataset.li===T.ai-(x.g.intro?1:0)))};
 function draw(){
  const x=cur(),sh=isShown(x),g=x.g;
  const lab=x.sk==="L"?`聽力 · ${g.part===1?"一、對話":"二、段落"} · 第 ${x.n} 題`:`閱讀 · ${g.part===1?"一、選詞填空":"二、閱讀理解"} · 第 ${x.n} 題`;
  const qtext=x.sk==="R"&&g.part===1?`第 ${esc(x.q.q)} 空`:esc(x.q.q);
  const ops=`<div class="op zh">${x.q.o.map((op,j)=>`<div class="${sh&&j===x.q.a?"ok":""}"><span class="l">${L[j]}</span><span>${esc(op)}${sh&&j===x.q.a?" ✔":""}</span></div>`).join("")}</div>`;
  const ex=sh?`<div class="ex"><b class="k">Đáp án: (${L[x.q.a]}) <span class="zh">${esc(x.q.o[x.q.a])}</span></b><div class="zh" style="margin-top:.3rem">💡 ${esc(x.q.e).replace(/\n/g,"<br>")}</div></div>`:"";
  let body="";
  if(x.sk==="L"){
   const scr=(T.script||sh)?`<div class="sc zh">${g.intro?`<div class="muted">${esc(g.intro)}</div>`:""}${g.lines.map(([w,t],k)=>`<div data-li="${k}">${w==="M"?"👨 男：":w==="F"?"👩 女：":""}${esc(t)}</div>`).join("")}</div>`:"";
   body=`<div class="qa"><div class="lab">${lab}</div>
    <div class="au"><button class="pl">▶ Phát</button><button data-a="b" title="Lùi 1 câu">⏪</button><button data-a="f" title="Tới 1 câu">⏩</button><button data-a="r" title="Nghe lại từ đầu">↺</button>
     <select class="rt" title="Tốc độ đọc">${[.6,.75,.9,1,1.1,1.25].map(v=>`<option value="${v}" ${Math.abs(v-T.rate)<.01?"selected":""}>${v}×</option>`).join("")}</select>
     <label style="font-size:.9rem"><input type="checkbox" class="wq" ${T.withQ?"checked":""}> Đọc cả câu hỏi + đáp án</label>
     <button data-a="s" class="${T.script?"on":""}">📝 Lời nghe</button><span class="cur"></span></div>
    <div class="qq zh">${qtext}</div>${ops}${ex}${scr}</div>`;
  }else{
   const ps=`<div class="ps zh"><div class="ph"><span>${g.part===1?"Đoạn văn":"Bài đọc"} · câu ${S.filter(y=>y.sk==="R"&&y.g===g).map(y=>y.n).join(", ")}</span><button data-a="p">${T.pin?"📌 Bỏ ghim":"📌 Ghim"}</button></div>${rgBody(g)}</div>`;
   body=`${ps}<div class="qa"><div class="lab">${lab}</div><div class="qq zh">${qtext}</div>${ops}${ex}</div>`;
  }
  const nShown=S.filter(isShown).length;
  o.innerHTML=`<div class="tb"><span class="t">🧑‍🏫 Chữa bài · Đề số ${N}</span>
   <button data-j="L" class="${x.sk==="L"?"on":""}">聽力 Nghe</button><button data-j="R" class="${x.sk==="R"?"on":""}">閱讀 Đọc</button>
   <span>${x.sk==="L"?"Nghe":"Đọc"} ${x.n}/25</span><button data-a="g">☰</button><span class="sp"></span>
   <button data-a="zm">A−</button><button data-a="zp">A+</button>
   <button data-a="ans" class="${sh?"on":""}">👁 Đáp án</button><button data-a="all" class="${T.all?"on":""}">Cả đề${nShown&&!T.all?` (${nShown})`:""}</button>
   <button data-a="fs" title="Toàn màn hình">⛶</button><button data-a="x" title="Đóng">✕</button></div>
   <div class="bd ${x.sk==="R"&&T.pin?"pin":""}">${body}</div>
   <div class="ft"><button data-a="pv" ${T.i?"":"disabled"}>← Câu trước</button><span class="sp" style="flex:1;text-align:center;color:var(--mut);font-size:.85rem">Phím ← → chuyển câu · phím cách hiện/ẩn đáp án</span><button data-a="nx" class="nx" ${T.i<S.length-1?"":"disabled"}>Câu sau →</button></div>
   ${T.grid?`<div class="grid"><h4>聽力 Nghe</h4><div class="g">${S.filter(y=>y.sk==="L").map(y=>`<button data-go="${S.indexOf(y)}" class="${y===x?"cur":""} ${isShown(y)?"sh":""}">${y.n}</button>`).join("")}</div><h4>閱讀 Đọc</h4><div class="g">${S.filter(y=>y.sk==="R").map(y=>`<button data-go="${S.indexOf(y)}" class="${y===x?"cur":""} ${isShown(y)?"sh":""}">${y.n}</button>`).join("")}</div></div>`:""}`;
  o.style.setProperty("--tz",T.z);
  /* tô vàng từ khóa (khi hiện đáp án) */
  if(sh){const ph=phrases(x.q.e);const sc=o.querySelector(".sc");if(sc)markIn(sc,ph);const ps=o.querySelector(".ps");if(ps&&g.part===2)markIn(ps,ph)}
  /* sự kiện */
  o.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;
   if(a==="x")close();else if(a==="pv")nav(-1);else if(a==="nx")nav(1);else if(a==="ans")toggleAns();
   else if(a==="all"){T.all=!T.all;if(!T.all)T.shown={};draw()}
   else if(a==="zp"||a==="zm"){T.z=Math.max(.9,Math.min(2.6,+(T.z+(a==="zp"?.15:-.15)).toFixed(2)));P("dm_tz",T.z);o.style.setProperty("--tz",T.z)}
   else if(a==="fs"){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else(o.requestFullscreen?o.requestFullscreen():Promise.reject()).catch(()=>{})}
   else if(a==="g"){T.grid=!T.grid;draw()}
   else if(a==="p"){T.pin=!T.pin;draw()}
   else if(a==="s"){T.script=!T.script;const keep=T.playing;draw();if(keep){T.playing=true;upAu()}}
   else if(a==="b"){const was=T.playing;stopT();T.ai=Math.max(0,T.ai-1);if(was)play();else upAu()}
   else if(a==="f"){const was=T.playing;stopT();T.ai=Math.min(audioItems(cur()).length-1,T.ai+1);if(was)play();else upAu()}
   else if(a==="r"){stopT();T.ai=0;play()}});
  o.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{const j=S.findIndex(y=>y.sk===b.dataset.j);if(cur().sk!==b.dataset.j){stopT();T.i=j;T.ai=0;draw()}});
  o.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{stopT();T.i=+b.dataset.go;T.ai=0;T.grid=false;draw()});
  const pl=o.querySelector(".pl");if(pl)pl.onclick=()=>{if(T.playing)stopT(),upAu();else play()};
  const rt=o.querySelector(".rt");if(rt)rt.onchange=()=>{T.rate=+rt.value;VS.rate=T.rate;if(T.playing){stopT();play()}};
  const wq=o.querySelector(".wq");if(wq)wq.onchange=()=>{T.withQ=wq.checked;stopT();T.ai=0;upAu()};
  upAu();
 }
 draw();
}
/* vẽ lại nếu đang ở trang luyện đề */
if(/luyen-de/.test(location.hash)&&on())route();
})();
