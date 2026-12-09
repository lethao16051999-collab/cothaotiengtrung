/* Dựng trang mục lục dạng TAB NGANG từ window.TRANG.
   Cách dùng: xem tools/mau-trang-tab.html. Không cần sửa file này khi làm trang mới.

   window.TRANG = {
     ve: {href:"../", chu:"Trang cô Thảo tiếng Trung"},   // nút quay lại
     dau: {zh:"六级", nho:"HSK 6 · 3.0"},                  // con dấu bên trái tiêu đề
     ten: "Ôn thi HSK6 3.0",
     nen: "/cothaotiengtrung/img/nen-co-ba-la.jpg",           // ảnh nền (không bắt buộc, bỏ dòng này = nền kem)
     mo_ta: "Một câu giới thiệu trang.",
     ghi_chu: "Dòng nhỏ cuối trang (không bắt buộc).",
     muc: [                                                 // mỗi mục = một tab
       {ten:"Ôn luyện", mo_ta:"Câu giới thiệu mục.", the:[
         {code:"1.1", ma:"词汇", t:"Tên thẻ", d:"Mô tả ngắn", href:"trang.html", tag:"Mới"}
         // href để trống "" = thẻ "Sắp ra mắt"
       ]}
     ]
   };
*/
(function(){
  const T=window.TRANG; if(!T) return;
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const slug=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/gi,"d").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const muc=T.muc||[];
  const ids=muc.map((m,i)=>m.id||slug(m.ten)||("muc-"+i));

  const card=x=>{
    const ok=!!x.href;
    const inner=`<span class="tt-code">${esc(x.code)}${x.ma?`<small class="zh">${esc(x.ma)}</small>`:""}</span>
      <b>${esc(x.t)}${x.tag?`<span class="tt-tag">${esc(x.tag)}</span>`:""}</b>
      <p>${esc(x.d)}</p>
      <span class="tt-go">${ok?"Mở →":"Sắp ra mắt"}</span>`;
    return ok?`<a class="tt-card" href="${esc(x.href)}">${inner}</a>`:`<div class="tt-card soon" aria-disabled="true">${inner}</div>`;
  };

  const ve=T.ve||{href:"../",chu:"Trang cô Thảo tiếng Trung"};
  if(T.nen){document.body.classList.add("tt-co-nen");document.body.style.setProperty("--tt-nen",`url("${String(T.nen).replace(/"/g,"%22")}")`);}
  const host=document.getElementById("trang")||document.body.appendChild(document.createElement("main"));
  host.className="tt-wrap";
  host.innerHTML=`
    <a class="tt-back" href="${esc(ve.href)}">← ${esc(ve.chu)}</a>
    <div class="tt-head">
      ${T.dau?`<div class="tt-seal"><span class="zh">${esc(T.dau.zh)}</span><small>${esc(T.dau.nho)}</small></div>`:""}
      <div><h1>${esc(T.ten)}</h1>${T.mo_ta?`<p>${esc(T.mo_ta)}</p>`:""}</div>
    </div>
    <div class="tt-tabs" role="tablist" aria-label="Các mục">
      ${muc.map((m,i)=>`<button class="tt-tab" role="tab" id="tab-${ids[i]}" aria-controls="p-${ids[i]}" aria-selected="false" tabindex="-1"><span class="n">${(m.the||[]).length}</span>${esc(m.ten)}</button>`).join("")}
    </div>
    ${muc.map((m,i)=>`<section class="tt-panel" role="tabpanel" id="p-${ids[i]}" aria-labelledby="tab-${ids[i]}" hidden>
      ${m.mo_ta?`<p>${esc(m.mo_ta)}</p>`:""}
      <div class="tt-grid">${(m.the||[]).map(card).join("")}</div>
    </section>`).join("")}
    <p class="tt-goi">Chọn một mục ở trên để mở.</p>
    ${T.ghi_chu?`<p class="tt-note">${esc(T.ghi_chu)}</p>`:""}`;
  if(T.ten&&!document.title) document.title=T.ten+" – Cô Thảo tiếng Trung";

  const tabs=[...host.querySelectorAll(".tt-tab")], panels=[...host.querySelectorAll(".tt-panel")];
  const goi=host.querySelector(".tt-goi");
  // i = -1: chưa mở mục nào, chỉ hiện thanh tab. Bấm lại tab đang mở = đóng.
  function chon(i,luu){
    tabs.forEach((t,k)=>{t.setAttribute("aria-selected",k===i);t.tabIndex=(k===i||(i<0&&k===0))?0:-1});
    panels.forEach((p,k)=>p.hidden=k!==i);
    if(goi) goi.hidden=i>=0;
    if(i>=0) tabs[i].scrollIntoView({block:"nearest",inline:"nearest"});
    if(luu) history.replaceState(null,"",i>=0?"#"+ids[i]:location.pathname+location.search);
  }
  let dang=-1;
  tabs.forEach((t,i)=>{
    t.onclick=()=>{dang=dang===i?-1:i;chon(dang,true)};
    t.onkeydown=e=>{
      const d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0; if(!d) return;
      e.preventDefault(); const j=(i+d+tabs.length)%tabs.length; tabs[j].focus();
    };
  });
  // Vào trang: chưa mở mục nào. Chỉ mở sẵn khi link có #tên-mục (vd. …/on-thi-hsk6/#luyen-de)
  dang=ids.indexOf(decodeURIComponent(location.hash.slice(1)));
  chon(dang,false);
})();
