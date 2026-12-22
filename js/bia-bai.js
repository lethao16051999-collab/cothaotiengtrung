/* ===== Ảnh bìa từng bài cho HSK1, HSK3 (22/12/2026), giống HSK4: ảnh img/bai<cấp>/bNN.webp (Unsplash, 560×350) + tên Hán 1 dòng + tên tiếng Việt.
   Dùng lại h4Covers (js/hsk4.js) và css/hsk4.css. Nạp SAU js/nhanvat.js, js/ontap.js (các file này chèn thêm ô vào danh sách bài). ===== */
const BIA={1:1,3:1};/* cấp có ảnh bìa: số phiên bản, tăng khi đổi ảnh */
const _bbLessons=lessons;lessons=function(mode){const h=_bbLessons(mode);return mode=="ol"&&BIA[olLv]?h4Covers(h,olLv,BIA[olLv]):h};
