/* ===== 🎧 Nghe rảnh tay (bài mẫu HSKK5) · 30/12/2026 =====
   Nạp SAU script chính của hskk5-tra-loi-cau-hoi.html. Mở bằng #nghe (danh sách) hoặc #nghe-<mã đề> (phát luôn đề đó).
   Mỗi đề: nghe/<mã>.mp3 (giọng máy) + nghe/<mã>.json = {dur, it:[{k:"q"|"s", p:phần, tk:[[chữ,pinyin,từ nối]], vi, n:[ý hiện ở câu này], a, b (giây)}]}.
   nghe/ds.js: RT_DS = {mã đề: số giây}. Ý chính lấy từ DETAILS[mã].mm.kids. Lưu cài đặt + chỗ đang nghe: ct_rt_hskk5. */
{
const E=s=>document.querySelector(s),KHO='ct_rt_hskk5';
const S=Object.assign({sp:1,rep:1,het:'next',py:1,vi:1,tp:'all',id:'',i:0},(()=>{try{return JSON.parse(localStorage.getItem(KHO)||'{}')}catch(e){return{}}})());
const luu=()=>{try{localStorage.setItem(KHO,JSON.stringify(S))}catch(e){}};
const cuaDe=id=>BANK.find(b=>b.done===id),phut=s=>Math.floor(s/60)+':'+String(Math.round(s)%60).padStart(2,'0');
const DS=()=>ORDER.filter(id=>RT_DS[id]&&(S.tp==='all'||cuaDe(id).topic===S.tp));
const nho={};const lay=id=>nho[id]||(nho[id]=fetch('nghe/'+id+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete nho[id];throw e}));
let J=null,cur=-1,lan=0,hen=0,henMoc=null,khoaMan=null,moTu='';
const au=new Audio();au.preload='auto';

document.head.insertAdjacentHTML('beforeend',`<style>
.rt-bd{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:14px}
.rt-ds{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:10px}
.rt-ds button{display:flex;gap:12px;align-items:center;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;font:inherit;color:var(--ink);cursor:pointer}
.rt-ds button:hover{border-color:var(--plum)}.rt-ds .s{flex:none;width:36px;height:36px;border-radius:50%;background:var(--plum-l);color:var(--plum);display:grid;place-items:center;font-weight:700;font-size:14px}
.rt-ds .z{font-size:15.5px;font-weight:500;line-height:1.4}.rt-ds .v{font-size:12.5px;color:var(--mute)}
.rt{position:fixed;inset:0;z-index:90;display:none;flex-direction:column;background:radial-gradient(120% 60% at 80% 0,#6d2342,#481529 50%,#2c0c19);color:#fff6e6;padding:max(10px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))}
.rt.mo{display:flex}.rt button{font:inherit;color:inherit;cursor:pointer}
.rt-top{display:flex;align-items:center;gap:10px;max-width:1100px;width:100%;margin:0 auto}
.rt-top b{color:#f0cb62;white-space:nowrap}.rt-top span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px;color:#f3dfd0}
.rt-x{border:1px solid rgba(255,240,215,.3);background:none;border-radius:99px;min-width:44px;height:44px;font-size:18px}
.rt-ph{display:flex;gap:5px;max-width:1100px;width:100%;margin:10px auto 0}
.rt-ph i{flex:1;min-width:0;border-radius:8px;border:1px solid rgba(255,240,215,.2);padding:4px 5px;text-align:center;font:600 13px "Noto Sans SC",sans-serif;color:#cdb3a6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rt-ph i.on{background:var(--c);color:#fff;border-color:#f0cb62}.rt-ph i.qua{color:#fff6e6;background:rgba(255,240,215,.12)}
.rt-giua{flex:1;min-height:0;overflow:auto;max-width:1100px;width:100%;margin:0 auto;display:flex;flex-direction:column}
.rt-y{display:flex;flex-direction:column;gap:8px;padding:12px 0}
.rt-y div{background:#fff8ea;color:#2b1a20;border-radius:12px;border-left:7px solid var(--c);padding:6px 14px 7px}
.rt-y div.moi{animation:mmPop .5s}.rt-y .p{display:block;font-size:14px;color:#8b1e3f;font-family:"Noto Sans","Be Vietnam Pro",sans-serif}.rt-y .z{display:block;font:700 21px/1.3 "Noto Sans SC",sans-serif}.rt-y .v{display:block;font-size:14px;color:#5f4a50}
.rt-sub{margin:auto 0;text-align:center;padding:8px 0}
.rt-hz{font-family:"Noto Sans SC",sans-serif;font-weight:500;font-size:clamp(27px,5.4vw,46px);line-height:1.95}
.rt-hz rt{font-family:"Noto Sans","Be Vietnam Pro",sans-serif;font-size:.5em;color:#ffd97a;padding:0 .1em}.rt-hz .cn{color:#ffd97a}.rt-hz span{white-space:nowrap}
.rt.kopy .rt-hz rt,.rt.kopy .rt-y .p{display:none}.rt.kopy .rt-hz{line-height:1.5}.rt.kovi .rt-vi,.rt.kovi .rt-y .v{display:none}
.rt-vi{font-size:clamp(16px,2.6vw,22px);color:#f6e6da;margin-top:6px;line-height:1.45}
.rt-duoi{max-width:1100px;width:100%;margin:0 auto}
.rt-tg{display:flex;align-items:center;gap:10px;font-size:13px;color:#e9d3c3;font-variant-numeric:tabular-nums}.rt-tg input{flex:1;accent-color:#f0cb62;height:28px}
.rt-nut{display:flex;justify-content:center;align-items:center;gap:10px;margin:4px 0 10px}
.rt-nut button{width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,240,215,.28);background:rgba(255,240,215,.08);font-size:20px;line-height:1;padding:0}
.rt-nut .p{width:74px;height:74px;background:#f0cb62;color:#3a0f20;font-size:28px;border:0}
.rt-cd{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}
.rt-cd button{border:1px solid rgba(255,240,215,.28);background:rgba(255,240,215,.06);border-radius:99px;padding:8px 13px;font-size:13px;font-weight:600;min-height:40px}.rt-cd button.on{background:#f0cb62;border-color:#f0cb62;color:#3a0f20}
.rt button:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media(min-width:900px){.rt-giua{flex-direction:column}.rt-y{display:grid;grid-template-columns:repeat(2,1fr)}.rt-y .z{font-size:26px}.rt-y .p,.rt-y .v{font-size:16px}}
@media(max-height:560px){.rt-y{display:none}.rt-nut button{width:44px;height:44px}.rt-nut .p{width:54px;height:54px}.rt-nut{margin:0 0 4px}}
@media(prefers-reduced-motion:reduce){.rt-y div.moi{animation:none}}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<div class="rt" id="rt" role="dialog" aria-modal="true" aria-label="Nghe rảnh tay">
<div class="rt-top"><button class="rt-x" data-r="dong" aria-label="Đóng">✕</button><b id="rtSo"></b><span class="zh" id="rtTen"></span></div>
<div class="rt-ph" id="rtPh"></div>
<div class="rt-giua" id="rtGiua"><div class="rt-y" id="rtY"></div><div class="rt-sub"><div class="rt-hz" id="rtHz"></div><div class="rt-vi" id="rtVi"></div></div></div>
<div class="rt-duoi"><div class="rt-tg"><span id="rtA">0:00</span><input type="range" id="rtR" min="0" max="100" step="0.1" value="0" aria-label="Tua"><span id="rtB">0:00</span></div>
<div class="rt-nut"><button data-r="deT" aria-label="Đề trước" title="Đề trước">⏮</button><button data-r="cauT" aria-label="Câu trước" title="Câu trước">⏪</button><button class="p" data-r="phat" id="rtP" aria-label="Phát">▶</button><button data-r="cauS" aria-label="Câu sau" title="Câu sau">⏩</button><button data-r="deS" aria-label="Đề sau" title="Đề sau">⏭</button></div>
<div class="rt-cd" id="rtCd"></div></div></div>`);

/* ---------- vẽ ---------- */
const ruby=tk=>{let o='',i=0;const mot=t=>t[1].trim()?`<ruby>${t[0]}<rt>${t[1].trim()}</rt></ruby>`:t[0];
  while(i<tk.length){let x=mot(tk[i]),n=tk[i][2],j=i+1;if('“《‘（'.includes(tk[i][0])&&j<tk.length){x+=mot(tk[j]);n=tk[j][2];j++}
    while(j<tk.length&&'，。？！、：；”》’）…—'.includes(tk[j][0]))x+=tk[j++][0];o+=`<span${n?' class="cn"':''}>${x}</span><wbr>`;i=j}return o};
const phang=k=>{const r=[];const w=n=>{r.push(n);(n.kids||[]).forEach(w)};(k.kids||[]).forEach(w);return r};
function caiDat(){E('#rtCd').innerHTML=[['sp','Tốc độ '+S.sp+'×',S.sp!==1],['rep',S.rep>1?'Mỗi câu ×'+S.rep:'Mỗi câu 1 lần',S.rep>1],['het',{next:'Hết đề: sang đề tiếp',lap:'Hết đề: nghe lại',dung:'Hết đề: dừng'}[S.het],S.het!=='next'],['hen',hen?'Tắt sau '+hen+' phút':'Hẹn giờ tắt',hen>0],['py','Pinyin',S.py],['vi','Tiếng Việt',S.vi]].map(b=>`<button data-r="${b[0]}" class="${b[2]?'on':''}" aria-pressed="${!!b[2]}">${b[1]}</button>`).join('');
  E('#rt').classList.toggle('kopy',!S.py);E('#rt').classList.toggle('kovi',!S.vi)}
function veCau(){const x=J&&J.it[cur];if(!x)return;const D=DETAILS[S.id],kids=D.mm.kids;
  E('#rtHz').innerHTML=ruby(x.tk);E('#rtVi').textContent=x.vi;
  E('#rtPh').innerHTML=kids.map((k,i)=>`<i class="${x.k==='q'||i>x.p?'':i===x.p?'on':'qua'}" style="--c:${k.c}">${x.k!=='q'&&i<=x.p?k.z.split(/ ?[·・] ?/)[0]:i+1}</i>`).join('');
  if(x.k==='q'){E('#rtY').innerHTML='';return}
  const ns=phang(kids[x.p]),hien=[];J.it.slice(0,cur+1).forEach(y=>{if(y.k==='s'&&y.p===x.p)y.n.forEach(n=>hien.push([ns[n],y===x]))});
  E('#rtY').innerHTML=hien.slice(innerWidth<900?-2:-4).map(([n,m])=>`<div class="${m?'moi':''}" style="--c:${kids[x.p].c}"><span class="p">${n.p||''}</span><span class="z">${n.z}</span>${n.v&&n.v!=='câu co giãn'?`<span class="v">${n.v}</span>`:''}</div>`).join('');
  E('#rtGiua').scrollTop=0}
const nutP=()=>{E('#rtP').textContent=au.paused?'▶':'⏸';E('#rtP').setAttribute('aria-label',au.paused?'Phát':'Tạm dừng')};

/* ---------- phát ---------- */
let phien=0;
function nap(id,i=0,chay=true){const v=++phien;S.id=id;S.i=i;luu();J=null;cur=-1;lan=0;
  const D=DETAILS[id],q=cuaDe(id),ds=DS();
  E('#rtSo').textContent=`Đề ${ORDER.indexOf(id)+1}`;E('#rtTen').textContent=D.q;E('#rtHz').textContent=D.q;E('#rtVi').textContent=D.qvi;E('#rtY').innerHTML=E('#rtPh').innerHTML='';
  E('#rtB').textContent=phut(RT_DS[id]);E('#rtR').max=RT_DS[id];
  au.src='nghe/'+id+'.mp3';au.defaultPlaybackRate=au.playbackRate=S.sp;if(chay)phat();
  lay(id).then(j=>{if(v!==phien)return;J=j;if(i>0&&j.it[i])toi(i,false);nhip()}).catch(()=>{if(v===phien)E('#rtVi').textContent='Chưa tải được phụ đề. Kiểm tra mạng rồi mở lại đề này.'});
  const k=ds[(ds.indexOf(id)+1)%ds.length];if(k)lay(k).catch(()=>{});
  if('mediaSession'in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:D.q,artist:'cô Thảo tiếng Trung',album:'HSKK5 · '+topmap[q.topic].name,artwork:[{src:new URL('../../img/logo.webp',location.href).href,sizes:'200x200',type:'image/webp'}]})}catch(e){}}
function phat(){const p=au.play();if(p)p.catch(e=>{if(e.name==='NotAllowedError')nutP()})}
function toi(i,chay=true){if(!J)return;i=Math.max(0,Math.min(J.it.length-1,i));lan=0;cur=i;S.i=i;au.currentTime=Math.max(0,J.it[i].a-.05);veCau();if(chay)phat()}
function doiDe(b){const ds=DS();if(!ds.length)return;const k=ds.indexOf(S.id);nap(ds[k<0?0:(k+b+ds.length)%ds.length])}
function nhip(){const t=au.currentTime;if(!E('#rtR').matches(':active'))E('#rtR').value=t;E('#rtA').textContent=phut(Math.floor(t));
  if(hen&&henMoc&&Date.now()>henMoc){au.pause();hen=0;henMoc=null;caiDat()}
  if(!J)return;
  if(cur>=0&&S.rep>1&&!au.paused&&lan<S.rep-1&&t>=J.it[cur].b+.12&&t<J.it[cur].b+2.5){lan++;au.currentTime=Math.max(0,J.it[cur].a-.05);return}
  let i=0;while(i+1<J.it.length&&t>=J.it[i+1].a-.2)i++;
  if(i!==cur){cur=i;lan=0;S.i=i;luu();veCau()}}
au.addEventListener('timeupdate',nhip);
setInterval(()=>{if(!au.paused)nhip()},80);
['play','pause'].forEach(e=>au.addEventListener(e,()=>{nutP();giuMan()}));
au.addEventListener('ended',()=>{if(J&&S.rep>1&&lan<S.rep-1&&cur>=0){lan++;au.currentTime=J.it[cur].a-.05;phat();return}
  if(S.het==='lap')nap(S.id);else if(S.het==='next')doiDe(1);else{S.i=0;luu()}});
au.addEventListener('error',()=>{if(au.src)E('#rtVi').textContent='Chưa tải được tiếng của đề này. Kiểm tra mạng rồi bấm ▶ lại.'});
async function giuMan(){try{if(!au.paused&&E('#rt').classList.contains('mo')&&document.visibilityState==='visible'){if(!khoaMan&&navigator.wakeLock){khoaMan=await navigator.wakeLock.request('screen');khoaMan.addEventListener('release',()=>khoaMan=null)}}else if(khoaMan){khoaMan.release();khoaMan=null}}catch(e){}}
document.addEventListener('visibilitychange',giuMan);
if('mediaSession'in navigator){const m=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch(e){}};m('play',phat);m('pause',()=>au.pause());m('nexttrack',()=>doiDe(1));m('previoustrack',()=>doiDe(-1));m('seekforward',()=>toi(cur+1));m('seekbackward',()=>toi(cur-1))}

/* ---------- nút ---------- */
const vong=(a,v)=>a[(a.indexOf(v)+1)%a.length];
const LAM={dong:()=>dong(),phat:()=>{if(au.error||!au.src)nap(S.id,S.i);else au.paused?phat():au.pause()},cauT:()=>toi(cur-1),cauS:()=>toi(cur+1),deT:()=>doiDe(-1),deS:()=>doiDe(1),
  sp:()=>{S.sp=vong([.7,.85,1,1.15,1.3],S.sp);au.defaultPlaybackRate=au.playbackRate=S.sp},rep:()=>{S.rep=vong([1,2,3],S.rep);lan=0},het:()=>S.het=vong(['next','lap','dung'],S.het),
  hen:()=>{hen=vong([0,15,30,60],hen);henMoc=hen?Date.now()+hen*6e4:null},py:()=>S.py=S.py?0:1,vi:()=>S.vi=S.vi?0:1};
E('#rt').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const k=b.dataset.r;LAM[k]();if(b.closest('#rtCd')){luu();caiDat();const n=E(`#rtCd [data-r=${k}]`);n&&n.focus({preventScroll:true})}});
E('#rtR').addEventListener('input',e=>{au.currentTime=+e.target.value;lan=0;cur=-1;nhip()});
addEventListener('keydown',e=>{if(!E('#rt').classList.contains('mo')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.id==='rtR'&&e.key!=='Escape')return;
  const k={' ':'phat',ArrowLeft:'cauT',ArrowRight:'cauS',ArrowUp:'deT',ArrowDown:'deS',Escape:'dong'}[e.key];if(!k||(e.key===' '&&e.target.closest('button')))return;e.preventDefault();LAM[k]()});
function mo(){E('#rt').classList.add('mo');document.body.style.overflow='hidden';caiDat();E('#rtP').focus({preventScroll:true})}
function tat(){au.pause();E('#rt').classList.remove('mo');document.body.style.overflow='';giuMan()}
function dong(){luu();const t=moTu||'nghe';tat();history.replaceState(null,'','#'+t);dispatchEvent(new HashChangeEvent('hashchange'))}

/* ---------- danh sách + đường dẫn ---------- */
function ve(){const v=E('#v-nghe'),ds=DS(),tong=ds.reduce((s,id)=>s+RT_DS[id],0),co=TOPICS.filter(t=>ORDER.some(id=>RT_DS[id]&&cuaDe(id).topic===t.id)),ngh=S.id&&RT_DS[S.id];
  v.innerHTML=`<div class="card"><h2>🎧 Nghe bài mẫu rảnh tay</h2><div>Bật lên rồi để đó: máy đọc đề và bài mẫu từng câu, chữ và ý chính hiện theo lời đọc, hết đề tự sang đề tiếp. Tắt màn hình điện thoại vẫn nghe được trên đa số máy.</div>
  <div class="rt-bd"><button class="btn" data-n="${ds[0]||''}">▶ Nghe từ đầu (${ds.length} đề · ${Math.round(tong/60)} phút)</button>${ngh?`<button class="btn ghost" data-n="${S.id}" data-i="${S.i}">↻ Nghe tiếp đề ${ORDER.indexOf(S.id)+1}</button>`:''}</div></div>
  <div class="filters">${[{id:'all',icon:'',name:'Tất cả chủ đề'},...co].map(t=>`<button data-tp="${t.id}" class="${S.tp===t.id?'on':''}">${t.icon} ${t.name}</button>`).join('')}</div>
  <div class="rt-ds">${ds.map(id=>`<button data-n="${id}"><span class="s">${ORDER.indexOf(id)+1}</span><span><span class="z zh">${DETAILS[id].q}</span><br><span class="v">${DETAILS[id].shortname} · ${phut(RT_DS[id])}</span></span></button>`).join('')}</div>`}
E('#v-nghe').addEventListener('click',e=>{const t=e.target.closest('[data-tp]'),n=e.target.closest('[data-n]');
  if(t){S.tp=t.dataset.tp;luu();ve()}
  else if(n&&n.dataset.n){moTu='nghe';nap(n.dataset.n,+n.dataset.i||0);mo();history.pushState(null,'','#nghe-'+n.dataset.n)}});
function duong(){const h=location.hash.slice(1),id=h.startsWith('nghe-')&&h.slice(5);
  if(id&&RT_DS[id]){if(!E('#rt').classList.contains('mo')){if(S.id!==id||!J)nap(id,0,true);mo()}}
  else{if(E('#rt').classList.contains('mo'))tat();if(h==='nghe')ve()}
  if(h.startsWith('de-')){const b=E('#rtBai');if(b)b.hidden=!RT_DS[h.slice(3)]}}
addEventListener('hashchange',duong);
const tg0=E('#sample').parentNode.querySelector('.toggles');
tg0.insertAdjacentHTML('afterbegin','<button class="btn" id="rtBai" type="button">🎧 Nghe rảnh tay</button>');
E('#rtBai').onclick=()=>{const id=location.hash.slice(4);moTu='de-'+id;S.tp='all';nap(id);mo();history.pushState(null,'','#nghe-'+id)};
duong();
}
