/* ===== Bài test sau mỗi 3 bài · HSK1 (2/1/2027), HSK2 (31/12/2026, thay trang Ôn tập) =====
   Trang test-hsk{cấp}-b*.html đặt window.CAP = cấp (không đặt = 2), window.BO = mã bộ trong T3 (data/hsk{cấp}/test3.js) rồi nạp file này.
   ① Từ vựng: nhìn chữ Hán gõ phiên âm · ② Ngữ pháp: sắp xếp câu · ③ Thuyết trình: như cũ + báo đã gửi video qua Zalo.
   ĐẠT (cô Thảo chốt) = ① ≥ 90% và ② ≥ 90% và cô xác nhận đã nhận đủ video.
   Hai cách làm (em chọn lúc đầu, SV.mode): "han" = học chữ Hán (nhìn chữ Hán gõ phiên âm, ô sắp xếp chỉ có chữ Hán);
   "py" = chỉ học phiên âm (nhìn nghĩa tiếng Việt gõ phiên âm, ô sắp xếp có thêm phiên âm).
   Trình tự (cô Thảo 31/12): hỏi cách học trước (chưa hiện gì khác) → ① → ② → ③. Phần sau mở khi phần trước đã nộp; mỗi lúc có dòng "Tiếp theo" chỉ phần còn lại.
   Làm lại: chỉ làm lại câu sai, đáp án mở khi phần đó đạt (cùng quy tắc "làm lại đến khi đạt" 10/11/2026).
   Lưu máy: ct_t3_<bộ>_<mã HV | khach>. Có mã học viên: điểm vào ct_hsk2_b<k> (fc = từ vựng, gp = ngữ pháp, ns = video, test = thấp nhất của 2 phần),
   sự kiện + lỗi sai vào ct_trk_q (Sổ theo dõi), video vào tab ✍ Chấm bài (vnop / vkq, câu n0). ===== */
const S3=T3[BO],PASS=90,LV=window.CAP||2,BK=S3.k,TEN="Bài test "+(LV==2?"":"HSK"+LV+" ")+"Bài "+S3.b[0]+"–"+S3.b[2];
const $=s=>document.querySelector(s),M=$("#m");
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).replace(/[\s，。？！、,.?!；;：:“”"'（）()……\-]/g,"");
const J=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const put=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}};

/* ---------- học viên + gửi Sổ theo dõi (dùng chung hàng đợi ct_trk_* với trang chính) ---------- */
const API=(()=>{const u="https://script.google.com/macros/s/AKfycbzwJj7bMam8_gZHPltogTqSvxVrxI6ikvzkj6gZLm1bnk2jmrRr57Dg6IStI23Og5HZOw/exec";try{return localStorage.getItem("ct_trk_url")||u}catch(e){return u}})();
const ME=J("ct_trk_me",null),KP="ct_hsk"+LV+"_b"+BK;
const SK=c=>"ct_t3_"+(LV==2?"":"h"+LV+"_")+BO+"_"+c;
/* làm lúc chưa nhập mã, nhập mã xong thì chuyển bài sang tên em */
if(ME&&!J(SK(ME.code),null)&&J(SK("khach"),null)){put(SK(ME.code),J(SK("khach"),{}));try{localStorage.removeItem(SK("khach"))}catch(e){}}
const K=SK(ME?ME.code:"khach"),SV=J(K,{});
const save=()=>put(K,SV);
/* chế độ làm bài; bộ mới lấy sẵn lựa chọn lần trước (ct_t3_mode) */
const isPy=()=>SV.mode=="py";
function setMode(m){const go=()=>{delete SV.v;delete SV.g;SV.mode=m;put("ct_t3_mode",m);GI=0;save();TAB="v";draw();scrollTo(0,0)};
 if(!SV.mode||SV.mode==m)return go();ask(`<b>Đổi sang “${MN[m]}”?</b><p>Phần Từ vựng và Ngữ pháp sẽ làm lại từ đầu. Phần Thuyết trình giữ nguyên.</p>`,go,"Đổi")}
const MN={han:"Học chữ Hán",py:"Chỉ học phiên âm"};
function vMode(){const last=J("ct_t3_mode",null),b=(m,ic,d)=>`<button class="tp ${last==m?"on":""}" onclick="setMode('${m}')"><div class="ic">${ic}</div><div class="zh">${MN[m]}</div><div class="vi">${d}</div>${last==m?`<span class="pill">Lần trước em chọn</span>`:""}</button>`;
 return `<div class="note" style="margin-bottom:14px">Bài test có 3 phần, em làm lần lượt: <b>1. Từ vựng → 2. Ngữ pháp → 3. Thuyết trình</b>.</div><h2>Trước khi làm bài: em đang học theo cách nào?</h2><div class="tps">${b("han","🀄","Từ vựng: nhìn chữ Hán, gõ phiên âm.<br>Sắp xếp câu: ô chỉ có chữ Hán.")}${b("py","🔤","Từ vựng: nhìn nghĩa tiếng Việt, gõ phiên âm.<br>Sắp xếp câu: ô có thêm phiên âm.")}</div>`}
const mBar=()=>`<p class="vi" style="margin:0 0 6px">Cách làm: <b>${MN[SV.mode]}</b> · <a href="javascript:void 0" onclick="setMode('${isPy()?"han":"py"}')" style="color:var(--p2)">đổi sang ${MN[isPy()?"han":"py"].toLowerCase().replace("hán","Hán")}</a></p>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
async function post(o){const r=await fetch(API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o),redirect:"follow"});return r.json()}
let BUSY=false;
function trk(ev,errs){/* chưa có mã: giữ trong bài, nhập mã xong mới gửi */
 if(!ME){SV.pend=SV.pend||{ev:[],err:[]};if(ev)SV.pend.ev.push(ev);(errs||[]).forEach(x=>SV.pend.err.push(x));save();return}
 const q=J("ct_trk_q",{ev:[],err:[]});if(ev)q.ev.push(Object.assign({at:Date.now(),id:uid()},ev));(errs||[]).forEach(x=>q.err.push(Object.assign({at:Date.now(),id:uid()},x)));
 q.ev=q.ev.slice(-400);q.err=q.err.slice(-600);put("ct_trk_q",q);flush()}
async function flush(){if(!ME||BUSY)return;const q=J("ct_trk_q",{ev:[],err:[]}),dk=J("ct_trk_dirty",[]);if(!q.ev.length&&!q.err.length&&!dk.length)return;
 BUSY=true;const prog={};dk.forEach(k=>prog[k]=J(k,{}));const ev=q.ev.slice(0,200),err=q.err.slice(0,300);let more=false;
 try{const r=await post({a:"sync",code:ME.code,prog,ev,err});
  if(r&&r.ok){const n=J("ct_trk_q",{ev:[],err:[]}),se=new Set(ev.map(x=>x.id)),sr=new Set(err.map(x=>x.id));n.ev=n.ev.filter(x=>!se.has(x.id));n.err=n.err.filter(x=>!sr.has(x.id));put("ct_trk_q",n);
   const left=J("ct_trk_dirty",[]).filter(k=>!dk.includes(k)||JSON.stringify(J(k,{}))!==JSON.stringify(prog[k]));put("ct_trk_dirty",left);more=!!(n.ev.length||n.err.length||left.length)}
  else setTimeout(flush,60000)}catch(e){setTimeout(flush,30000)}
 BUSY=false;if(more)setTimeout(flush,1500)}
function prog(){/* ghi điểm vào tiến trình bài, giữ phần tốt hơn */
 const r=J(KP,{})||{},o=JSON.stringify(r),mx=(k,v)=>{if(v!=null)r[k]=Math.max(r[k]||0,v)};
 mx("fc",pct("v",1));mx("gp",pct("g",1));if(vidOK(1))r.ns=100;if(r.fc!=null&&r.gp!=null)r.test=Math.min(r.fc,r.gp);
 if(JSON.stringify(r)===o)return;put(KP,r);if(ME){const d=J("ct_trk_dirty",[]);if(!d.includes(KP)){d.push(KP);put("ct_trk_dirty",d)}flush()}}
async function pull(){if(!ME)return;/* điểm làm trên máy khác */
 try{const r=await post({a:"login",code:ME.code});if(!r||!r.ok)return;const a=(r.prog||{})[KP];if(a){const b=J(KP,{})||{},m=Object.assign({},b);Object.keys(a).forEach(k=>m[k]=typeof a[k]=="number"&&typeof b[k]=="number"?Math.max(a[k],b[k]):b[k]==null?a[k]:b[k]);
  if(JSON.stringify(m)!==JSON.stringify(b)){put(KP,m);soft()}}}catch(e){}}

/* ---------- hộp hỏi, thông báo ---------- */
function ask(h,yes,lb){const d=document.createElement("div");d.className="ov";d.innerHTML=`<div role="dialog">${h}<div class="row">${yes?`<button class="btn o" data-n>Quay lại</button><button class="btn" data-y>${lb||"Đồng ý"}</button>`:`<button class="btn" data-n>Đã hiểu</button>`}</div></div>`;
 d.onclick=e=>{if(e.target===d||e.target.closest("[data-n]"))d.remove();else if(e.target.closest("[data-y]")){d.remove();yes()}};document.body.appendChild(d);d.querySelector("button:last-child").focus()}

/* ---------- đọc tiếng Trung, nhận giọng nói ---------- */
let VC=null;function pickV(){try{const v=speechSynthesis.getVoices();VC=v.find(x=>/zh[-_]CN/i.test(x.lang))||v.find(x=>/^zh/i.test(x.lang))||null}catch(e){}}
try{pickV();speechSynthesis.onvoiceschanged=pickV}catch(e){}
function say(t,rate){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/_+/g,""));u.lang="zh-CN";if(VC)u.voice=VC;u.rate=rate||.85;speechSynthesis.speak(u)}catch(e){}}
const spk=t=>`<button class="spk" onclick="say('${E(t).replace(/'/g,"\\'")}')" aria-label="Nghe">🔊</button>`;
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
function listen(ok,bad,live){if(!SRC){bad&&bad("Trình duyệt này chưa thu âm được (dùng Chrome trên Android / máy tính). Em gõ vào khung nhé.");return null}
 const r=new SRC();r.lang="zh-CN";r.interimResults=true;r.continuous=false;let fin="",er="";
 r.onresult=e=>{let t="";for(const x of e.results){t+=x[0].transcript;if(x.isFinal)fin=t}live&&live(t)};
 r.onerror=e=>{er=e.error=="not-allowed"?"Em cần cho phép dùng micro.":"Máy chưa nghe rõ, em thử lại nhé."};
 r.onend=()=>{fin?ok(fin):bad&&bad(er||"Máy chưa nghe được, em nói to và rõ hơn nhé.")};try{r.start()}catch(e){}return r}

/* ---------- gõ và chấm phiên âm (cùng cách chấm Test nhanh trong js/app.js) ---------- */
const TONEMK={"\u0304":1,"\u0301":2,"\u030c":3,"\u0300":4};
function pyParse(str){const x=String(str||"").toLowerCase().normalize("NFD");let base="";const tn=[];
 for(const c of x){if(TONEMK[c])tn.push(TONEMK[c]);else if(c==="\u0308"||(c===":"&&base.endsWith("u"))){if(base.endsWith("u"))base=base.slice(0,-1)+"v"}else if(/[1-4]/.test(c))tn.push(+c);else if(/[a-z]/.test(c))base+=c}
 return{base,tn:tn.join("")}}
const pyClean=x=>String(x||"").replace(/\s*[(（][^)）]*[)）]/g,"").trim();
function pyScore(want,inp,hz){want=pyClean(want);if(/儿/.test(hz||"")&&!/er/.test(pyParse(want).base))inp=String(inp||"").normalize("NFD").replace(/e[\u0300-\u0304]?r[0-5]?(?![a-z])/gi,"r");const g=pyParse(inp);if(!g.base)return 0;let best=0;
 const alts=new Set([want]);if(/一/.test(hz||""))["yī","yí","yì"].forEach(t=>alts.add(want.replace(/y[īíìǐ]/,t)));if(/不/.test(hz||""))["bù","bú"].forEach(t=>alts.add(want.replace(/b[úù]/,t)));
 alts.forEach(a=>{const w=pyParse(a);if(g.base===w.base)best=Math.max(best,g.tn===w.tn?2:1)});return best}
const TMK={a:"āáǎà",e:"ēéěè",i:"īíǐì",o:"ōóǒò",u:"ūúǔù","ü":"ǖǘǚǜ"};
function pySyl(s,t){s=s.replace(/u:|v/g,"ü").replace(/U:|V/g,"Ü");t=+t;if(!(t>=1&&t<=4))return s;const lo=s.toLowerCase();
 let i=lo.indexOf("a");if(i<0)i=lo.indexOf("e");if(i<0)i=lo.indexOf("ou");if(i<0)for(let k=lo.length-1;k>=0;k--)if("iouü".includes(lo[k])){i=k;break}
 if(i<0)return s;const m=TMK[lo[i]][t-1];return s.slice(0,i)+(s[i]!==lo[i]?m.toUpperCase():m)+s.slice(i+1)}
const pyMark=x=>String(x).replace(/([a-zA-ZüÜ:]+)([0-5])/g,(_,a,t)=>pySyl(a,t));
let IME=false;
document.addEventListener("compositionstart",e=>{if(e.target.matches&&e.target.matches(".pyin"))IME=true},true);
document.addEventListener("compositionend",e=>{const t=e.target;if(!(t.matches&&t.matches(".pyin")))return;IME=false;setTimeout(()=>t.dispatchEvent(new Event("input",{bubbles:true})),0)},true);
function pyLive(el){if(IME)return;const b=$("#pybar");let w=$("#pywarn");const han=/[\u3400-\u9fff]/.test(el.value);
 if(!han&&w)w.remove();if(han&&!w&&b){w=document.createElement("div");w.id="pywarn";w.className="pywarn";w.innerHTML="⚠️ Em đang dùng bàn phím tiếng Trung. Bấm 🌐 đổi sang bàn phím <b>tiếng Anh</b> rồi gõ lại, ví dụ <code>zhu1</code>.";b.after(w)}
 if(!/[0-5]/.test(el.value))return;const p=el.selectionStart==null?el.value.length:el.selectionStart,s=pyMark(el.value.slice(0,p));el.value=s+pyMark(el.value.slice(p));try{el.setSelectionRange(s.length,s.length)}catch(e){}}
document.addEventListener("focusin",e=>{const t=e.target;if(!(t.matches&&t.matches(".pyin")))return;let b=$("#pybar");const w=$("#pywarn");if(w)w.remove();
 if(!b){b=document.createElement("div");b.id="pybar";b.className="pybar";b.innerHTML=[["1","ā"],["2","á"],["3","ǎ"],["4","à"],["ü","ü"]].map(([k,l])=>`<button type="button" data-k="${k}" tabindex="-1" aria-label="${k=="ü"?"Chữ ü":"Thanh "+k}">${l}</button>`).join("");
  b.addEventListener("pointerdown",x=>x.preventDefault());b.addEventListener("mousedown",x=>x.preventDefault());
  b.addEventListener("click",x=>{const k=x.target.closest("button"),i=b.previousElementSibling;if(!k||!i)return;const p=i.selectionStart==null?i.value.length:i.selectionStart,q=i.selectionEnd==null?p:i.selectionEnd;
   i.value=i.value.slice(0,p)+k.dataset.k+i.value.slice(q);try{i.setSelectionRange(p+1,p+1)}catch(z){}i.dispatchEvent(new Event("input",{bubbles:true}));i.focus()})}
 if(b.previousElementSibling!==t)t.after(b)});

/* ---------- trạng thái 2 phần máy chấm ----------
   SV.v / SV.g = {ord:[thứ tự câu], a:{câu: bài làm}, sc:{câu: 0 | 0.5 | 1}, old:{câu: bài lần trước}, lan: lần đang làm, p1: % lần 1, p: % mới nhất, sub: đã nộp} */
const N={v:S3.w.length,g:S3.g.length};
function part(k){if(!SV[k]){SV[k]={ord:shuf([...Array(N[k]).keys()]),a:{},sc:{},old:{},lan:1,sub:false};if(k=="g")SV.g.gv=GV;if(k=="g")SV.g.til=S3.g.map(x=>shuf([...x[2].keys()]));save()}return SV[k]}
/* GV = bản chia ô của phần sắp xếp: đổi cách chia trong test3.js thì tăng GV; bài đang làm giữ điểm từng câu, chỉ bỏ phần ô đã xếp theo cách chia cũ */
const GV=2;if(SV.g&&SV.g.gv!==GV){Object.assign(SV.g,{a:{},old:{},oa:{},gv:GV,mig:SV.g.sub?1:0,til:S3.g.map(x=>shuf([...x[2].keys()]))});save()}
const pct=(k,loc)=>{const a=SV[k]&&SV[k].p!=null?SV[k].p:null;if(loc)return a;const r=(J(KP,{})||{})[k=="v"?"fc":"gp"];return r!=null&&ME?Math.max(a||0,r):a};
const okP=k=>pct(k)>=PASS;
const todo=k=>part(k).ord.filter(i=>part(k).sc[i]!==1);
const lock=(k,i)=>part(k).sc[i]===1;
/* làm tròn xuống để 89,9% không thành 90% */
function grade(k){const s=part(k),n=N[k],sum=Object.values(s.sc).reduce((a,b)=>a+b,0);s.p=Math.floor(sum/n*100);if(s.p1==null)s.p1=s.p;s.sub=true}
function redo(k){const s=part(k);s.old={};todo(k).forEach(i=>{s.old[i]=k=="v"?s.a[i]||"":gTxt(i);if(k=="g")(s.oa=s.oa||{})[i]=(s.a[i]||[]).slice();s.a[i]=k=="v"?"":[]});s.lan++;s.sub=false;s.mig=0;if(k=="g"){GI=0;s.til=S3.g.map(x=>shuf([...x[2].keys()]))}save();draw();scrollTo(0,0)}
function again(k){ask("<b>Làm lại từ đầu phần này?</b><p>Điểm tốt nhất đã gửi cho cô vẫn được giữ.</p>",()=>{delete SV[k];GI=0;save();draw();scrollTo(0,0)},"Làm lại")}
function evPart(k){const s=part(k),n=k=="v"?"Từ vựng":"Ngữ pháp";return `${n} ${s.p}% · ${s.p>=PASS?"Đạt":"Chưa đạt"}${s.lan>1?` · lần ${s.lan} (lần 1: ${s.p1}%)`:""}${isPy()?" · chỉ phiên âm":""}`}
function finish(k,errs){save();prog();trk({t:TEN,s:evPart(k)},errs);allDone();draw();scrollTo(0,0)}
function allDone(){if(okP("v")&&okP("g")&&vidOK()&&!SV.done){SV.done=Date.now();save();trk({t:TEN,s:`🎉 ĐẠT · Từ vựng ${pct("v")}% · Ngữ pháp ${pct("g")}% · đã nhận video`})}}

/* ---------- khung trang ---------- */
let TAB="v",GI=0,TM=null,REC=null;
document.title=`Bài test HSK${LV} · Bài ${S3.b[0]}–${S3.b[2]} — Cô Thảo tiếng Trung`;
$("#hd").innerHTML=`<div class="hd"><img src="img/logo.webp" alt=""><div><h1>Bài test HSK${LV} · Bài ${S3.b[0]}–${S3.b[2]} <span class="zh">测试</span></h1><small>Từ vựng · Ngữ pháp · Thuyết trình</small></div><a href="index.html">‹ Trang chủ</a></div>
<nav id="tabs"></nav>`;
function stopAll(){try{speechSynthesis.cancel()}catch(e){}if(TM){clearInterval(TM);TM=null}}
/* trình tự từng phần: phần sau mở khi phần trước đã nộp ít nhất 1 lần (hoặc đã đạt trên máy khác) */
const PN3={v:"① Từ vựng",g:"② Ngữ pháp",p:"③ Thuyết trình"};
const did=k=>okP(k)||!!(SV[k]&&SV[k].p1!=null);
const open3=t=>t=="v"||(t=="g"?did("v")||!!SV.g:did("g")||!!SV.vid);
const okT=t=>t=="p"?vidOK():okP(t);
/* việc cần làm tiếp: phần chưa làm trước, rồi phần chưa đạt */
function next3(){if(!did("v"))return ["v","làm phần ① Từ vựng"];if(!did("g"))return ["g","làm phần ② Ngữ pháp"];const s=vidSt();if(!s)return ["p","làm phần ③ Thuyết trình và gửi video"];
 for(const k of ["v","g"])if(!okP(k))return [k,`làm lại các câu sai của phần ${PN3[k]} cho đủ 90%`];if(s=="lai")return ["p","quay lại video theo nhận xét của cô"];return null}
function tab(t){if(!open3(t))return ask(`🔒 Em làm xong phần <b>${PN3[t=="g"||!open3("g")?"v":"g"]}</b> rồi mới sang phần ${PN3[t]} nhé.`);stopAll();TAB=t;draw();scrollTo(0,0)}
function draw(){const nv=$("#tabs");nv.classList.toggle("hidden",!SV.mode);nv.innerHTML=[["v","🀄 1. Từ vựng"],["g","🧩 2. Ngữ pháp"],["p","🎤 3. Thuyết trình"]].map(([t,l])=>`<button class="${t==TAB?"on":""} ${open3(t)?"":"lk"}" onclick="tab('${t}')">${open3(t)?l:l.replace(/^\S+/,"🔒")}${okT(t)?" ✓":""}</button>`).join("");
 if(!SV.mode){M.innerHTML=vMode();return}
 M.innerHTML=`<div id="stt">${bar()}</div>`+({v:vV,g:vG,p:vP})[TAB]();if(TAB=="p"&&PT)pCk((SV.pr||{})[PT]||"")}
/* cập nhật thanh kết quả mà không đụng ô đang gõ */
function soft(){const e=$("#stt");if(e)e.innerHTML=bar();const v=$("#vbox");if(v)v.innerHTML=vidBox()}
function bar(){const c=(k,l)=>{const p=pct(k);return `<button class="${p==null?"":p>=PASS?"ok":"no"}" onclick="tab('${k}')"><b>${p==null?"—":p+"%"}</b>${l}${p==null?"":p>=PASS?" ✓":" · cần 90%"}</button>`},vs=vidSt();
 const done=okP("v")&&okP("g")&&vidOK();
 return `<div class="st">${c("v","Từ vựng")}${c("g","Ngữ pháp")}<button class="${vs=="ok"?"ok":vs=="lai"?"no":""}" onclick="tab('p')"><b>${{ok:"✓",cho:"⏳",lai:"✗"}[vs]||"—"}</b>${{ok:"Cô đã nhận video",cho:"Video chờ cô xem",lai:"Cần gửi lại video"}[vs]||"Video thuyết trình"}</button></div>
${done?`<div class="fin ok">🎉 ĐẠT ${TEN}</div>`:`<div class="fin wt">${(n=>n?`👉 <b>Tiếp theo:</b> em ${n[1]}.${n[0]!=TAB?` <button class="btn sm" onclick="tab('${n[0]}')">Làm ngay ›</button>`:""}<br>`:"👉 Em đã làm xong, chờ cô xác nhận video.<br>")(next3())}🎯 <b>Đạt bài test</b> khi: Từ vựng từ 90% · Ngữ pháp từ 90% · cô xác nhận đã nhận video thuyết trình.${ME?"":` <br>🔑 <b>Em chưa nhập mã học viên</b> nên điểm chưa gửi được cho cô. <a href="index.html#ma">Nhập mã</a> xong mở lại trang này, bài em làm vẫn còn.`}</div>`}`}
function resHead(k){const s=part(k),ok=s.p>=PASS,n=todo(k).length;
 return `<div class="card"><div class="score ${ok?"ok":"no"}">${s.p}%</div><p style="text-align:center;margin:4px 0 0">${ok?`<b>✓ Đạt phần ${k=="v"?"Từ vựng":"Ngữ pháp"}!</b>`:`<b>Chưa đạt</b> (cần từ 90%). Em xem lại bài rồi làm lại <b>${n} câu</b> chưa đúng.`}${s.lan>1?`<br><span class="vi">Làm ${s.lan} lần · lần 1: ${s.p1}%</span>`:""}</p>
<div class="row" style="justify-content:center;margin-top:12px">${ok?`${k=="v"?`<button class="btn" onclick="tab('g')">Sang phần Ngữ pháp ›</button>`:`<button class="btn" onclick="tab('p')">Sang phần Thuyết trình ›</button>`}<button class="btn o" onclick="again('${k}')">↻ Làm lại từ đầu</button>`:`<button class="btn" onclick="redo('${k}')">🔁 Làm lại ${n} câu (lần ${s.lan+1})</button>${(t=>okT(t)?"":`<button class="btn o" onclick="tab('${t}')">Làm tiếp phần ${PN3[t]} ›</button>`)(k=="v"?"g":"p")}`}</div></div>`}

/* ================= ① TỪ VỰNG ================= */
const GUIDE=`<details class="card gd"><summary>⌨️ Cách gõ phiên âm (bấm để xem)</summary><p>Dùng bàn phím <b>tiếng Anh</b> (hoặc tiếng Việt), không dùng bàn phím tiếng Trung. Gõ chữ cái rồi gõ <b>số thanh sau mỗi âm tiết</b>, máy tự đổi thành dấu; hoặc bấm nút ā á ǎ à dưới ô đang gõ.</p>
<table><tr><th>Phiên âm</th><th>Em gõ</th></tr><tr><td>lǎoshī</td><td><code>lao3shi1</code></td></tr><tr><td>xièxie (thanh nhẹ)</td><td><code>xie4xie</code></td></tr><tr><td>nǚ (chữ ü gõ v)</td><td><code>nv3</code></td></tr><tr><td>yíhuìr (có 儿)</td><td><code>yi2hui4r</code></td></tr></table></details>`;
const syl=w=>[...w[0]].length-(/儿$/.test(w[0])?1:0);
const hint=w=>w[4]?`<small class="zh">(${E(w[4])})</small>`:"";
function vV(){const s=part("v");if(s.sub)return vRes();const L=s.lan>1?todo("v"):s.ord,dn=L.filter(i=>(s.a[i]||"").trim()).length;
 return mBar()+`<h2>${isPy()?"🔤 Nhìn nghĩa tiếng Việt, điền phiên âm":"🀄 Nhìn chữ Hán, điền phiên âm"}${s.lan>1?` · lần ${s.lan}`:""}</h2><p class="vi">${s.lan>1?`Chỉ làm lại ${L.length} từ chưa đúng, ${N.v-L.length} từ đúng đã được giữ.`:`${N.v} từ mới của Bài ${S3.b.join(", ")}.`} Đúng âm nhưng sai thanh được nửa điểm.${isPy()?" Số trong ngoặc vuông là số âm tiết của từ.":""}</p>${GUIDE}
<div class="vg">${L.map((i,n)=>{const w=S3.w[i],o=s.old[i];return `<div class="vq"><div class="h"><i>${n+1}.</i>${isPy()?`<span class="m">${E(w[5])}</span><small class="sy">[${syl(w)}]</small>`:`<span class="c zh">${w[0]}</span>${hint(w)}`}</div><input class="pyin" data-i="${i}" value="${E(s.a[i]||"")}" placeholder="phiên âm" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Phiên âm của ${E(isPy()?w[5]:w[0])}" oninput="vIn(this)" onkeydown="vKey(event,this)">${s.lan>1?`<div class="old">Lần trước: ${o?E(o):"bỏ trống"} · ${s.sc[i]?"đúng âm, sai thanh":"sai"}</div>`:""}</div>`}).join("")}</div>
<div class="sbar"><span id="vn" class="pill">${dn}/${L.length} từ</span><button class="btn" onclick="vSub()">📤 Nộp phần Từ vựng</button></div>`}
function vIn(el){pyLive(el);const s=part("v");s.a[el.dataset.i]=el.value;save();const a=[...document.querySelectorAll(".pyin")];$("#vn").textContent=`${a.filter(x=>x.value.trim()).length}/${a.length} từ`}
function vKey(e,el){if(e.key!="Enter"||e.isComposing)return;e.preventDefault();const a=[...document.querySelectorAll(".pyin")],n=a[a.indexOf(el)+1];if(n){n.focus();n.scrollIntoView({block:"center"})}else el.blur()}
function vSub(){const s=part("v"),L=todo("v"),bl=L.filter(i=>!(s.a[i]||"").trim()).length;ask(`<b>Nộp phần Từ vựng?</b>${bl?`<p>Em còn <b>${bl} từ</b> chưa điền, từ bỏ trống tính là sai.</p>`:""}`,()=>{const er=[];
 L.forEach(i=>{const w=S3.w[i],r=Math.max(pyScore(w[1].split(" / ")[0],s.a[i],w[0]),...(isPy()?w[6]:[]).concat(w[7]||[]).map(p=>pyScore(p,s.a[i],w[0])))/2;s.sc[i]=r;if(r<1)er.push({lv:LV,b:w[3],sec:"Bài test · Gõ phiên âm",q:isPy()?w[5]:w[0],a:s.a[i]||"(bỏ trống)",c:w[1]+" · "+(isPy()?w[0]:w[2])})});grade("v");finish("v",er)},"Nộp bài")}
function vRes(){const s=part("v"),ok=s.p>=PASS,L=todo("v"),by={};L.forEach(i=>{const b=S3.w[i][3];(by[b]=by[b]||[]).push(i)});
 const row=(i,show)=>{const w=S3.w[i],r=s.sc[i];return `<div class="rw ${r==1?"ok":""}">${isPy()?`<b>${E(w[5])}</b>${show?` <span class="zh">${w[0]}</span>`:""}`:`<span class="zh" style="font-weight:700">${w[0]}</span> ${hint(w)}`} ${show?`<span class="py">${w[1]}</span> ${isPy()?"":`<span class="vi">· ${E(w[2])}</span>`} ${spk(w[0])}`:""}${r==1?"":`<div class="old">Em viết: ${s.a[i]?E(s.a[i]):"(bỏ trống)"} · ${r?"½ đúng âm, sai thanh":"✗ sai"}</div>`}</div>`};
 return resHead("v")+(L.length?`<h3>${ok?"Các từ còn sai":"Các từ em cần ôn lại"}</h3>${ok?"":`<p class="note">🔒 Đáp án mở khi em đạt phần này. Em mở lại Flashcard của bài (Trang chủ › Học tiếng Trung › HSK ${LV}) để tự tìm phiên âm đúng, ${isPy()?"đọc to mỗi từ 3 lần":"chép mỗi từ 3 dòng"} rồi làm lại.</p>`}${S3.b.filter(b=>by[b]).map(b=>`<h3>Bài ${b}</h3>${by[b].map(i=>row(i,ok)).join("")}`).join("")}`:"")+(ok?`<details class="card gd"><summary>📋 Xem đáp án cả ${N.v} từ</summary>${S3.w.map((_,i)=>row(i,true)).join("")}</details>`:"")}

/* ================= ② NGỮ PHÁP: SẮP XẾP CÂU ================= */
const gTxt=i=>{const a=part("g").a[i]||[];return a.length?a.map(k=>S3.g[i][2][k]).join("")+(a.length==S3.g[i][2].length?S3.g[i][3]:" …"):""};
const gPy=i=>{const o=(part("g").oa||{})[i]||[];return isPy()&&o.length?` <span class="py">${o.map(k=>S3.g[i][7][k]).join(" ")}</span>`:""};
const tpy=(q,k)=>isPy()?`<small>${q[7][k]}</small>`:"";
const gFull=i=>(part("g").a[i]||[]).length==S3.g[i][2].length;
function vG(){const s=part("g");if(s.sub)return gRes();const L=s.lan>1?todo("g"):s.ord;if(GI>=L.length)GI=0;const i=L[GI],q=S3.g[i],a=s.a[i]||[],dn=L.filter(gFull).length;
 return `<h2>🧩 Sắp xếp thành câu đúng${s.lan>1?` · lần ${s.lan}`:""}</h2><p class="vi">${s.lan>1?`Chỉ làm lại ${L.length} câu chưa đúng.`:`${N.g} câu, đủ các điểm ngữ pháp của Bài ${S3.b.join(", ")}.`} Dùng hết các ô, chạm ô trong khung để bỏ ra.</p>
<div class="dots">${L.map((x,n)=>`<button class="${gFull(x)?"full":""} ${n==GI?"on":""}" onclick="GI=${n};draw()" aria-label="Câu ${n+1}${gFull(x)?" (đã làm)":""}">${n+1}</button>`).join("")}</div>
<div class="card"><div class="row" style="justify-content:space-between"><span class="pill">Câu ${GI+1}/${L.length}</span><span class="vi">${a.length}/${q[2].length} ô</span></div>
${s.old[i]?`<div class="old">Lần trước: <span class="zh">${E(s.old[i])}</span>${gPy(i)} · chưa đúng</div>`:""}
<div class="ans chips">${a.map((k,j)=>`<button class="chip zh" onclick="gUn(${i},${j})">${q[2][k]}${tpy(q,k)}</button>`).join("")||'<span class="vi">Chạm các ô bên dưới theo thứ tự…</span>'}<span class="ed zh">${q[3]}</span></div>
<div class="chips">${s.til[i].map(k=>`<button class="chip zh ${a.includes(k)?"used":""}" ${a.includes(k)?"disabled":""} onclick="gPick(${i},${k})">${q[2][k]}${tpy(q,k)}</button>`).join("")}</div>
<div class="row" style="margin-top:16px;justify-content:space-between"><button class="btn o" onclick="part('g').a[${i}]=[];save();draw()" ${a.length?"":"disabled"}>↺ Xếp lại</button><span class="row"><button class="btn o" onclick="GI--;draw()" ${GI?"":"disabled"} aria-label="Câu trước">‹</button><button class="btn" onclick="GI++;draw()" ${GI<L.length-1?"":"disabled"}>Câu tiếp ›</button></span></div></div>
<div class="sbar"><span class="pill">${dn}/${L.length} câu</span><button class="btn ${dn==L.length?"":"o"}" onclick="gSub()">📤 Nộp phần Ngữ pháp</button></div>`}
function gPick(i,k){const s=part("g"),a=s.a[i]=s.a[i]||[];if(a.includes(k))return;a.push(k);save();draw()}
function gUn(i,j){part("g").a[i].splice(j,1);save();draw()}
function gSub(){const s=part("g"),L=todo("g"),bl=L.filter(i=>!gFull(i)).length;ask(`<b>Nộp phần Ngữ pháp?</b>${bl?`<p>Em còn <b>${bl} câu</b> chưa xếp xong, câu chưa xong tính là sai.</p>`:""}`,()=>{const er=[];
 L.forEach(i=>{const q=S3.g[i],t=norm(gTxt(i)),ok=gFull(i)&&q[4].some(x=>norm(x)==t);s.sc[i]=ok?1:0;if(!ok)er.push({lv:LV,b:q[1],sec:"Bài test · Sắp xếp câu",q:q[0]+": "+q[2].join(" / "),a:gTxt(i)||"(bỏ trống)",c:q[4][0]})});grade("g");finish("g",er)},"Nộp bài")}
function gRes(){const s=part("g"),ok=s.p>=PASS,L=todo("g");
 const row=(i,show)=>{const q=S3.g[i],r=s.sc[i];return `<div class="rw ${r==1?"ok":""}"><small class="vi">Bài ${q[1]} · <b class="zh" style="font-size:15px">${E(q[0])}</b></small>${r==1||(s.mig&&!gTxt(i))?"":`<div class="old">Em xếp: <span class="zh">${E(gTxt(i)||"(bỏ trống)")}</span>${isPy()&&(s.a[i]||[]).length?`<br><span class="py">${s.a[i].map(k=>q[7][k]).join(" ")}</span>`:""}</div>`}${show?`<div class="ex">${spk(q[4][0])}<div><div class="zh">${q[4][0]}</div><div class="py">${q[5]}</div><div class="vi">${E(q[6])}</div></div></div>`:""}</div>`};
 return resHead("g")+(L.length&&!ok?`<h3>Điểm ngữ pháp em cần ôn lại</h3><p class="note">🔒 Đáp án mở khi em đạt phần này. Em mở lại phần Ngữ pháp của bài ghi bên dưới rồi làm lại. Nếu em chắc câu mình xếp là đúng, chụp màn hình gửi cô.</p>${L.map(i=>row(i,false)).join("")}`:"")
 +(ok?`<h3>Đáp án</h3>${S3.g.map((_,i)=>row(i,true)).join("")}`:"")}

/* ================= ③ THUYẾT TRÌNH (giữ như trang cũ) ================= */
let PT=(SV.vid&&SV.vid.tp)||null,PS={k:"",t:0};
const CHK=S3.chk.map(([n,r])=>[n,new RegExp(r)]);
const fmt=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`;
function vP(){const sel=PT?S3.topics.find(t=>t[0]==PT):null,txt=(SV.pr||{})[PT]||"";if(ME&&!SV.name)SV.name=ME.name;
 return `<h2>🎤 Thuyết trình 1 phút</h2><p class="vi">Chọn 1 chủ đề → xem khung → chuẩn bị 3 phút → nói 1 phút (6 câu, ít nhất 3 cấu trúc Bài ${S3.b[0]}–${S3.b[2]}) → quay video gửi cô.</p>
 <div class="tps">${S3.topics.map(t=>`<button class="tp ${PT==t[0]?"on":""}" onclick="PT='${t[0]}';stopAll();draw()"><div class="ic">${t[1]}</div><div class="zh">${t[2]}</div><div class="py">${t[3]}</div><div class="vi">${E(t[4])} · ${t[5]}</div></button>`).join("")}</div>
 ${sel?`<div class="card"><h3>① Khung gợi ý</h3>${sel[6].map(([z,p])=>`<div class="tl zh">${E(z)}<div class="py">${E(p)}</div></div>`).join("")}
 <button class="btn o sm" onclick="document.getElementById('smp').classList.toggle('hidden')">👁 Xem bài mẫu</button>
 <div id="smp" class="hidden">${sel[7].map(([z,p,v])=>`<div class="ex">${spk(z)}<div><div class="zh">${E(z)}</div><div class="py">${E(p)}</div><div class="vi">${E(v)}</div></div></div>`).join("")}<button class="btn o sm" onclick="say(S3.topics.find(t=>t[0]==PT)[7].map(x=>x[0]).join(''),.8)">🔊 Nghe cả bài</button></div></div>
 <div class="card"><h3>② Đồng hồ</h3><div class="tmr"><button class="btn o sm" onclick="pTm('p',180)">⏱ Chuẩn bị 3:00</button><button class="btn sm" onclick="pTm('s',60)">🗣 Nói 1:00</button><b id="ptm">0:00</b></div></div>
 <div class="card"><h3>③ Bài nói của em</h3><textarea id="pta" class="zh" rows="6" placeholder="Bấm 🎤 rồi nói, hoặc gõ ${isPy()?"phiên âm":"chữ Hán"}…" oninput="pIn(this.value)">${E(txt)}</textarea><div class="live" id="plive"></div>
 <div class="ck" id="pck"></div>
 <div class="row" style="margin-top:10px"><button class="btn o" id="pmic" onclick="pRec()">🎤 Nói vào khung</button><input class="t" id="pname" style="max-width:220px;font-size:16px" placeholder="Tên em" value="${E(SV.name||"")}" oninput="SV.name=this.value;save()"><button class="btn" onclick="pCopy()">📋 Sao chép gửi cô</button></div></div>`:""}
 <div class="card" id="vbox">${vidBox()}</div>`}
function pTm(k,tot){if(TM){clearInterval(TM);TM=null}PS={k,t:tot};const el=$("#ptm");el.style.color="";el.textContent=fmt(tot);
 TM=setInterval(()=>{PS.t--;el.textContent=fmt(Math.max(0,PS.t));if(PS.t<=0){clearInterval(TM);TM=null;el.textContent=k=="p"?"⏰ Bắt đầu nói!":"⏰ Hết 1 phút!";el.style.color="var(--bad)";try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}},1000)}
function pIn(v){SV.pr=SV.pr||{};SV.pr[PT]=v;save();pCk(v)}
function pCk(v){const hz=/[\u3400-\u9fff]/.test(v),n=(v.match(/[。！？!?.]/g)||[]).length+(/[^。！？!?.\s]$/.test(v.trim())?1:0),used=CHK.filter(c=>c[1].test(v)),el=$("#pck");if(!el)return;
 el.innerHTML=`<span class="${n>=6?"on":""}">${n>=6?"✓":"○"} ${n}/6 câu</span>`+(v.trim()&&!hz?`<span>Em gõ phiên âm: cô xem các cấu trúc khi chấm video</span>`:`<span class="${used.length>=3?"on":""}">${used.length>=3?"✓":"○"} ${used.length}/3 cấu trúc</span>`+CHK.map(c=>`<span class="${c[1].test(v)?"on":""}">${c[0]}</span>`).join(""))}
function pRec(){if(REC)return;const b=$("#pmic"),lv=$("#plive");b.textContent="⏺ Đang nghe… nói xong dừng lại";b.disabled=true;
 REC=listen(t=>{REC=null;const ta=$("#pta");if(!ta)return;const v=(ta.value.trim()?ta.value.trim():"")+t+(/[。！？]$/.test(t)?"":"。");ta.value=v;pIn(v);b.textContent="🎤 Nói tiếp";b.disabled=false;lv.textContent=""},
  m=>{REC=null;b.textContent="🎤 Nói vào khung";b.disabled=false;lv.textContent=m},t=>{lv.textContent=t});if(!REC){b.disabled=false;b.textContent="🎤 Nói vào khung"}}
function pCopy(){const t=S3.topics.find(x=>x[0]==PT),v=($("#pta").value||"").trim();if(!v)return ask("Em chưa có nội dung bài nói.");
 const s=`[HSK${LV} · ${TEN} · Thuyết trình: ${t[2]} ${t[4]}]${SV.name?"\nHọc viên: "+SV.name:""}\n${v}`;
 (navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>ask("✓ Đã sao chép! Em dán vào Zalo gửi cô cùng video nhé."),()=>ask(`<p>Em giữ vào khung để sao chép rồi gửi cô:</p><textarea rows="7" readonly onclick="this.select()">${E(s)}</textarea>`))}

/* ---------- báo đã gửi video → cô xác nhận trong Quản trị › ✍ Chấm bài ----------
   SV.vid = {sid, at, tp, sent, st:"cho"|"co", g, nx, lan} */
const vidSt=()=>{const v=SV.vid;if(v)return v.st=="co"?(v.g>=1?"ok":"lai"):"cho";return ME&&(J(KP,{})||{}).ns>=100?"ok":""};
const vidOK=loc=>loc?!!(SV.vid&&SV.vid.st=="co"&&SV.vid.g>=1):vidSt()=="ok";
function vidBox(){const s=vidSt(),v=SV.vid,h=`<h3 style="margin-top:0">📹 Nộp video</h3>`;
 if(s=="ok")return h+`<p class="res ok" style="color:var(--ok)"><b>✓ Cô đã nhận và duyệt video của em.</b>${v&&v.nx?`<br>💬 ${E(v.nx)}`:""}</p>`;
 if(s=="cho")return h+`<p>⏳ <b>Em đã báo gửi video.</b> Cô xem video trong Zalo rồi xác nhận, kết quả tự hiện ở đây.${v.sent?"":"<br><b style='color:var(--bad)'>Chưa báo được cho cô (mạng yếu), trang sẽ tự gửi lại.</b>"}</p><button class="btn o sm" onclick="vidPoll(1)">↻ Xem cô đã xác nhận chưa</button>`;
 return h+(s=="lai"?`<p class="note">✗ <b>Cô cần em quay lại video.</b>${v.nx?`<br>💬 ${E(v.nx)}`:""}</p>`:"")+`<ol style="padding-left:20px;margin:6px 0 12px"><li>Quay video em nói 1 phút, không nhìn giấy.</li><li>Gửi video vào nhóm Zalo của lớp.</li><li>Gửi xong, quay lại đây bấm nút bên dưới để cô xác nhận.</li></ol>`
 +(ME?`<button class="btn" onclick="vidSend()">✅ Em đã gửi video qua Zalo</button>`:`<a class="btn" style="text-decoration:none;display:inline-block" href="index.html#ma">🔑 Nhập mã học viên để báo cô</a>`)}
function vidSend(){if(!PT)return ask("Em chọn chủ đề thuyết trình ở phía trên trước nhé.");const t=S3.topics.find(x=>x[0]==PT);
 ask(`<b>Em đã gửi video “<span class="zh">${t[2]}</span>” vào Zalo rồi chứ?</b><p>Cô chỉ xác nhận khi thấy video trong Zalo.</p>`,()=>{const lan=((SV.vid&&SV.vid.lan)||0)+1;SV.vid={sid:(lan>1?"R"+lan+"-":"N")+uid(),at:Date.now(),tp:PT,sent:false,st:"cho",lan};save();draw();vidUp()},"Đã gửi rồi")}
let VUP=false;
async function vidUp(){const v=SV.vid;if(!ME||!v||v.sent||VUP)return;VUP=true;const t=S3.topics.find(x=>x[0]==v.tp),d=new Date(v.at),p=n=>String(n).padStart(2,"0"),txt=((SV.pr||{})[v.tp]||"").trim().slice(0,1200);
 try{const r=await post({a:"vnop",code:ME.code,sid:v.sid,lv:LV,b:BK,ten:TEN,so:{ok:0,n:0,all:0},it:[{k:"n0",d:"tr",de:"🎬 Video thuyết trình 1 phút · "+TEN,ref:"Cô mở Zalo xem video: ✓ = đã nhận, đạt · ½ hoặc ✗ = em quay lại",rp:"",img:"",
   v:`${t[2]} (${t[4]}) · báo gửi Zalo lúc ${p(d.getHours())}:${p(d.getMinutes())} ${p(d.getDate())}/${p(d.getMonth()+1)}${txt?"\n"+txt:""}`,key:ME.code+"-"+v.sid,st:"cho"}]});
  if(r&&r.ok&&r.v){v.sent=true;save();trk({t:TEN,s:`Báo đã gửi video: ${t[2]}${v.lan>1?` (lần ${v.lan})`:""} · chờ cô xác nhận`});soft()}
  else setTimeout(vidUp,60000)}catch(e){setTimeout(vidUp,30000)}VUP=false}
async function vidPoll(tell){const v=SV.vid;if(!ME||!v)return;if(!v.sent)return vidUp();
 try{const r=await post({a:"vkq",code:ME.code,sids:[v.sid]}),x=r&&r.ok&&r.kq&&(r.kq[v.sid]||[]).find(y=>y.k=="n0");
  if(x&&x.st!="cho"&&(v.st!="co"||v.g!==+x.g||(v.nx||"")!=(x.nx||""))){v.st="co";v.g=+x.g;v.nx=x.nx||"";save();prog();allDone();soft();return}
  if(tell)ask(x&&x.st!="cho"?"Kết quả đã được cập nhật.":"Cô chưa xác nhận video. Em quay lại xem sau nhé.")}catch(e){if(tell)ask("Chưa kết nối được. Em kiểm tra mạng rồi thử lại nhé.")}}

/* ---------- khởi động ---------- */
if(ME&&SV.pend){const p=SV.pend;delete SV.pend;save();p.ev.forEach(e=>trk(e));if(p.err.length)trk(null,p.err)}
const h0=location.hash.slice(1);TAB=["v","g","p"].includes(h0)&&open3(h0)?h0:(next3()||["v"])[0];draw();
if(ME){prog();flush();vidUp();vidPoll();pull().then(()=>{allDone();if(TAB=="p")soft();else if(!document.activeElement.matches(".pyin"))draw()})}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="visible"){vidPoll();flush()}});
