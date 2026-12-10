/* ===== Bố cục mới (10/12/2026): mỗi bước là một địa chỉ # → nút ← và nút Back của máy lùi đúng từng bước =====
   (trống)            Trang chủ: 4 nút (Học theo giáo trình · PPT giáo trình · Ôn thi · Ngữ pháp tổng hợp)
   #hoc               Bìa các giáo trình
   #hoc/hsk1          Danh sách bài HSK1 (+ Bài mở đầu, Vấn đáp tổng hợp)
   #hoc/hsk1/3        Bài 3      · #hoc/hsk1/mo-dau  Giới thiệu nhân vật · #hoc/hsk1/van-dap  Vấn đáp tổng hợp
   #thi               (cũ) → mở thẳng trang on-thi/ (nút Ôn thi 3.0 trên trang chủ cũng mở thẳng, 10/12/2026)
   #ngu-phap          (cũ) → on-tap/hanh-trinh.html (nút Ngữ pháp tổng hợp mở thẳng trang này, 10/12/2026)
   #khoa-hoc · #lien-he · #gioi-thieu
   Link cũ từ trang Ôn thi: #hoc/1 → #hoc/hsk1 · #bai/1/3 → #hoc/hsk1/3. Nạp CUỐI CÙNG. */
(function(){
const K2L={hsk1:1,hsk2:2,hsk3:3,hsk4:4,mr4:5},L2K={1:"hsk1",2:"hsk2",3:"hsk3",4:"hsk4",5:"mr4"};
const SEC={"khoa-hoc":"courses","lien-he":"contact","gioi-thieu":"about" },SECR={gv:"theodoi"};Object.keys(SEC).forEach(k=>SECR[SEC[k]]=k);
/* trang do file khác mở: #theodoi = ⚙ Quản trị, #vaolop = ✋ Vào lớp */
const OPEN={theodoi:()=>typeof gvOpen=="function"&&gvOpen(),vaolop:()=>typeof vlOpen=="function"&&vlOpen()};
const THI=[["hsk14","HSK1–4","on-thi/#hsk",1],["hsk5","HSK5","on-hsk5/",0],["hsk6","HSK6","on-thi/#hsk6",1],["noi","Nói (HSKK)","on-thi/#hskk",1]];
let ON=false,PEND=0,last=null,thiK="";

/* menu trên: Trang chủ · Giới thiệu · Khóa học · Liên hệ (Giới thiệu gắn lại 10/12/2026) (+ nút 🔑 Mã nằm ngoài nav) */
/* giữ lại các nút do file khác gắn vào menu: ⚙ Quản trị (theodoi.js), ✋ Vào lớp (lop.js) */
(function(){const nv=$("nav"),keep=[...nv.querySelectorAll('[data-id="gv"],[data-id="vaolop"]')];
 nv.innerHTML=[["","Trang chủ","home"],["gioi-thieu","Giới thiệu","about"],["khoa-hoc","Khóa học","courses"],["lien-he","Liên hệ","contact"]].map(x=>`<button data-id="${x[2]}" onclick="location.hash='${x[0]}'">${x[1]}</button>`).join("")+`<div class="ni" id="nilearn" hidden><div class="dd" id="ddlearn"></div></div>`;
 keep.forEach(b=>nv.appendChild(b))})();

/* trạng thái hiện tại → địa chỉ # */
function cur$(){const s=document.querySelector("main>section.on"),id=s?s.id:"home";
 if(id=="home")return "";
 if(SECR[id])return SECR[id];if(id=="vaolop")return "vaolop";
 if(id=="learn"){if(SUBC!="ol")return "luyen/"+SUBC;
  if(!OLPICK&&!cur)return "hoc";const k="hoc/"+(L2K[olLv]||"hsk"+olLv);
  if(cur)return k+"/"+cur;if(window.NVOPEN||(typeof NVON!="undefined"&&NVON))return k+"/mo-dau";if(window.VDOPEN)return k+"/van-dap";return k}
 return id}
function sync(){if(ON||PEND)return;const h=cur$();if(h===location.hash.slice(1))return;
 const d=(history.state&&history.state.d)||0;history.pushState({d:d+1},"",h?"#"+h:location.pathname+location.search);last=h;ui()}
function ui(){const h=location.hash.slice(1);$("rbk").style.visibility=h&&h!="ma"?"visible":"hidden";
 document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("on",(b.dataset.id=="home"&&!h)||(h&&SEC[h]==b.dataset.id)||(h=="theodoi"&&b.dataset.id=="gv")))}
window.rBack=function(){if(history.state&&history.state.d>0)return history.back();
 const h=location.hash.slice(1).split("/");h.pop();location.replace(h.length?"#"+h.join("/"):location.pathname+location.search)};

/* Ôn thi: hàng tab */
function drawThi(){$("thi-tabs").innerHTML=THI.map(t=>`<button class="${t[0]==thiK?"on":""}" onclick="location.hash='thi/${t[0]}'">${t[1]}</button>`).join("");
 const t=THI.find(x=>x[0]==thiK);
 $("thi-in").innerHTML=t?`<a class="rgo" href="${t[2]}" ${t[3]?`onclick="thiOpen('${t[2]}');return false"`:""}>Vào ôn ${t[1]} →</a>${t[3]?`<p class="rhint">🔑 Phần này dành cho học viên có mã.</p>`:""}`:`<p class="rhint">Chọn cấp ở hàng trên.</p>`}

/* địa chỉ # → hiện đúng trang */
function apply(){let h=decodeURIComponent(location.hash.slice(1));if(h=="ma")return;
 let m=/^hoc\/(\d)$/.exec(h)||/^bai\/(\d)\/(\d+)$/.exec(h);
 if(m){h="hoc/"+(L2K[m[1]]||"hsk"+m[1])+(m[2]?"/"+m[2]:"");history.replaceState(history.state,"","#"+h)}
 if(h===last)return;last=h;ON=true;
 try{const p=h.split("/");
  if(!h)go("home");
  else if(h=="ngu-phap"){location.replace("on-tap/hanh-trinh.html");return}
  else if(OPEN[h]){if(!document.querySelector("main>section.on#"+(h=="theodoi"?"gv":"vaolop")))OPEN[h]()}
  else if(p[0]=="thi"){history.replaceState(history.state,"",location.pathname+location.search);go("home");thiOpen()}
  else if(SEC[h])go(SEC[h]);
  else if(p[0]=="luyen"&&p[1]){goSub(p[1])}
  else if(p[0]=="hoc"){const l=K2L[p[1]];
   if(!l){goSub("ol")}
   else{if(SUBC!="ol"||!$("learn").classList.contains("on"))goSub("ol");
    if(!OLPICK||olLv!=l){OLPICK=true;setLv(l)}
    const b=p[2];
    if(!b){if(cur||window.NVOPEN||(typeof NVON!="undefined"&&NVON)||window.VDOPEN){cur=null;if(typeof NVON!="undefined")NVON=false;window.NVOPEN=false;window.VDOPEN=false;rr()}}
    else{PEND++;const want=h,op=()=>{PEND--;if(decodeURIComponent(location.hash.slice(1))!=want)return;ON=true;try{
      if(b=="mo-dau"){if(window.NVH&&NVH[l]){window.VDOPEN=false;window.NVOPEN=true;rr();scrollTo(0,0)}else if(typeof nvOpen=="function")nvOpen()}
      else if(b=="van-dap"){if(typeof vdMixOpen=="function")vdMixOpen()}
      else if(LD&&LD[+b]&&cur!=+b)openL(+b)}finally{ON=false;ui()}};
     (typeof napLv=="function"?napLv(l):Promise.resolve()).then(()=>setTimeout(op,80),()=>{PEND--})}}
   scrollTo(0,0)}
  else go("home")}
 finally{ON=false}ui()}

/* mọi thao tác đổi trang trong web (bấm bài, đóng bài, mở nhân vật…) → ghi thêm 1 bước vào lịch sử */
const _go=go;go=function(id){_go(id);if(typeof mMenu=="function")mMenu(false);sync()};
const _rr=rr;rr=function(){_rr.apply(this,arguments);sync()};
const _sub=sub;sub=function(id){_sub(id);sync()};

addEventListener("popstate",apply);addEventListener("hashchange",apply);
history.replaceState({d:0},"",location.href);
setTimeout(()=>{apply();ui()},0);
})();
