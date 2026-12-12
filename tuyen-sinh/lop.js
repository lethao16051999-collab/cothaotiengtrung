/* Dựng trang tuyển sinh từ du-lieu.js. Trang lớp: window.LOP="hsk1" trước khi nạp file này. Trang danh sách: không đặt LOP. */
(function(){
const R=document.getElementById("ts"),C=TS_CHUNG;
const li=a=>a.map(x=>`<li>${x}</li>`).join("");
const the=(ic,bg,tt,body)=>`<section class="ts-the"><h2><i style="background:${bg}">${ic}</i>${tt}</h2><div class="ts-in">${body}</div></section>`;
/* Chế độ giáo viên: trang khóa tu-van.html (đã nhập mật khẩu) lưu học phí vào máy giáo viên → chỉ máy đó thấy giá */
let GV=null;try{GV=JSON.parse(localStorage.getItem("ts_gv_phi")||"null")}catch(e){}
window.tsThoat=()=>{try{localStorage.removeItem("ts_gv_phi")}catch(e){}location.reload()};
const vnd=n=>n.toLocaleString("vi-VN").replace(/,/g,".")+"đ";
const giaGV=k=>GV&&GV[k]?`<div class="ts-gvgia"><b>${vnd(GV[k].hp)}</b> học phí + ${vnd(GV[k].tl)} tài liệu = <b>${vnd(GV[k].hp+GV[k].tl)}</b></div>`:"";
const gvBar=GV?`<div class="ts-gvbar">👩‍🏫 Chế độ giáo viên: chỉ máy này thấy học phí · <a href="tu-van.html${window.LOP?"#"+window.LOP:""}">Bảng tư vấn</a> · <a href="#" onclick="tsThoat();return false">Thoát</a></div>`:"";
const khai=v=>v||'<span class="ts-sap">Sắp thông báo</span>';
const top=gvBar+`<div class="ts-top"><a href="${window.LOP?"./":"../"}">← ${window.LOP?"Các lớp đang tuyển sinh":"Trang chủ"}</a><a class="ts-logo" href="../"><img src="../img/logo.webp" alt="">Cô Thảo tiếng Trung</a></div>`;
const zalo=`<section class="ts-dk"><h2>📮 Đăng ký &amp; Liên hệ</h2><p>Nhắn Zalo cho cô Thảo để giữ chỗ và đăng ký buổi học thử miễn phí.</p><a class="ts-zl" href="${ZALO}" target="_blank" rel="noopener"><b>Z</b> Nhắn Zalo 0366 534 081</a><small>📍 Khu đô thị Thanh Hà, Hà Đông, Hà Nội</small></section><p class="ts-gvlink"><a href="tu-van.html${window.LOP?"#"+window.LOP:""}">🔒 Giáo viên</a></p>`;

if(!window.LOP){ /* ===== Trang danh sách ===== */
 document.title="Các lớp đang tuyển sinh · Cô Thảo tiếng Trung";
 R.innerHTML=top+`<header class="ts-ban" style="--a:#7a1f45;--a2:#f3d77a"><span class="ts-bz zh" aria-hidden="true">班</span>
 <span class="ts-nhan ts-nhay">🔥 Đang tuyển sinh</span><h1>Các lớp đang tuyển sinh</h1><p class="ts-mo">Giáo trình New HSK 3.0 · Lớp nhỏ ${C.si} · Học thử 1 buổi miễn phí</p></header>
 <main class="ts-list">${DANG_TUYEN.map(k=>{const L=LOP_TS[k];return `<a class="ts-lc" href="${k}.html" style="--a:${L.mau}">
  <img src="${L.bia}" alt="Giáo trình ${L.ten}" loading="lazy"><div><span class="ts-lt">${L.ten} <em>(3.0)</em></span><p>${L.mo}</p>
  <ul><li>🗓 Khai giảng: <b>${khai(L.khai)}</b></li><li>⏰ ${L.lich||"Lịch học: sắp thông báo"}</li><li>📚 ${L.buoi} buổi · 1,5h/buổi · ${L.thang.toLowerCase()}</li></ul>
  ${giaGV(k)}<span class="ts-xem">Xem chi tiết →</span></div></a>`}).join("")}</main>`+zalo;
 return}

/* ===== Trang một lớp ===== */
const L=LOP_TS[window.LOP];if(!L){R.innerHTML=top+"<p style='padding:40px;text-align:center'>Không tìm thấy lớp.</p>";return}
document.title=`Tuyển sinh lớp ${L.ten} (3.0) · Cô Thảo tiếng Trung`;
R.innerHTML=top+`<header class="ts-ban" style="--a:${L.mau};--a2:${L.mau2}"><span class="ts-bz zh" aria-hidden="true">学</span>
<span class="ts-nhan">🎓 Tuyển sinh khóa mới</span>
<h1>${L.ten} <em>(3.0)</em></h1><p class="ts-mo">${L.mo}</p>
<div class="ts-chip"><span>📖 Giáo trình New HSK ${L.ten.slice(3)}</span><span>👥 Lớp nhỏ ${C.si}</span><span>🎯 Cam kết đầu ra</span><span>🗣 Song ngữ Trung – Việt</span></div></header>
<div class="ts-phi" style="--a:${L.mau}"><b>${L.buoi} buổi</b> · 1,5h/buổi · 2 buổi/tuần · ${L.thang} · Học thử miễn phí</div>
<div class="ts-lich"><div><i>📅</i><span><small>Khai giảng</small><b>${khai(L.khai)}</b></span></div><div><i>⏰</i><span><small>Lịch học hàng tuần</small><b>${khai(L.lich)}</b></span></div></div>
<main class="ts-wrap" style="--a:${L.mau}">
${the("🚪","#fdeee4","Đầu vào",`<ul class="ts-ul">${li(L.vao)}</ul>`)}
${the("🏆","#fff4cf","Chất lượng đầu ra",`<ul class="ts-ul">${li(L.ra)}</ul><div class="ts-cam">✅ ${C.cam}</div>`)}
${the("📚","#fdeee4","Giáo trình",`<div class="ts-gtb"><img src="${L.bia}" alt="Giáo trình ${L.ten}" loading="lazy"><ul class="ts-ul">${li(L.gt)}</ul></div>`)}
${the("📝","#eef2f8",`Nội dung khóa học (${L.bai.length} bài)`,`<ol class="ts-bai">${L.bai.map((b,i)=>{const p=b.split("|");return `<li><i>${i+1}</i><span><b class="zh">${p[0]}</b><small>${p[1]}</small></span></li>`}).join("")}</ol>`)}
${the("🎁","#e6f4ea","Quyền lợi học viên",`<ul class="ts-ul">${li(C.quyen)}</ul>`)}
${the("📋","#eef2f8","Yêu cầu",`<ul class="ts-ul">${li(C.yeu)}</ul><div class="ts-note">💡 Hãy đến học thử một buổi để trải nghiệm trước khi đăng ký chính thức nhé!</div>`)}
${the("💰","#fff4cf","Học phí",`<div class="ts-gia1">${giaGV(window.LOP)||`<p class="ts-lh">Nhắn Zalo cho cô Thảo để nhận <b>học phí và ưu đãi</b> của khóa này.</p><a class="ts-zl ts-zl2" href="${ZALO}" target="_blank" rel="noopener"><b>Z</b> Hỏi học phí qua Zalo</a>`}<span>${L.buoi} buổi · 1,5 giờ/buổi · 2 buổi/tuần</span><em>${L.thang} – vững nền để lên cấp tiếp theo</em></div>`)}
${the("👩‍🏫","#fdeee4","Giáo viên",`<div class="ts-gv"><img src="${C.gv.anh}" alt="Cô ${C.gv.ten}" loading="lazy"><div><h3>${C.gv.ten}</h3><small>${C.gv.vai}</small><ul class="ts-ul">${li(C.gv.ds)}</ul></div></div>`)}
</main>`+zalo;
})();
