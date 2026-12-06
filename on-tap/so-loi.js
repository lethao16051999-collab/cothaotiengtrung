/* Sổ lỗi sai dùng chung cho các trang Ôn tập ngữ pháp (HSK1, HSK2, HSK3, HSK4).
   Lưu trên máy học sinh (localStorage, khóa 'ct-so-loi'). Mỗi mục:
   {id, cap:'HSK1'|'HSK2'|'HSK3'|'HSK4', bai, baiTen, np, loai:'dich'|'sx', de, dapan, py, c, ok, an, traLoi, solan, ngay, link}
   - de: câu tiếng Việt (dịch) hoặc mảng từ (sắp xếp, lưu trong c)
   - an: true = không cho học sinh xem đáp án (HSK3, HSK4 đáp án dành cho giáo viên)
   Trang bài tập gọi: SoLoi.add(item) · SoLoi.remove(id) · SoLoi.has(id) · SoLoi.btn(id) · SoLoi.same(a,b) · SoLoi.fab(href) */
(function(){
const K='ct-so-loi',KB='ct-so-loi-bo';
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const norm=s=>String(s||'').replace(/[\s，。？！、：；,.?!:;“”"'‘’…—\-（）()《》·~～]/g,'').trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={
 all(){return rd(K)},
 count(){return Object.keys(rd(K)).length},
 has(id){return !!rd(K)[id]},
 same(a,b){return norm(a)!==''&&norm(a)===norm(b)},
 norm,
 /* add: auto=true khi máy tự đưa vào (bỏ qua nếu học sinh đã bấm bỏ ra với đúng câu trả lời này) */
 add(it,auto){
  const all=rd(K),bo=rd(KB),old=all[it.id],tl=it.traLoi||'';
  if(auto&&bo[it.id]!==undefined&&norm(bo[it.id])===norm(tl))return false;
  const doi=!old||norm(old.traLoi)!==norm(tl);
  all[it.id]=Object.assign({},old||{},it,{solan:!old?1:(old.solan||1)+(doi?1:0),ngay:Date.now()});
  wr(K,all);if(bo[it.id]!==undefined){delete bo[it.id];wr(KB,bo)}S.refresh();return true;
 },
 remove(id,traLoi){const all=rd(K);const it=all[id];delete all[id];wr(K,all);
  if(it){const bo=rd(KB);bo[id]=traLoi!==undefined?traLoi:(it.traLoi||'');wr(KB,bo)}S.refresh()},
 update(id,patch){const all=rd(K);if(all[id]){Object.assign(all[id],patch);wr(K,all)}},
 btn(id){const on=S.has(id);return `<button type="button" class="sl-mk${on?' on':''}" data-sl="${esc(id)}" aria-pressed="${on}">${on?'🔖 Đã có trong sổ lỗi · bỏ ra':'🔖 Đánh dấu vào sổ lỗi'}</button>`},
 refresh(){
  document.querySelectorAll('.sl-mk').forEach(b=>{const on=S.has(b.dataset.sl);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'🔖 Đã có trong sổ lỗi · bỏ ra':'🔖 Đánh dấu vào sổ lỗi'});
  const f=document.getElementById('sl-fab');if(f){const n=S.count();f.querySelector('b').textContent=n;f.classList.toggle('has',n>0)}
 },
 fab(href){if(document.getElementById('sl-fab'))return;const a=document.createElement('a');a.id='sl-fab';a.href=href||'so-loi-sai.html';a.innerHTML='📒 Sổ lỗi sai <b>0</b>';document.body.appendChild(a);S.refresh()},
 /* thông báo nhỏ dưới câu hỏi */
 note(el,txt){if(!el)return;let n=el.querySelector('.sl-note');if(!n){n=document.createElement('div');n.className='sl-note';el.appendChild(n)}n.textContent=txt;n.hidden=!txt}
};
const css=document.createElement('style');
css.textContent=`.sl-mk{font:inherit;font-size:13px;font-weight:600;border:1px dashed var(--line,#e6d8c8);background:transparent;color:var(--mute,#76656a);border-radius:999px;padding:4px 12px;min-height:34px;cursor:pointer;margin-top:6px}
.sl-mk:hover{border-color:var(--plum,#7a1f3d);color:var(--plum,#7a1f3d)}
.sl-mk.on{border-style:solid;border-color:#c2410c;background:light-dark(#fff1e8,#3a1d10);color:light-dark(#9a3412,#f4a988)}
.sl-note{font-size:14px;color:light-dark(#9a3412,#f4a988);margin-top:4px}
.sl-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#sl-fab{position:fixed;left:14px;bottom:84px;z-index:20;display:flex;gap:8px;align-items:center;background:#7a1f3d;color:#fff;text-decoration:none;font:600 15px "Be Vietnam Pro",system-ui,sans-serif;border-radius:999px;padding:10px 16px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
#sl-fab b{background:#fff;color:#7a1f3d;border-radius:999px;min-width:24px;height:24px;display:grid;place-items:center;font-size:13px;padding:0 6px}
#sl-fab.has b{background:#f2c14e;color:#2a1a1f}
@media(max-width:600px){#sl-fab{padding:8px 12px;font-size:14px;bottom:76px}}
#sl-fab:focus-visible{outline:3px solid #b8862a;outline-offset:2px}
@media print{#sl-fab,.sl-mk,.sl-note{display:none!important}}`;
document.head.appendChild(css);
/* bấm nút đánh dấu: trang tự cung cấp dữ liệu câu qua window.SoLoiData(id) */
document.addEventListener('click',e=>{const b=e.target.closest('.sl-mk');if(!b)return;const id=b.dataset.sl;
 if(S.has(id)){S.remove(id);S.note(b.closest('[data-slbox]'),'')}
 else{const it=window.SoLoiData&&window.SoLoiData(id);if(it){S.add(it,false);S.note(b.closest('[data-slbox]'),'')}}});
addEventListener('storage',e=>{if(e.key===K)S.refresh()});
window.SoLoi=S;
})();
