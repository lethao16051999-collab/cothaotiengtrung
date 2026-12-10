/* Trang Giới thiệu + Khóa học kiểu Kindazai (10/12/2026). Nạp sau core.js (dùng COURSES), trước router.js. */
(function(){
const IMG=["img/bia-hsk1.webp","img/bia-hsk2.webp","img/bia-hsk3.webp","img/bia-hsk4.webp",""],
 TAG=[["Sơ cấp 1","#2f8a5b"],["Sơ cấp 2","#b8860b"],["Trung cấp 1","#b3364f"],["Trung cấp","#7a1f45"],["Nâng cao","#3c5f8f"]];
/* HSK 4 – HSK 5: chỉ ghi nội dung học, không ghi số buổi và sĩ số (cô Thảo dặn 10/12/2026) */
const THEM=[
{n:"HSK 4 + HSKK",t:"Giáo trình New HSK 3.0 (HSK 4 quyển thượng và hạ), học song song phần nói HSKK Trung cấp.",
 o:["Giao tiếp tự tin các chủ đề công việc, xã hội, cuộc sống","Đọc hiểu đoạn văn dài, viết đoạn văn ngắn có liên kết","Luyện đề HSK 4 kết hợp luyện thi nói HSKK Trung cấp"],
 i:["Mở rộng từ vựng và các cấu trúc câu phức thường dùng","Luyện nói: thuật lại, trả lời câu hỏi, trình bày quan điểm theo dạng đề HSKK","Luyện đề nghe – đọc – viết theo cấu trúc đề thi","Phù hợp: học viên đã xong HSK 3, cần chứng chỉ để du học hoặc đi làm"]},
{n:"HSK 5",t:"Lộ trình nâng cao: củng cố vốn từ, luyện đọc nhanh, luyện viết và luyện đề sát đề thi thật.",
 o:["Đọc hiểu bài viết dài, nghe hiểu nội dung chuyên sâu hơn","Viết đoạn văn, bài văn ngắn trình bày quan điểm","Luyện đề HSK 5 với chiến lược làm bài cho từng phần"],
 i:["Mở rộng vốn từ theo chủ đề, thành ngữ, phân biệt từ gần nghĩa","Kỹ năng đọc lướt, tìm ý chính trong văn bản dài","Luyện viết theo dạng đề thi, cô chữa bài chi tiết","Phù hợp: học viên đã có HSK 4, cần HSK 5 để du học, xin học bổng hoặc cho công việc"]}];
const el=document.getElementById("cl");
if(el&&typeof COURSES!="undefined")el.innerHTML=COURSES.concat(THEM).map((c,k)=>{const t=TAG[k]||TAG[0];return `<article class="gt-cc">
<div class="gt-cimg">${IMG[k]?`<img alt="Giáo trình ${c.n}" src="${IMG[k]}" loading="lazy">`:`<span class="gt-cz zh">五</span>`}<span class="gt-lv" style="background:${t[1]}">${t[0]}</span></div>
<div class="gt-cb">${c.s?`<span class="gt-meta">🗓 ${c.s}</span>`:""}<h3>${c.n}</h3><p class="gt-ct">${c.t}</p>
<ul>${c.o.map(x=>`<li>${x}</li>`).join("")}</ul>
<details><summary>Xem chi tiết</summary><ul>${c.i.map(x=>`<li>${x}</li>`).join("")}</ul><p>💰 Học phí và lịch học: nhắn trực tiếp để được tư vấn.</p></details>
<a class="gt-btn" href="https://zalo.me/0366534081">Đăng ký tư vấn</a></div></article>`}).join("");
/* số chạy khi cuộn tới dải thống kê */
const ns=[...document.querySelectorAll(".gt-band [data-n]")];
function run(e){const n=+e.dataset.n,s=n>1000?n-25:0,t0=performance.now();
 (function f(t){const p=Math.min(1,(t-t0)/1100);e.textContent=Math.round(s+(n-s)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){run(x.target);io.unobserve(x.target)}}),{threshold:.6});ns.forEach(e=>io.observe(e))}
})();
/* bấm ảnh lớp / kết quả / tin nhắn → xem to */
document.addEventListener("click",e=>{const f=e.target.closest(".gt-gal figure,.gt-kq figure,.gt-tn figure,.gt-cph");if(!f)return;
 const lb=document.getElementById("gt-lb"),im=f.querySelector("img");if(!lb||!im)return;lb.querySelector("img").src=im.src;lb.querySelector("img").alt=im.alt;lb.hidden=false});
document.addEventListener("keydown",e=>{if(e.key=="Escape"){const lb=document.getElementById("gt-lb");if(lb)lb.hidden=true}});
