/* ===== Giáo viên cùng dạy · 14/12/2026 =====
   Mỗi giáo viên một mật khẩu (trang tính "Giáo viên" trong Google Sheets: Tên · Mật khẩu · Lớp phụ trách).
   Đăng nhập bằng mật khẩu giáo viên: chỉ 3 tab 👥 Lớp (cả các trang con mở từ tab Lớp) · ✍ Chấm bài · 🎓 Đánh giá,
   và chỉ các lớp ghi ở cột Lớp phụ trách. Xem và sửa được.
   Chỗ chặn thật nằm ở máy chủ (huong-dan/giaovien-api.gs.txt): chỉ trả về và chỉ nhận dữ liệu của lớp giáo viên đó.
   File này ẩn các tab còn lại và bỏ các lớp khác khỏi bộ nhớ máy. Nạp SAU theodoi.js, cham.js, nhom.js, quantri.js, danhgia.js, le.js, kq.js. ===== */
const GVV_TAB = ["lop", "cc", "dgk", "tq", "dd", "dg", "ls", "td", "bc"];
const GVV_NUT = ["Lớp", "Chấm bài", "Đánh giá"];
GV.role = ""; GV.ten = ""; GV.lops = [];
const gvvN = c => String(c || "").replace(/\s+/g, " ").trim().toLowerCase();
const gvvLa = () => GV.role == "gv";
const gvvCo = c => GV.lops.some(x => gvvN(x) == gvvN(c));
async function gvvRole() {
  if (!GV.pass || typeof trkPost != "function") { GV.role = ""; return }
  try {
    const r = await trkPost({ a: "vaitro", pass: GV.pass });
    if (r && r.gvv) { GV.role = r.vt || ""; GV.ten = r.ten || ""; GV.lops = r.lop || [] }
    else GV.role = "co"
  } catch (e) { GV.role = "co" }/* máy chủ chưa cài đoạn giaovien-api: chỉ mật khẩu B1 vào được, nên coi là cô */
}
/* bỏ khỏi bộ nhớ máy các mục không thuộc lớp của giáo viên (lộ trình nạp sẵn, dữ liệu cũ trên máy dùng chung…) */
function gvvPrune() {
  if (!gvvLa() || typeof QT == "undefined") return;
  Object.keys(QT.d).forEach(t => {
    Object.keys(QT.d[t]).forEach(k => {
      const c = t == "lt" ? k : String(k).split("|")[0];
      if ((t == "ts" || t == "tkb") || !gvvCo(c)) { delete QT.d[t][k]; delete QT.dirty[t + "\u0001" + k] }
    })
  });
  if (GV.cls && !gvvCo(GV.cls)) GV.cls = "";
}
if (typeof qtSeed == "function") { const _s = qtSeed; qtSeed = function () { if (gvvLa()) { gvvPrune(); return } return _s() } }
if (typeof qtLoad == "function") { const _q = qtLoad; qtLoad = async function () { const r = await _q(); gvvPrune(); return r } }
if (typeof gvDraw == "function") {
  const _d = gvDraw, _l = gvLoad, _o = gvLogout;
  gvLoad = async function () { await gvvRole(); gvvPrune(); return _l() };
  gvLogout = function () { GV.role = ""; GV.ten = ""; GV.lops = []; _o() };
  gvDraw = function () {
    const g = gvvLa() && GV.data;
    if (g) { gvvPrune(); if (!GVV_TAB.includes(GV.tab)) GV.tab = "lop" }
    _d();
    const s = $("gv"); if (!s) return;
    if (!GV.data) {
      const p = s.querySelector(".gvlog p");
      if (p) p.innerHTML = `Dành cho cô Thảo và giáo viên cùng dạy. Nhập mật khẩu của mình.`;
      return
    }
    if (!g) return;
    const tb = s.querySelector(".gvtabs");
    if (tb) [...tb.children].forEach(b => { if (!GVV_NUT.some(t => b.textContent.indexOf(t) >= 0)) b.remove() });
    s.querySelectorAll(".qtnew").forEach(x => x.remove());/* lớp mới do cô Thảo tạo và ghi vào trang tính Giáo viên */
    const bar = s.querySelector(".gvbar small");
    if (bar && !s.querySelector(".gvvtag")) bar.insertAdjacentHTML("beforebegin", `<span class="pill gvvtag" title="${gvE(GV.lops.join(", "))}">👩‍🏫 ${gvE(GV.ten || "Giáo viên")}</span>`);
  };
}
/* mở thẳng #theodoi bằng mật khẩu đã ghi nhớ: dữ liệu tải trước khi file này nạp, nên hỏi vai trò lại một lần (19/12/2026) */
if (GV.pass) gvvRole().then(() => { if (gvvLa()) { gvvPrune(); gvDraw() } });
