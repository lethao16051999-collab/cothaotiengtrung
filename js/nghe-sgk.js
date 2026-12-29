/* ===== 🎧 File nghe giáo trình HSK1–3 (29/12/2026) =====
   Đầu phần 📖 Bài khóa của HSK1, HSK2 (Bài 1–15), HSK3 (Bài 1–18): nút mở trình phát YouTube đúng bài, nổi ở góc dưới để vừa nghe vừa nhìn chữ.
   Video của kênh "Easy Chinese - Tiếng Trung Cũng Dễ Mà", chỉ NHÚNG bằng trình phát của YouTube, không tải file về repo.
   Trình phát nằm ngoài khung bài học vì rr() vẽ lại cả bài (để trong bài sẽ bị ngắt tiếng).
   Video bị gỡ hoặc có bản khác: đổi mã trong NSGK[cấp][bài]. Nạp SAU js/read.js, js/dongvai.js, TRƯỚC js/router.js. ===== */
const NSGK={1:{1:"dR4QCgVP2Sg",2:"hXkFbTEx_Wo",3:"WC0KI0aEY0s",4:"zjgMbuDzcZ8",5:"uYmwnJ0nWyI",6:"DecNQzRyChg",7:"RgeCpWE3oS0",8:"DL8LfyCPc0s",9:"6t6tcHyEOqI",10:"-tN_o3WPSOY",11:"eI8ovtAhHgw",12:"K6RzEHXdSrU",13:"XEr4eQmOkUE",14:"FtuVI5admwQ",15:"BergRqsppWM"},
 2:{1:"uNdD3gu0Vg4",2:"aWE9nS0hUbk",3:"kiglTQzzsm8",4:"xi-8H-6SF5g",5:"hfCiX_gTC2g",6:"mgIq3LuYcOQ",7:"4VMhhn9a8Vs",8:"72DG8G2I1Ec",9:"lfFqJRwNlr8",10:"8O9KQvB0aug",11:"a34fOaGHwOE",12:"RRyuGfosGD4",13:"qDGQKemOJ64",14:"fHekuEhgBDg",15:"BxBXn33ZU3M"},
 3:{1:"QVZe1sAmVmg",2:"sRsErwJfm-o",3:"nABNheWstKo",4:"YEUHy2Mpp6s",5:"HhqDJQFOsXk",6:"nQSpjKyOc6s",7:"aS7S_jK4Q9I",8:"CTfzJP3MeUk",9:"400YRiI5uzE",10:"VLawi20MrYY",11:"AuU7JK4A1B0",12:"xAVRCZKe4YU",13:"AE74efq07Oc",14:"DiRXkgb9q8U",15:"hbGSFGLWf-Y",16:"NyKpU1ryECE",17:"gdOX4iIfe_I",18:"Zb9-Iv6PTlE"}};
let NSD=null; /* {k:"cấp/bài", el} khi trình phát đang mở */
const nsgkId=()=>cur&&(NSGK[olLv]||{})[cur]||null;
function nsgkDong(){if(!NSD)return;NSD.el.remove();NSD=null;document.body.classList.remove("nsgk-on");nsgkNut()}
function nsgkNut(){const b=$("nsgkb");if(b)b.textContent=NSD?"✕ Đóng trình phát":"▶ Mở file nghe"}
function nsgkMo(){if(NSD)return nsgkDong();const id=nsgkId();if(!id)return;plStop();try{speechSynthesis.cancel()}catch(e){}
 const el=document.createElement("div");el.className="nsgk";el.setAttribute("role","region");el.setAttribute("aria-label","File nghe giáo trình");
 el.innerHTML=`<div class="nsgkh"><b>🎧 File nghe · Bài ${cur}</b><button onclick="nsgkDong()" aria-label="Đóng trình phát">✕</button></div><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1" title="File nghe giáo trình HSK${olLv} Bài ${cur}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
 document.body.appendChild(el);document.body.classList.add("nsgk-on");NSD={k:olLv+"/"+cur,el};nsgkNut()}
/* bấm nghe giọng máy hoặc đọc vào micro thì tạm dừng file nghe, hai tiếng không đè nhau */
function nsgkDung(){if(NSD)try{NSD.el.querySelector("iframe").contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}',"*")}catch(e){}}
{const s=say,p=plPlay,r=rdRec;say=function(){nsgkDung();return s.apply(this,arguments)};plPlay=function(){nsgkDung();return p.apply(this,arguments)};rdRec=function(){nsgkDung();return r.apply(this,arguments)}}

const _nsBk=vBk;vBk=function(L,r){let h=_nsBk(L,r);const id=nsgkId();if(!id)return h;
 h=h.replace("🎧 Hiện đang dùng giọng đọc máy của trình duyệt. File nghe giáo trình sẽ được gắn vào sau. Chạm","🎧 Nút “Nghe cả bài” dùng giọng đọc máy. File nghe giáo trình ở đầu phần này. Chạm");
 const c=`<div class="card nsgkc"><h3>🎧 File nghe giáo trình · Bài ${cur}</h3><p class="ctx">Nghe giọng đọc trong sách. Trình phát nổi ở góc dưới, em kéo trang để vừa nghe vừa nhìn chữ.</p><div class="row"><button class="btn" id="nsgkb" onclick="nsgkMo()">${NSD?"✕ Đóng trình phát":"▶ Mở file nghe"}</button></div><small class="ctx">Nguồn: YouTube, kênh <a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Easy Chinese - Tiếng Trung Cũng Dễ Mà</a></small></div>`;
 const i=h.indexOf('<div class="card"><h3>课文 1');return i<0?c+h:h.slice(0,i)+c+h.slice(i)};
/* rời bài hoặc sang phần khác thì đóng */
const _nsRR=rr;rr=function(){const v=_nsRR.apply(this,arguments);if(NSD&&(NSD.k!=olLv+"/"+cur||ltab!="bk"))nsgkDong();return v};
addEventListener("hashchange",()=>{if(NSD&&location.hash!="#hoc/hsk"+NSD.k)nsgkDong()});
(function(){const st=document.createElement("style");st.textContent=`
.nsgk{position:fixed;right:14px;bottom:14px;z-index:60;width:min(360px,calc(100vw - 28px));background:var(--m);border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(60,10,30,.35)}
.nsgkh{display:flex;justify-content:space-between;align-items:center;color:#fff;padding:4px 4px 4px 14px;font-size:.95rem}
.nsgkh button{background:none;border:0;color:#fff;font-size:1.1rem;width:44px;height:40px;cursor:pointer}
.nsgk iframe{display:block;width:100%;aspect-ratio:16/9;min-height:200px;border:0;background:#000}
body.nsgk-on{padding-bottom:280px}`;document.head.appendChild(st)})();
