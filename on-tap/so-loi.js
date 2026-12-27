/* Sổ lỗi sai dùng chung cho các trang Ôn tập ngữ pháp (HSK1, HSK2, HSK3, HSK4).
   Lưu trên máy học sinh (localStorage, khóa 'ct-so-loi'). Mỗi mục:
   {id, cap:'HSK1'|'HSK2'|'HSK3'|'HSK4', bai, baiTen, np, loai:'dich'|'sx', de, dapan, py, c, ok, an, traLoi, solan, ngay, link}
   - de: câu tiếng Việt (dịch) hoặc mảng từ (sắp xếp, lưu trong c)
   - an: true = không cho học sinh xem đáp án (HSK3, HSK4 đáp án dành cho giáo viên)
   Trang bài tập gọi: SoLoi.add(item) · SoLoi.remove(id) · SoLoi.has(id) · SoLoi.btn(id) · SoLoi.same(a,b) · SoLoi.fab(href) */
(function(){
const K='ct-so-loi',KB='ct-so-loi-bo',KN='ct-nop-dich';let gv=false;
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
 /* 10/12/2026: bỏ nút nổi 📒 ở trang ngữ pháp — Sổ lỗi sai chỉ mở từ mục Học tiếng Trung trên trang chủ */
 fab(){},
 /* 27/12/2026: đáp án HSK1, HSK2 chỉ mở khi học sinh đã làm đủ và nộp bài, hoặc cô nhập mật khẩu.
    Lưu ở 'ct-nop-dich': {'HSK1-2':{lan, ngay, mo}}. Repo công khai: chỉ lưu mã băm, không ghi mật khẩu. */
 nop(k){return rd(KN)[k]||null},
 daNop(k){const r=rd(KN)[k];return !!(r&&r.mo)},
 ghiNop(k){const a=rd(KN),r=a[k]||{lan:0};a[k]={lan:r.lan+1,ngay:Date.now(),mo:true};wr(KN,a);return a[k]},
 lamLai(k){const a=rd(KN);if(a[k]){a[k].mo=false;wr(KN,a)}},
 dongNop(k){const r=rd(KN)[k];if(!r||!r.mo)return '';const d=new Date(r.ngay),p=x=>String(x).padStart(2,'0');
  return 'Nộp lần '+r.lan+' · '+p(d.getHours())+':'+p(d.getMinutes())+' '+p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()},
 laGV(){try{return sessionStorage.getItem('ct-gv-dapan')==='1'}catch(e){return gv}},
 datGV(v){gv=v;try{v?sessionStorage.setItem('ct-gv-dapan','1'):sessionStorage.removeItem('ct-gv-dapan')}catch(e){}},
 async thuMK(mk){const hex=s=>new Uint8Array(s.match(/../g).map(x=>parseInt(x,16)));
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(mk),'PBKDF2',false,['deriveBits']);
  const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:hex('c140e72365c0207a1341b627d1513ddc'),iterations:600000},k,256);
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')==='f18e2acb3f82b5088df6cf090616aff01399c452549140b2c35b59724af87c0b'},
 xemDuoc(k){return S.laGV()||S.daNop(k)},
 /* câu trong sổ lỗi: HSK1, HSK2 chưa nộp bài thì chưa cho xem đáp án */
 khoa(it){return !!it.an||((it.cap==='HSK1'||it.cap==='HSK2')&&!S.xemDuoc(it.cap+'-'+it.bai))},
 oGV(){return S.laGV()?'<div class="sl-gv">Cô đang mở đáp án trên máy này. <button type="button" data-gv="dong">Khóa lại</button></div>'
  :'<details class="sl-gv"><summary>Dành cho giáo viên</summary><form data-gv="form"><input type="password" autocomplete="off" placeholder="Mật khẩu giáo viên" aria-label="Mật khẩu giáo viên"><button>Mở đáp án</button></form><p role="status"></p></details>'},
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
.sl-gv{margin:18px 0 0;font-size:14px;color:var(--mute,#76656a)}.sl-gv summary{cursor:pointer;padding:8px 0}
.sl-gv form{display:flex;flex-wrap:wrap;gap:8px}.sl-gv input{font:inherit;font-size:16px;min-height:42px;padding:0 12px;border-radius:10px;border:1px solid var(--line,#e6d8c8);background:transparent;color:inherit}
.sl-gv button{font:inherit;font-weight:600;min-height:42px;padding:0 14px;border-radius:10px;border:1px solid var(--line,#e6d8c8);background:transparent;color:var(--plum,#7a1f3d);cursor:pointer}
.sl-gv p{margin:6px 0 0;color:light-dark(#9a3412,#f4a988)}
@media print{.sl-gv,#sl-fab,.sl-mk,.sl-note{display:none!important}}`;
document.head.appendChild(css);
/* bấm nút đánh dấu: trang tự cung cấp dữ liệu câu qua window.SoLoiData(id) */
document.addEventListener('click',e=>{const b=e.target.closest('.sl-mk');if(!b)return;const id=b.dataset.sl;
 if(S.has(id)){S.remove(id);S.note(b.closest('[data-slbox]'),'')}
 else{const it=window.SoLoiData&&window.SoLoiData(id);if(it){S.add(it,false);S.note(b.closest('[data-slbox]'),'')}}});
/* ô mật khẩu giáo viên: xong thì gọi window.SoLoiVe() để trang vẽ lại */
document.addEventListener('submit',async e=>{const f=e.target;if(!f.dataset||f.dataset.gv!=='form')return;e.preventDefault();
 const p=f.parentNode.querySelector('p'),b=f.querySelector('button');p.textContent='';b.disabled=true;let ok=false;
 try{ok=await S.thuMK(f.querySelector('input').value.trim())}catch(_){}
 b.disabled=false;if(ok){S.datGV(true);window.SoLoiVe&&window.SoLoiVe()}else p.textContent='Mật khẩu chưa đúng.'});
document.addEventListener('click',e=>{if(e.target.closest('[data-gv="dong"]')){S.datGV(false);window.SoLoiVe&&window.SoLoiVe()}});
addEventListener('storage',e=>{if(e.key===K)S.refresh()});
window.SoLoi=S;
})();
