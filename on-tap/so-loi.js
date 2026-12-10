/* Sổ lỗi sai đã bỏ (10/12/2026, cô Thảo yêu cầu xóa hẳn). File này giữ lại các hàm rỗng để
   trang ngữ pháp HSK1–4 vẫn chạy; SoLoi.same vẫn dùng để báo "✓ Giống đáp án". Xóa luôn dữ liệu cũ trên máy học sinh. */
(function(){
try{localStorage.removeItem('ct-so-loi');localStorage.removeItem('ct-so-loi-bo')}catch(e){}
const norm=s=>String(s||'').replace(/[\s，。？！、：；,.?!:;“”"'‘’…—\-（）()《》·~～]/g,'').trim();
window.SoLoi={all(){return{}},count(){return 0},has(){return false},same(a,b){return norm(a)!==''&&norm(a)===norm(b)},norm,
 add(){return false},remove(){},update(){},btn(){return''},note(){},fab(){}};
})();
