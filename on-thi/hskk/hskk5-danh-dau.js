/* ===== Đánh dấu Đã đọc / Đã làm + ghi chú riêng cho từng đề · 29/12/2026 =====
   Gắn vào thẻ đề (Kho đề, Bài mẫu) và trang chi tiết đề. Nạp SAU phần script chính của hskk5-tra-loi-cau-hoi.html.
   Lưu: localStorage ct_gd_hskk5 = {s:{<câu hỏi chữ Hán>:{r:đã đọc, d:đã làm, n:ghi chú, t:ms}}, dirty:{}}.
   Máy đã đăng nhập ⚙ Quản trị (ct_gv_pass) thì đồng bộ thêm qua Google Sheets (qtget / qtset, loại "gd", khóa "hskk5|<câu hỏi>").
   Khóa là câu hỏi chữ Hán: sửa chữ trong câu hỏi thì giữ câu cũ trong q.qs, nếu không ghi chú cũ sẽ rời khỏi đề. */
{
const KHO='ct_gd_hskk5',LOAI='gd',TT='hskk5|';
const el=id=>document.getElementById(id);
const doc=()=>{try{const o=JSON.parse(localStorage.getItem(KHO)||'{}');return{s:o.s||{},dirty:o.dirty||{}}}catch(e){return{s:{},dirty:{}}}};
let G=doc(),loc='all',tinh='',hen=null,ban=false;
const ghi=()=>{try{localStorage.setItem(KHO,JSON.stringify(G));return true}catch(e){return false}};
const khoa=q=>(q.qs.find(v=>G.s[v[0]])||q.qs[0])[0];
const cua=q=>G.s[khoa(q)]||{};
const coNote=o=>!!(o.n&&o.n.trim());

/* ---------- giao diện ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.dd{margin-top:10px;border-top:1px dashed var(--line);padding-top:9px;cursor:default}
.dd-r{display:flex;gap:6px;flex-wrap:wrap}
.dd button,.dd-loc button{border:1px solid #d8c6b4;background:#fff;color:var(--mute);border-radius:99px;padding:6px 12px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.dd button.on[data-dd=r]{background:var(--blue);border-color:var(--blue);color:#fff}
.dd button.on[data-dd=d]{background:var(--plum);border-color:var(--plum);color:#fff}
.dd button.on[data-dd=n]{background:var(--gold-l);border-color:var(--gold);color:#6b5200}
.dd textarea{display:block;width:100%;margin-top:8px;min-height:84px;border:1px solid var(--gold);border-radius:10px;background:#fffdf5;color:var(--ink);padding:9px 11px;font:inherit;font-size:16px;line-height:1.5;resize:vertical}
.dd-xem{margin-top:8px;background:var(--gold-l);border-left:3px solid var(--gold);border-radius:0 8px 8px 0;padding:7px 10px;font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere;cursor:text}
.dd [hidden]{display:none}
.q.dd-r1{background:#f3f8fe}.q.dd-d1{background:#fcf1f5}
.q.dd-an,.topic.dd-an{display:none}
.dd-loc{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:14px}
.dd-loc button.on{background:var(--ink);border-color:var(--ink);color:#fff}
.dd-loc .dd-chep{margin-left:auto;border-color:var(--plum);color:var(--plum)}
.dd-tt{flex-basis:100%;font-size:13px;color:var(--mute)}
#ddCT .dd{border:0;padding:0;margin-top:16px}
</style>`);
const khung=i=>`<div class="dd" data-qi="${i}"><div class="dd-r"><button type="button" data-dd="r"></button><button type="button" data-dd="d"></button><button type="button" data-dd="n"></button></div><div class="dd-xem" hidden></div><textarea hidden maxlength="4000" aria-label="Ghi chú riêng cho đề này" placeholder="Ý kiến của mình về đề này, chỗ muốn sửa… (tự lưu)"></textarea></div>`;

function ve(d){const o=cua(BANK[d.dataset.qi]),b=k=>d.querySelector(`[data-dd=${k}]`),ta=d.querySelector('textarea'),x=d.querySelector('.dd-xem'),mo=!ta.hidden;
  [['r','Đã đọc','👁'],['d','Đã làm','✍']].forEach(([k,t,i])=>{b(k).classList.toggle('on',!!o[k]);b(k).setAttribute('aria-pressed',!!o[k]);b(k).textContent=(o[k]?'✓ ':i+' ')+t});
  b('n').classList.toggle('on',coNote(o)||mo);b('n').textContent=mo?'📝 Xong':coNote(o)?'📝 Sửa ghi chú':'📝 Ghi chú';
  if(document.activeElement!==ta)ta.value=o.n||'';
  x.textContent=o.n||'';x.hidden=mo||!coNote(o);
  const q=d.closest('.q');if(q){q.classList.toggle('dd-r1',!!o.r&&!o.d);q.classList.toggle('dd-d1',!!o.d)}}
const veHet=()=>{document.querySelectorAll('.dd').forEach(ve);veLoc()};

/* gắn thanh đánh dấu vào các thẻ (thẻ có data-qi = số thứ tự trong BANK) */
function gan(hop){hop.querySelectorAll('.q[data-qi]').forEach(c=>{if(!c.querySelector('.dd'))c.insertAdjacentHTML('beforeend',khung(c.dataset.qi))});hop.querySelectorAll('.dd').forEach(ve)}

/* ---------- lọc + đếm ---------- */
const LOC={all:['Tất cả',()=>true],cd:['Chưa đọc',o=>!o.r&&!o.d],r:['👁 Đã đọc',o=>!!o.r],d:['✍ Đã làm',o=>!!o.d],n:['📝 Có ghi chú',coNote]};
function hopLoc(v){const d=document.createElement('div');d.className='dd-loc';v.before(d)}
function veLoc(){const T=BANK.map(cua),c=k=>T.filter(LOC[k][1]).length;
  document.querySelectorAll('.dd-loc').forEach(d=>{d.innerHTML=Object.keys(LOC).map(k=>`<button type="button" data-loc="${k}" class="${loc===k?'on':''}">${LOC[k][0]} (${c(k)})</button>`).join('')+`<button type="button" class="dd-chep" ${c('n')?'':'hidden'}>📋 Sao chép mọi ghi chú</button><div class="dd-tt">Số đếm trên toàn bộ ${BANK.length} đề. <span class="dd-st"></span></div>`});veTT()}
function apLoc(){const f=LOC[loc][1];
  document.querySelectorAll('.q[data-qi]').forEach(c=>c.classList.toggle('dd-an',!f(cua(BANK[c.dataset.qi]))));
  document.querySelectorAll('#bank .topic').forEach(t=>t.classList.toggle('dd-an',!t.querySelector('.q:not(.dd-an)')));
  ['bank','doneList'].forEach(id=>{const h=el(id);let m=h.nextElementSibling;if(!m||!m.classList.contains('dd-trong')){m=document.createElement('p');m.className='muted dd-trong';m.textContent='Chưa có đề nào trong mục lọc này.';h.after(m)}
    m.hidden=!!h.querySelector('.q:not(.dd-an)')})}

/* ---------- thao tác ---------- */
function luu(q,sua){const k=khoa(q);G=doc();G.s[k]=Object.assign({},G.s[k],sua,{t:Date.now()});G.dirty[k]=1;
  tinh=ghi()?'':'⚠ Trình duyệt không cho lưu (có thể đang ở chế độ ẩn danh).';henGui()}
document.addEventListener('click',e=>{const d=e.target.closest('.dd');
  if(d){e.stopPropagation();const q=BANK[d.dataset.qi],b=e.target.closest('[data-dd]'),ta=d.querySelector('textarea');
    if(b&&b.dataset.dd!=='n')luu(q,{[b.dataset.dd]:cua(q)[b.dataset.dd]?0:1});
    else if(b||e.target.closest('.dd-xem')){ta.hidden=!ta.hidden;if(!ta.hidden){ve(d);ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}}
    else return;
    veHet();return}
  const l=e.target.closest('.dd-loc button');if(!l)return;
  if(l.dataset.loc){loc=l.dataset.loc;veLoc();apLoc()}else chep(l)},true);
document.addEventListener('input',e=>{const d=e.target.closest('.dd');if(!d)return;luu(BANK[d.dataset.qi],{n:e.target.value});veHet()});

/* gói mọi ghi chú thành chữ để gửi cho Claude sửa bài */
function vanBan(){const L=BANK.filter(q=>coNote(cua(q)));
  return `GHI CHÚ HSKK5 – Phần 3 回答问题 (${L.length} đề)\n\n`+L.map((q,i)=>{const o=cua(q);return `${i+1}. ${q.qs[0][0]}\n   ${q.qs[0][1]} · ${topmap[q.topic].name} · ${q.done?'bài mẫu #de-'+q.done:'chưa có bài mẫu'}${o.d?' · đã làm':o.r?' · đã đọc':''}\n   Ghi chú: ${o.n.trim().replace(/\n/g,'\n   ')}`}).join('\n\n')}
async function chep(b){const s=vanBan();let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch(e){const t=document.createElement('textarea');t.value=s;document.body.appendChild(t);t.select();try{ok=document.execCommand('copy')}catch(x){}t.remove()}
  b.textContent=ok?'✓ Đã chép, dán gửi Claude':'Không chép được';setTimeout(veLoc,2500)}

/* ---------- đồng bộ (chỉ máy đã đăng nhập Quản trị) ---------- */
const API=(()=>{try{return localStorage.getItem('ct_trk_url')}catch(e){}})()||'https://script.google.com/macros/s/AKfycbzwJj7bMam8_gZHPltogTqSvxVrxI6ikvzkj6gZLm1bnk2jmrRr57Dg6IStI23Og5HZOw/exec';
const mk=()=>{try{return localStorage.getItem('ct_gv_pass')||sessionStorage.getItem('ct_gv_pass')||''}catch(e){return ''}};
const goi=(o,them)=>fetch(API,Object.assign({method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({pass:mk()},o)),redirect:'follow'},them));
const mon=ks=>ks.map(k=>({t:LOAI,k:TT+k,v:JSON.stringify(G.s[k]),ts:G.s[k].t}));
function veTT(){const cho=Object.keys(G.dirty).length;
  const s=tinh||(!mk()?'💾 Tự lưu trên máy này.':cho?'☁ Đang chờ đồng bộ…':'☁ Đã đồng bộ, mở máy khác cũng thấy.');
  document.querySelectorAll('.dd-st').forEach(x=>x.textContent=s)}
function henGui(){clearTimeout(hen);if(mk())hen=setTimeout(gui,1500)}
const loi=r=>{tinh=r&&r.err=='pass'?'💾 Đã lưu trên máy này. Mật khẩu Quản trị không còn đúng, cần đăng nhập lại để đồng bộ.':'💾 Đã lưu trên máy này, chưa đồng bộ được. Trang sẽ thử lại ở lần mở sau.';veTT()};
async function gui(){if(ban){henGui();return}const ks=Object.keys(G.dirty).filter(k=>G.s[k]);if(!mk()||!ks.length)return;ban=true;const it=mon(ks);
  try{const r=await(await goi({a:'qtset',items:it})).json();
    if(r&&r.ok){G=doc();ks.forEach((k,i)=>{if(G.s[k]&&G.s[k].t===it[i].ts)delete G.dirty[k]});ghi();tinh='';veTT()}else loi(r)}catch(e){loi()}
  ban=false;if(!tinh&&Object.keys(G.dirty).length)henGui()}
let lan=0;
async function tai(){if(!mk()||ban||Date.now()-lan<60000)return;lan=Date.now();ban=true;
  try{const r=await(await goi({a:'qtget'})).json();
    if(r&&r.ok){G=doc();(r.items||[]).forEach(x=>{if(x.t!==LOAI||!x.k.startsWith(TT))return;const k=x.k.slice(TT.length);let v;try{v=JSON.parse(x.v)}catch(e){return}
        if(!G.s[k]||(G.s[k].t||0)<(v.t||0)){G.s[k]=v;delete G.dirty[k]}});ghi();tinh='';veHet();apLoc()}else loi(r)}catch(e){loi()}
  ban=false;gui()}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){tai();return}
  const ks=Object.keys(G.dirty).filter(k=>G.s[k]);if(mk()&&ks.length)goi({a:'qtset',items:mon(ks)},{mode:'no-cors',keepalive:true}).catch(()=>{})});
addEventListener('storage',e=>{if(e.key===KHO){G=doc();veHet()}});

/* ---------- gắn vào trang ---------- */
const _bank=renderBank;renderBank=function(){_bank();gan(el('bank'));apLoc()};
const _ct=renderDetail;
function veCT(id){let h=el('ddCT');if(!h){h=document.createElement('div');h.id='ddCT';el('dNote').after(h)}
  h.innerHTML=khung(BANK.findIndex(q=>q.done===id));ve(h.firstElementChild)}
renderDetail=function(id){_ct(id);veCT(id)};
hopLoc(el('bank'));hopLoc(el('doneList'));
gan(el('doneList'));renderBank();veLoc();
{const h=location.hash.slice(4);if(location.hash.startsWith('#de-')&&DETAILS[h])veCT(h)}
tai();
}
