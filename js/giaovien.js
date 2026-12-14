/* ===== Giáo viên cùng dạy · thêm 14/12/2026 =====
   Mật khẩu ô B2 trang tính "Cài đặt" = mật khẩu giáo viên. Đăng nhập bằng mật khẩu này chỉ thấy 3 tab:
   👥 Lớp (cả các trang con mở từ tab Lớp) · ✍ Chấm bài · 🎓 Đánh giá. Xem và sửa được.
   Máy chủ (huong-dan/giaovien-api.gs.txt) mới là chỗ chặn thật: mật khẩu B2 chỉ gọi được dash, qtget, qtset, vcho, vcham, dgsheet;
   qtget/qtset chỉ đọc-ghi các loại lt, dd, kt, en, ppt, dg (không có Tuyển sinh, thời khóa biểu).
   File này chỉ ẩn các tab còn lại trên giao diện. Nạp SAU theodoi.js, cham.js, nhom.js, quantri.js, danhgia.js, le.js, kq.js. ===== */
const GVV_TAB = ["lop", "cc", "dgk", "tq", "dd", "dg", "ls", "td", "bc"];
const GVV_NUT = ["Lớp", "Chấm bài", "Đánh giá"];
GV.role = "";
async function gvvRole() {
  if (!GV.pass || typeof trkPost != "function") { GV.role = ""; return }
  try { const r = await trkPost({ a: "vaitro", pass: GV.pass }); GV.role = r && r.gvv ? (r.vt || "") : "co" }
  catch (e) { GV.role = "co" }/* máy chủ chưa cài đoạn giaovien-api: chỉ mật khẩu B1 vào được, nên coi là cô */
}
if (typeof gvDraw == "function") {
  const _d = gvDraw, _l = gvLoad, _o = gvLogout;
  gvLoad = async function () { await gvvRole(); return _l() };
  gvLogout = function () { GV.role = ""; _o() };
  gvDraw = function () {
    const g = GV.role == "gv" && GV.data;
    if (g && !GVV_TAB.includes(GV.tab)) { GV.tab = "lop"; }
    _d();
    const s = $("gv"); if (!s) return;
    if (!GV.data) {
      const p = s.querySelector(".gvlog p");
      if (p) p.innerHTML = `Dành cho cô Thảo và giáo viên cùng dạy. Cô Thảo nhập mật khẩu ô <b>B1</b>, giáo viên nhập mật khẩu ô <b>B2</b> (trang tính <b>Cài đặt</b> trong Google Sheets).`;
      return
    }
    if (!g) return;
    const tb = s.querySelector(".gvtabs");
    if (tb) [...tb.children].forEach(b => { if (!GVV_NUT.some(t => b.textContent.indexOf(t) >= 0)) b.remove() });
    const bar = s.querySelector(".gvbar small");
    if (bar && !s.querySelector(".gvvtag")) bar.insertAdjacentHTML("beforebegin", `<span class="pill gvvtag">👩‍🏫 Giáo viên</span>`);
  };
}
