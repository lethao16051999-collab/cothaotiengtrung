/* ===== Kiểm tra cụm 3 bài HSK3 (từ 31/12/2026) =====
   Chèn ô "📝 Kiểm tra Bài a–b" sau ô bài cuối mỗi cụm trong danh sách HSK3. Trang thi: kiem-tra/hsk3.html?d=<số cụm>.
   Thêm cụm: thêm dòng vào KTC (d = số cụm, sau = bài cuối) + file kiem-tra/hsk3-c<d>.js và thư mục hsk3-c<d>/. Nạp SAU js/ontap.js. ===== */
const KTC=[{d:1,sau:3,t:"Bài 1–3"}];
(function(){const cu=lessons;lessons=function(mode){let h=cu(mode);if(mode!="ol"||olLv!=3)return h;
 KTC.forEach(k=>{const lan=[4,2].flatMap(m=>{try{return JSON.parse(localStorage.getItem(`ct_kt_hsk3-c${k.d}_${m}`)||"{}").lan||[]}catch(e){return[]}}),b=lan.length?Math.max(...lan):null;
  const o=`<a class="ls go otls" href="kiem-tra/hsk3.html?d=${k.d}" style="text-decoration:none"><b>📝 Kiểm tra ${k.t}</b><span class="lt">Nghe · Từ vựng · Ngữ pháp · Đọc · Viết · Nói</span><small>${b!=null?`<i class="sc ${b>=80?"ok":"no"}">${b}%</i>`:"Vào làm →"}</small></a>`;
  h=h.replace(new RegExp(`(<div class="ls[^"]*"[^>]*openL\\(${k.sau}\\)[^>]*>[\\s\\S]*?</small></div>)`),"$1"+o)});return h}})();
