/* ===== 📘 Kế hoạch bài giảng · 19/12/2026 =====
   Tab trong ⚙ Quản trị: mỗi cấp HSK1–4 một bảng kiểu Excel, sửa thẳng trong ô, dán cả vùng từ Excel, tải về .xlsx.
   Lưu như các mục khác của Quản trị: qtPut("kh","hsk2",{cols,rows}) → Google Sheets, dự phòng trên máy. Bản gốc: data/kehoach.js.
   Nạp SAU quantri.js, le.js và TRƯỚC giaovien.js (giáo viên cùng dạy không thấy tab này). ===== */
const KH={lv:2,undo:[],f:null,last:null};
const khK=()=>"hsk"+KH.lv,khCopy=o=>JSON.parse(JSON.stringify(o));
const khGet=()=>{const o=QT.d.kh[khK()]||(typeof KH_DEF!="undefined"&&KH_DEF[KH.lv]);return o&&o.rows&&o.rows.length?{cols:khCopy(o.cols),rows:khCopy(o.rows)}:null};
function khPut(o){const n=JSON.stringify(o).length;if(n>45000){const m=$("khmsg");if(m)m.textContent="Bảng quá dài, Google Sheets không nhận. Cô bớt chữ giúp em.";return false}
 qtPut("kh",khK(),o||{cols:[],rows:[]});const u=$("khundo");if(u)u.disabled=!KH.undo.length;const m=$("khmsg");if(m)m.textContent="";return true}
const khSnap=()=>{KH.undo.push({lv:KH.lv,o:khGet()||{cols:[],rows:[]}});if(KH.undo.length>60)KH.undo.shift();KH.last=null};
function khUndo(){const u=KH.undo.pop();if(!u)return;KH.lv=u.lv;KH.last=null;khPut(u.o);khDraw()}
/* cột đầu đang đánh số 1..n thì tự đánh lại sau khi thêm / xóa / chuyển dòng */
const khSeq=o=>o.rows.every((r,i)=>String(r[0]).trim()==String(i+1)),khNum=o=>o.rows.forEach((r,i)=>r[0]=String(i+1));
function khDo(fn){const o=khGet();if(!o)return;khSnap();const q=khSeq(o);fn(o);if(q)khNum(o);khPut(o);khDraw()}
const khAdd=i=>{khDo(o=>o.rows.splice(i,0,o.cols.map(()=>"")));khFocus(i,1)};
const khDel=i=>khDo(o=>{o.rows.splice(i,1)});
const khMv=(i,d)=>khDo(o=>{const j=i+d;if(j<0||j>=o.rows.length)return;[o.rows[i],o.rows[j]]=[o.rows[j],o.rows[i]]});
const khAddC=()=>{khDo(o=>{o.cols.push(["Cột mới",170]);o.rows.forEach(r=>r.push(""))});const h=document.querySelectorAll(".khh");if(h.length)h[h.length-1].focus()};
const khDelC=c=>khDo(o=>{if(o.cols.length<2)return;o.cols.splice(c,1);o.rows.forEach(r=>r.splice(c,1))});
const khLv=n=>{KH.lv=n;KH.last=null;khDraw()};
function khNew(){const n=Math.max(1,Math.min(80,+$("khn").value||25));khSnap();khPut({cols:khCopy(KH_COLS),rows:Array.from({length:n},(_,i)=>KH_COLS.map((_,c)=>c?"":String(i+1)))});khDraw()}

/* ---------- dán từ Excel: tách ô, hiểu ô nhiều dòng trong ngoặc kép ---------- */
function khTsv(t){t=String(t).replace(/\r\n?/g,"\n").replace(/\n$/,"");const R=[[]];let c="",q=false;
 for(let i=0;i<t.length;i++){const x=t[i];
  if(q){if(x=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=x}
  else if(x=='"'&&!c)q=true;
  else if(x=="\t"){R[R.length-1].push(c);c=""}
  else if(x=="\n"){R[R.length-1].push(c);c="";R.push([])}
  else c+=x}
 R[R.length-1].push(c);return R.map(r=>r.map(v=>v.trim()))}
function khFromPaste(){const T=khTsv($("khpaste").value).filter(r=>r.some(v=>v));if(!T.length)return;
 const hd=/^(buổi|stt|tt)$/i.test(T[0][0]),n=Math.max(...T.map(r=>r.length)),H=hd?T.shift():[];if(!T.length)return;
 const cols=Array.from({length:n},(_,i)=>{const k=hd?H[i]||"Cột "+(i+1):(KH_COLS[i]||["Cột "+(i+1)])[0];return[k,i?Math.max(130,Math.min(290,Math.round(1200/n))):74]});
 khSnap();if(khPut({cols,rows:T.map(r=>cols.map((_,i)=>r[i]||""))}))khDraw()}
function khPaste(e){const d=e.clipboardData,t=d.getData("text/plain"),el=e.target.closest(".khc");if(!el)return;e.preventDefault();
 const grid=/<table/i.test(d.getData("text/html"))||t.includes("\t"),T=grid?khTsv(t):null;
 if(!T||(T.length==1&&T[0].length==1)){document.execCommand("insertText",false,T?T[0][0]:t.replace(/\r\n?/g,"\n"));return}
 const r0=+el.dataset.r,c0=+el.dataset.c,o=khGet();khSnap();
 T.forEach((r,i)=>{while(o.rows.length<=r0+i)o.rows.push(o.cols.map(()=>""));r.forEach((v,j)=>{while(o.cols.length<=c0+j){o.cols.push(["Cột "+(o.cols.length+1),170]);o.rows.forEach(x=>x.push(""))}o.rows[r0+i][c0+j]=v})});
 khPut(o);khDraw();khFocus(r0,c0)}

/* ---------- gõ trong ô ---------- */
const khTxt=el=>el.innerText.replace(/\r/g,"").replace(/\n$/,"");
function khIn(e){const el=e.target.closest(".khc,.khh");if(!el)return;const o=khGet(),c=+el.dataset.c,id=el.className+el.dataset.r+"-"+c;
 if(KH.last!=id){khSnap();KH.last=id}
 if(el.classList.contains("khh"))o.cols[c][0]=khTxt(el).replace(/\n/g," ");else o.rows[+el.dataset.r][c]=khTxt(el);khPut(o)}
function khKey(e){const el=e.target.closest(".khc,.khh");if(!el||e.key!="Enter"||e.isComposing||e.keyCode==229)return;e.preventDefault();
 if(el.classList.contains("khh")){khFocus(0,+el.dataset.c);return}
 if(e.altKey||e.shiftKey)document.execCommand("insertText",false,"\n");else khFocus(+el.dataset.r+1,+el.dataset.c)}
function khFocus(r,c){const el=document.querySelector(`.khc[data-r="${r}"][data-c="${c}"]`);if(!el)return;el.focus();const s=getSelection();s.selectAllChildren(el);s.collapseToEnd();el.scrollIntoView({block:"nearest",inline:"nearest"})}
function khSize(){const o=khGet();if(!o)return;let ch=false;document.querySelectorAll("#kh .khw").forEach((d,i)=>{const w=Math.round(d.getBoundingClientRect().width);if(o.cols[i]&&Math.abs(w-o.cols[i][1])>3&&d.style.width){o.cols[i][1]=Math.max(48,w);ch=true}});if(ch){khSnap();khPut(o);khDraw()}}

/* ---------- vẽ ---------- */
function khHtml(){const o=khGet(),ed=(()=>{const d=document.createElement("div");try{d.contentEditable="plaintext-only";return"plaintext-only"}catch(e){return"true"}})();
 const top=qtSrvBar()+`<div class="row khlv">${[1,2,3,4].map(n=>`<button class="btn sm ${n==KH.lv?"":"o"}" onclick="khLv(${n})">HSK ${n}</button>`).join("")}</div>`;
 if(!o)return top+`<div class="card"><h3 class="ab-h">Kế hoạch bài giảng HSK ${KH.lv}</h3><p>Chưa có bảng cho cấp này. Cô mở file Excel, bôi đen cả bảng, sao chép rồi dán vào đây.</p>
<textarea class="tin" id="khpaste" rows="6" placeholder="Dán bảng từ Excel vào đây"></textarea><div class="row"><button class="btn" onclick="khFromPaste()">Tạo bảng từ nội dung đã dán</button></div>
<p class="khor">Hoặc tạo bảng trống: <input class="tin" id="khn" type="number" min="1" max="80" value="${{1:30,2:25,3:39,4:42}[KH.lv]}"> buổi <button class="btn o sm" onclick="khNew()">Tạo bảng trống</button></p>${KH.undo.length?`<button class="btn o sm" onclick="khUndo()">↶ Hoàn tác</button>`:""}</div>`;
 return top+`<div class="khbar"><h3 class="ab-h">Kế hoạch bài giảng HSK ${KH.lv} · ${o.rows.length} buổi</h3><div class="row"><button class="btn o sm" onclick="khAdd(${o.rows.length})">＋ Thêm dòng</button><button class="btn o sm" onclick="khAddC()">＋ Thêm cột</button><button class="btn o sm" id="khundo" onclick="khUndo()" ${KH.undo.length?"":"disabled"}>↶ Hoàn tác</button><button class="btn sm" onclick="khXlsx()">⬇ Tải Excel</button></div></div>
<p class="ctx">Bấm vào ô để sửa, trang tự lưu. Enter: xuống ô dưới. Alt + Enter: xuống dòng trong ô. Dán được cả vùng từ Excel.</p><p class="bad" id="khmsg"></p>
<div class="khsc"><table class="khtb"><thead><tr>${o.cols.map((c,i)=>`<th><div class="khw" style="width:${c[1]}px" onpointerup="khSize()"><span class="khh" contenteditable="${ed}" spellcheck="false" data-c="${i}">${gvE(c[0])}</span><button title="Xóa cột" aria-label="Xóa cột ${qtA(c[0])}" onclick="khDelC(${i})">✕</button></div></th>`).join("")}<th class="khx"></th></tr></thead><tbody>
${o.rows.map((r,i)=>`<tr class="${/kiểm tra/i.test(r.join(" ").slice(0,90))?"kt":r.slice(1,3).some(v=>/^ôn/i.test(v))?"on":""}">${o.cols.map((_,c)=>`<td><div class="khc" contenteditable="${ed}" spellcheck="false" data-r="${i}" data-c="${c}">${gvE(r[c])}</div></td>`).join("")}<td class="khx"><button title="Chuyển lên" onclick="khMv(${i},-1)" ${i?"":"disabled"}>↑</button><button title="Chuyển xuống" onclick="khMv(${i},1)" ${i<o.rows.length-1?"":"disabled"}>↓</button><button title="Thêm dòng bên dưới" onclick="khAdd(${i+1})">＋</button><button title="Xóa dòng" onclick="khDel(${i})">🗑</button></td></tr>`).join("")}</tbody></table></div>`}
function khDraw(){const d=$("kh");if(!d){gvDraw();return}const s=d.querySelector(".khsc"),x=s?s.scrollLeft:0,y=s?s.scrollTop:0;d.innerHTML=khHtml();const n=d.querySelector(".khsc");if(n){n.scrollLeft=x;n.scrollTop=y}}

/* ---------- tải .xlsx (không cần thư viện) ---------- */
const khCrcT=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const khCrc=b=>{let c=~0;for(const x of b)c=khCrcT[(c^x)&255]^(c>>>8);return~c>>>0};
function khZip(F){const E=new TextEncoder(),out=[],cd=[];let off=0,cs=0;const h=(sig,a)=>{const b=new DataView(new ArrayBuffer(a.reduce((s,x)=>s+x[0],4)));b.setUint32(0,sig,true);let p=4;a.forEach(([n,v])=>{n==2?b.setUint16(p,v,true):b.setUint32(p,v,true);p+=n});return new Uint8Array(b.buffer)};
 F.forEach(([n,t])=>{const N=E.encode(n),D=E.encode(t),c=khCrc(D),m=[[2,20],[2,0x800],[2,0],[2,0],[2,0x21],[4,c],[4,D.length],[4,D.length],[2,N.length],[2,0]];
  const l=h(0x04034b50,m);out.push(l,N,D);const z=h(0x02014b50,[[2,20],...m,[2,0],[2,0],[2,0],[4,0],[4,off]]);cd.push(z,N);off+=l.length+N.length+D.length;cs+=z.length+N.length});
 return new Blob([...out,...cd,h(0x06054b50,[[2,0],[2,0],[2,F.length],[2,F.length],[4,cs],[4,off],[2,0]])],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
function khXlsxBlob(){const o=khGet(),X=s=>String(s==null?"":s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),L=i=>(i>25?String.fromCharCode(64+Math.floor(i/26)):"")+String.fromCharCode(65+i%26);
 const H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',M="http://schemas.openxmlformats.org/",S=M+"spreadsheetml/2006/main",R=M+"officeDocument/2006/relationships",P=M+"package/2006/";
 const cell=(v,r,c,s)=>r>1&&/^[1-9]\d{0,5}$/.test(v)?`<c r="${L(c)}${r}" s="${s}"><v>${v}</v></c>`:`<c r="${L(c)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`;
 const ht=r=>Math.min(400,16*Math.max(1,...r.map((v,c)=>String(v).split("\n").reduce((a,l)=>a+Math.max(1,Math.ceil([...l].reduce((n,x)=>n+(x>"\u2e80"?2:1),0)/(o.cols[c][1]/7))),0)))+6);
 const sh=`${H}<worksheet xmlns="${S}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${o.cols.map((c,i)=>`<col min="${i+1}" max="${i+1}" width="${(c[1]/7).toFixed(1)}" customWidth="1"/>`).join("")}</cols><sheetData><row r="1" ht="24" customHeight="1">${o.cols.map((c,i)=>cell(c[0],1,i,1)).join("")}</row>${o.rows.map((r,i)=>`<row r="${i+2}" ht="${ht(r)}" customHeight="1">${o.cols.map((_,c)=>cell(r[c]||"",i+2,c,c?2:3)).join("")}</row>`).join("")}</sheetData><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`;
 const b='<border><left/><right/><top/><bottom/></border><border>'+["left","right","top","bottom"].map(k=>`<${k} style="thin"><color rgb="FFD9C9B0"/></${k}>`).join("")+"</border>",al=(h)=>`<alignment vertical="${h?"center":"top"}" ${h?'horizontal="center" ':""}wrapText="1"/>`;
 const st=`${H}<styleSheet xmlns="${S}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF5C1730"/></patternFill></fill></fills><borders count="2">${b}</borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="4"><xf/><xf fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${al(1)}</xf><xf borderId="1" applyBorder="1" applyAlignment="1">${al(0)}</xf><xf borderId="1" applyBorder="1" applyAlignment="1">${al(1)}</xf></cellXfs></styleSheet>`;
 const T="application/vnd.openxmlformats-officedocument.spreadsheetml.";
 return khZip([["[Content_Types].xml",`${H}<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${T}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${T}worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${T}styles+xml"/></Types>`],
 ["_rels/.rels",`${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
 ["xl/workbook.xml",`${H}<workbook xmlns="${S}" xmlns:r="${R}"><sheets><sheet name="HSK${KH.lv}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
 ["xl/_rels/workbook.xml.rels",`${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
 ["xl/styles.xml",st],["xl/worksheets/sheet1.xml",sh]])}
function khXlsx(){const a=document.createElement("a");a.href=URL.createObjectURL(khXlsxBlob());a.download=`Ke hoach bai giang HSK${KH.lv}.xlsx`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

/* ---------- gắn tab ---------- */
if(typeof gvDraw=="function"&&typeof QT!="undefined"){const _g=gvDraw;gvDraw=function(){const on=GV.tab=="kh"&&!GV.stu;
 /* Bảng theo dõi vẽ lại khi dữ liệu tải xong: nhớ ô đang gõ để trả con trỏ về chỗ cũ */
 const a=document.activeElement,cu=on&&a&&a.classList.contains("khc")?[a.dataset.r,a.dataset.c]:null,os=on&&document.querySelector("#kh .khsc"),sc=os?[os.scrollLeft,os.scrollTop]:null;
 if(on)GV.tab="tq";_g.apply(this,arguments);if(on)GV.tab="kh";
 const s=$("gv"),tb=s&&GV.data&&s.querySelector(".gvtabs");if(!tb)return;
 const b=document.createElement("button");b.textContent="📘 Kế hoạch bài giảng";b.onclick=()=>{GV.stu=null;GV.tab="kh";gvDraw()};tb.appendChild(b);
 if(!on)return;tb.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));while(tb.nextSibling)tb.nextSibling.remove();
 const d=document.createElement("div");d.id="kh";d.innerHTML=khHtml();s.appendChild(d);d.addEventListener("input",khIn);d.addEventListener("keydown",khKey);d.addEventListener("paste",khPaste);
 tb.scrollLeft=b.offsetLeft;const n=d.querySelector(".khsc");if(n&&sc){n.scrollLeft=sc[0];n.scrollTop=sc[1]}if(cu)khFocus(cu[0],cu[1])}}
(function(){const st=document.createElement("style");st.textContent=`
.khlv{margin:0 0 10px}.khbar{display:flex;justify-content:space-between;align-items:center;gap:8px 14px;flex-wrap:wrap}.khbar .row,.khbar .ab-h{margin:0}#khundo:disabled{opacity:.45}#khmsg:empty{display:none}
.khor{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.khor .tin{width:80px;margin:0}
.khsc{overflow:auto;max-height:78vh;border:1px solid var(--b);border-radius:10px;background:var(--c);width:fit-content;max-width:min(1480px,calc(100vw - 48px));position:relative;left:50%;transform:translateX(-50%)}
@media(max-width:1100px){.khsc{max-width:100%}}
.khtb{border-collapse:separate;border-spacing:0;font-size:.93rem;line-height:1.5}.khtb th,.khtb td{border-right:1px solid var(--b);border-bottom:1px solid var(--b);padding:0;vertical-align:top;text-align:left;background:var(--c)}
.khtb thead th{position:sticky;top:0;z-index:2;background:#5c1730;color:#fff}.khtb th:first-child,.khtb td:first-child{position:sticky;left:0;z-index:1}.khtb thead th:first-child{z-index:3}
.khw{display:flex;justify-content:space-between;align-items:center;gap:4px;position:relative;resize:horizontal;overflow:hidden;min-width:48px;box-sizing:border-box;padding:8px}.khh{flex:1;min-width:0;outline:0;font-weight:700}
.khw button{position:absolute;right:2px;top:2px;border:0;background:#5c1730;color:#fff;opacity:0;cursor:pointer;padding:0 2px;font-size:.8rem}.khw:hover button,.khw button:focus{opacity:.8}
.khc{padding:8px;min-height:1.5em;height:100%;box-sizing:border-box;white-space:pre-wrap;overflow-wrap:anywhere;outline:0}.khc:focus{box-shadow:inset 0 0 0 2px #c9a227;background:#fffdf3;color:#2b1a20}.khh:focus{box-shadow:0 2px 0 #c9a227}
.khtb td:first-child .khc{text-align:center;font-weight:800}.khtb tr.on td{background:color-mix(in srgb,#c9a227 13%,var(--c))}.khtb tr.kt td{background:color-mix(in srgb,#b23a48 11%,var(--c))}
.khtb .khx{white-space:nowrap;padding:6px;border-right:0}.khtb td.khx button{border:1px solid var(--b);background:var(--k);color:var(--t);border-radius:8px;min-width:30px;padding:4px 6px;margin:1px;cursor:pointer;font:inherit;font-size:.85rem}.khtb td.khx button:disabled{opacity:.35;cursor:default}`;document.head.appendChild(st)})();
