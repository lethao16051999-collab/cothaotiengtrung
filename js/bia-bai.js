/* ===== Ảnh bìa từng bài cho HSK1, HSK2, HSK3 (22/12/2026), giống HSK4: ảnh img/bai<cấp>/bNN.webp (Unsplash, 560×350) + tên Hán 1 dòng + tên tiếng Việt.
   Dùng lại h4Covers (js/hsk4.js) và css/hsk4.css. Nạp SAU js/nhanvat.js, js/ontap.js (các file này chèn thêm ô vào danh sách bài). ===== */
const BIA={1:1,2:1,3:1};/* cấp có ảnh bìa: số phiên bản, tăng khi đổi ảnh */
const _bbLessons=lessons;lessons=function(mode){const h=_bbLessons(mode);if(mode!="ol"||!BIA[olLv])return h;const c=h4Covers(h,olLv,BIA[olLv]);
 /* HSK1, HSK2: 3 bài một hàng (h2ls), khớp các thanh "Bài test Bài 1–3, 4–6…" */
 return olLv<=2?c.replace('class="lessons h4ls"','class="lessons h4ls h2ls"'):c};
