/* ===== Ảnh bìa từng bài cho HSK3 (22/12/2026), giống HSK4: ảnh img/bai3/bNN.webp (Unsplash, 560×350) + tên Hán 1 dòng + tên tiếng Việt.
   Dùng lại h4Covers (js/hsk4.js) và css/hsk4.css. Nạp SAU js/nhanvat.js, js/ontap.js (các file này chèn thêm ô vào danh sách bài). ===== */
const H3CV=1;/* tăng khi đổi ảnh bìa */
const _bbLessons=lessons;lessons=function(mode){const h=_bbLessons(mode);return mode=="ol"&&olLv==3?h4Covers(h,3,H3CV):h};
