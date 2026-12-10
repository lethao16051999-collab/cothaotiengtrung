/* Trang Giới thiệu + Khóa học kiểu Kindazai (10/12/2026). Nạp sau core.js (dùng COURSES), trước router.js. */
(function(){
const IMG=["img/bia-hsk1.webp","img/bia-hsk2.webp","img/bia-hsk3.webp"],
 TAG=[["Sơ cấp 1","#2f8a5b"],["Sơ cấp 2","#b8860b"],["Trung cấp 1","#b3364f"]];
const el=document.getElementById("cl");
if(el&&typeof COURSES!="undefined")el.innerHTML=COURSES.map((c,k)=>{const t=TAG[k]||TAG[0];return `<article class="gt-cc">
<div class="gt-cimg"><img alt="Giáo trình ${c.n}" src="${IMG[k]||IMG[0]}" loading="lazy"><span class="gt-lv" style="background:${t[1]}">${t[0]}</span></div>
<div class="gt-cb"><span class="gt-meta">🗓 ${c.s}</span><h3>${c.n}</h3><p class="gt-ct">${c.t}</p>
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
