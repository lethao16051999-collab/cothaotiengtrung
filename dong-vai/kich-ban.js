/* ===== Diễn theo kịch bản: một mình (máy đọc các vai kia) hoặc theo cặp trên cùng một máy (31/12/2026) =====
   Dùng chung cho hsk1.html … hsk4.html, nạp TRƯỚC khối máy chạy truyện. Trang gọi KichBan({...}) và có 5 chỗ nối: xem mục "Diễn theo kịch bản" trong CLAUDE.md.
   Ảnh mặt: người 1 = my["我"], người 2 = my["@B"], nhân vật = my[tên]. Ảnh, tên, bản thu chỉ nằm trên máy học viên.
   S.ph: "kb" chọn vai · "dien" đang diễn · "het" diễn xong. S.kb = {k:1|2 số người, A, B vai, m mức hỗ trợ 0..2, i câu, mo câu đã mở gợi ý, pc điểm, noi câu đã nói} */
window.KichBan=function(H){
const {$,T,D,P,GR,my,FACES}=H,KS="cothao-bk-kichban",PH=["kb","dien","het"];
let nho={k:1,m:0,A:"",B:""};try{nho={...nho,...JSON.parse(localStorage.getItem(KS)||"{}")}}catch(e){}
const giu=()=>{try{localStorage.setItem(KS,JSON.stringify(nho))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const box=document.createElement("section");box.id="kbT";box.setAttribute("aria-live","polite");$("stage").appendChild(box);
let luot=0;
const MO='<button data-kb="an" class="kbo">Mở kịch bản</button>';/* chỉ hiện khi kịch bản đang thu gọn */
const thu=()=>$("app").classList.toggle("kban",la()&&H.S.ph!="kb"&&!!nho.an);
const la=()=>!!(H.S&&PH.includes(H.S.ph)),K=()=>H.S.kb,t=()=>T[H.S.t],sp=l=>l[0].split("、"),goc=n=>(GR[n]||[n])[0];
/* những người có lời, theo thứ tự trong bài */
const noiDuoc=()=>t().c.filter(c=>t().l.some(l=>sp(l).includes(c)));
const mot=()=>noiDuoc().length<2;/* bài chỉ một người nói: hai bạn thay nhau từng câu */
const ten=x=>nho[x].trim()||(K().k==1?"Bạn":x=="A"?"Bạn 1":"Bạn 2");
const nghia=n=>D[n]?D[n][2]:"";
/* ai diễn câu i: ["A"], ["B"], ["A","B"] hoặc [] = máy */
function ai(i){const k=K(),l=t().l[i];if(k.k==2&&mot())return[i%2?"B":"A"];const s=sp(l),r=[];if(s.includes(k.A))r.push("A");if(k.k==2&&s.includes(k.B))r.push("B");return r}
/* ảnh cho nhân vật trong tranh; null = để trang tự tính như cũ */
function mat(n){if(!la())return null;const k=K(),i=k.i;let x="";if(k.k==2&&mot()){if(goc(k.A)==n)x=H.S.ph=="dien"&&i%2?"B":"A"}else if(goc(k.A)==n)x="A";else if(k.k==2&&goc(k.B)==n)x="B";
 return x&&my[x=="A"?"我":"@B"]||my[n]||FACES[n]||""}
function anh(n,x,c){const g=goc(n),u=x&&my[x=="A"?"我":"@B"]||my[g],f=FACES[g],q=P[g];
 return `<span class="kba ${x||"M"} ${c||""}" aria-hidden="true">${u?`<img src="${u}" alt="">`:f?`<svg viewBox="-135 -278 270 285"><image href="${f}" x="-258.3" y="-272" width="516.7" height="433.3" preserveAspectRatio="xMidYMax meet"/></svg>`:q?`<svg viewBox="-128 -285 256 300">${H.person(g,0,0,1,1)}</svg>`:`<svg viewBox="0 0 60 60"><text x="30" y="41" text-anchor="middle" font-size="30" class="zt" fill="#7b1e30">${g[0]}</text></svg>`}</span>`}
const muc=()=>`<div class="kbs" role="group" aria-label="Mức hỗ trợ">${["Chỉ lời Việt","Thêm phiên âm","Thêm chữ Hán"].map((x,i)=>`<button data-kb="muc" data-v="${i}" aria-pressed="${K().m==i}">${x}</button>`).join("")}</div>`;
const han=(l,m,b)=>m?`<div class="zh p${m}">${H.zh(l[1],b)}</div>`:"";
const dan=l=>l[5]?`<span class="stg2">(${l[5]}.)</span> `:"";

function mo(){const S=H.S,n=noiDuoc(),r=n.includes(S.r)?S.r:n[0];H.dung();luot++;S.g=null;S.ask=0;S.pre=0;S.kb={k:nho.k,m:nho.m,A:r,B:n.find(x=>x!=r)||r,i:0,mo:{},pc:{},noi:{}};S.i=0;S.ph="kb";H.hide();H.render();len()}
const len=()=>{if(innerWidth<960)scrollTo(0,0);else{$("reply").scrollTop=0;box.scrollTop=0}};

/* ----- chọn cách diễn, vai, ảnh ----- */
function chon(){const k=K(),n=noiDuoc(),o=t(),may=o.c.filter(c=>c!=k.A&&(k.k==1||c!=k.B)),hai=k.k==2;
 const nguoi=x=>`<div class="kbn"><button class="kba ${x}" data-kb="anh" data-v="${x=="A"?"我":"@B"}" aria-label="Tải ảnh của ${esc(ten(x))}">${anh(k[x],x).replace(/^<span[^>]*>|<\/span>$/g,"")}</button>
 <div class="r"><input data-ten="${x}" maxlength="20" value="${esc(nho[x])}" placeholder="${hai?(x=="A"?"Tên bạn 1":"Tên bạn 2"):"Tên của bạn"}" aria-label="${hai?(x=="A"?"Tên bạn 1":"Tên bạn 2"):"Tên của bạn"}"><button data-kb="anh" data-v="${x=="A"?"我":"@B"}">${my[x=="A"?"我":"@B"]?"Đổi ảnh":"Tải ảnh lên"}</button></div>
 ${mot()?"":`<div class="r" role="group" aria-label="Vai của ${esc(ten(x))}"><span>Đóng vai</span>${n.map(c=>`<button class="v" data-kb="vai" data-x="${x}" data-v="${c}" aria-pressed="${k[x]==c}"><b>${c}</b> ${nghia(c)}</button>`).join("")}</div>`}</div>`;
 box.innerHTML=`<h2>${o.n}</h2><p>${o.ctx}</p>`;
 $("opts").innerHTML=`<h2>Đóng vai theo kịch bản</h2><p class="kbh">Có sẵn lời tiếng Việt. Bạn nhìn lời Việt và nói bằng tiếng Trung.</p>
 <h3>Diễn với ai?</h3><div class="kb2"><button data-kb="k" data-v="1" aria-pressed="${!hai}"><b>Một mình</b><span>Bạn đóng một vai, máy đọc các vai còn lại.</span></button><button data-kb="k" data-v="2" aria-pressed="${hai}"><b>Theo cặp</b><span>Hai bạn dùng chung một máy, mỗi bạn một vai.</span></button></div>
 <h3>Người diễn</h3>${nguoi("A")}${hai?nguoi("B"):""}${mot()&&hai?`<p class="kbh" style="margin-top:8px">Bài này chỉ có một người nói, nên hai bạn thay nhau mỗi người một câu.</p>`:""}
 ${may.length?`<h3>${may.some(c=>n.includes(c))?"Máy đóng":"Người nghe"}</h3>${may.map(c=>`<div class="kbn may">${anh(c,"","s")}<span><b class="qt">${c}</b> ${nghia(c)}</span><button data-kb="anh" data-v="${goc(c)}">Đổi ảnh</button></div>`).join("")}`:""}
 <h3>Trên kịch bản hiện gì?</h3>${muc()}
 <div class="kbb kbd"><button class="main" data-kb="bd">Bắt đầu diễn</button><button data-kb="tranh">Quay lại tranh</button></div>
 <p class="kbh" style="margin-top:12px">Ảnh, tên và bản thu giọng chỉ lưu trên máy này.</p>`}

/* ----- đang diễn ----- */
function batDau(){const S=H.S,k=K();H.dung();T[S.t].l.forEach((l,i)=>{const v=H.V[H.vk(S.t,i)];if(v&&v.url)URL.revokeObjectURL(v.url);delete H.V[H.vk(S.t,i)]});Object.assign(k,{i:0,mo:{},pc:{},noi:{}});S.ph="dien";S.i=0;H.render();len();cau()}
/* sang câu k.i: tới lượt máy thì tự đọc rồi tự đi tiếp */
function cau(){const S=H.S,k=K(),l=t().l[k.i],me=++luot;if(ai(k.i).length)return;H.speak(l[1],l[0],()=>setTimeout(()=>{if(me==luot&&la()&&H.S.ph=="dien")sau()},450))}
function sau(){const S=H.S,k=K();H.dung();luot++;if(k.i<t().l.length-1){k.i++;S.i=k.i;H.render();cau()}else{S.ph="het";ghi();H.render();len()}}
function lui(){const S=H.S,k=K();H.dung();luot++;if(!k.i)return;k.i--;while(k.i&&!ai(k.i).length)k.i--;S.i=k.i;H.render();cau()}
const kq=i=>K().pc[i]!=null?`Đúng ${K().pc[i]}%`:K().noi[i]?"Đã nói":"";
function danhsach(){const k=K();return `<ol class="kbl">${t().l.map((l,i)=>{const a=ai(i),m=Math.max(k.m,k.mo[i]||0),on=H.S.ph=="dien"&&i==k.i,x=a[0]||"";
 return `<li id="kb${i}" class="${on?"on":""}" ${on?'aria-current="step"':""}>${anh(mot()?k.A:x?k[x]:sp(l)[0],x,"s")}<div><div class="t"><b>${l[0]}</b> · ${a.length?a.map(y=>esc(ten(y))).join(" và "):"Máy"} ${kq(i)?`<span class="k ${k.pc[i]<70?"y":""}">· ${kq(i)}</span>`:""}</div><div class="l">${dan(l)}${l[2]}</div>${han(l,m,1)}</div>${k.m<2?`<button data-kb="mo" data-v="${i}" aria-label="${m==2?"Ẩn":"Xem"} chữ Hán câu ${i+1}">${m==2?"Ẩn":"Gợi ý"}</button>`:""}</li>`}).join("")}</ol>`}
function dien(){const S=H.S,k=K(),i=k.i,l=t().l[i],a=ai(i),n=t().l.length,m=a.length?Math.max(k.m,k.mo[i]||0):2,v=H.V[H.vk(S.t,i)]||{},hai=H.PHONE&&!H.noSp&&!H.noRec,xong=k.noi[i],cuoi=i==n-1;
 const nx=cuoi?"Kết thúc":a.length&&ai(i+1).length&&ai(i+1)[0]!=a[0]?`Đến lượt ${esc(ten(ai(i+1)[0]))}`:"Câu tiếp";
 box.innerHTML=`<div class="kbw">${anh(mot()?k.A:a[0]?k[a[0]]:sp(l)[0],a[0]||"","s")}<div><b>${a.length>1?"Hai bạn cùng nói":a.length?(k.k==1?"Lượt của bạn":"Lượt của "+esc(ten(a[0]))):"Máy đang nói"}</b><span>vai ${l[0]}</span></div><em>Câu ${i+1}/${n}</em>${MO}</div>
 <p class="kbv">${dan(l)}${l[2]}</p>${han(l,m,1)}
 <div class="kbb">${a.length?`${H.noMic?"":`<button data-kb="mic" data-v="${hai?"say":"both"}" class="${xong?"":"main"}">${H.MIC}${H.noSp?"Thu âm":xong?"Nói lại":"Nói câu này"}</button>${hai?`<button data-kb="mic" data-v="rec">${H.MIC}Thu âm</button>`:""}`}${m<2?`<button data-kb="goi">${m?"Gợi ý chữ Hán":"Gợi ý phiên âm"}</button>`:""}<button data-kb="mau">Nghe mẫu</button>${v.url?'<button data-kb="toi">Nghe giọng vừa thu</button>':""}<button data-kb="sau" class="${xong||H.noMic?"main":""}">${nx}</button>`:`<button data-kb="mau">Nghe lại</button><button data-kb="sau" class="main">${nx}</button>`}${i?'<button data-kb="lui">Câu trước</button>':""}</div>
 <p id="kbK">${a.length?k.msg&&k.mi==i?k.msg:H.noMic?"Máy này chưa dùng được micro. Bạn nói to rồi bấm sang câu sau.":"":""}${xong&&l[3]?`<br>Mẹo: ${l[3]}`:""}</p>`;
 $("opts").innerHTML=`<div class="kbt"><h2>Kịch bản</h2><button data-kb="an">Thu gọn</button></div>${muc()}${danhsach()}`;
 const e=$("kb"+i);if(e&&innerWidth>=960){const r=$("reply"),y=e.offsetTop-r.offsetTop;r.scrollTo({top:Math.max(0,y-r.clientHeight/3),behavior:"smooth"})}}
function mic(mode,b){const S=H.S,k=K(),i=k.i,key=H.vk(S.t,i),ok=()=>la()&&H.S.ph=="dien"&&H.vk(H.S.t,K().i)==key;luot++;
 H.mic(S.t,i,mode,h=>{if(!ok())return;const q=box.querySelector(`[data-kb="mic"][data-v="${mode}"]`);if(q){q.className="rec";q.innerHTML=H.recTx(mode!="rec"&&!H.noSp)}$("kbK").textContent=h?"Máy nghe: "+h:"Bạn nói đi, nói xong bấm dừng."},
 x=>{if(!ok())return;const c=K();c.mi=i;if(x.msg){c.noi[i]=1;c.pc[i]=Math.max(c.pc[i]||0,x.pc);c.msg=x.msg}else if(x.url){c.noi[i]=1;c.msg="Đã thu giọng. Bấm nghe lại để so với mẫu nhé."}else c.msg=x.err||"";H.render()})}

/* ----- diễn xong ----- */
const cuaAi=x=>t().l.map((l,i)=>i).filter(i=>ai(i).includes(x));
/* số liệu cho phần câu hỏi hiểu bài và bảng kết quả sẵn có của trang */
function ghi(){const S=H.S,k=K(),c=cuaAi("A");S.r=k.A;S.my=c.length;S.spoke=c.filter(i=>k.noi[i]).length;S.first=c.filter(i=>k.pc[i]>=70).length;S.miss=[];S.qi=0;S.qa=null;S.qs=0;S.hint=0;H.xong(S.t)}
function het(){const k=K(),xs=k.k==2?["A","B"]:["A"],n=noiDuoc();
 const dong=x=>{const c=cuaAi(x),p=c.map(i=>k.pc[i]).filter(q=>q!=null),d=c.filter(i=>k.noi[i]).length;return `<div class="kbn may">${anh(mot()?k.A:k[x],x,"s")}<span><b>${esc(ten(x))}</b>${mot()?"":`, vai ${k[x]}`}<br><span class="kbh">Đã nói ${d}/${c.length} câu${p.length?`, máy nghe đúng trung bình ${Math.round(p.reduce((a,b)=>a+b,0)/p.length)}%`:""}</span></span></div>`};
 $("dots").querySelectorAll("i").forEach(e=>e.className="on");
 box.innerHTML=`<h2>${k.k==2?"Hai bạn đã diễn xong":"Bạn đã diễn xong"} “${t().n}”</h2>${xs.map(dong).join("")}
 <div class="kbb" style="margin-top:16px"><button class="main" data-kb="nghe">Nghe lại cả vở</button><button data-kb="doi">${n.length>1?"Đổi vai, diễn lại":"Diễn lại"}</button><button data-kb="chon">Chọn lại vai, ảnh</button><button data-kb="hoi">Làm câu hỏi hiểu bài</button>${MO}</div>`;
 $("opts").innerHTML=`<div class="kbt"><h2>Kịch bản</h2><button data-kb="an">Thu gọn</button></div>${muc()}${danhsach()}`}
function nghe(){H.dung();const me=++luot,L=t().l,id=H.S.t;let i=0;const f=()=>{if(me!=luot||!la()||H.S.ph!="het")return;document.querySelectorAll(".kbl li").forEach(e=>e.classList.remove("on"));if(i>=L.length)return;const j=i++,e=$("kb"+j),v=H.V[H.vk(id,j)],nx=()=>setTimeout(f,350);e.classList.add("on");e.scrollIntoView({block:"nearest",behavior:"smooth"});v&&v.url?H.phat(id,j,nx):H.speak(L[j][1],L[j][0],nx)};f()}
function doi(){const k=K(),n=noiDuoc();if(k.k==2){if(mot()){const a=nho.A;nho.A=nho.B;nho.B=a;const m=my["我"],b=my["@B"];b?my["我"]=b:delete my["我"];m?my["@B"]=m:delete my["@B"];giu()}else[k.A,k.B]=[k.B,k.A]}else k.A=n[(n.indexOf(k.A)+1)%n.length];batDau()}

function ve(){const S=H.S,k=K();document.querySelector("#scene svg").setAttribute("preserveAspectRatio","xMidYMid meet");({kb:chon,dien,het})[S.ph]();H.faces();
 const s=S.ph=="dien"?sp(t().l[k.i]):[],a=S.ph=="dien"?ai(k.i):[];document.querySelectorAll("#scene .ch").forEach(e=>{const n=e.dataset.n;e.classList.toggle("me",a.length>0&&s.includes(n));e.dataset.m=S.ph!="dien"?"happy":s.includes(n)?k.i?"happy":"hi":"ask"})}
box.parentNode.parentNode.addEventListener("input",e=>{const x=e.target.dataset&&e.target.dataset.ten;if(x){nho[x]=e.target.value;giu()}});
function bam(e){const b=e.target.closest("[data-kb]");if(!b||!H.S)return false;const v=b.dataset.v,S=H.S,k=S.kb;
 ({mo_:mo,an:()=>{nho.an=nho.an?0:1;giu();thu();if(!nho.an&&innerWidth<960)$("reply").scrollIntoView({behavior:"smooth"})},k:()=>{k.k=nho.k=+v;if(k.k==2&&k.A==k.B&&!mot())k.B=noiDuoc().find(x=>x!=k.A);giu();H.render()},
 vai:()=>{const x=b.dataset.x,y=x=="A"?"B":"A";if(k.k==2&&k[y]==v)k[y]=k[x];k[x]=v;if(k.k==1&&k.B==v)k.B=noiDuoc().find(q=>q!=v);H.render()},
 anh:()=>H.faceOpen(v),muc:()=>{k.m=nho.m=+v;k.mo={};giu();H.render()},bd:batDau,chon:()=>{H.dung();luot++;S.ph="kb";k.i=S.i=0;H.render();len()},
 tranh:()=>{H.dung();luot++;S.ph="look";S.i=0;H.render();H.mid()},
 mo:()=>{k.mo[v]=Math.max(k.m,k.mo[v]||0)==2?0:2;H.render()},goi:()=>{k.mo[k.i]=Math.max(k.m,k.mo[k.i]||0)+1;H.render()},
 mic:()=>mic(v,b),mau:()=>{H.dung();const l=t().l[k.i];if(ai(k.i).length){luot++;H.speak(l[1],l[0])}else cau()},toi:()=>{H.dung();luot++;H.phat(S.t,k.i)},sau,lui,nghe,doi,
 hoi:()=>{H.dung();luot++;S.ph="quiz";S.qi=0;S.qa=null;S.qs=0;S.hint=0;H.render();len()}})[b.dataset.kb]();return true}
/* đang bấm micro mà vẽ lại thì mất nút dừng: các nút khác đều dừng micro trước */
return{la,mat,ve,bam,lop:()=>{$("app").classList.toggle("kb",la());thu()},
 matDs:()=>la()&&K().k==2?["我","@B"]:["我"],matTen:n=>n=="@B"?esc(ten("B")):n=="我"?(la()&&K().k==2?esc(ten("A")):"Mặt của tôi"):n,
 nut:'<button data-kb="mo_" class="kbm">Đóng vai một mình / theo cặp</button>'}
};
