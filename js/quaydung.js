/* ===== 🎬 Kế hoạch quay dựng · 19/12/2026 =====
   Tab trong ⚙ Quản trị: bảng kiểu Excel cho video TikTok / Facebook. Trang con: 📅 Lịch tuần · 📚 Kho chủ đề (chia theo 9 trụ cột) · 🧩 Dạng thức · 📌 Tham khảo.
   Sửa thẳng trong ô, dán cả vùng từ Excel, tải cả bộ về một file .xlsx (mỗi trang một sheet).
   Lưu như Kế hoạch bài giảng: qtPut("qd", <mã trang>, {cols,rows}) → Google Sheets, dự phòng trên máy. Bản gốc: data/quaydung.js.
   Dùng lại khTsv, khZip của js/kehoach.js. Nạp SAU kehoach.js và TRƯỚC giaovien.js (giáo viên cùng dạy không thấy tab này). ===== */
const QDG={s:"tuan",k:"k1",undo:[],last:null};
const QD_ST={"Chưa quay":"st0","Đã quay":"st1","Đã gửi Claude":"st2","Đã dựng":"st3","Đã đăng":"st4","Chưa làm":"st0","Có kịch bản nháp":"st5","Đã làm":"st4","Cần cô xác nhận":"st6"};
if(typeof QT!="undefined"&&!QT.d.qd){QT.d.qd={};try{const o=JSON.parse(localStorage.getItem("ct_qt")||"{}");if(o.d&&o.d.qd)QT.d.qd=o.d.qd}catch(e){}}
const qdKey=()=>QDG.s=="kho"?QDG.k:QDG.s,qdCopy=o=>JSON.parse(JSON.stringify(o));
const qdGetK=k=>{const o=QT.d.qd[k]||(typeof QD_DEF!="undefined"&&QD_DEF[k]);return o&&o.cols&&o.cols.length?{cols:qdCopy(o.cols),rows:qdCopy(o.rows||[])}:null};
const qdGet=()=>qdGetK(qdKey());
function qdPut(o){const n=JSON.stringify(o).length;if(n>45000){const m=$("qdmsg");if(m)m.textContent="Trang này quá dài, Google Sheets không nhận. Cô chuyển bớt dòng sang trang khác giúp em.";return false}
 qtPut("qd",qdKey(),o);const u=$("qdundo");if(u)u.disabled=!QDG.undo.length;const m=$("qdmsg");if(m)m.textContent="";return true}
const qdSnap=()=>{QDG.undo.push({key:qdKey(),o:qdGet()});if(QDG.undo.length>60)QDG.undo.shift();QDG.last=null};
function qdUndo(){const u=QDG.undo.pop();if(!u||!u.o)return;QDG.last=null;if(QD_KHO.includes(u.key)){QDG.s="kho";QDG.k=u.key}else QDG.s=u.key;qdPut(u.o);qdDraw()}
function qdDo(fn){const o=qdGet();if(!o)return;qdSnap();fn(o);qdPut(o);qdDraw()}
const qdAdd=i=>{qdDo(o=>o.rows.splice(i,0,o.cols.map(()=>"")));qdFocus(i,0)};
const qdDel=i=>qdDo(o=>{o.rows.splice(i,1)});
const qdMv=(i,d)=>qdDo(o=>{const j=i+d;if(j<0||j>=o.rows.length)return;[o.rows[i],o.rows[j]]=[o.rows[j],o.rows[i]]});
const qdAddC=()=>{qdDo(o=>{o.cols.push(["Cột mới",160]);o.rows.forEach(r=>r.push(""))})};
const qdDelC=c=>qdDo(o=>{if(o.cols.length<2)return;o.cols.splice(c,1);o.rows.forEach(r=>r.splice(c,1))});
const qdGo=s=>{QDG.s=s;QDG.last=null;qdDraw()},qdGoK=k=>{QDG.s="kho";QDG.k=k;QDG.last=null;qdDraw()};
/* chuyển một dòng của Kho sang trụ cột khác */
function qdMove(i,to){if(!to||to==QDG.k)return;const a=qdGet(),b=qdGetK(to);if(!a||!b)return;qdSnap();const r=a.rows.splice(i,1)[0];b.rows.push(b.cols.map((_,c)=>r[c]||""));
 qdPut(a);qtPut("qd",to,b);qdDraw()}

/* ---------- dán từ Excel ---------- */
function qdPaste(e){const d=e.clipboardData,t=d.getData("text/plain"),el=e.target.closest(".qdc");if(!el)return;e.preventDefault();
 const grid=/<table/i.test(d.getData("text/html"))||t.includes("\t"),T=grid?khTsv(t):null;
 if(!T||(T.length==1&&T[0].length==1)){document.execCommand("insertText",false,T?T[0][0]:t.replace(/\r\n?/g,"\n"));return}
 const r0=+el.dataset.r,c0=+el.dataset.c,o=qdGet();qdSnap();
 T.forEach((r,i)=>{while(o.rows.length<=r0+i)o.rows.push(o.cols.map(()=>""));r.forEach((v,j)=>{while(o.cols.length<=c0+j){o.cols.push(["Cột "+(o.cols.length+1),160]);o.rows.forEach(x=>x.push(""))}o.rows[r0+i][c0+j]=v})});
 qdPut(o);qdDraw();qdFocus(r0,c0)}

/* ---------- gõ trong ô ---------- */
const qdTxt=el=>el.innerText.replace(/\r/g,"").replace(/\n$/,"");
function qdIn(e){const el=e.target.closest(".qdc,.qdh");if(!el)return;const o=qdGet(),c=+el.dataset.c,id=qdKey()+el.className+el.dataset.r+"-"+c;
 if(QDG.last!=id){qdSnap();QDG.last=id}
 if(el.classList.contains("qdh"))o.cols[c][0]=qdTxt(el).replace(/\n/g," ");else{o.rows[+el.dataset.r][c]=qdTxt(el);qdTint(el)}qdPut(o)}
function qdKeyDn(e){const el=e.target.closest(".qdc,.qdh");if(!el||e.key!="Enter"||e.isComposing||e.keyCode==229)return;e.preventDefault();
 if(el.classList.contains("qdh")){qdFocus(0,+el.dataset.c);return}
 if(e.altKey||e.shiftKey)document.execCommand("insertText",false,"\n");else qdFocus(+el.dataset.r+1,+el.dataset.c)}
function qdFocus(r,c){const el=document.querySelector(`.qdc[data-r="${r}"][data-c="${c}"]`);if(!el)return;el.focus();const s=getSelection();s.selectAllChildren(el);s.collapseToEnd();el.scrollIntoView({block:"nearest",inline:"nearest"})}
function qdSize(){const o=qdGet();if(!o)return;let ch=false;document.querySelectorAll("#qd .qdw").forEach((d,i)=>{const w=Math.round(d.getBoundingClientRect().width);if(o.cols[i]&&Math.abs(w-o.cols[i][1])>3&&d.style.width){o.cols[i][1]=Math.max(48,w);ch=true}});if(ch){qdSnap();qdPut(o);qdDraw()}}
/* ô Trạng thái tô màu theo chữ */
const qdStC=o=>o.cols.findIndex(c=>/trạng thái/i.test(c[0]));
function qdTint(el){const td=el.parentNode;Object.values(QD_ST).forEach(k=>td.classList.remove(k));if(+el.dataset.c==qdStC(qdGet())){const k=QD_ST[qdTxt(el).trim()];if(k)td.classList.add(k)}}
function qdSet(i,v){qdDo(o=>{const c=qdStC(o);if(c>=0)o.rows[i][c]=v})}

/* ---------- vẽ ---------- */
function qdTop(){const S=[["tuan","📅 Lịch tuần"],["kho","📚 Kho chủ đề"],["dt","🧩 Dạng thức"],["tk","📌 Tham khảo"]];
 let h=qtSrvBar()+`<div class="row qdnav">${S.map(([k,t])=>`<button class="btn sm ${QDG.s==k?"":"o"}" onclick="qdGo('${k}')">${t}</button>`).join("")}<button class="btn sm" onclick="qdXlsx()">⬇ Tải Excel (cả bộ)</button></div>`;
 if(QDG.s=="kho")h+=`<div class="qdkho">${QD_KHO.map(k=>{const o=qdGetK(k),n=o?o.rows.length:0;return k=="kx"&&!n?"":`<button class="${QDG.k==k?"on":""}" onclick="qdGoK('${k}')">${gvE(QD_TEN[k])} <small>${n}</small></button>`}).join("")}</div>`;
 if(QDG.s=="tuan"){const o=qdGetK("tuan"),c=o?qdStC(o):-1,cnt=v=>o&&c>=0?o.rows.filter(r=>(r[c]||"").trim()==v).length:0;
  h+=`<div class="qdsum"><span class="st0">Chưa quay <b>${cnt("Chưa quay")}</b></span><span class="st1">Chờ dựng <b>${cnt("Đã quay")+cnt("Đã gửi Claude")}</b></span><span class="st3">Chờ đăng <b>${cnt("Đã dựng")}</b></span><span class="st4">Đã đăng <b>${cnt("Đã đăng")}</b></span></div>
<p class="ctx">Tối Chủ nhật chốt 10 video tuần sau. Quay xong đọc mã (vd. V022) ở đầu clip. Bấm nút trạng thái ở cuối dòng để chuyển: Chưa quay → Đã quay → Đã gửi Claude → Đã dựng → Đã đăng.</p>`}
 return h}
function qdHtml(){const o=qdGet(),ed=(()=>{const d=document.createElement("div");try{d.contentEditable="plaintext-only";return"plaintext-only"}catch(e){return"true"}})(),top=qdTop();
 const name=QDG.s=="kho"?QD_TEN[QDG.k]:QD_TEN[QDG.s];
 if(!o)return top+`<div class="card"><p>Trang này chưa có bảng.</p></div>`;
 const sc=qdStC(o),flow=["Chưa quay","Đã quay","Đã gửi Claude","Đã dựng","Đã đăng"];
 return top+`<div class="khbar"><h3 class="ab-h">${gvE(name)} · ${o.rows.length} dòng</h3><div class="row"><button class="btn o sm" onclick="qdAdd(${o.rows.length})">＋ Thêm dòng</button><button class="btn o sm" onclick="qdAddC()">＋ Thêm cột</button><button class="btn o sm" id="qdundo" onclick="qdUndo()" ${QDG.undo.length?"":"disabled"}>↶ Hoàn tác</button></div></div>
<p class="ctx">Bấm vào ô để sửa, trang tự lưu. Enter: xuống ô dưới. Alt + Enter: xuống dòng trong ô. Dán được cả vùng từ Excel.</p><p class="bad" id="qdmsg"></p>
<div class="khsc"><table class="khtb qdtb"><thead><tr>${o.cols.map((c,i)=>`<th><div class="khw qdw" style="width:${c[1]}px" onpointerup="qdSize()"><span class="khh qdh" contenteditable="${ed}" spellcheck="false" data-c="${i}">${gvE(c[0])}</span><button title="Xóa cột" aria-label="Xóa cột ${qtA(c[0])}" onclick="qdDelC(${i})">✕</button></div></th>`).join("")}<th class="khx"></th></tr></thead><tbody>
${o.rows.map((r,i)=>{const st=sc>=0?(r[sc]||"").trim():"",nx=QDG.s=="tuan"&&flow.includes(st)&&st!="Đã đăng"?flow[flow.indexOf(st)+1]:"";
 return `<tr>${o.cols.map((_,c)=>`<td class="${c==sc&&QD_ST[st]?QD_ST[st]:""}"><div class="khc qdc" contenteditable="${ed}" spellcheck="false" data-r="${i}" data-c="${c}">${gvE(r[c])}</div></td>`).join("")}<td class="khx">${nx?`<button class="qdnext" title="Chuyển trạng thái" onclick="qdSet(${i},'${nx}')">→ ${nx}</button>`:""}<button title="Chuyển lên" onclick="qdMv(${i},-1)" ${i?"":"disabled"}>↑</button><button title="Chuyển xuống" onclick="qdMv(${i},1)" ${i<o.rows.length-1?"":"disabled"}>↓</button><button title="Thêm dòng bên dưới" onclick="qdAdd(${i+1})">＋</button><button title="Xóa dòng" onclick="qdDel(${i})">🗑</button>${QDG.s=="kho"?`<select title="Chuyển sang trụ cột khác" onchange="qdMove(${i},this.value)"><option value="">Chuyển…</option>${QD_KHO.filter(k=>k!=QDG.k).map(k=>`<option value="${k}">${gvE(QD_TEN[k])}</option>`).join("")}</select>`:""}</td></tr>`}).join("")}</tbody></table></div>`}
function qdDraw(){const d=$("qd");if(!d){gvDraw();return}const s=d.querySelector(".khsc"),x=s?s.scrollLeft:0,y=s?s.scrollTop:0;d.innerHTML=qdHtml();const n=d.querySelector(".khsc");if(n){n.scrollLeft=x;n.scrollTop=y}}

/* ---------- tải .xlsx cả bộ (mỗi trang một sheet) ---------- */
function qdXlsxBlob(){const X=s=>String(s==null?"":s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),L=i=>(i>25?String.fromCharCode(64+Math.floor(i/26)):"")+String.fromCharCode(65+i%26);
 const H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',M="http://schemas.openxmlformats.org/",S=M+"spreadsheetml/2006/main",R=M+"officeDocument/2006/relationships",P=M+"package/2006/",T="application/vnd.openxmlformats-officedocument.spreadsheetml.";
 const keys=["tuan",...QD_KHO,"dt","tk"].filter(k=>{const o=qdGetK(k);return o&&(k!="kx"||o.rows.length)});
 const nm=k=>(QD_TEN[k]||k).replace(/[^\p{L}\p{N} .\-–&]/gu,"").trim().slice(0,31)||k;
 const cell=(v,r,c,s)=>`<c r="${L(c)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`;
 const sheet=o=>{const ht=r=>Math.min(400,16*Math.max(1,...r.map((v,c)=>String(v||"").split("\n").reduce((a,l)=>a+Math.max(1,Math.ceil([...l].reduce((n,x)=>n+(x>"\u2e80"?2:1),0)/(((o.cols[c]||[0,120])[1])/7))),0)))+6);
  return `${H}<worksheet xmlns="${S}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${o.cols.map((c,i)=>`<col min="${i+1}" max="${i+1}" width="${(c[1]/7).toFixed(1)}" customWidth="1"/>`).join("")}</cols><sheetData><row r="1" ht="24" customHeight="1">${o.cols.map((c,i)=>cell(c[0],1,i,1)).join("")}</row>${o.rows.map((r,i)=>`<row r="${i+2}" ht="${ht(r)}" customHeight="1">${o.cols.map((_,c)=>cell(r[c]||"",i+2,c,2)).join("")}</row>`).join("")}</sheetData><autoFilter ref="A1:${L(o.cols.length-1)}${o.rows.length+1}"/></worksheet>`};
 const b='<border><left/><right/><top/><bottom/></border><border>'+["left","right","top","bottom"].map(k=>`<${k} style="thin"><color rgb="FFD9C9B0"/></${k}>`).join("")+"</border>",al=h=>`<alignment vertical="${h?"center":"top"}" ${h?'horizontal="center" ':""}wrapText="1"/>`;
 const st=`${H}<styleSheet xmlns="${S}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF5C1730"/></patternFill></fill></fills><borders count="2">${b}</borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${al(1)}</xf><xf borderId="1" applyBorder="1" applyAlignment="1">${al(0)}</xf></cellXfs></styleSheet>`;
 const F=[["[Content_Types].xml",`${H}<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${T}sheet.main+xml"/>${keys.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="${T}worksheet+xml"/>`).join("")}<Override PartName="/xl/styles.xml" ContentType="${T}styles+xml"/></Types>`],
  ["_rels/.rels",`${H}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ["xl/workbook.xml",`${H}<workbook xmlns="${S}" xmlns:r="${R}"><sheets>${keys.map((k,i)=>`<sheet name="${X(nm(k))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets></workbook>`],
  ["xl/_rels/workbook.xml.rels",`${H}<Relationships xmlns="${P}relationships">${keys.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${R}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")}<Relationship Id="rId${keys.length+1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
  ["xl/styles.xml",st],...keys.map((k,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheet(qdGetK(k))])];
 return khZip(F)}
function qdXlsx(){const a=document.createElement("a");a.href=URL.createObjectURL(qdXlsxBlob());a.download="Ke hoach quay dung.xlsx";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

/* ---------- gắn tab ---------- */
if(typeof gvDraw=="function"&&typeof QT!="undefined"){const _g=gvDraw;gvDraw=function(){const on=GV.tab=="qd"&&!GV.stu;
 const a=document.activeElement,cu=on&&a&&a.classList.contains("qdc")?[a.dataset.r,a.dataset.c]:null,os=on&&document.querySelector("#qd .khsc"),sc=os?[os.scrollLeft,os.scrollTop]:null;
 if(on)GV.tab="tq";_g.apply(this,arguments);if(on)GV.tab="qd";
 const s=$("gv"),tb=s&&GV.data&&s.querySelector(".gvtabs");if(!tb)return;
 const b=document.createElement("button");b.textContent="🎬 Kế hoạch quay dựng";b.onclick=()=>{GV.stu=null;GV.tab="qd";gvDraw()};tb.appendChild(b);
 if(!on)return;tb.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));while(tb.nextSibling)tb.nextSibling.remove();
 const d=document.createElement("div");d.id="qd";d.innerHTML=qdHtml();s.appendChild(d);d.addEventListener("input",qdIn);d.addEventListener("keydown",qdKeyDn);d.addEventListener("paste",qdPaste);
 tb.scrollLeft=b.offsetLeft;const n=d.querySelector(".khsc");if(n&&sc){n.scrollLeft=sc[0];n.scrollTop=sc[1]}if(cu)qdFocus(cu[0],cu[1])}}
(function(){const st=document.createElement("style");st.textContent=`
.qdnav{margin:0 0 10px}.qdkho{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.qdkho button{border:1px solid var(--b);background:var(--c);color:var(--t);border-radius:999px;padding:5px 12px;cursor:pointer;font:inherit;font-size:.88rem}
.qdkho button.on{background:#5c1730;color:#fff;border-color:#5c1730}.qdkho small{opacity:.7;margin-left:2px}
.qdsum{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px}.qdsum span{border-radius:10px;padding:6px 12px;font-size:.92rem}.qdsum b{font-size:1.05rem;margin-left:4px}
#qdundo:disabled{opacity:.45}#qdmsg:empty{display:none}
.qdtb td.st0,.qdsum .st0{background:#eeeeee}.qdtb td.st1,.qdsum .st1{background:#d6e6ff}.qdtb td.st2{background:#cdefea}.qdtb td.st3,.qdsum .st3{background:#e8dcf7}.qdtb td.st4,.qdsum .st4{background:#d3f0d3}.qdtb td.st5{background:#fff1b8}.qdtb td.st6{background:#ffe0c2}
.qdtb td[class^="st"] .khc{color:#2b1a20;font-weight:600}
.qdtb td.khx .qdnext{background:#5c1730;color:#fff;border-color:#5c1730}.qdtb td.khx select{border:1px solid var(--b);border-radius:8px;padding:4px;margin:1px;font:inherit;font-size:.82rem;max-width:120px;background:var(--k);color:var(--t)}`;document.head.appendChild(st)})();
