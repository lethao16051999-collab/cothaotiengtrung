const LDS={1:LD1,2:LD2},LTS={1:LT1,2:LT2};let LD=LD1;
const GXIMG={"h2b1a":"img/gx/h2b1a.webp","h2b1b":"img/gx/h2b1b.webp","h2b2a":"img/gx/h2b2a.webp","h2b2b":"img/gx/h2b2b.webp","h2b3a":"img/gx/h2b3a.webp","h2b3b":"img/gx/h2b3b.webp","h2b4a":"img/gx/h2b4a.webp","h2b4b":"img/gx/h2b4b.webp","h2b5a":"img/gx/h2b5a.webp","h2b5b":"img/gx/h2b5b.webp","h2b6a":"img/gx/h2b6a.webp","h2b6b":"img/gx/h2b6b.webp","h2b7a":"img/gx/h2b7a.webp","h2b7b":"img/gx/h2b7b.webp","h2b8a":"img/gx/h2b8a.webp","h2b8b":"img/gx/h2b8b.webp","h2b9a":"img/gx/h2b9a.webp","h2b9b":"img/gx/h2b9b.webp","h2b10a":"img/gx/h2b10a.webp","h2b10b":"img/gx/h2b10b.webp","h2b11a":"img/gx/h2b11a.webp","h2b11b":"img/gx/h2b11b.webp"};

/* --- trạng thái & chấm --- */
let GX=null;
const gN=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/v/g,"u").replace(/[^a-z0-9一-鿿]/g,"");
const gH=s=>gN(s).replace(/儿/g,"");
const hasHan=s=>/[一-鿿]/.test(s||"");
const gxKey=()=>olLv+"-"+cur;
function gxInit(){const d=GXD[gxKey()];GX={k:gxKey(),so:d.so.map(it=>{let p;for(let k=0;k<12;k++){p=shuf(it.t.map((_,i)=>i));if(!it.ok.map(gH).includes(gH(p.map(i=>it.t[i].split("|")[0]).join(""))))break}return{pool:p,ch:[],st:null,first:null,show:false}}),tr:d.tr.map(()=>({v:"",st:null})),pc:d.pc.map(()=>({v:"",done:false}))}}
function gxTok(t,act){const[h,p]=t.split("|");return `<button class="tok" ${act}><span class="zh">${h}</span><small class="tpy">${p}</small></button>`}
function gxMv(k,from,i){const s=GX.so[k];if(s.st===true)return;s.st=null;if(from=="p")s.ch.push(s.pool.splice(i,1)[0]);else s.pool.push(s.ch.splice(i,1)[0]);rr()}
function gxSoCheck(k){const d=GXD[GX.k].so[k],s=GX.so[k];if(s.pool.length)return ask("Em hãy dùng hết các từ trước khi kiểm tra.",null,1);
 const a=gH(s.ch.map(i=>d.t[i].split("|")[0]).join(""));s.st=d.ok.map(gH).includes(a);if(s.first==null)s.first=s.st;gxSave();rr()}
function gxSoReset(k){const s=GX.so[k];s.pool=s.pool.concat(s.ch);s.ch=[];s.st=null;rr()}
function gxMatch(v,list,py){const x=gH(v);if(!x)return false;return list.some(a=>gH(a)===x)||(!!py&&gN(py)===gN(v))}
function gxTrCheck(k){const d=GXD[GX.k].tr[k],t=GX.tr[k];if(!gN(t.v))return ask("Em hãy nhập câu trả lời trước khi kiểm tra.",null,1);
 t.st=gxMatch(t.v,d.a.concat([d.r[0]]),d.r[1])?"ok":"self";gxSave();rr()}
function gxTrSelf(k,ok){GX.tr[k].st=ok?"sok":"sno";gxSave();rr()}
function gxPcSub(k){const t=GX.pc[k];if(!gN(t.v))return ask("Em hãy viết câu trả lời trước khi nộp.",null,1);t.done=true;rr()}
function gxSave(){const done=GX.so.every(s=>s.first!=null)&&GX.tr.every(t=>t.st&&t.st!="self");if(!done)return;
 const ok=GX.so.filter(s=>s.first).length+GX.tr.filter(t=>t.st=="ok"||t.st=="sok").length,n=GX.so.length+GX.tr.length;const r=ldN(cur);r.gp=Math.round(ok/n*100);svN(cur,r)}
function hasKw(v,m){const[h,py]=m;if(hasHan(v))return v.includes(h);const sq=gN(v);if(py.length>3)return sq.includes(py);
 const toks=String(v).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/v/g,"u").split(/[^a-z]+/).filter(Boolean);return toks.some(t=>t===py||t.startsWith(py)||t.endsWith(py))}
function gxPcFb(d,v){const han=hasHan(v),exact=d.r.some(r=>gH(r[0])===gH(v)||gN(r[1])===gN(v));
 let h=`<div class="ctx">Máy nhận diện: em nhập bằng <b>${han?"chữ Hán":"pinyin không dấu"}</b>.</div>`;
 if(exact)h+=`<div class="okt">✓ Câu của em khớp với câu tham khảo. Rất tốt!</div>`;
 else{h+=d.kw.map(g=>g.m.some(m=>hasKw(v,m))?`<div class="okt">✓ Em đã dùng ${g.l}.</div>`:`<div>💡 Gợi ý: thử dùng <b>${g.l}</b> trong câu.</div>`).join("");
  h+=`<div class="ctx">Câu mở có nhiều cách nói đúng, máy chỉ kiểm tra điểm ngữ pháp chính. Em đối chiếu với câu tham khảo bên dưới.</div>`}
 return h+`<div class="ans"><b>Câu tham khảo:</b>${d.r.map(r=>`<div class="bub ref"><div class="py">${r[1]}</div><div class="hz">${r[0]} ${bS(r[0])}</div><div class="vi">${r[2]}</div></div>`).join("")}</div>`}
function gxHtml(L){if(!GX||GX.k!=gxKey())gxInit();const d=GXD[GX.k];let h="";
 h+=`<div class="card note"><b>Dạng 1 · Sắp xếp từ thành câu</b><br>Chạm vào các từ theo đúng thứ tự để tạo thành câu hoàn chỉnh. Chạm vào từ đã chọn để bỏ ra.</div>`;
 h+=d.so.map((it,k)=>{const s=GX.so[k],ok=s.st===true,bad=s.st===false;
  return `<div class="card q ${ok?"ok":bad?"no":""}"><b>Câu ${k+1}.</b><div class="slots">${s.ch.map((i,j)=>gxTok(it.t[i],ok?"disabled":`onclick="gxMv(${k},'c',${j})"`)).join("")}</div><div class="bank">${s.pool.map((i,j)=>gxTok(it.t[i],`onclick="gxMv(${k},'p',${j})"`)).join("")}</div>
${ok?`<div class="okt">✓ Đúng rồi!</div><div class="zh hd">${it.f}</div><div class="py" style="color:var(--m)">${it.p}</div>`:bad?`<div class="bad">✗ Chưa đúng. ${it.e}</div>`:""}
<div class="row">${ok?"":`<button class="btn sm" onclick="gxSoCheck(${k})">Kiểm tra</button>`}${bad?`<button class="btn o sm" onclick="gxSoReset(${k})">↻ Làm lại câu này</button>${GX.redo?"":`<button class="btn o sm" onclick="GX.so[${k}].show=!GX.so[${k}].show;rr()">${s.show?"Ẩn":"Xem"} đáp án</button>`}`:""}</div>
${bad&&s.show?`<div class="ans"><span class="zh hd">${it.f}</span><br><span class="py">${it.p}</span></div>`:""}</div>`}).join("");
 h+=`<div class="card note"><b>Dạng 2 · Dịch Việt → Trung</b><br>Gõ câu tiếng Trung bằng <b>chữ Hán</b> (hoặc pinyin không dấu, ví dụ: <i>women haishi dache qu ba</i>). Không cần gõ dấu câu.</div>`;
 h+=d.tr.map((it,k)=>{const t=GX.tr[k],st=t.st;
  return `<div class="card dt ${st=="ok"||st=="sok"?"ok":st=="sno"?"no":""}"><b>${k+1}.</b> ${it.vi}<input value="${esc(t.v)}" oninput="GX.tr[${k}].v=this.value" placeholder="Nhập câu tiếng Trung" autocomplete="off" autocapitalize="off" ${st&&st!="self"?"disabled":""}>
${st=="ok"?`<div class="okt">✓ Đúng rồi!</div>`:""}
${st=="self"?`<div class="ans">Câu của em chưa khớp với các đáp án mẫu. Có thể em vẫn đúng nhưng dùng cách nói khác, máy không chấm chắc chắn được. Em tự đối chiếu nhé:</div>`:""}
${st?`<div class="ans"><b>Đáp án tham khảo:</b> <span class="zh hd">${it.r[0]}</span> ${bS(it.r[0])}<br><span class="py" style="color:var(--m)">${it.r[1]}</span></div>`:""}
${st=="self"?`<div class="row"><button class="btn sm" onclick="gxTrSelf(${k},1)">✓ Câu em đúng ý</button><button class="btn o sm" onclick="gxTrSelf(${k},0)">✗ Câu em chưa đúng</button></div>`:""}
${st=="sok"?`<div class="okt">✓ Em tự xác nhận câu đúng ý.</div>`:st=="sno"?`<div class="bad">Ghi nhận: cần xem lại câu này.</div>`:""}
<div class="row">${!st?`<button class="btn sm" onclick="gxTrCheck(${k})">Kiểm tra</button>`:st=="self"?`<button class="btn o sm" onclick="gxTrCheck(${k})">Kiểm tra lại</button>`:`<button class="btn o sm" onclick="GX.tr[${k}].st=null;GX.tr[${k}].v='';rr()">↻ Làm lại</button>`}</div></div>`}).join("");
 h+=`<div class="card note"><b>Dạng 3 · Miêu tả tranh và xử lý tình huống</b><br>Xem tranh, đọc yêu cầu rồi viết câu tiếng Trung bằng <b>chữ Hán</b> hoặc <b>pinyin không dấu</b> (ví dụ: <i>wo rang ta zai jia xuexi</i>). Câu tham khảo hiện sau khi nộp.</div>`;
 h+=d.pc.map((it,k)=>{const t=GX.pc[k],src=it.img&&(GXIMG[it.img]||"img/gx/"+it.img+".webp");
  return `<div class="card"><b>Tranh ${k+1}.</b><div class="gxpic">${src?`<img src="${src}" alt="Tranh ${k+1} trong giáo trình">`:`<div class="gxph">🖼️<br>Khung ảnh trống<br><small>${it.ph||"Cô chèn ảnh vào đây"}</small></div>`}</div>
<p class="goal">${it.req}</p><textarea class="tin" rows="2" oninput="GX.pc[${k}].v=this.value" placeholder="Viết câu tiếng Trung (chữ Hán hoặc pinyin không dấu)" autocomplete="off" autocapitalize="off" ${t.done?"disabled":""}>${esc(t.v)}</textarea>
${t.done?gxPcFb(it,t.v)+`<div class="row"><button class="btn o sm" onclick="GX.pc[${k}].done=false;rr()">✎ Sửa câu trả lời</button></div>`:`<div class="row"><button class="btn sm" onclick="gxPcSub(${k})">Nộp câu trả lời</button></div>`}</div>`}).join("");
 const nS=GX.so.filter(s=>s.first!=null).length,nT=GX.tr.filter(t=>t.st&&t.st!="self").length,tot=GX.so.length+GX.tr.length;
 if(nS+nT==tot){const ok=GX.so.filter(s=>s.first).length+GX.tr.filter(t=>t.st=="ok"||t.st=="sok").length,pct=Math.round(ok/tot*100);
  h+=`<div class="card res"><div class="big ${pct>=80?"ok":"no"}">${pct}%</div><p style="text-align:center">Dạng 1 + 2: ${ok}/${tot} câu đúng (dạng 1 tính lần kiểm tra đầu tiên). Dạng 3 là bài mở, không tính điểm.</p><div class="row c"><button class="btn o" onclick="GX=null;rr()">↻ Làm lại toàn bộ</button>${nextBtn("gp")}</div></div>`}
 else h+=`<p class="ctx">Đã làm ${nS+nT}/${tot} câu tính điểm (dạng 1 và 2).</p>`;
 return h}


/* ===== Lưu tiến độ (trên máy này) ===== */
const ldN=n=>{try{const o=JSON.parse(localStorage.getItem("ct_hsk"+olLv+"_b"+n)||"{}");if(o.nsk){delete o.nsk;delete o.ns}return o}catch(e){return {}}};
const svN=(n,o)=>{try{localStorage.setItem("ct_hsk"+olLv+"_b"+n,JSON.stringify(o))}catch(e){}};
/* ===== Âm thanh ===== */
let zhVs=[],zhV=null,VPREF="",VRATE=.85,vOpen=false;try{VPREF=localStorage.getItem("ct_voice")||"";VRATE=+localStorage.getItem("ct_rate")||.85}catch(e){}
/* Xếp hạng giọng: ưu tiên giọng nữ tự nhiên (neural) tiếng Phổ thông */
const vScore=v=>{const n=v.name;let s=0;
 if(/zh[-_]?(CN|Hans)|cmn/i.test(v.lang))s+=20;else if(/HK|yue/i.test(v.lang))s-=80;else if(/TW/i.test(v.lang))s-=8;
 if(/Natural|Online|Neural/i.test(n))s+=50;if(/Premium|Enhanced|增强|高级|优化/i.test(n))s+=40;if(/Google/i.test(n))s+=30;
 if(/Xiaoxiao|Xiaoyi|Xiaohan|Xiaomo|Xiaoxuan|Xiaoyan|Xiaorui|Xiaoshuang|Tingting|Ting-Ting|Lili|Lilian|Yaoyao|Huihui|Meijia|Yu-shu|Shanshan|婷婷|晓晓|晓伊|瑶瑶|慧慧|美佳/i.test(n))s+=15;
 if(/Kangkang|Yunxi|Yunjian|Yunyang|Yunze|Yunfeng|Yunhao|Yunxia|Li-mu|Liang|云/i.test(n))s-=35;return s};
const vMale=v=>/Kangkang|Yunxi|Yunjian|Yunyang|Yunze|Yunfeng|Yunhao|Yunxia|Li-mu|Liang|云/i.test(v.name);
const vLab=v=>v.name.replace(/^Microsoft\s+/,"").replace(/\s*-\s*Chinese.*$/i,"").replace(/\(Natural\)/i,"")+(/HK|yue/i.test(v.lang)?" (Quảng Đông)":vMale(v)?" (nam)":"")+(vScore(v)>=50?" ★ tự nhiên":"");
function voices(){try{zhVs=speechSynthesis.getVoices().filter(v=>/^(zh|cmn)/i.test(v.lang)).sort((a,b)=>vScore(b)-vScore(a));zhV=zhVs.find(v=>v.name==VPREF)||zhVs[0]||null}catch(e){}}
try{voices();speechSynthesis.onvoiceschanged=()=>{const n=zhVs.length;voices();if(zhVs.length!=n&&(cur||tcur)&&vOpen)rr()}}catch(e){}
function setV(n){VPREF=n;try{localStorage.setItem("ct_voice",n)}catch(e){}voices();say("你好，我叫王一雪。很高兴认识你。")}
function setR(r){VRATE=+r;try{localStorage.setItem("ct_rate",r)}catch(e){}say("你好，我叫王一雪。很高兴认识你。")}
function vTog(){vOpen=!vOpen;const p=$("vpanel");if(p)p.hidden=!vOpen}
const vBtn=()=>`<button class="vbtn" onclick="vTog()">🔊 Giọng đọc</button>`;
function vBar(){voices();return `<div class="card vset" id="vpanel" ${vOpen?"":"hidden"}><div style="display:flex;justify-content:space-between;align-items:center"><b>🔊 Giọng đọc · tốc độ</b><button class="btn o sm" onclick="vTog()">Đóng</button></div><div class="row">
<select class="tin" style="flex:2;min-width:180px" onchange="setV(this.value)">${zhVs.length?zhVs.map(v=>`<option value="${esc(v.name)}" ${zhV&&v.name==zhV.name?"selected":""}>${esc(vLab(v))}</option>`).join(""):`<option>Giọng mặc định của máy</option>`}</select>
<select class="tin" style="flex:1;min-width:110px" onchange="setR(this.value)">${[[.7,"Chậm"],[.85,"Vừa"],[1,"Bình thường"]].map(o=>`<option value="${o[0]}" ${Math.abs(VRATE-o[0])<.01?"selected":""}>${o[1]}</option>`).join("")}</select>
<button class="btn o sm" onclick="say('你好，我叫王一雪。很高兴认识你。')">▶ Nghe thử</button></div>
<small class="ctx">Giọng đọc lấy từ máy của em. Giọng có ★ nghe tự nhiên nhất. Máy tính: mở trang bằng <b>Microsoft Edge</b> (giọng Xiaoxiao) hoặc <b>Google Chrome</b> (giọng Google). iPhone/iPad: vào Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói › Tiếng Trung, tải giọng <b>Tingting (Nâng cao)</b>.</small></div>`}
let SPK=[];const S=t=>(SPK.push(t),SPK.length-1);
/* Số điện thoại (từ 8 chữ số trở lên) đọc từng số, 1 đọc yāo (幺) */
const ttsFix=x=>String(x).replace(/\+?\d[\d ]{6,}\d/g,m=>m.replace(/\+/g,"").trim().replace(/\d/g,d=>"零幺二三四五六七八九"[d]).replace(/ +/g,"，"));
function say(t){const k=typeof t=="object"?t.k:null,x=ttsFix(typeof t=="object"?t.t:t);
 if(k&&AUD[k]){try{new Audio(AUD[k]).play();return}catch(e){}}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang=zhV?zhV.lang:"zh-CN";u.rate=VRATE;u.pitch=.95;if(zhV)u.voice=zhV;speechSynthesis.speak(u)}catch(e){ask("Trình duyệt này chưa hỗ trợ đọc tiếng Trung.",null,1)}}
function spk(n){plStop();say(SPK[n])}
/* ===== Trình phát "Nghe cả bài": đọc lần lượt từng câu, tạm dừng / nghe tiếp / dừng ===== */
let PL=null,PLT=0;
const plSrc=i=>{const L=LD[cur];if(i==="r")return{a:L.rhyme.a,l:L.rhyme.l.map(y=>y[0])};const x=L.texts[i];return{a:x.a,l:x.l.map(y=>y[1])}};
function pbHtml(i){const on=PL&&PL.i===i,st=on?PL.st:null,n=plSrc(i).l.length;
 return `${st=="play"?`<button class="btn sm" onclick="plPause()">⏸ Tạm dừng</button>`:`<button class="btn sm" onclick="plPlay(${JSON.stringify(i).replace(/"/g,"'")})">▶ ${st=="pause"?"Nghe tiếp":"Nghe cả bài"}</button>`}${on?`<button class="btn o sm" onclick="plStop()">⏹ Dừng</button><small class="ctx">${PL.aud?(st=="play"?"Đang phát…":"Đã tạm dừng"):`Câu ${Math.min(PL.j+1,n)}/${n}`}</small>`:""}`}
function plUI(){document.querySelectorAll(".bub.play").forEach(e=>e.classList.remove("play"));
 document.querySelectorAll(".pbar").forEach(e=>{const i=e.id=="pbr"?"r":+e.id.slice(2);e.innerHTML=pbHtml(i)});
 if(PL&&!PL.aud){const b=document.getElementById("bub"+PL.i+"-"+PL.j);if(b){b.classList.add("play");if(PL.st=="play")b.scrollIntoView({block:"nearest",behavior:"smooth"})}}}
function plPlay(i){if(PL&&PL.i===i&&PL.st=="pause"){PL.st="play";if(PL.aud){PL.aud.play();plUI()}else plNext();return}
 plStop();const src=plSrc(i);PL={i,j:0,st:"play"};
 if(src.a&&AUD[src.a]){try{const a=new Audio(AUD[src.a]);PL.aud=a;a.onended=()=>plStop();a.play();plUI();return}catch(e){PL.aud=null}}
 plNext()}
function plNext(){if(!PL||PL.st!="play")return;const l=plSrc(PL.i).l;if(PL.j>=l.length)return plStop();plUI();
 const tk=++PLT;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(ttsFix(l[PL.j]));u.lang=zhV?zhV.lang:"zh-CN";u.rate=VRATE;u.pitch=.95;if(zhV)u.voice=zhV;
  u.onend=()=>{if(tk!==PLT||!PL||PL.st!="play")return;PL.j++;setTimeout(()=>{if(tk===PLT)plNext()},450)};
  u.onerror=u.onend;PL.u=u;speechSynthesis.speak(u)}catch(e){plStop();ask("Trình duyệt này chưa hỗ trợ đọc tiếng Trung.",null,1)}}
function plPause(){if(!PL)return;PL.st="pause";PLT++;if(PL.aud)PL.aud.pause();else try{speechSynthesis.cancel()}catch(e){}plUI()}
function plStop(){if(!PL)return;PLT++;if(PL.aud){try{PL.aud.pause()}catch(e){}}else try{speechSynthesis.cancel()}catch(e){}PL=null;plUI()}

const bS=(t,l="🔊")=>`<button class="snd" onclick="event.stopPropagation();spk(${S(t)})">${l}</button>`;
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const np=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z一-鿿]/g,"");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
function simi(a,b){if(!b.length)return 0;const d=Array(a.length+1).fill(0).map(()=>Array(b.length+1).fill(0));for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=a[i-1]==b[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);return Math.round(d[a.length][b.length]/b.length*100)}
/* So sánh bài gõ với đáp án: tô đỏ chữ gõ sai/thừa, tô xanh chữ đúng/còn thiếu ở đáp án, kèm dòng "Sai 1 chữ: 经 → 轻".
   dfHtml(han, py, typed): gõ chữ Hán thì so với han; gõ pinyin thì so từng chữ cái với py (bỏ dấu thanh). */
const dfIsH=c=>/[一-鿿]/.test(c);
const dfTk=(s,h)=>[...String(s||"")].map(c=>({c,k:h?(dfIsH(c)?c:""):np(c)}));
function dfAlign(a,b){const n=a.length,m=b.length,d=Array(n+1).fill(0).map(()=>Array(m+1).fill(0));
 for(let i=0;i<=n;i++)d[i][0]=i;for(let j=0;j<=m;j++)d[0][j]=j;
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)d[i][j]=Math.min(d[i-1][j-1]+(a[i-1]==b[j-1]?0:1),d[i-1][j]+1,d[i][j-1]+1);
 const A=Array(n).fill("ok"),B=Array(m).fill("ok"),ops=[];let i=n,j=m;
 while(i>0||j>0){if(i>0&&j>0&&a[i-1]==b[j-1]&&d[i][j]==d[i-1][j-1]){i--;j--}
  else if(j>0&&d[i][j]==d[i][j-1]+1){B[j-1]="ext";ops.unshift(["e",b[j-1]]);j--}
  else if(i>0&&d[i][j]==d[i-1][j]+1){A[i-1]="mis";ops.unshift(["m",a[i-1]]);i--}
  else{A[i-1]="sub";B[j-1]="sub";ops.unshift(["s",b[j-1],a[i-1]]);i--;j--}}
 return {A,B,ops,dist:d[n][m]}}
function dfLine(T,cls){let k=0;return T.map(t=>t.k?`<span class="df-${cls[k++]}">${esc(t.c)}</span>`:esc(t.c)).join("")}
function dfHtml(han,py,typed){const v=String(typed||"").trim();if(!v)return `<div class="dfx"><small>Em chưa gõ câu này.</small></div>`;
 const h=dfIsH(v)||!py,M=dfTk(h?han:py,h),S=dfTk(v,h),a=M.filter(t=>t.k).map(t=>t.k),b=S.filter(t=>t.k).map(t=>t.k);
 if(!b.length)return `<div class="dfx"><small>${h?"Câu này cần gõ chữ Hán.":"Em chưa gõ chữ nào đọc được."}</small></div>`;
 const R=dfAlign(a,b);if(!R.dist)return "";
 let sum="";if(h&&R.dist<=Math.max(3,Math.ceil(a.length/3))){const s=R.ops.filter(o=>o[0]=="s"),m=R.ops.filter(o=>o[0]=="m"),e=R.ops.filter(o=>o[0]=="e"),p=[];
  if(s.length)p.push(`sai ${s.length} chữ: `+s.map(o=>`<span class="zh"><span class="df-sub">${esc(o[1])}</span> → <span class="df-g">${esc(o[2])}</span></span>`).join(", "));
  if(m.length)p.push(`thiếu `+m.map(o=>`<span class="zh df-g">${esc(o[1])}</span>`).join(" "));
  if(e.length)p.push(`thừa `+e.map(o=>`<span class="zh df-sub">${esc(o[1])}</span>`).join(" "));
  sum=p.join(" · ");sum=sum.charAt(0).toUpperCase()+sum.slice(1)}
 else if(h)sum=`Khác đáp án ${R.dist} chữ`;else sum="Phần tô đỏ là chỗ gõ sai hoặc thừa";
 return `<div class="dfx"><div class="dfs">🔎 ${sum}</div><div class="dfr"><span class="dfl">Em gõ:</span> <span class="${h?"zh":""}">${dfLine(S,R.B)}</span></div><div class="dfr"><span class="dfl">Đáp án:</span> <span class="${h?"zh":""}">${dfLine(M,R.A.map(c=>c=="sub"?"g":c))}</span></div></div>`}

/* ===== Danh sách bài ===== */
let cur=null,tcur=null,ltab="bk",fcI=0,fcShow=false;
function rr(){plStop();if(window.vdStop)vdStop();SPK=[];drawOl();drawTs();crumbDraw()}
function setLv(l){olLv=l;window.NVOPEN=false;window.VDOPEN=false;LD=LDS[l]||{};cur=null;tcur=null;rr()}
function avgOf(r){const v=["fc","gp","dt","ns"].map(k=>r[k]).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null}
function lessons(mode){return `<div class="lessons">${mode=="ol"&&window.NVH&&NVH[olLv]?NVH[olLv].card():""}${mode=="ol"&&window.VDH&&VDH[olLv]?VDH[olLv].card():""}${Array.from({length:LV[olLv]},(_,k)=>{const n=k+1,ok=!!LD[n],t=LTS[olLv]&&LTS[olLv][k]?LTS[olLv][k].split("|"):null,r=ok?ldN(n):{};
 const sc=mode=="ts"?r.test:avgOf(r);
 return `<div class="ls ${ok?"go":""}" ${ok?`onclick="${mode=="ts"?"openTest":"openL"}(${n})"`:""}><b>Bài ${n}</b>${t?`<span class="zh lt" title="${t[1]}">${t[0]}</span>`:""}<small>${ok?(sc!=null?`<i class="sc ${sc>=80?"ok":"no"}">${sc}%</i>`:(mode=="ts"?"Làm test →":"Vào học →")):"Sắp ra mắt"}</small></div>`}).join("")}</div>`}
function drawOl(){if(cur){$("lp-ol").innerHTML=lessonView();return}
 if(window.NVOPEN&&window.NVH&&NVH[olLv]){$("lp-ol").innerHTML=NVH[olLv].view();return}
 if(window.VDOPEN&&window.VDH&&VDH[olLv]){$("lp-ol").innerHTML=VDH[olLv].view();return}
 const cv=document.querySelectorAll("img.bk")[olLv-1];
 $("lp-ol").innerHTML=lvBar()+`<div class="bookrow">${cv?`<img class="bk" src="${cv.src}" alt="Bìa giáo trình New HSK ${olLv}">`:""}<div class="card"><b>Mỗi bài ôn gồm:</b><br>${PARTS.map((p,k)=>`<span class="pill">${k+1}. ${p}</span>`).join("")}<p>Cuối bài, hệ thống tổng kết kết quả. Phần nào dưới 80% sẽ được ghi rõ để ôn lại.</p><small style="color:var(--sub)">Tiến độ lưu trên máy này.</small></div></div>`+lessons("ol")}
function drawTs(){if(tcur){$("lp-ts").innerHTML=testView();return}
 $("lp-ts").innerHTML=lvBar()+`<div class="card"><b>Bài test nhanh HSK ${olLv} theo bài</b><p>Kiểm tra vận dụng: sắp xếp câu, nghe hiểu, nói theo tình huống. 15 điểm, đạt từ 12/15 (80%).</p></div>`+lessons("ts")}

/* ===== Trang bài học ===== */
const LTB0=[["bk","📖 Bài khóa"],["fc","🃏 Flashcard"],["gp","📐 Ngữ pháp · Mẫu câu"],["dt","🎧 Nghe chép"],["ns","🗣 Luyện nói"],["tn","📝 Test nhanh"],["sum","📈 Xem tiến độ hiện tại"]],LTABS=[];
/* Bài nào có warm (Khởi động) / act (Hoạt động trên lớp) thì tự thêm phần tương ứng */
function setTabs(L){LTABS.length=0;if(L&&L.warm)LTABS.push(["wu","🔥 Khởi động"]);LTB0.forEach(t=>{LTABS.push(t);if(t[0]=="ns"&&L&&L.act)LTABS.push(["hd","🎭 Hoạt động"]);if(t[0]=="ns"&&L&&L.vd)LTABS.push(["vd","🎙 Vấn đáp"])})}
setTabs(null);
function openL(n){cur=n;window.NVOPEN=false;setTabs(LD[n]);ltab=LD[n]&&LD[n].warm?"wu":"bk";WU={};ACR={};ACS={};ACRL={};fcI=0;fcShow=false;DTV={};DTR={};DTD=false;NSR={};NSH={};NSM={};nsS=0;delete QS.gp;GX=null;rr();scrollTo(0,0)}
function closeL(){cur=null;rr()}
function lt(t){ltab=t;rr();const e=$("ltabs");if(e)e.scrollIntoView({block:"nearest"})}
function lessonView(){const L=LD[cur],r=ldN(cur);setTabs(L);if(!LTABS.some(t=>t[0]==ltab))ltab="bk";
 return `
<div class="lhead"><span class="no">${cur}</span><div><small>HSK ${olLv} · Bài ${cur}</small><div class="zh lt2">${L.t}</div><small>${L.tp}</small><div>${L.vi}</div></div>${vBtn()}</div>
${vBar()}<div class="stb" id="ltabs">${LTABS.map(t=>`<button class="${t[0]==ltab?"on":""}" onclick="lt('${t[0]}')">${t[1]}${tsc(r,t[0])!=null?` <i class="sc ${tsc(r,t[0])>=80?"ok":"no"}">${tsc(r,t[0])}%</i>`:""}</button>`).join("")}</div>
${pvBar()}<div class="stack ${hidePy?"hidepy":""} ${hideVi?"hidevi":""}" id="lbody">${({wu:vWu,hd:vHd,vd:(L,r)=>window.vVd?vVd(L,r):"",bk:vBk,fc:vFc,gp:vGp,dt:vDt,ns:vNs,dv:(L,r)=>window.vDv?vDv(L,r):"",tn:vTn,sum:vSum})[ltab](L,r)}</div>`}
const nextBtn=k=>{const i=LTABS.findIndex(t=>t[0]==k);return i<LTABS.length-1?`<button class="btn" onclick="lt('${LTABS[i+1][0]}')">Tiếp: ${LTABS[i+1][1]} →</button>`:""};
/* Phần "Test nhanh" trong mục lục bài: giới thiệu + nút vào bài test (điểm lấy từ r.test) */
const tsc=(r,k)=>k=="tn"?r.test:r[k];
function vTn(L,r){const t=r.test;
 return `<div class="card" style="text-align:center"><div style="font-size:2.4rem">📝</div><h3 style="margin:.3rem 0">Test nhanh · Bài ${cur}</h3>
<p>Kiểm tra vận dụng toàn bài trong <b>${tMin(L)} phút</b>: nghe, sắp xếp câu, cấu trúc câu${tHasV(L)?" và gõ phiên âm từ vựng":""}.</p>
${t!=null?`<div class="big ${t>=80?"ok":"no"}">${t}%</div><p>Kết quả lần gần nhất${t>=80?" · ✓ Đạt":" · chưa đạt 80%, làm lại nhé"}</p>`:`<p style="color:var(--sub)">Em chưa làm test bài này.</p>`}
<div class="row c"><button class="btn" onclick="sub('ts');openTest(${cur})">${t!=null?"🔁 Làm lại":"▶ Bắt đầu"} Test nhanh Bài ${cur}</button></div></div>
<div class="row c">${nextBtn("tn")}</div>`}

let hidePy=false,hideVi=false;try{hidePy=localStorage.getItem("ct_hpy")=="1";hideVi=localStorage.getItem("ct_hvi")=="1"}catch(e){}
function pvT(k){if(k=="p")hidePy=!hidePy;else hideVi=!hideVi;try{localStorage.setItem("ct_hpy",hidePy?"1":"0");localStorage.setItem("ct_hvi",hideVi?"1":"0")}catch(e){}rr()}
const pvBar=()=>`<div class="pvbar"><span>Hiển thị:</span><button class="tg ${hidePy?"":"on"}" onclick="pvT('p')" aria-pressed="${!hidePy}">${hidePy?"☐":"☑"} Pinyin</button><button class="tg ${hideVi?"":"on"}" onclick="pvT('v')" aria-pressed="${!hideVi}">${hideVi?"☐":"☑"} Tiếng Việt</button><small>áp dụng cho mọi phần của bài</small></div>`;
function vBk(L){const sp=x=>`<div class="who"><b>${x}</b>${SPN[x][1]}</div>`;
 return (L.warm?"":`<div class="card note"><b>🎯 Mục tiêu</b><ul>${L.goals.map(g=>`<li>${g}</li>`).join("")}</ul></div>`)+`
<div>`+L.texts.map((x,i)=>`<div class="card"><h3>课文 ${i+1} · Bài khóa ${i+1}</h3><p class="ctx">📍 ${x.ctx}</p><div class="pbar" id="pb${i}">${pbHtml(i)}</div>
${x.l.map((y,j)=>`<div class="dl">${sp(y[0])}<div class="bub" id="bub${i}-${j}" onclick="spk(${S(y[1])})"><div class="py">${y[2]}</div><div class="hz">${y[1]}</div><div class="vi">${y[3]}</div></div></div>`).join("")}
<details><summary>Từ mới bài khóa ${i+1}</summary><table class="wt">${L.words.filter(w=>w[4]==i&&!(i==0&&w[2]=="danh từ riêng")||(i==0&&w[2]=="danh từ riêng")).filter(w=>w[4]==i).map(w=>`<tr><td class="zh">${w[0]} ${bS(w[0])}</td><td class="py">${w[1]}</td><td class="vi">${w[2]?`<small>${w[2]}</small> `:""}${w[3]}</td></tr>`).join("")}</table></details></div>`).join("")+
(L.rhyme?`<div class="card"><h3>跟读绕口令 · Cùng đọc bài vè</h3><p class="ctx">${L.rhyme.n||"Luyện phân biệt 4 thanh điệu với âm “ma”."}</p><div class="pbar" id="pbr">${pbHtml("r")}</div>${L.rhyme.l.map((y,j)=>`<div class="bub" id="bubr-${j}" style="margin-top:8px"><div class="py">${y[1]}</div><div class="hz">${y[0]}</div><div class="vi">${y[2]}</div></div>`).join("")}</div>`:"")+`</div>
<p class="ctx">🎧 Hiện đang dùng giọng đọc máy của trình duyệt. File nghe giáo trình sẽ được gắn vào sau. Chạm vào từng câu để nghe riêng câu đó.</p>`+nextBtn("bk")}

function vFc(L,r){const w=L.words[fcI],k=r.fck||{},n=L.words.length,m=Object.values(k).filter(x=>x).length;
 return `<div class="fc" onclick="fcShow=!fcShow;rr()">${fcShow?`<div><div class="h">${w[0]}</div><div class="py">${w[1]}</div><b class="vi">${w[3]}</b>${w[2]?`<br><small class="vi">(${w[2]})</small>`:""}${w[5]?`<br><span class="fctag">${w[5]}</span>`:""}</div>`:`<div><div class="h">${w[0]}</div>${w[5]?`<span class="fctag">${w[5]}</span><br>`:""}<small style="color:var(--sub)">Chạm để lật thẻ</small></div>`}</div>
<div class="row c">${bS(w[0],"🔊 Nghe")}<button class="btn o" onclick="fcNx(-1)">←</button><button class="btn" onclick="fcMk(1)">✓ Đã nhớ</button><button class="btn o" onclick="fcMk(0)">✗ Chưa nhớ</button><button class="btn o" onclick="fcNx(1)">→</button></div>
<p>Thẻ ${fcI+1}/${n} · Đã nhớ ${m}/${n}${r.fc==null?` · Đánh dấu đủ ${n} thẻ để tính điểm`:` · Điểm: <b>${r.fc}%</b>`}</p>
<div class="chips">${L.words.map((x,j)=>`${x[5]&&!(L.words[j-1]||[])[5]?`<span class="fcsep">Thẻ bổ sung · chữ trong bài khóa đã học + chữ ở phần ngữ pháp (không phải từ mới)</span>`:""}<span class="chip ${x[5]?"ex":""} ${k[j]===1?"ok":k[j]===0?"no":""} ${j==fcI?"cur":""}" onclick="fcI=${j};fcShow=false;rr()">${x[0]}</span>`).join("")}</div>
<div class="row"><button class="btn o sm" onclick="fcOnlyNo()">Chỉ ôn thẻ chưa nhớ</button></div>`+(r.fc!=null?nextBtn("fc"):"")}
function fcNx(d){const n=LD[cur].words.length;fcI=(fcI+d+n)%n;fcShow=false;rr()}
function fcMk(v){const r=ldN(cur),n=LD[cur].words.length;r.fck=r.fck||{};r.fck[fcI]=v;if(Object.keys(r.fck).length>=n)r.fc=Math.round(Object.values(r.fck).filter(x=>x).length/n*100);svN(cur,r);fcNx(1)}
function fcOnlyNo(){const k=ldN(cur).fck||{},n=LD[cur].words.length;for(let s=1;s<=n;s++){const j=(fcI+s)%n;if(k[j]!==1){fcI=j;fcShow=false;rr();return}}ask("Bạn đã nhớ hết các thẻ!",null,1)}

/* Trắc nghiệm dùng chung */
const QS={},QA={},QD={};
function prepQ(key,src){if(!QS[key]){QS[key]=src.map(q=>({q:q.q,s:q.s,c:q.o[0],e:q.e,o:shuf(q.o.slice())}));QA[key]={};QD[key]=false}return QS[key]}
function quizHtml(key,src){const qs=prepQ(key,src),a=QA[key],d=QD[key];let ok=0;
 const h=qs.map((q,i)=>{const right=a[i]!=null&&q.o[a[i]]===q.c;if(right)ok++;return `<div class="card q ${d?(right?"ok":"no"):""}"><b>Câu ${i+1}.</b> ${q.q} ${q.s?bS(q.s,"🔊 Nghe"):""}<div class="opts">${q.o.map((o,j)=>`<button class="opt ${a[i]===j?"sel":""} ${d&&o===q.c?"right":""}" ${d?"disabled":""} onclick="QA['${key}'][${i}]=${j};rr()">${OP(o)}</button>`).join("")}</div>${d?`<small class="ex">${right?"✓ Đúng.":"✗ Đáp án: "+q.c.split("|")[0]+"."} ${q.e||""}</small>`:""}</div>`}).join("");
 const pct=Math.round(ok/qs.length*100);
 return h+(d?`<div class="card res"><div class="big ${pct>=80?"ok":"no"}">${pct}%</div><p style="text-align:center">${ok}/${qs.length} câu đúng · ${pct>=80?"🎉 Đạt":"Chưa đạt 80%, xem lại các câu sai ở trên rồi làm lại nhé."}</p><div class="row c"><button class="btn o" onclick="delete QS['${key}'];rr()">↻ Làm lại</button></div></div>`
 :`<div class="row"><button class="btn" onclick="qDone('${key}')">Nộp bài</button><small style="color:var(--sub)">Đã chọn ${Object.keys(a).length}/${qs.length}</small></div>`)}
function qDone(key,f){const qs=QS[key],a=QA[key];if(!f&&Object.keys(a).length<qs.length)return ask("Còn câu chưa chọn. Vẫn nộp bài?",()=>qDone(key,1));
 QD[key]=true;const pct=Math.round(qs.filter((q,i)=>a[i]!=null&&q.o[a[i]]===q.c).length/qs.length*100);
 if(key[0]=="g"){const r=ldN(cur);r.gp=pct;svN(cur,r)}else{const n=+key.slice(1),r=ldN(n);r.test=pct;svN(n,r)}rr()}

function vGp(L){if(L.gpWip)return `<div class="card note">📐 <b>Mục Ngữ pháp · Mẫu câu của bài này đang được cô Thảo soạn lại</b> theo dạng luyện mới (nhớ công thức → sắp xếp → tạo câu) và sẽ cập nhật sớm. Em học các phần khác trước nhé.</div>`+nextBtn("gp");return `<div class="card note">${L.gpNote||"Bài 1 trong sách chưa có mục ngữ pháp riêng. Dưới đây là các mẫu câu trọng tâm cần nắm, kèm lỗi người Việt hay mắc."}</div>`+
 L.gp.map(g=>`<div class="card gpb"><h4>${g.h}</h4>${g.b}</div>`).join("")+`<h3 class="ab-h">Luyện tập</h3>`+(GXD[gxKey()]?gxHtml(L):quizHtml("gp",L.gq)+(QD.gp?nextBtn("gp"):""))}

let DTV={},DTR={},DTD=false;
function vDt(L,r){return `<div class="card note">Nghe từng câu rồi gõ lại cả câu bằng <b>pinyin không dấu</b> (ví dụ: <i>laoshi nin hao</i>) hoặc <b>chữ Hán</b>. Không cần gõ dấu câu. Mỗi câu nghe lại được nhiều lần.</div>`+
 L.dt.map((x,i)=>{const st=DTR[i];return `<div class="card dt ${DTD?(st?"ok":"no"):""}"><b>${i+1}.</b> ${bS(x[0],"🔊 Nghe")}<input value="${esc(DTV[i]||"")}" oninput="DTV[${i}]=this.value" placeholder="Gõ điều bạn nghe được" autocomplete="off" autocapitalize="off" ${DTD?"disabled":""}>${DTD?`<div class="ans">${st?"✓":"✗"} <span class="zh">${x[0]}</span> <span class="py">· ${x[1]}</span></div>${st?"":dfHtml(x[0],x[1],DTV[i])}`:""}</div>`}).join("")+
 (DTD?`<div class="card res"><div class="big ${r.dt>=80?"ok":"no"}">${r.dt}%</div><div class="row c"><button class="btn o" onclick="DTV={};DTR={};DTD=false;rr()">↻ Làm lại</button>${nextBtn("dt")}</div></div>`:`<button class="btn" onclick="dtCheck()">Chấm điểm</button>`)}
function dtCheck(){const L=LD[cur];let ok=0;L.dt.forEach((x,i)=>{const v=np(DTV[i]||"");DTR[i]=!!v&&(v===np(x[0])||v===np(x[1]));if(DTR[i])ok++});DTD=true;const r=ldN(cur);r.dt=Math.round(ok/L.dt.length*100);svN(cur,r);rr()}

const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let nsS=0,NSR={},NSH={},NSM={},recOn=null,srBlocked=false;
const nsAll=L=>L.sit.flatMap((x,si)=>x.turns.map((t,ti)=>({si,ti,t})));
const nsIdx=(L,si,ti)=>nsAll(L).findIndex(o=>o.si==si&&o.ti==ti);
function lcsMark(m,h){const a=[...m].filter(c=>/[一-鿿A-Za-z]/.test(c)),b=[...np(h)];const d=Array(a.length+1).fill(0).map(()=>Array(b.length+1).fill(0));
 for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)d[i][j]=a[i]==b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
 const ok=new Set();let i=0,j=0;while(i<a.length&&j<b.length){if(a[i]==b[j]){ok.add(i);i++;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++}
 let k=0;return [...m].map(c=>/[一-鿿A-Za-z]/.test(c)?`<span class="${ok.has(k++)?"g":"r"}">${c}</span>`:c).join("")}
function vNs(L,r){const k=r.nk||{},all=nsAll(L),S=L.sit[nsS];
 const done=si=>L.sit[si].turns.filter((t,ti)=>k[nsIdx(L,si,ti)]===1).length;
 return `<div class="card note">Đọc mục đích bằng tiếng Việt, tự nói câu tiếng Trung rồi bấm <b>🎤 Nói</b> để máy nghe và so với câu mẫu (đạt từ 70% là qua). Bí thì bấm <b>💡 Xem gợi ý</b> (từ khóa có pinyin) hoặc <b>👁 Xem mẫu</b>.${srWarn()?"<br>"+srWarn():""}</div>
<div class="stb sit">${L.sit.map((x,si)=>`<button class="${si==nsS?"on":""}" onclick="nsS=${si};rr()">${x.title}<i class="sc ${done(si)==x.turns.length?"ok":"no"}">${done(si)}/${x.turns.length}</i></button>`).join("")}</div>
<div class="card note"><b>${S.title}</b><br>📍 ${S.ctx}</div>`+
 S.turns.map((t,ti)=>{const n=nsIdx(L,nsS,ti),st=k[n],nm=SPN[t.w]||[t.w,""];
 return `<div class="card ns ${st===1?"ok":st===0?"no":""}"><div class="who2"><b class="zh">${t.w}</b> <small>${nm[0]} · ${nm[1]}</small></div><div class="goal">🎯 ${t.vi}</div>${nameHint(t.r[0])}
<div class="row"><button class="btn sm mic ${recOn===n?"rec":""}" onclick="rec(${n})">${recOn===n?"⏹ Nói xong":"🎤 Nói"}</button><button class="snd" onclick="NSH[${n}]=!NSH[${n}];rr()">💡 ${NSH[n]?"Ẩn":"Xem"} gợi ý</button><button class="snd" onclick="NSM[${n}]=!NSM[${n}];rr()">👁 ${NSM[n]?"Ẩn":"Xem"} mẫu</button></div>
${NSH[n]?`<div class="hints">${t.h.map(x=>`<span><b class="zh">${x[0]}</b><small>${x[1]}</small></span>`).join("")}</div>`:""}
${NSM[n]?`<div class="bub ref"><div class="py">${t.r[1]}</div><div class="hz">${t.r[0]}</div><div class="vi">${t.r[2]}</div>${bS(t.r[0],"🔊 Nghe mẫu")}</div>`:""}
<div class="out" id="nsr${n}">${NSR[n]||""}</div>
${!SR_OK()?`<div class="row"><button class="btn sm ${st===1?"":"o"}" onclick="nsMk(${n},1)">✓ Mình nói đúng</button><button class="btn sm ${st===0?"":"o"}" onclick="nsMk(${n},0)">✗ Chưa đúng</button></div>`:""}</div>`}).join("")+
 `<div class="row">${nsS<L.sit.length-1?`<button class="btn" onclick="nsS++;rr();$('ltabs').scrollIntoView()">Tình huống tiếp →</button>`:""}</div>`+
 (r.ns!=null?`<p>Điểm luyện nói: <b>${r.ns}%</b> (${Object.values(k).filter(x=>x===1).length}/${all.length} lượt đạt)</p>`+nextBtn("ns"):`<p style="color:var(--sub)">Điểm được tính khi đã nói đủ ${all.length} lượt của 4 tình huống.</p>`)}
function nsMk(i,v){const L=LD[cur],n=nsAll(L).length,r=ldN(cur);r.nk=r.nk||{};if(r.nk[i]!==1||v===1)r.nk[i]=v;if(Object.keys(r.nk).length>=n)r.ns=Math.round(Object.values(r.nk).filter(x=>x===1).length/n*100);svN(cur,r);rr()}
let curRec=null;
/* Máy nghe (sửa 22/10/2026): nghe liên tục, chỉ tự dừng khi em im lặng SR_SIL ms sau khi đã nói, hoặc chưa nói gì sau SR_WAIT ms; bấm ⏹ để dừng sớm. Điện thoại Android tự ngắt sau mỗi quãng nghỉ: trang tự mở nghe lại và nối chữ. */
const SR_SIL=3500,SR_WAIT=10000,SR_MAX=45000;
const srLiveHtml=()=>`<div class="srlive" style="background:#fff8e1;border:1px dashed #c9a227;border-radius:12px;padding:8px 12px;margin-top:6px">🎙 Máy đang nghe: <span id="srLive" class="zh hd">…</span><br><small>Cứ nói thong thả hết câu. Nói xong bấm <b>⏹ Nói xong</b> để chấm (hoặc im lặng khoảng 3 giây máy tự chấm).</small></div>`;
/* Sửa 27/10/2026 cho iPhone/iPad (lần 2). Nguyên nhân thường gặp trên iOS:
   1) phiên nghe cũ chưa nhả micro (abort() làm Safari kẹt) → lần 2 không thu được;
   2) giọng đọc mẫu vừa phát xong, Safari chưa chuyển sang chế độ thu âm;
   3) Siri / Đọc chính tả đang tắt (lỗi service-not-allowed), hoặc mở trang trong Zalo / Facebook (không có máy nghe).
   Cách xử lý: iOS chỉ dùng stop() (không abort), chờ phiên cũ kết thúc và chờ giọng đọc tắt hẳn rồi mới nghe; báo đúng lỗi;
   không có cách gõ thay (cô yêu cầu học viên phải nói, 27/10). */
const SR_IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const SR_INAPP=/Zalo|FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|musical_ly|TikTok|BytedanceWebview/i.test(navigator.userAgent);
let srInst=null,srBusy=false,srEndT=0;
const SR_OK=()=>!!SRC&&!srBlocked;
function srWarn(){if(SR_IOS&&(SR_INAPP||!SRC))return `<span class="warn">${SR_INAPP?"Em đang mở trang trong Zalo / Facebook nên không thu âm được. ":"Trình duyệt này không thu âm được. "}Bấm <b>⋯</b> (hoặc biểu tượng la bàn) › <b>Mở bằng Safari</b> rồi luyện nói. Trên iPad / iPhone cần bật <b>Siri</b> và <b>Đọc chính tả</b>.</span>`;if(SR_IOS)return "";
 return SR_OK()?"":`<span class="warn">Trình duyệt này chưa dùng được chức năng máy nghe. Mở bằng Google Chrome hoặc Microsoft Edge và cho phép micro.</span>`}
function srMsg(c){const m={
 deny:SR_IOS?"Safari chưa được phép dùng micro. Vào <b>Cài đặt › Safari › Micro</b> chọn <b>Hỏi</b> hoặc <b>Cho phép</b>, tải lại trang rồi thử lại.":"Trang chưa được phép dùng micro. Hãy cho phép micro (biểu tượng 🔒 cạnh địa chỉ trang) rồi thử lại.",
 "not-allowed":0,"service-not-allowed":SR_IOS?"iPhone/iPad cần bật <b>Siri</b> và <b>Đọc chính tả</b>: Cài đặt › Siri (bật) và Cài đặt chung › Bàn phím › Bật Đọc chính tả. Bật xong tải lại trang rồi bấm 🎤 lại.":"Trình duyệt không cho dùng máy nghe. Hãy mở bằng Chrome hoặc Edge.",
 "audio-capture":"Micro đang bị ứng dụng khác dùng (cuộc gọi, ghi âm, video…). Tắt ứng dụng đó rồi bấm 🎤 lại.",
 network:"Mạng yếu: máy nghe cần Internet. Kiểm tra mạng rồi bấm 🎤 lại.",
 "language-not-supported":"Máy chưa nghe được tiếng Trung. iPhone/iPad: thêm bàn phím Tiếng Trung (Giản thể) và bật Đọc chính tả.",
 nostart:"Máy nghe chưa khởi động được. Em đợi 1–2 giây rồi bấm 🎤 lại; vẫn không được thì tải lại trang.",
 cancel:"Đã hủy. Bấm 🎤 để nói lại.",
 nosr:SR_IOS?"Trình duyệt này không thu âm được. Mở trang bằng <b>Safari</b> (bấm ⋯ › Mở bằng Safari) rồi bấm 🎤 lại.":"Trình duyệt này không thu âm được. Mở bằng Google Chrome hoặc Microsoft Edge.",
 empty:"Chưa nghe thấy gì, bấm 🎤 nói lại nhé (nói to, rõ, gần micro)."};
 m["not-allowed"]=m.deny;return `<span class="bad">${m[c]||m.empty}${c&&!m[c]?` <small>(mã lỗi: ${esc(c)})</small>`:""}</span>`}
try{localStorage.removeItem("ct_srkb")}catch(e){}
function srListen(done,fail){
 if(!SRC)return fail("nosr");
 let txt="",sess="",segA=[],segS=[],heard=false,closed=false,s=null,kill=0,err="",started=false,wd=0;const t0=Date.now();let last=t0;
 if(srInst&&!SR_IOS){try{srInst.onend=srInst.onresult=srInst.onerror=null;srInst.abort()}catch(e){}srInst=null}
 let wait=0;
 try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();wait=SR_IOS?450:0}else speechSynthesis.cancel()}catch(e){}
 try{document.querySelectorAll("audio").forEach(a=>{if(!a.paused){a.pause();wait=Math.max(wait,SR_IOS?350:0)}})}catch(e){}
 if(SR_IOS){if(srBusy&&srInst){try{srInst.onresult=null;srInst.stop()}catch(e){}wait=Math.max(wait,700)}
  const gap=Date.now()-srEndT;if(gap<400)wait=Math.max(wait,400-gap)}
 const live=()=>{const el=document.getElementById("srLive");if(el)el.textContent=(typeof srFix=="function"?srFix(txt+sess):(txt+sess))||"…"};
 const shut=()=>{closed=true;clearInterval(tm);clearTimeout(kill);clearTimeout(wd);curRec=null;recOn=null};
 const finish=()=>{if(closed)return;shut();
  if(s){s.onresult=s.onerror=s.onend=null;if(SR_IOS){if(srBusy&&srInst===s){try{s.stop()}catch(e){}}}else{try{s.abort()}catch(e){}if(srInst===s)srInst=null}}
  const t=(txt+sess).trim(),sg=segA.concat(segS);if(t)return done(t,sg.length==1?sg[0].slice(1).map(x=>x.trim()).filter(x=>x&&x!=t):[]);
  const c=err&&err!="aborted"?err:(started||!SR_IOS?"empty":"nostart");
  if(/not-allowed/.test(c)&&!SR_IOS)srBlocked=true;fail(c=="not-allowed"?"deny":c)};
 const over=()=>{const now=Date.now();return now-t0>SR_MAX||(heard&&now-last>SR_SIL)||(!heard&&now-t0>SR_WAIT+wait)};
 let user=false;const halt=()=>{if(closed)return;user=true;try{s&&s.stop()}catch(e){}clearTimeout(kill);kill=setTimeout(finish,SR_IOS?1200:1500)};
 const go=()=>{if(closed)return;try{s=new SRC()}catch(e){err="nostart";return finish()}srInst=s;
  s.lang="zh-CN";s.continuous=!SR_IOS;s.interimResults=true;s.maxAlternatives=5;
  const mark=()=>{srBusy=false;srEndT=Date.now()};s.addEventListener("end",mark);s.addEventListener("error",mark);
  s.onstart=s.onaudiostart=()=>{started=true;srBusy=true};
  s.onresult=e=>{let f="",it="",sg=[];for(let j=0;j<e.results.length;j++){const R=e.results[j],r=R[0].transcript,al=Array.from(R,x=>x.transcript);if(R.isFinal){if(f&&r.startsWith(f)){f=r;sg=[al]}else{f+=r;sg.push(al)}}else it+=r}segS=sg;
   sess=f+it;if(sess.trim()){heard=true;last=Date.now()}live()};
  s.onerror=e=>{err=e.error||"";if(closed)return;if(/not-allowed/.test(err)&&!SR_IOS)return finish();if(SR_IOS){clearTimeout(kill);kill=setTimeout(finish,600)}};
  s.onend=()=>{if(closed)return;txt+=sess;sess="";segA=segA.concat(segS);segS=[];if(user||over()||SR_IOS||/not-allowed|audio-capture|language/.test(err))finish();else setTimeout(()=>{if(!closed)go()},120)};
  srBusy=true;try{s.start()}catch(e){srBusy=false;err="nostart";return finish()}
  if(SR_IOS)wd=setTimeout(()=>{if(!closed&&!started&&!heard){try{s.stop()}catch(e){}clearTimeout(kill);kill=setTimeout(finish,500)}},4500)};
 const tm=setInterval(()=>{if(!closed&&!user&&over())halt()},300);
 curRec={stop:halt};if(wait)setTimeout(go,wait);else go()}
function rec(i){if(curRec){try{curRec.stop()}catch(e){}return}
 const o=nsAll(LD[cur])[i],tgt=o.t.r[0];recOn=i;NSR[i]=srLiveHtml();rr();
 srListen((t,a)=>{const m=sayPct(t,tgt,a),ok=m>=70;
  NSR[i]=`<div>Máy nghe được: <span class="zh hd">${sayHeard(t,tgt,a)}</span></div><div>So với mẫu: <span class="zh hd">${sayMark(tgt,t,a)}</span> <small>(đỏ: thiếu hoặc sai âm · cam: đúng âm, sai thanh)</small></div><div class="${ok?"okt":"bad"}">${ok?"✓ Tốt lắm!":"✗ Chưa đúng mẫu, thử lại nhé"} · giống câu mẫu ${m}%</div>`;nsMk(i,ok?1:0)},
 k=>{NSR[i]=srMsg(k);rr()})}

/* ===== Khởi động: nhìn tranh chọn từ (L.warm) ===== */
let WU={};
function vWu(L){const W=L.warm,n=W.pics.length,ok=W.pics.filter((p,i)=>WU[i]===p[1]).length,sel=Object.keys(WU).length;
 return `${L.goals?`<div class="card note"><b>🎯 目标 · Mục tiêu bài học</b><ul>${L.goals.map(g=>`<li>${g}</li>`).join("")}</ul></div>`:""}
<div class="card"><h3>热身 · Khởi động</h3><p><span class="zh">${W.q}</span><br><span class="vi">${W.qv}</span></p>
<div class="wuw">${W.w.map(w=>`<span class="wuc" onclick="spk(${S(w[1])})"><b class="wul">${w[0]}</b><span class="zp"><span class="zh">${w[1]}</span><small>${w[2]}</small></span><span class="vi">${w[3]}</span></span>`).join("")}</div>
<p class="ctx">Chạm vào từ để nghe. Dưới mỗi tranh, chọn chữ cái của từ phù hợp.</p></div>
<div class="wug">${W.pics.map((p,i)=>{const v=WU[i],w=W.w.find(x=>x[0]==p[1]),st=v?(v==p[1]?"ok":"no"):"";
 return `<div class="card wup ${st}"><img src="img/gx/${p[0]}.webp" alt="Tranh ${i+1}" loading="lazy"><div class="wubs">${W.w.map(x=>`<button class="wub ${v==x[0]?"sel":""}" ${st=="ok"?"disabled":""} onclick="WU[${i}]='${x[0]}';rr()">${x[0]}</button>`).join("")}</div>
${st=="ok"?`<div class="okt">✓ ${w[0]} · <span class="zh">${w[1]}</span> <span class="py">${w[2]}</span> <span class="vi">· ${w[3]}</span> ${bS(w[1])}</div>`:st=="no"?`<div class="bad">✗ Chưa đúng, em chọn lại nhé.</div>`:""}</div>`}).join("")}</div>
${sel?`<div class="card res"><div class="big ${ok==n?"ok":"no"}">${ok}/${n}</div><p style="text-align:center">${ok==n?"🎉 Em đã nối đúng tất cả các tranh!":"Tranh viền đỏ là chưa đúng, em chọn lại nhé."}</p></div>`:""}
<div class="row"><button class="btn o sm" onclick="WU={};rr()">↻ Làm lại</button>${nextBtn("wu")}</div>`}

/* ===== Hoạt động trên lớp: đóng vai (L.act) ===== */
let ACR={},ACS={},ACRL={},HDT="";
function cpTxt(t){const done=()=>ask("Đã sao chép. Em dán vào Zalo để gửi cô nhé.",null,1);
 if(!String(t||"").trim())return ask("Em chưa viết gì để sao chép.",null,1);
 try{navigator.clipboard.writeText(t).then(done,()=>cpOld(t,done))}catch(e){cpOld(t,done)}}
function cpOld(t,cb){const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove();cb()}
function vHd(L){return `<div class="card note"><b>课堂活动 · Hoạt động trên lớp</b><br>Chọn vai của em. Lượt của bạn kia: chạm để nghe. Lượt của em: đọc gợi ý tiếng Việt, tự nói rồi bấm <b>🎤 Nói</b> (đạt từ 70%). Bí thì bấm <b>👁 Xem mẫu</b>. Muốn xem cả đoạn, chọn <b>Xem cả đoạn mẫu</b>.${srWarn()?"<br>"+srWarn():""}</div>`+
 L.act.map((A,ai)=>{const me=ACRL[ai]==null?null:ACRL[ai];
 return `<div class="card"><h3>${A.title}</h3><p class="ctx">📍 ${A.ctx}</p>${A.req?`<div class="bub ref"><div class="py">${A.req[1]}</div><div class="hz">${A.req[0]}</div><div class="vi">${A.req[2]}</div></div>`:""}
<p><b>Em đóng vai:</b></p><div class="row">${A.roles.map((r,ri)=>`<button class="btn sm ${me===ri?"":"o"}" onclick="ACRL[${ai}]=${ri};rr()"><span class="zh">${r}</span> · ${(SPN[r]||["",r])[1]}</button>`).join("")}<button class="btn sm ${me===null?"":"o"}" onclick="ACRL[${ai}]=null;rr()">Xem cả đoạn mẫu</button></div>
${A.l.map((y,j)=>{const k=ai+"-"+j,mine=me!==null&&y[0]==A.roles[me],nm=SPN[y[0]]||[y[0],""],st=ACS[k];
 if(!mine)return `<div class="dl"><div class="who"><b>${y[0]}</b>${nm[1]}</div><div class="bub" onclick="spk(${S(y[1])})"><div class="py">${y[2]}</div><div class="hz">${y[1]}</div><div class="vi">${y[3]}</div></div></div>`;
 return `<div class="card ns ${st===1?"ok":st===0?"no":""}"><div class="who2"><b class="zh">${y[0]}</b> <small>${nm[1]} (em)</small></div><div class="goal">🎯 ${y[4]}</div>${nameHint(y[1])}
<div class="row"><button class="btn sm mic ${recOn===k?"rec":""}" onclick="acRec(${ai},${j})">${recOn===k?"⏹ Nói xong":"🎤 Nói"}</button><button class="snd" onclick="NSM['${k}']=!NSM['${k}'];rr()">👁 ${NSM[k]?"Ẩn":"Xem"} mẫu</button></div>
${NSM[k]?`<div class="bub ref"><div class="py">${y[2]}</div><div class="hz">${y[1]}</div><div class="vi">${y[3]}</div>${bS(y[1],"🔊 Nghe mẫu")}</div>`:""}<div class="out">${ACR[k]||""}</div></div>`}).join("")}
${A.sub?`<details class="hdsub"><summary>💡 Gợi ý thay đổi để nói theo cách của nhóm em</summary>${A.sub.map(g=>`<p><b>${g[0]}</b></p><div class="hints">${g[1].map(x=>`<span onclick="spk(${S(x[0])})"><b class="zh">${x[0]}</b><small>${x[1]}</small><em class="vi">${x[2]}</em></span>`).join("")}</div>`).join("")}</details>`:""}
${A.note?`<p class="ctx">${A.note}</p>`:""}</div>`}).join("")+
 `<div class="card"><b>✍️ Đoạn đóng vai của nhóm em</b><p class="ctx">Hai bạn một nhóm: viết lại hoặc viết tiếp đoạn hội thoại (chữ Hán hoặc pinyin), luyện nói cùng nhau rồi sao chép gửi cô qua Zalo.</p><textarea class="tin hdta" rows="6" oninput="HDT=this.value" placeholder="${(a=>a&&a[1]?esc(a[0][0]+"："+a[0][1])+"&#10;"+esc(a[1][0])+"：……":"")((L.act[0]||{}).l)}">${esc(HDT)}</textarea><div class="row"><button class="btn sm" onclick="cpTxt(HDT)">📋 Sao chép bài</button></div></div>`+nextBtn("hd")}
function acRec(ai,j){if(curRec){try{curRec.stop()}catch(e){}return}
 const k=ai+"-"+j,tgt=LD[cur].act[ai].l[j][1];
 if(!SR_OK()){ACR[k]=`<span class="bad">Trình duyệt chưa dùng được micro. Mở bằng Chrome hoặc Edge và cho phép micro.</span>`;rr();return}
 recOn=k;ACR[k]=srLiveHtml();rr();
 srListen((t,a)=>{const m=sayPct(t,tgt,a),ok=m>=70;ACS[k]=ok?1:0;
  ACR[k]=`<div>Máy nghe được: <span class="zh hd">${sayHeard(t,tgt,a)}</span></div><div>So với mẫu: <span class="zh hd">${sayMark(tgt,t,a)}</span> <small>(đỏ: thiếu hoặc sai âm · cam: đúng âm, sai thanh)</small></div><div class="${ok?"okt":"bad"}">${ok?"✓ Tốt lắm!":"✗ Chưa đúng mẫu, thử lại nhé"} · giống câu mẫu ${m}%</div>`;rr()},
 x=>{ACR[k]=srMsg(x);rr()})}

const PN={fc:"Flashcard từ vựng",gp:"Ngữ pháp · Mẫu câu",dt:"Nghe chép chính tả",ns:"Luyện nói"};
function vSum(L,r){const ks=Object.keys(PN).filter(k=>!(L.gpWip&&k=="gp")),avg=avgOf(r),weak=ks.filter(k=>r[k]!=null&&r[k]<80),todo=ks.filter(k=>r[k]==null);
 const gpS=k=>k=="gp"&&r.gp==null?(r.gps=="cho"?"chờ cô chấm":r.gps=="thieu"?"chưa đủ phần":null):null;
 const msg=todo.length?`Còn ${todo.length} phần chưa xong: ${todo.map(k=>PN[k]+(gpS(k)?" ("+gpS(k)+")":"")).join(", ")}.`:weak.length?`Cần ôn lại: <b>${weak.map(k=>PN[k]).join(", ")}</b> (dưới 80%).`:`🎉 Hoàn thành Bài ${cur}! Làm test nhanh để chốt bài nhé.`;
 return `<div class="card"><div class="big ${avg!=null&&avg>=80&&!todo.length?"ok":"no"}">${avg==null?"—":avg+"%"}</div><p style="text-align:center">${msg}</p></div>
<div class="card">${ks.map(k=>`<div class="bar"><span>${PN[k]}</span><div class="tr"><i style="width:${r[k]||0}%" class="${r[k]>=80?"ok":"no"}"></i></div><b>${r[k]==null?(gpS(k)||"chưa làm"):r[k]+"%"}</b>${r[k]==null||r[k]<80?`<button class="btn o sm" onclick="lt('${k}')">${r[k]==null?(gpS(k)?"Xem":"Làm"):"Ôn lại"}</button>`:"<span>✓</span>"}</div>${k=="gp"&&r.gpp&&typeof gpLine=="function"?gpLine(r):""}`).join("")}
${r.test!=null?`<div class="bar"><span>Test nhanh</span><div class="tr"><i style="width:${r.test}%" class="${r.test>=80?"ok":"no"}"></i></div><b>${r.test}%</b><span>${r.test>=80?"✓":""}</span></div>`:""}</div>
<div class="row c"><button class="btn" onclick="sub('ts');openTest(${cur})">📝 Làm test nhanh Bài ${cur}</button><button class="btn o sm" onclick="ask('Xóa toàn bộ kết quả Bài ${cur} trên máy này?',()=>{svN(${cur},{});try{localStorage.removeItem('ct_hsk'+olLv+'_kx${cur}')}catch(e){};DTV={};DTR={};DTD=false;NSR={};NSH={};NSM={};nsS=0;delete QS.gp;GX=null;rr()})">Làm lại từ đầu</button></div>`}

/* ===== Test nhanh (kiểm tra vận dụng) ===== */
let T=null,TIV=null,TPY=true;const TMIN=10;
/* Phần Gõ phiên âm (nhớ mặt chữ) trong Test nhanh: bật theo cấp. Thêm cấp: TVW[2]=true. */
const TVW={1:true,2:true,3:true};
const tHasV=L=>!!(TVW[olLv]&&L&&L.words&&L.words.length);
const tMin=L=>olLv==3?25:TMIN+(tHasV(L)?Math.max(3,Math.ceil(tVPick(L).length/4)):0);/* HSK3: cố định 25 phút */
const TONEMK={"\u0304":1,"\u0301":2,"\u030c":3,"\u0300":4};
function pyParse(str){const x=String(str||"").toLowerCase().normalize("NFD");let base="";const tn=[];
 for(const c of x){if(TONEMK[c])tn.push(TONEMK[c]);else if(c==="\u0308"||(c===":"&&base.endsWith("u"))){if(base.endsWith("u"))base=base.slice(0,-1)+"v"}else if(/[1-4]/.test(c))tn.push(+c);else if(/[a-z]/.test(c))base+=c}
 return{base,tn:tn.join("")}}
/* 2 = đúng âm và thanh, 1 = đúng âm sai thanh, 0 = sai. 一, 不 chấp nhận cả thanh gốc và thanh đã biến điệu. */
const pyClean=x=>String(x||"").replace(/\s*[(（][^)）]*[)）]/g,"").trim();
function pyScore(want,inp,hz){want=pyClean(want);if(/儿/.test(hz||"")&&!/er/.test(pyParse(want).base))inp=String(inp||"").normalize("NFD").replace(/e[\u0300-\u0304]?r[0-5]?(?![a-z])/gi,"r");const g=pyParse(inp);if(!g.base)return 0;let best=0;
 const alts=new Set([want]);if(/一/.test(hz||""))["yī","yí","yì"].forEach(t=>alts.add(want.replace(/y[īíìǐ]/,t)));if(/不/.test(hz||""))["bù","bú"].forEach(t=>alts.add(want.replace(/b[úù]/,t)));
 alts.forEach(a=>{const w=pyParse(a);if(g.base===w.base)best=Math.max(best,g.tn===w.tn?2:1)});return best}
/* Gõ phiên âm: số thanh tự đổi thành dấu (lao3shi1 → lǎoshī), v → ü; hàng nút ā á ǎ à ü dưới ô đang gõ. */
const TMK={a:"āáǎà",e:"ēéěè",i:"īíǐì",o:"ōóǒò",u:"ūúǔù","ü":"ǖǘǚǜ"};
function pySyl(s,t){s=s.replace(/u:|v/g,"ü").replace(/U:|V/g,"Ü");t=+t;if(!(t>=1&&t<=4))return s;const lo=s.toLowerCase();
 let i=lo.indexOf("a");if(i<0)i=lo.indexOf("e");if(i<0)i=lo.indexOf("ou");if(i<0)for(let k=lo.length-1;k>=0;k--)if("iouü".includes(lo[k])){i=k;break}
 if(i<0)return s;const m=TMK[lo[i]][t-1];return s.slice(0,i)+(s[i]!==lo[i]?m.toUpperCase():m)+s.slice(i+1)}
const pyMark=x=>String(x).replace(/([a-zA-ZüÜ:]+)([0-5])/g,(_,a,t)=>pySyl(a,t));
let pyIME=false;
document.addEventListener("compositionstart",e=>{const t=e.target;if(t&&t.matches&&t.matches(".tvin,.pytry"))pyIME=true},true);
document.addEventListener("compositionend",e=>{const t=e.target;if(!(t&&t.matches&&t.matches(".tvin,.pytry")))return;pyIME=false;setTimeout(()=>t.dispatchEvent(new Event("input",{bubbles:true})),0)},true);
function pyWarn(el){const b=$("pybar");if(!b||b.previousElementSibling!==el)return;let w=$("pywarn");const on=/[\u3400-\u9fff]/.test(el.value);
 if(!on){if(w)w.remove();return}if(!w){w=document.createElement("div");w.id="pywarn";w.className="pywarn";w.innerHTML="⚠️ Em đang dùng bàn phím tiếng Trung. Hãy bấm 🌐 đổi sang bàn phím <b>tiếng Anh</b> rồi gõ lại, ví dụ <code>zhu1</code>.";b.after(w)}}
function pyLive(el){if(pyIME)return;pyWarn(el);if(!/[0-5]/.test(el.value))return;const p=el.selectionStart==null?el.value.length:el.selectionStart,b=pyMark(el.value.slice(0,p));el.value=b+pyMark(el.value.slice(p));try{el.setSelectionRange(b.length,b.length)}catch(e){}}
function pyBar(el){let b=$("pybar");if(!b){b=document.createElement("div");b.id="pybar";b.className="pybar";
  b.innerHTML=[["1","ā","Thanh 1"],["2","á","Thanh 2"],["3","ǎ","Thanh 3"],["4","à","Thanh 4"],["ü","ü","Chữ ü"]].map(([k,l,t])=>`<button type="button" data-k="${k}" title="${t}" aria-label="${t}">${l}</button>`).join("");
  b.addEventListener("pointerdown",e=>e.preventDefault());b.addEventListener("mousedown",e=>e.preventDefault());
  b.addEventListener("click",e=>{const t=e.target.closest("button"),inp=b.previousElementSibling;if(!t||!inp||inp.disabled)return;
   const p=inp.selectionStart==null?inp.value.length:inp.selectionStart,q=inp.selectionEnd==null?p:inp.selectionEnd;
   inp.value=inp.value.slice(0,p)+t.dataset.k+inp.value.slice(q);try{inp.setSelectionRange(p+1,p+1)}catch(x){}
   inp.dispatchEvent(new Event("input",{bubbles:true}));inp.focus()})}
 if(b.previousElementSibling!==el)el.after(b)}
document.addEventListener("focusin",e=>{const t=e.target;if(t&&t.matches&&t.matches(".tvin,.pytry")&&!t.disabled)pyBar(t)});
function pyTry(el){pyLive(el);const r=$("pytryr"),v=el.value.trim();if(!r)return;if(!v){r.innerHTML="";return}
 const sc=pyScore("nǐ hǎo",v,"你好");r.innerHTML=sc==2?`<span class="okt">✓ Đúng rồi: ${esc(v)}. Em gõ như vậy khi làm bài.</span>`:sc==1?`<span class="half">½ Đúng âm, sai thanh. 你好 là thanh 3 + thanh 3: ni3hao3</span>`:`<span class="bad">Chưa đúng, em gõ thử: ni3hao3</span>`}
const PYGUIDE=`<div class="pyguide"><b>⌨️ Cách gõ phiên âm (em đọc trước khi làm)</b>
<p>📱 Dùng bàn phím <b>tiếng Anh</b> (hoặc tiếng Việt), <b>không dùng bàn phím tiếng Trung 拼音</b>.</p><p>Gõ chữ cái, rồi gõ <b>số thanh ngay sau mỗi âm tiết</b>. Máy tự đổi số thành dấu. Trên điện thoại có thể bấm nút <b>ā á ǎ à ü</b> hiện ngay dưới ô đang gõ.</p>
<table class="pyt"><tr><th>Thanh</th><th>Phiên âm</th><th>Em gõ</th></tr>
<tr><td>Thanh 1</td><td>mā</td><td><code>ma1</code></td></tr><tr><td>Thanh 2</td><td>má</td><td><code>ma2</code></td></tr>
<tr><td>Thanh 3</td><td>mǎ</td><td><code>ma3</code></td></tr><tr><td>Thanh 4</td><td>mà</td><td><code>ma4</code></td></tr>
<tr><td>Thanh nhẹ</td><td>ma</td><td><code>ma</code> (không số)</td></tr></table>
<ul class="pyl"><li>Từ 2 chữ: số đặt sau <b>từng</b> âm tiết: 老师 lǎoshī → <code>lao3shi1</code>; 谢谢 xièxie → <code>xie4xie</code></li>
<li>Chữ <b>ü</b> gõ bằng <b>v</b>: 女 nǚ → <code>nv3</code>; 绿 lǜ → <code>lv4</code></li>
<li>Từ có 儿: 一会儿 yíhuìr → <code>yi2hui4r</code></li>
<li>Không cần dấu cách, chữ hoa hay thường đều được. Gõ thẳng có dấu (lǎoshī) cũng được.</li></ul>
<div class="pytrow"><label>Gõ thử: <b class="zh">你好</b></label><input class="tin pytry" placeholder="ví dụ: ni3hao3" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" oninput="pyTry(this)"><div id="pytryr"></div></div></div>`;
const tVPick=L=>{const seen=new Set(),ok=[];L.words.forEach((w,i)=>{if(seen.has(w[0])||w[5])return;seen.add(w[0]);ok.push(i)});return ok};
const nfmt=x=>String(Math.round(x*10)/10).replace(".",",");
function openTest(n){tStop();tcur=n;T=null;rr();scrollTo(0,0)}
function tStop(){if(TIV){clearInterval(TIV);TIV=null}try{speechSynthesis.cancel()}catch(e){}}
function testView(){const L=LD[tcur];
 return `<button class="btn o sm" onclick="const q=()=>{tStop();tcur=null;T=null;rr()};(!T||T.done)?q():ask('Thoát sẽ hủy bài đang làm. Thoát?',q)">← Danh sách bài</button>
<div class="lhead"><span class="no">${tcur}</span><div><div>Kiểm tra HSK ${olLv} · Bài ${tcur} · ${tMin(L)} phút</div><div class="zh lt2">${L.t}</div></div>${vBtn()}</div>${vBar()}<div class="stack">${T?tBody(L):tIntro(L)}</div>`}
function tIntro(L){let nm="";try{nm=localStorage.getItem("ct_name")||""}catch(e){}
 const hv=tHasV(L),nv=hv?tVPick(L).length:0;
 return `<div class="card"><b>Bài kiểm tra Bài ${tcur} · ${tMin(L)} phút</b>
<p>${hv?`<b>Phần Chữ Hán (làm trước, thang 10):</b> nhìn chữ Hán, gõ phiên âm cả ${nv} từ mới của bài; xong phần này mới làm các phần sau.<br><b>Phần Nghe – nói – cấu trúc câu (thang 10):</b><br>`:""}Phần 1A: ${L.tsort.length} câu sắp xếp thành câu đúng.<br>Phần 1B: ${L.tlis.length} câu nghe và chọn cách đáp lại / hiểu ý (mỗi câu nghe tối đa 2 lượt).<br>Phần 2: nói 5 lượt lấy ngẫu nhiên từ phần Luyện nói, <b>không có gợi ý</b>, mỗi lượt được nói <b>tối đa 2 lần</b>.<br>Mỗi phần đạt từ 8/10. Hết giờ bài tự nộp.</p>${hv?PYGUIDE:""}
<label><b>Họ và tên học sinh <span class="bad">*</span></b></label><input class="tin" id="tname" value="${esc(nm)}" placeholder="Nhập họ và tên của em" autocomplete="name" oninput="try{localStorage.setItem('ct_name',this.value)}catch(e){};$('tnerr').hidden=true"><div class="bad" id="tnerr" hidden>Em cần điền họ và tên trước khi bắt đầu.</div>
<p><b>Em chọn cách làm bài:</b></p><div class="row"><button class="btn sm ${TPY?"":"o"}" onclick="TPY=true;rr()">Có pinyin</button><button class="btn sm ${TPY?"o":""}" onclick="TPY=false;rr()">Chỉ chữ Hán (pinyin hiện khi chấm)</button></div>
<p class="ctx">Phần nói cần Google Chrome hoặc Microsoft Edge và cho phép dùng micro.</p><button class="btn" onclick="tStart()">▶ Bắt đầu làm bài</button></div>`}
function tStart(){const nm=($("tname").value||"").trim();if(!nm){$("tnerr").hidden=false;$("tname").focus();return}
 try{localStorage.setItem("ct_name",nm)}catch(e){}
 const L=LD[tcur],all=nsAll(L),seen=new Set(),pool=[];shuf(all.map((_,i)=>i)).forEach(i=>{const r=all[i].t.r[0];if(np(r).length>=3&&!seen.has(r)){seen.add(r);pool.push(i)}});
 const hv=tHasV(L);
 T={name:nm,han:!TPY,left:tMin(L)*60,done:false,vw:hv?tVPick(L):[],vin:[],vok:!hv,vsc:[],
  so:L.tsort.map(it=>{let p;for(let k=0;k<10;k++){p=shuf(it.t.map((_,i)=>i));if(!it.ok.includes(p.map(i=>it.t[i]).join("")))break}return{pool:p,ch:[]}}),
  li:L.tlis.map(q=>({o:shuf(q.o.slice()),pick:null,plays:0})),sp:pool.slice(0,5),spk:[],spo:[],spr:[],spn:[]};
 tStop();TIV=setInterval(()=>{if(!T||T.done)return tStop();T.left--;const e=$("tm");if(e){e.textContent=tClock();e.classList.toggle("low",T.left<=120)}if(T.left<=0)tSubmit(true)},1000);rr();scrollTo(0,0)}
const tClock=()=>`${String(Math.floor(T.left/60)).padStart(2,"0")}:${String(T.left%60).padStart(2,"0")}`;
const tTokPy={"老师":"lǎoshī","您":"nín","好":"hǎo","你":"nǐ","们":"men","王":"Wáng","同学":"tóngxué","再见":"zàijiàn","小语":"Xiǎoyǔ","谢谢":"xièxie","不":"bù","客气":"kèqi","大家":"dàjiā"};
Object.assign(tTokPy,{"就": "jiù", "什么时候": "shénme shíhou", "都": "dōu", "好": "hǎo", "也": "yě", "学习": "xuéxí"});
Object.assign(tTokPy,{"我":"wǒ","是":"shì","今天":"jīntiān","早上":"zǎoshang","到":"dào","的":"de","想":"xiǎng","请":"qǐng","帮忙":"bāngmáng","一飞":"Yīfēi","让":"ràng","来":"lái","接":"jiē","你们":"nǐmen","她":"tā","我们":"wǒmen","吃":"chī","了":"le","北京烤鸭":"Běijīng kǎoyā","学生":"xuésheng","吧":"ba","还是":"háishi","打车":"dǎchē","去":"qù","北京大学":"Běijīng Dàxué","有":"yǒu","四万":"sìwàn","多":"duō","名":"míng","他们":"tāmen","卖":"mài","电影票":"diànyǐngpiào","很":"hěn","便宜":"piányi","别":"bié","看":"kàn","电影":"diànyǐng","这儿":"zhèr","公交车":"gōngjiāochē","吗":"ma"});
Object.assign(tTokPy,{"菜":"cài","做好":"zuòhǎo","还":"hái","没":"méi","想好":"xiǎnghǎo","呢":"ne","就":"jiù","在":"zài","桌子":"zhuōzi","上":"shang","自己":"zìjǐ","拿":"ná","看了看":"kànle kàn","网上":"wǎngshang","介绍":"jièshào","为什么":"wèi shénme","西安":"Xī'ān","过":"guo","这":"zhè","家":"jiā","商场":"shāngchǎng","穿":"chuān","红色":"hóngsè","因为":"yīnwèi","喜欢":"xǐhuan","白色":"báisè","啊":"a","条":"tiáo","裤子":"kùzi","觉得":"juéde","绿色":"lǜsè","更":"gèng","好看":"hǎokàn","买":"mǎi"});
Object.assign(tTokPy,{"上去":"shàngqù","下面":"xiàmiàn","等":"děng","一会儿":"yíhuìr","下去":"xiàqù","那":"nà","送":"sòng","你们":"nǐmen","礼物":"lǐwù","12点":"shí'èr diǎn","吃饭":"chī fàn","奶茶":"nǎichá","爷爷":"yéye","明天":"míngtiān","女儿":"nǚ'ér","生日":"shēngrì","打开":"dǎkāi","看看":"kànkan","喜欢不喜欢":"xǐhuan bu xǐhuan","画笔":"huàbǐ","真":"zhēn","孩子们":"háizimen","早早地":"zǎozǎo de","上床":"shàng chuáng","运动":"yùndòng","踢":"tī","可以":"kěyǐ","跑得不快":"pǎo de bú kuài","不太":"bú tài","跑步":"pǎobù","游泳":"yóuyǒng","游":"yóu","快":"kuài","一":"yī","时间":"shíjiān","左边的":"zuǒbian de","比":"bǐ","右边的":"yòubian de","记得":"jìde","爱情片":"àiqíngpiàn","怎么":"zěnme","点":"diǎn","这么":"zhème","虽然":"suīrán","忘了":"wàng le","但是":"dànshì","左边":"zuǒbian","这个":"zhège","得":"de","什么":"shénme","不":"bù","可以":"kěyǐ"});
const tTok=(x,act)=>/^[，。！？]$/.test(x)?`<button class="tok p" ${act}>${x}</button>`:`<button class="tok" ${act}><span class="zh">${x}</span><small class="tpy">${tTokPy[x]||(window.TKP||{})[x]||""}</small></button>`;
function tSo(k,from,i){const s=T.so[k];if(T.done)return;if(from=="p"){s.ch.push(s.pool.splice(i,1)[0])}else{s.pool.push(s.ch.splice(i,1)[0])}rr()}
function tPlay(k){const q=T.li[k];if(T.done||q.plays>=2)return;q.plays++;say(LD[tcur].tlis[k].a);rr()}
function tBody(L){const d=T.done;let h="";
 if(d)h+=tResult(L);else h+=`<div class="timer" id="tm">${tClock()}</div>`;
 if(T.vw.length){const nv=T.vw.length;
  h+=`<h3 class="ab-h">Phần Từ vựng · Nhìn chữ Hán, gõ phiên âm (${nv} điểm)</h3><p class="ctx">Gõ số thanh sau mỗi âm tiết: <b>ma1 ma2 ma3 ma4</b> → mā má mǎ mà, thanh nhẹ không gõ số (<b>lao3shi1</b> → lǎoshī); <b>ü</b> gõ là <b>v</b> (lv4 → lǜ). Hoặc bấm nút <b>ā á ǎ à ü</b> dưới ô. Khoảng cách, chữ hoa không quan trọng. Đúng cả âm và thanh được 1 điểm, đúng âm sai thanh được ½ điểm. Bấm Enter để sang ô sau.</p><div class="tvgrid">`;
  T.vw.forEach((wi,k)=>{const w=L.words[wi],sc=T.vsc[k];
   h+=`<div class="tvi ${d?(sc==2?"ok":sc==1?"half":"no"):""}" id="tq-vw-${k}"><div class="zh tvh">${w[0]}</div>${d?`<div class="tvans">${T.vin[k]?esc(T.vin[k]):"<i>(bỏ trống)</i>"}</div><div class="${sc==2?"okt":sc==1?"half":"bad"}">${sc==2?"✓ Đúng":sc==1?"½ Sai thanh điệu":"✗ Sai"}</div>${sc<2?`<div class="py">${w[1]}</div>`:""}<small>${w[3]}</small>`:`<input class="tin tvin" id="tv${k}" value="${esc(T.vin[k]||"")}" ${T.vok?"disabled":""} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="pinyin" oninput="pyLive(this);T.vin[${k}]=this.value" onkeydown="if(event.key=='Enter'&&!event.isComposing){event.preventDefault();const n=$('tv${k+1}');n?n.focus():this.blur()}">`}</div>`});
  h+=`</div>`;
  if(!T.vok&&!d){h+=`<div class="row c"><button class="btn" onclick="tVDone()">Xong phần từ vựng → làm tiếp</button></div>`;return h}
  if(!d)h+=`<p class="ctx" style="text-align:center">✔ Đã khóa phần từ vựng, kết quả hiện khi nộp bài.</p>`}
 h+=`<div class="${T.han&&!d?"hanonly":""}"><h3 class="ab-h">Phần 1A · Sắp xếp câu (${L.tsort.length} điểm)</h3><p class="ctx">Bấm các từ bên dưới để ghép thành câu đúng; bấm từ đã chọn để bỏ ra.</p>`;
 L.tsort.forEach((it,k)=>{const s=T.so[k],ans=s.ch.map(i=>it.t[i]).join(""),ok=it.ok.includes(ans);
  h+=`<div class="card q ${d?(ok?"ok":"no"):""}" id="tq-so-${k}"><b>Câu ${k+1}.</b><div class="slots">${s.ch.length?s.ch.map((i,j)=>tTok(it.t[i],`onclick="tSo(${k},'c',${j})"`)).join(""):`<span class="ctx">Chọn từ để ghép câu…</span>`}</div><div class="bank">${s.pool.map((i,j)=>tTok(it.t[i],`onclick="tSo(${k},'p',${j})"`)).join("")}</div>
  ${d?`<div class="${ok?"okt":"bad"}">${ok?"✓ Đúng":"✗ Chưa đúng"}</div><div class="zh hd">${it.ok[0]}</div><div class="py">${it.p}</div><small class="ex">💡 ${it.e}</small>`:""}</div>`});
 h+=`<h3 class="ab-h">Phần 1B · Nghe hiểu (${L.tlis.length} điểm)</h3><p class="ctx">Mỗi câu nghe tối đa 2 lượt.</p>`;
 L.tlis.forEach((q,k)=>{const s=T.li[k],ok=s.pick!=null&&s.o[s.pick]===q.o[0];
  h+=`<div class="card q ${d?(ok?"ok":"no"):""}" id="tq-li-${k}"><b>Câu ${k+1+L.tsort.length}.</b> <span class="zh hd">${q.qz||"听后选择正确的回答。"}</span><small class="opy">${q.qp||"Tīng hòu xuǎnzé zhèngquè de huídá."}</small><div class="row"><button class="snd" ${d||s.plays>=2?"disabled":""} onclick="tPlay(${k})">🔊 ${s.plays>=2?"Đã nghe đủ 2 lượt":`Nghe (còn ${2-s.plays} lượt)`}</button></div>
  <div class="opts">${s.o.map((o,j)=>`<button class="opt ${s.pick===j?"sel":""} ${d&&o===q.o[0]?"right":""}" ${d?"disabled":""} onclick="T.li[${k}].pick=${j};rr()">${OP(o)}</button>`).join("")}</div>
  ${d?`<small class="ex">${ok?"✓ Đúng.":"✗ Chưa đúng."} Nội dung nghe: <span class="zh">${q.a}</span></small>`:""}</div>`});
 h+=`<h3 class="ab-h">Phần 2 · Nói theo tình huống (5 điểm)</h3><p class="ctx">Không có gợi ý: đọc mục đích, tự nói câu tiếng Trung. Mỗi câu được nói <b>tối đa 2 lần</b> (lấy lần tốt hơn); nói đạt hoặc dùng hết 2 lần thì máy mới hiện câu mẫu (đạt từ 60%).</p>${srWarn()?`<p>${srWarn()}</p>`:""}`;
 const all=nsAll(L);T.sp.forEach((ix,k)=>{const t=all[ix].t,nm=SPN[t.w]||[t.w,""],ok=!!T.spk[k],self=!SR_OK();
  h+=`<div class="card ns ${d?(ok?"ok":"no"):""}" id="tq-sp-${k}"><div class="who2"><b class="zh">${t.w}</b> <small>${nm[1]}</small></div><div class="ctx">${L.sit[all[ix].si].ctx}</div><div class="goal">🎯 ${t.vi}</div>
  ${d||T.spr[k]?"":self?`<div class="bad">${SR_IOS?"Phần nói cần mở trang bằng Safari, bật Siri và Đọc chính tả, cho phép micro.":"Phần nói cần mở trang bằng Google Chrome hoặc Microsoft Edge và cho phép micro."}</div>`:`<div class="row"><button class="btn sm mic ${recOn==="t"+k?"rec":""}" onclick="tRec(${k})">${recOn==="t"+k?"⏹ Nói xong":(T.spn||[])[k]?"🎤 Nói lại (lần 2/2)":"🎤 Nói"}</button></div>`}
  <div class="out">${T.spo[k]||""}</div>${d&&!T.spr[k]?`<div class="bad">✗ Chưa nói</div>`:""}${d||T.spr[k]?`<div class="bub ref"><small>Câu mẫu:</small><div class="py">${t.r[1]}</div><div class="hz">${t.r[0]}</div></div>`:""}</div>`});
 h+=`</div>`+(d?`<div class="row c"><button class="btn" onclick="T=null;rr();scrollTo(0,0)">↻ Làm lại bài</button><button class="btn o" onclick="sub('ol');openL(${tcur})">📖 Ôn lại Bài ${tcur}</button></div>`:`<div class="row c"><button class="btn" onclick="tSubmit(false)">Nộp bài</button></div>`);
 return h}
function tRec(k){if(curRec){try{curRec.stop()}catch(e){}return}if(T.spr[k]||T.done)return;
 const L=LD[tcur],tgt=nsAll(L)[T.sp[k]].t.r[0];recOn="t"+k;T.spo[k]=srLiveHtml();rr();
 srListen((t,a)=>{if(T.done)return;T.spn=T.spn||[];const m=sayPct(t,tgt,a),ok=m>=60,n=(T.spn[k]||0)+1;T.spn[k]=n;T.sph=T.sph||[];if(!T.spk[k])T.sph[k]=t;T.spk[k]=!!T.spk[k]||ok;T.spr[k]=T.spk[k]||n>=2;
  T.spo[k]=`${n>1?"<b>Lần 2:</b> ":""}Máy nghe được: <span class="zh hd">${sayHeard(t,tgt,a)}</span> · <span class="${ok?"okt":"bad"}">${ok?"✓ Đạt":n<2?"✗ Chưa đạt · em còn 1 lần nói lại":"✗ Chưa đạt"}</span> <small>(giống câu mẫu ${m}%)</small>`;rr()},
 x=>{if(T.done)return;T.spo[k]=srMsg(x);rr()})}
function tSubmit(auto,f){if(!T||T.done)return;
 if(!auto&&!f){const miss=T.vw.filter((_,k)=>!(T.vin[k]||"").trim()).length+T.so.filter(s=>s.pool.length).length+T.li.filter(s=>s.pick==null).length+T.sp.filter((_,k)=>T.spk[k]==null).length;if(miss)return ask(`Còn ${miss} câu chưa làm. Vẫn nộp bài?`,()=>tSubmit(false,1))}
 tStop();if(curRec){try{curRec.stop()}catch(e){}}const L=LD[tcur];
 const a=L.tsort.filter((it,k)=>it.ok.includes(T.so[k].ch.map(i=>it.t[i]).join(""))).length,b=L.tlis.filter((q,k)=>T.li[k].pick!=null&&T.li[k].o[T.li[k].pick]===q.o[0]).length,c=T.sp.filter((_,k)=>T.spk[k]===true).length;
 T.vsc=T.vw.map((wi,k)=>pyScore(L.words[wi][1],T.vin[k],L.words[wi][0]));const v=T.vsc.reduce((x,y)=>x+y,0)/2;
 T.res={a,b,c,v,auto};T.done=true;T.at=new Date();const r=ldN(tcur);r.test=Math.round((a+b+c)/15*100);if(T.vw.length)r.tvw=Math.round(v/T.vw.length*100);svN(tcur,r);rr();scrollTo(0,0)}
function tVDone(){const e=T.vw.filter((_,k)=>!(T.vin[k]||"").trim()).length,go=()=>{T.vok=true;rr();scrollTo(0,0)};
 e?ask(`Còn ${e} từ chưa gõ. Khóa phần từ vựng và làm tiếp?`,go):ask("Khóa phần từ vựng (không sửa lại được) và làm tiếp?",go)}
/* Kết quả Test nhanh: 2 phần chấm riêng trên thang 10 (Nghe – nói – cấu trúc câu; Chữ Hán) + danh sách câu sai */
const t10=(x,n)=>n?Math.round(x/n*100)/10:0;
function tGoQ(id){const e=$(id);if(e){e.scrollIntoView({behavior:"smooth",block:"center"});e.classList.add("tqflash");setTimeout(()=>e.classList.remove("tqflash"),1600)}}
function tResult(L){const {a,b,c,auto}=T.res,v=T.res.v||0,nv=T.vw.length,ns=L.tsort.length,nl=L.tlis.length,all=nsAll(L);
 const s1=t10(a+b+c,15),s2=nv?t10(v,nv):null,pass=s1>=8&&(s2==null||s2>=8);
 const vOk=T.vsc.filter(x=>x==2).length,vHalf=T.vsc.filter(x=>x==1).length,ok=a+b+c+vOk,tot=15+nv,bad=tot-ok;
 const at=T.at||new Date(),p2=x=>String(x).padStart(2,"0"),when=`${p2(at.getHours())}:${p2(at.getMinutes())}:${p2(at.getSeconds())} ${p2(at.getDate())}/${p2(at.getMonth()+1)}/${at.getFullYear()}`;
 const lvName=typeof lvN=="function"?lvN(olLv):"HSK "+olLv;
 const errs=[],E=(part,no,id,prompt,mine,notes,rev,zh,cp)=>errs.push({part,no,id,prompt,mine,notes,rev,zh,cp});
 T.vw.forEach((wi,k)=>{const sc=T.vsc[k];if(sc==2)return;const w=L.words[wi],m=(T.vin[k]||"").trim();
  E("Chữ Hán",k+1,"tq-vw-"+k,`<span class="zh">${w[0]}</span> · ${esc(w[3])}`,m?esc(m):"",[!m?"Em bỏ trống.":sc==1?"Đúng âm nhưng sai thanh điệu (được ½ điểm).":"Phiên âm chưa đúng.",`Đáp án: <b>${pyClean(w[1])}</b>`],"Flashcard · tập viết chữ này 3 dòng",0)});
 L.tsort.forEach((it,k)=>{const ch=T.so[k].ch.map(i=>it.t[i]);if(it.ok.includes(ch.join("")))return;
  E("Sắp xếp câu",k+1,"tq-so-"+k,"Sắp xếp các từ thành câu đúng.",ch.length?esc(ch.join(" ")):"",[!ch.length?"Em chưa sắp xếp câu này.":"Trật tự từ trong câu chưa đúng.",`Đáp án: <span class="zh">${it.ok[0]}</span> · ${it.p}`,it.e],"Ngữ pháp · Mẫu câu",1,[it.ok[0],it.p])});
 L.tlis.forEach((q,k)=>{const s=T.li[k],pk=s.pick!=null?s.o[s.pick]:null;if(pk===q.o[0])return;
  E("Nghe hiểu",k+1+ns,"tq-li-"+k,`${q.qz||"听后选择正确的回答。"} <small>(nghe: <span class="zh">${q.a}</span>)</small>`,pk?pk.split("|")[0]:"",[pk?"Chọn chưa đúng ý câu nghe.":"Em chưa chọn đáp án.",`Đáp án: <span class="zh">${q.o[0].split("|")[0]}</span>`],"Bài khóa · nghe lại bài khóa",1,q.o[0].split("|"))});
 T.sp.forEach((ix,k)=>{if(T.spk[k]===true)return;const t=all[ix].t,h=(T.sph||[])[k];
  E("Nói",k+1+ns+nl,"tq-sp-"+k,esc(t.vi),h?esc(h):"",[h?"Câu nói chưa giống câu mẫu (cần từ 60%).":"Em chưa nói câu này.",`Câu mẫu: <span class="zh">${t.r[0]}</span> · ${t.r[1]}`],"Luyện nói",1,[t.r[0],t.r[1]])});
 const part=(n,o,m,extra)=>`<div class="tr-p"><b>${n}</b><span><span class="okt">${o} đúng</span> · <span class="bad">${m-o} sai/trống</span> / ${m}${extra||""}</span></div>`;
 const weak=[];if(nv&&s2<8)weak.push(["fc","Chữ Hán → ôn Flashcard"]);if(a<ns*.8)weak.push(["gp","Sắp xếp câu → ôn Ngữ pháp · Mẫu câu"]);if(b<nl*.8)weak.push(["bk","Nghe hiểu → nghe lại Bài khóa"]);if(c<4)weak.push(["ns","Nói → ôn Luyện nói"]);
 return `<div class="card res trs">${auto?`<p class="bad" style="margin:0 0 6px">⏰ Hết giờ, bài đã tự nộp.</p>`:""}
<h3 class="tr-h">Kết quả của ${esc(T.name)} · ${esc(lvName)} - Bài ${tcur}</h3><div class="tr-when">${when}</div>
<div class="tr-st"><div class="tr-t ${s1>=8?"g":"r"}"><b>${nfmt(s1)} <small>điểm/10</small></b><span>Nghe – nói – cấu trúc câu</span></div>${nv?`<div class="tr-t ${s2>=8?"g":"r"}"><b>${nfmt(s2)} <small>điểm/10</small></b><span>Chữ Hán</span></div>`:""}</div>
${vHalf?`<p class="tr-note">Có ${vHalf} từ đúng âm nhưng sai thanh điệu, mỗi từ được tính ½ điểm.</p>`:""}
<div class="tr-ps">${nv?part("Chữ Hán",vOk,nv):""}${part("Sắp xếp câu",a,ns)}${part("Nghe hiểu",b,nl)}${part("Nói",c,5)}</div>
<div class="tr-zl">📸 Em chụp lại ảnh kết quả này gửi cô qua <a href="https://zalo.me/0366534081" target="_blank">Zalo</a>.</div>
${errs.length?`<details class="tr-sec" ${T.showErr?"open":""} ontoggle="T.showErr=this.open"><summary><span class="tr-n">1</span>Xem lỗi sai <small>(${errs.length} câu · bấm để xem)</small></summary>${errs.map(e=>`<div class="tr-e"><div class="tr-eh"><b>${e.part} · Câu ${e.no}</b><a href="javascript:void 0" onclick="tGoQ('${e.id}')">xem câu này</a></div><div class="tr-ep">${e.prompt}</div><div class="tr-el">Bài làm của em:</div><div class="tr-em ${e.zh?"zh":""}">${e.mine||"<i>(bỏ trống)</i>"}</div><ul>${e.notes.filter(Boolean).map(x=>`<li>${x}</li>`).join("")}</ul><div class="tr-rv">Ôn lại: ${e.rev}</div></div>`).join("")}</details>`:`<h3 class="tr-h2">Em làm đúng hết. Giỏi lắm! 🎉</h3>`}
${(nv&&T.vsc.some(x=>x<2))||errs.some(e=>e.cp)?`<div class="tr-sec on"><div class="tr-st2"><span class="tr-n">2</span>Tiếp theo: chép các từ quên – luyện đọc lại</div>
<div class="tr-hw">📝 Em hãy chép lại các chữ Hán quên vào vở (mỗi chữ 3 dòng) – các câu sai chép lại vào vở. Bấm 🔊 để nghe rồi đọc to theo.</div>
${nv&&T.vsc.some(x=>x<2)?`<div class="card tvcopy"><b>✍ Chữ Hán quên · chép mỗi chữ 3 dòng</b><div class="tvlist">${T.vw.filter((_,k)=>T.vsc[k]<2).map(wi=>{const w=L.words[wi];return `<span><b class="zh">${w[0]}</b><small>${pyClean(w[1])}<br>${w[3]}</small><button class="snd sm" onclick="say(${esc(JSON.stringify(w[0]))})">🔊</button></span>`}).join("")}</div></div>`:""}
${errs.some(e=>e.cp)?`<div class="card tvcopy"><b>✍ Câu sai · chép lại câu đúng và đọc to</b><ol class="tr-cp">${errs.filter(e=>e.cp).map(e=>`<li><button class="snd sm" onclick="say(${esc(JSON.stringify(e.cp[0]))})">🔊</button> <span class="zh">${e.cp[0]}</span>${e.cp[1]?`<small>${e.cp[1]}</small>`:""}</li>`).join("")}</ol></div>`:""}
<small class="ctx">Viết xong, đọc to lại cả bài rồi làm lại bài test để kiểm tra.</small></div>`:""}
<div class="tr-sum"><div>Test nghe – nói – cấu trúc câu: <b>${nfmt(s1)} điểm/10</b></div>${nv?`<div>Phần chữ Hán: <b>${nfmt(s2)} điểm/10</b></div>`:""}<p><b>${pass?(s1>=9.5&&(s2==null||s2>=9.5)?"Xuất sắc! 🎉":"Đạt. Ôn thêm các câu sai nhé."):"Chưa đạt 8/10. Em ôn lại rồi làm lại bài nhé."}</b></p></div>
${weak.length?`<div class="row c">${weak.map(w=>`<button class="btn o sm" onclick="tStop();T=null;sub('ol');openL(${tcur});lt('${w[0]}')">${w[1]}</button>`).join("")}</div>`:""}
${typeof trkIn=="function"&&trkIn()?`<p class="ctx" style="text-align:center">✅ Kết quả đã tự lưu cho cô (mã ${esc(TRKME.code)}).</p>`:`<div class="card trkban" style="justify-content:center;text-align:center"><span>⚠️ Em <b>chưa nhập mã học viên</b> nên kết quả này <b>chưa gửi cho cô</b>. Nhập mã xong, kết quả sẽ tự gửi.</span>${typeof trkOpen=="function"?`<button class="btn sm" onclick="trkOpen()">🔑 Nhập mã</button>`:""}</div><p class="ctx" style="text-align:center">Chưa có mã thì chụp màn hình kết quả gửi cô qua <a href="https://zalo.me/0366534081">Zalo</a>.</p>`}</div>`}

rr();drawTips();sub("ol");
