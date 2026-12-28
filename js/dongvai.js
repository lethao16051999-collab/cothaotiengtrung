/* ===== 🎬 Đóng vai nhân vật (28/12/2026) =====
   Mục trong bài học HSK1 (Bài 1–15) và HSK2 (Bài 1–10), HSK3 (Bài 10–12), đứng ngay sau 🗣 Luyện nói.
   Trang chơi: dong-vai/hsk1.html, hsk2.html, hsk3.html; link thẳng #b<bài>-<bài khóa>, vd. dong-vai/hsk1.html#b3-1.
   Chỉ học viên có mã mới vào được (chặn ở cả đây và đầu các trang kia).
   Có thêm bài mới: sửa DVCO (một số = từ Bài 1 đến bài đó; danh sách [10,11,12] = đúng các bài ấy). Nạp SAU js/nav.js, TRƯỚC js/router.js. ===== */
const DVCO={1:15,2:10,3:[10,11,12]},DVGOC=new URL("../dong-vai/",document.currentScript.src).href;
const dvCo=()=>{const c=DVCO[olLv];return !!(cur&&(Array.isArray(c)?c.includes(cur):cur<=(c||0)))};
const _dvST=setTabs;setTabs=function(L){_dvST(L);if(!L||!dvCo())return;const i=LTABS.findIndex(t=>t[0]=="ns");if(i>=0)LTABS.splice(i+1,0,["dv","🎬 Đóng vai nhân vật"])};
function dvXong(){try{return JSON.parse(localStorage.getItem(olLv==1?"cothao-bk-done":`cothao-bk${olLv}-done`))||{}}catch(e){return {}}}
function dvMo(k){let me=null;try{me=localStorage.getItem("ct_trk_me")}catch(e){}
 if(!me){location.hash="ma";return}
 try{sessionStorage.setItem("ct_dv",olLv+"/"+cur)}catch(e){}
 location.href=DVGOC+"hsk"+olLv+".html#b"+cur+"-"+k}
window.vDv=function(L){const d=dvXong();let me=null;try{me=localStorage.getItem("ct_trk_me")}catch(e){}
 return `<div class="card note"><b>🎬 Đóng vai nhân vật</b><p style="margin:.3rem 0 0">Bước vào bối cảnh, chọn vai rồi nói câu của mình. Máy thu giọng, chấm từng chữ và cho nghe lại.${me?"":" 🔑 Phần này dành cho học viên có mã."}</p></div>
${L.texts.map((x,i)=>{const b=cur+"-"+(i+1),n=[["","Trong sách"],["s","Ở trường"],["c","Công ty"],["f","Công xưởng"],["h","Ở nhà"]].filter(a=>d[b+a[0]]).map(a=>a[1]);return `<div class="card"><h3>课文 ${i+1} · Bài khóa ${i+1}</h3><p class="ctx">📍 ${x.ctx}</p>${n.length?`<p class="ok">✓ Đã diễn: ${n.join(", ")}</p>`:""}<div class="row c"><button class="btn" onclick="dvMo(${i+1})">▶ Vào vai</button></div></div>`}).join("")}
<div class="row c">${nextBtn("dv")}</div>`};
/* từ trang đóng vai quay về: mở lại đúng mục này của bài vừa học */
function dvVe(){let s=null;try{s=sessionStorage.getItem("ct_dv");sessionStorage.removeItem("ct_dv")}catch(e){}if(!s)return;const [l,n]=s.split("/").map(Number);let k=0;
 const t=setInterval(()=>{if(++k>60||!/^#hoc\//.test(location.hash))return clearInterval(t);if(olLv==l&&cur==n&&LD[n]&&$("ltabs")){clearInterval(t);if(ltab=="bk"||ltab=="wu"||ltab=="dv")lt("dv")}},120)}
addEventListener("load",dvVe);addEventListener("pageshow",e=>{if(e.persisted)dvVe()});
