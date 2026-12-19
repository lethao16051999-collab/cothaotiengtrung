/* ===== 📘 Kế hoạch bài giảng: bản nhiều trang tính từ file Excel · 19/12/2026 =====
   Bổ sung cho js/kehoach.js (tab và bảng một trang của từng cấp). Cấp nào cô tải file .xlsx lên thì hiện cả file (nhiều trang tính),
   chọn từng buổi, sửa thẳng trong ô, tải về lại .xlsx; xóa file thì cấp đó trở về bảng một trang như cũ.
   - Nội dung KHÔNG nằm trong repo (repo công khai, có đề kiểm tra): lưu cùng kho "Quản trị (dữ liệu)" (qtPut loại "kh").
     Khóa: "f<cấp>|m" = tên, danh sách trang tính; "f<cấp>|<trang>|<khúc>" = các dòng, mỗi khúc dưới 30.000 ký tự (máy chủ nhận tối đa 49.000).
   - Ô công thức dạng SUMIF (cột Tổng phút) được tính lại khi sửa; công thức khác giữ kết quả.
   Đọc / ghi Excel bằng js/lib/exceljs.min.js (chỉ tải khi cần). Nạp SAU js/kehoach.js, TRƯỚC js/giaovien.js. ===== */
const KX_MAX=30000;
let KX={id:null,s:0,b:null,c:{},msg:"",busy:false};

/* ---------- dữ liệu ---------- */
const kxM=id=>{const m=QT.d.kh[id+"|m"];return m&&!m.del?m:null};
const kxKs=(id,s)=>Object.keys(QT.d.kh).filter(k=>k.startsWith(id+"|"+s+"|"));
/* các dòng của một trang tính: [{c:[ô], b:"màu nền"}] */
function kxRows(id,s){const sh=kxM(id).sh[s],o=[];for(let i=0;i<(sh.k||0);i++){const x=QT.d.kh[id+"|"+s+"|"+i];if(x&&x.r)o.push(...x.r)}return JSON.parse(JSON.stringify(o))}
/* chỉ ghi khúc có thay đổi */
function kxSave(id,s,rows){const ch=[];let cur=[],n=0;
 rows.forEach(r=>{const l=JSON.stringify(r).length;if(cur.length&&n+l>KX_MAX){ch.push(cur);cur=[];n=0}cur.push(r);n+=l});if(cur.length||!ch.length)ch.push(cur);
 ch.forEach((r,i)=>{const k=id+"|"+s+"|"+i,o=QT.d.kh[k];if(!o||JSON.stringify(o.r)!=JSON.stringify(r))qtPut("kh",k,{r})});
 kxKs(id,s).forEach(k=>{if(+k.split("|").pop()>=ch.length&&(QT.d.kh[k].r||[]).length)qtPut("kh",k,{r:[]})});
 const m=QT.d.kh[id+"|m"];if(m.sh[s].k!=ch.length){const q=JSON.parse(JSON.stringify(m));q.sh[s].k=ch.length;qtPut("kh",id+"|m",q)}}
function kxMeta(id,f){const q=JSON.parse(JSON.stringify(QT.d.kh[id+"|m"]||{}));f(q);qtPut("kh",id+"|m",q)}

/* ---------- công thức SUMIF('Trang'!A:A, ô cùng dòng, 'Trang'!B:B) ---------- */
const kxCol=s=>{let n=0;for(const c of s)n=n*26+c.charCodeAt(0)-64;return n-1};
const kxLet=n=>{let s="";n++;while(n){const r=(n-1)%26;s=String.fromCharCode(65+r)+s;n=(n-1-r)/26}return s};
function kxFx(f){const m=String(f).replace(/\$/g,"").match(/^=?SUMIF\(\s*'?([^'!]+)'?!([A-Z]+)\d*:([A-Z]+)\d*\s*[,;]\s*([A-Z]+)\d+\s*[,;]\s*'?([^'!]+)'?!([A-Z]+)\d*:([A-Z]+)\d*\s*\)$/i);
 return m&&m[1]==m[5]&&m[2]==m[3]&&m[6]==m[7]?{t:m[1],a:kxCol(m[2]),c:kxCol(m[4]),v:kxCol(m[6])}:null}
function kxVal(id,row,x,memo){if(x==null)return"";if(typeof x!="object")return x;const F=kxFx(x.f);if(!F)return x.v==null?"":x.v;
 const s=kxM(id).sh.findIndex(y=>y.n==F.t);if(s<0)return x.v==null?"":x.v;memo=memo||{};const R=memo[s]||(memo[s]=kxRows(id,s)),key=String(row.c[F.c]);
 return R.reduce((a,r)=>String(r.c[F.a])==key&&typeof r.c[F.v]=="number"?a+r.c[F.v]:a,0)}

/* ---------- đọc / ghi Excel ---------- */
function kxLib(){return window.ExcelJS?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src="js/lib/exceljs.min.js?v=1";s.onload=ok;s.onerror=()=>no(new Error("không tải được bộ đọc Excel"));document.head.appendChild(s)})}
function kxCellIn(c){if(c.isMerged&&c.master&&c.master.address!=c.address)return null;let v=c.value;if(v==null)return null;
 if(c.formula){const r=c.result,val=r==null||typeof r=="object"?null:r;return kxFx(c.formula)?{f:"="+c.formula.replace(/^=/,""),v:val}:val}
 if(typeof v=="number"||typeof v=="string")return v;if(typeof v=="boolean")return v?"TRUE":"FALSE";
 if(v instanceof Date)return qtP(v.getUTCDate())+"/"+qtP(v.getUTCMonth()+1)+"/"+v.getUTCFullYear();
 if(v.richText)return v.richText.map(t=>t.text).join("");if(v.text!=null)return typeof v.text=="object"&&v.text.richText?v.text.richText.map(t=>t.text).join(""):String(v.text);return c.text||null}
async function kxRead(buf){await kxLib();const wb=new ExcelJS.Workbook();await wb.xlsx.load(buf);const out=[];
 wb.eachSheet(ws=>{if(ws.state&&ws.state!="visible")return;const R=[];let w=0;
  for(let i=1;i<=ws.rowCount;i++){const row=ws.getRow(i),c=[];for(let j=1;j<=Math.min(ws.columnCount,60);j++)c.push(kxCellIn(row.getCell(j)));
   while(c.length&&(c[c.length-1]==null||c[c.length-1]===""))c.pop();w=Math.max(w,c.length);
   const fl=row.getCell(1).fill,a=fl&&fl.type=="pattern"&&fl.pattern=="solid"&&fl.fgColor&&fl.fgColor.argb;R.push({c,b:a&&!/FFFFFF$/i.test(a)?a.slice(-6).toUpperCase():""})}
  while(R.length&&!R[R.length-1].c.length)R.pop();if(!R.length)return;
  let t="";const cnt=r=>r?r.c.filter(x=>x!=null&&x!=="").length:0;
  if(w>1&&cnt(R[0])==1&&R[0].c[0]!=null){t=String(R[0].c[0]);R.shift()}while(R.length&&!R[0].c.length)R.shift();
  const h=(R.shift()||{c:[]}).c,hd=Array.from({length:w},(_,i)=>h[i]==null?"":typeof h[i]=="object"?"":String(h[i]));
  const wd=hd.map((_,i)=>Math.max(5,Math.min(90,Math.round(ws.getColumn(i+1).width||14))));
  const bo=hd.map((_,i)=>{const f=R.length&&ws.getRow(t?3:2).getCell(i+1).font;return f&&f.bold?1:0});
  R.forEach(r=>{while(r.c.length<w)r.c.push(null);if(!r.b)delete r.b});
  out.push({n:ws.name,t,h:hd,w:wd,bo,rows:R})});
 if(!out.length)throw new Error("file không có nội dung");return out}
function kxPick(lv){const id="f"+lv;const i=document.createElement("input");i.type="file";i.accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";i.onchange=()=>i.files[0]&&kxUp(i.files[0],id);i.click()}
async function kxUp(file,id){if(!/\.xlsx$/i.test(file.name)){ask("Trang chỉ nhận file Excel đuôi .xlsx. File .xls cũ: cô mở bằng Excel rồi Lưu thành .xlsx nhé.",null,1);return}
 KX.busy=true;gvDraw();let S;try{S=await kxRead(await file.arrayBuffer())}catch(e){KX.busy=false;gvDraw();ask("Chưa đọc được file này ("+gvE(e.message||e)+").",null,1);return}
 KX.busy=false;const ten=file.name.replace(/\.xlsx$/i,"").normalize("NFC");
 const put=()=>{const nid=id,old=kxM(nid);
  if(old)old.sh.forEach((_,s)=>{if(s>=S.length)kxKs(nid,s).forEach(k=>(QT.d.kh[k].r||[]).length&&qtPut("kh",k,{r:[]}))});
  kxMeta(nid,q=>{delete q.del;q.ten=ten;q.sh=S.map(x=>({n:x.n,t:x.t,h:x.h,w:x.w,bo:x.bo,k:0}))});
  S.forEach((x,s)=>kxSave(nid,s,x.rows));KX.s=0;KX.b=null;gvDraw()};
 if(kxM(id))ask("Thay toàn bộ nội dung kế hoạch này bằng file <b>"+gvE(file.name)+"</b>? Bản đang có trên trang sẽ mất. Nếu cần giữ, cô bấm ⬇ Tải Excel về máy trước.",put);else put()}
async function kxDown(id,btn){const M=kxM(id),o=btn&&btn.textContent;if(btn){btn.disabled=true;btn.textContent="Đang tạo file…"}
 try{await kxLib();const wb=new ExcelJS.Workbook(),RED="FF5C1730",memo={},all=M.sh.map((_,s)=>kxRows(id,s));
  M.sh.forEach((sh,s)=>{const ws=wb.addWorksheet(sh.n,{views:[{state:"frozen",ySplit:sh.t?2:1,xSplit:sh.h[0]=="Buổi"?1:0}]}),off=sh.t?2:1;
   if(sh.t){ws.getCell(1,1).value=sh.t;ws.getCell(1,1).font={bold:true,size:15,color:{argb:RED}}}
   sh.h.forEach((h,j)=>{ws.getColumn(j+1).width=sh.w[j];const c=ws.getCell(off,j+1);c.value=h;c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:RED}};c.alignment={horizontal:"center",vertical:"middle",wrapText:true}});
   all[s].forEach((r,i)=>sh.h.forEach((_,j)=>{const c=ws.getCell(off+1+i,j+1),x=r.c[j];
    if(x&&typeof x=="object"){const F=kxFx(x.f),si=F?M.sh.findIndex(y=>y.n==F.t):-1;
     if(si>=0){const a0=M.sh[si].t?3:2,a1=a0+Math.max(0,all[si].length-1),q="'"+F.t.replace(/'/g,"''")+"'!",rg=k=>`${q}$${kxLet(k)}$${a0}:$${kxLet(k)}$${a1}`;c.value={formula:`SUMIF(${rg(F.a)},${kxLet(F.c)}${off+1+i},${rg(F.v)})`,result:kxVal(id,r,x,memo)}}else c.value=x.v}
    else if(x!=null&&x!=="")c.value=x;
    c.font={bold:!!(sh.bo||[])[j]};c.alignment={vertical:"top",horizontal:typeof kxVal(id,r,x,memo)=="number"?"center":"left",wrapText:true};c.border={bottom:{style:"thin",color:{argb:"FFE3D5D0"}}};
    if(r.b)c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF"+r.b}}}))});
  const bl=new Blob([await wb.xlsx.writeBuffer()],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=(M.ten||"Kế hoạch bài giảng").replace(/[\\/:*?"<>|]/g," ")+".xlsx";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
 catch(e){ask("Chưa tạo được file Excel ("+gvE(e.message||e)+").",null,1)}
 if(btn){btn.disabled=false;btn.textContent=o}}

/* ---------- sửa ---------- */
function kxIn(el){const r=+el.dataset.r,c=+el.dataset.c,R=kxRows(KX.id,KX.s);if(!R[r])return;let t=el.innerText.replace(/\r/g,"").replace(/\u00a0/g," ").replace(/\n$/,""),v=t===""?null:t;
 if(/^-?(0|[1-9]\d{0,8})([.,]\d+)?$/.test(t.trim()))v=+t.trim().replace(",",".");
 if(JSON.stringify(R[r].c[c]==null||R[r].c[c]===""?null:R[r].c[c])==JSON.stringify(v))return;
 R[r].c[c]=v;kxSave(KX.id,KX.s,R);const memo={};
 document.querySelectorAll("#kxtb td[data-f]").forEach(td=>{const q=R[+td.dataset.r];td.textContent=kxVal(KX.id,q,q.c[+td.dataset.c],memo)});kxSum(R);kxBar()}
function kxBar(){const b=document.querySelector("#gv .qtsrv");if(b)b.outerHTML=qtSrvBar()}
function kxAdd(i){const R=kxRows(KX.id,KX.s),sh=kxM(KX.id).sh[KX.s],n={c:sh.h.map(()=>null)},p=R[i];
 if(p){if(kxBs(sh))n.c[0]=p.c[0];p.c.forEach((x,j)=>{if(x&&typeof x=="object")n.c[j]={f:x.f,v:null}})}else if(kxBs(sh)&&KX.b!=null)n.c[0]=isNaN(+KX.b)?KX.b:+KX.b;
 R.splice(i+1,0,n);kxSave(KX.id,KX.s,R);gvDraw();const e=document.querySelector(`#kxtb td[data-r="${i+1}"][data-c="${kxBs(sh)?1:0}"]`);if(e)e.focus()}
function kxDelR(i){const R=kxRows(KX.id,KX.s),r=R[i],t=r.c.filter(x=>typeof x=="string"&&x)[0]||"";ask("Xóa dòng này"+(t?": <b>"+gvE(t.slice(0,60))+"</b>":"")+"?",()=>{const Q=kxRows(KX.id,KX.s);Q.splice(i,1);kxSave(KX.id,KX.s,Q);gvDraw()})}
function kxTen(v){v=v.trim();if(v)kxMeta(KX.id,q=>{q.ten=v});kxBar()}
function kxDel(){const M=kxM(KX.id);ask("Xóa kế hoạch <b>"+gvE(M.ten)+"</b> khỏi trang? HSK "+KH.lv+" sẽ trở về bảng một trang (nếu có). Cô nên bấm ⬇ Tải Excel về máy trước để giữ một bản.",()=>{const id=KX.id;M.sh.forEach((_,s)=>kxKs(id,s).forEach(k=>(QT.d.kh[k].r||[]).length&&qtPut("kh",k,{r:[]})));qtPut("kh",id+"|m",{del:1});gvDraw()})}
/* đổi trang tính: trang nhiều dòng mỗi buổi thì mở đúng buổi đang xem, trang mỗi buổi một dòng thì hiện hết */
const kxGo=i=>{if(KX.b&&KX.b!="*")KX.l=KX.b;KX.s=i;KX.b=null;gvDraw()};

/* ---------- vẽ ---------- */
const kxBs=sh=>/^buổi$/i.test((sh.h[0]||"").trim());
function kxStep(d){const B=kxBl();if(!B.length)return;const i=B.indexOf(String(KX.b));KX.b=B[Math.max(0,Math.min(B.length-1,i<0?0:i+d))];gvDraw()}
const kxBl=()=>[...new Set(kxRows(KX.id,KX.s).map(r=>r.c[0]).filter(x=>x!=null&&x!=="").map(String))];
function kxSum(R){const e=$("kxsum");if(!e)return;const sh=kxM(KX.id).sh[KX.s],p=sh.h.findIndex(h=>/^phút$/i.test(h.trim()));if(p<0||KX.b=="*"){e.textContent="";return}
 const t=R.filter(r=>String(r.c[0])==String(KX.b)).reduce((a,r)=>a+(typeof r.c[p]=="number"?r.c[p]:0),0);e.textContent="Tổng "+t+" phút"}
function kxView(M){if(KX.s>=M.sh.length)KX.s=0;const id=KX.id,sh=M.sh[KX.s],R=kxRows(id,KX.s),bs=kxBs(sh),B=bs?kxBl():[],memo={};
 if(bs){if(KX.b==null)KX.b=R.length>B.length?(B.includes(KX.l)?KX.l:B[0]):"*";else if(KX.b!="*"&&!B.includes(String(KX.b)))KX.b="*"}
 const cell=(r,i,x,j)=>{const f=x&&typeof x=="object",v=kxVal(id,r,x,memo),num=typeof v=="number";return `<td data-r="${i}" data-c="${j}" class="${num?"n":""}${(sh.bo||[])[j]?" bo":""}" ${f?`data-f="1" title="Ô tự tính"`:`contenteditable="true" onblur="kxIn(this)" onpaste="kxPaste(event)"`}>${gvE(String(v))}</td>`};
 const body=R.map((r,i)=>bs&&KX.b!="*"&&String(r.c[0])!=String(KX.b)?"":`<tr${r.b?` class="f" style="--f:#${gvE(r.b)}"`:""}>${sh.h.map((_,j)=>cell(r,i,r.c[j],j)).join("")}<td class="op"><button title="Thêm dòng bên dưới" aria-label="Thêm dòng bên dưới" onclick="kxAdd(${i})">＋</button><button title="Xóa dòng" aria-label="Xóa dòng" onclick="kxDelR(${i})">✕</button></td></tr>`).join("");
 const p=sh.h.findIndex(h=>/^phút$/i.test(h.trim())),sum=p>=0&&bs&&KX.b!="*"?"Tổng "+R.filter(r=>String(r.c[0])==String(KX.b)).reduce((a,r)=>a+(typeof r.c[p]=="number"?r.c[p]:0),0)+" phút":"";
 return `<div class="row"><button class="btn sm" onclick="kxDown('${id}',this)">⬇ Tải Excel</button><button class="btn o sm" onclick="kxPick(${KH.lv})">⬆ Thay bằng file Excel khác</button><button class="btn o sm" onclick="kxDel()">Xóa</button></div>
<div class="kxn"><input class="tin" value="${qtA(M.ten||"")}" aria-label="Tên kế hoạch" onchange="kxTen(this.value)"></div>
<div class="kxs">${M.sh.map((x,i)=>`<button class="${i==KX.s?"on":""}" onclick="kxGo(${i})">${gvE(x.n)}</button>`).join("")}</div>
${sh.t?`<p class="kxt">${gvE(sh.t)}</p>`:""}${bs?`<div class="kxb"><button class="btn o sm" onclick="kxStep(-1)" aria-label="Buổi trước">‹</button><select onchange="KX.b=this.value;gvDraw()" aria-label="Chọn buổi"><option value="*">Tất cả các buổi</option>${B.map(b=>`<option value="${qtA(b)}" ${b==String(KX.b)?"selected":""}>Buổi ${gvE(b)}</option>`).join("")}</select><button class="btn o sm" onclick="kxStep(1)" aria-label="Buổi sau">›</button><b id="kxsum">${sum}</b></div>`:""}
<p class="ctx">Bấm vào ô để sửa, bấm ra ngoài là tự lưu.</p>
<div class="kxw"><table id="kxtb"><colgroup>${sh.w.map(w=>`<col style="width:${Math.round(w*7.4+14)}px">`).join("")}<col style="width:74px"></colgroup><thead><tr>${sh.h.map(h=>`<th>${gvE(h)}</th>`).join("")}<th></th></tr></thead><tbody>${body}</tbody></table></div>
<div class="row"><button class="btn o sm" onclick="kxAdd(${bs&&KX.b!="*"?R.reduce((a,r,i)=>String(r.c[0])==String(KX.b)?i:a,R.length-1):R.length-1})">＋ Thêm dòng cuối</button></div>`}
/* ghép vào tab: cấp có file Excel thì hiện file, chưa có thì hiện bảng của kehoach.js kèm nút tải file lên */
if(typeof khHtml=="function"){const _h=khHtml;khHtml=function(){const id="f"+KH.lv,M=kxM(id);if(KX.id!=id){KX.id=id;KX.s=0;KX.b=KX.l=null}
 const lv=qtSrvBar()+`<div class="row khlv">${[1,2,3,4].map(n=>`<button class="btn sm ${n==KH.lv?"":"o"}" onclick="khLv(${n})">HSK ${n}</button>`).join("")}</div>`;
 if(KX.busy)return lv+`<div class="card">Đang đọc file Excel…</div>`;if(M&&M.sh)return lv+kxView(M);
 const h=_h(),up=khGet()?`<div class="row"><button class="btn o sm" onclick="kxPick(${KH.lv})">⬆ Dùng file Excel nhiều trang tính</button></div>`:`<button class="kxadd" onclick="kxPick(${KH.lv})">⬆ Tải file Excel lên<small>File .xlsx, giữ đủ các trang tính. Tải xong sửa được ngay trên trang.</small></button>`;
 return khGet()?h+up:h.replace('<div class="card">',up+'<div class="card">')}}
/* dán chữ thường, không mang theo định dạng */
function kxPaste(e){const t=(e.clipboardData||window.clipboardData).getData("text/plain");e.preventDefault();document.execCommand("insertText",false,t.replace(/\r/g,"").replace(/\n$/,""))}
(function(){const st=document.createElement("style");st.textContent=`
.kxadd{border:2px dashed var(--g);background:none;color:var(--m);border-radius:16px;padding:16px;font:700 1rem inherit;font-family:inherit;cursor:pointer;min-height:92px;width:100%;margin-bottom:12px}.kxadd small{display:block;font-weight:500;color:var(--sub);margin-top:3px}
.kxn{display:flex;gap:8px;margin:10px 0}.kxn input{flex:1;min-width:0;font-weight:700}.kxn select{width:auto;flex:none}
.kxs{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}.kxs button{flex:none;border:1px solid var(--b);background:var(--c);color:var(--t);border-radius:10px 10px 0 0;padding:8px 13px;font:600 .9rem inherit;font-family:inherit;cursor:pointer}.kxs button.on{background:var(--m);color:var(--brand);border-color:var(--m)}
.kxt{font-weight:800;color:var(--m);margin:10px 0 6px}.kxb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0}.kxb select{padding:7px 10px;border-radius:10px;border:1px solid var(--b);background:var(--c);color:var(--t);font:600 .95rem inherit;font-family:inherit}
.kxw{overflow:auto;max-height:78vh;border:1px solid var(--b);border-radius:12px;background:var(--c);margin:8px 0;width:fit-content;max-width:min(1480px,calc(100vw - 48px));position:relative;left:50%;transform:translateX(-50%)}
@media(max-width:1100px){.kxw{max-width:100%}}
#kxtb{border-collapse:separate;border-spacing:0;table-layout:fixed;width:max-content;font-size:.92rem;line-height:1.5}
#kxtb th{position:sticky;top:0;z-index:1;background:#5c1730;color:#fff;padding:8px;text-align:center;border-right:1px solid rgba(255,255,255,.25)}
#kxtb td{padding:7px 9px;vertical-align:top;white-space:pre-wrap;overflow-wrap:anywhere;border-bottom:1px solid var(--b);border-right:1px solid var(--b);text-align:left}
#kxtb td.n{text-align:center}#kxtb td.bo{font-weight:700}#kxtb tr.f td{background:var(--f);color:#2b1a20}
#kxtb td[contenteditable]{cursor:text}#kxtb td[contenteditable]:hover{box-shadow:inset 0 0 0 1px var(--g)}#kxtb td[contenteditable]:focus{outline:none;box-shadow:inset 0 0 0 2px var(--m);background:var(--c);color:var(--t)}
#kxtb td.op{white-space:nowrap;text-align:center}#kxtb .op button{border:1px solid var(--b);background:var(--c);color:var(--t);border-radius:8px;width:28px;height:28px;cursor:pointer;margin:0 1px}
`;document.head.appendChild(st)})();
