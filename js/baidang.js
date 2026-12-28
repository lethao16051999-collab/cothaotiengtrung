/* ===== 📝 Bài đăng tuyển sinh · 28/12/2026 =====
   Nút "📝 Bài đăng" trong ⚙ Quản trị › 🎯 Tuyển sinh: bài đăng Facebook theo từng ngày T2–CN, sửa thẳng trong ô, bấm sao chép cả hashtag.
   Lưu như các mục khác: qtPut("ts","bai",{list}) → Google Sheets, dự phòng trên máy. BDG_DEF chỉ dùng khi cô chưa sửa gì.
   Dấu "Đã đăng" lưu theo ngày và tự hết khi sang tuần mới. File này công khai: không ghi học phí, tên học viên. Nạp SAU quantri.js. ===== */
const BDG={d:null},BDG_TH=["T2","T3","T4","T5","T6","T7","CN"];
const BDG_DEF=[
{id:"b1",d:0,g:"11:45",dt:"Mọi người",nd:"Nói được tiếng Trung, bạn muốn làm gì đầu tiên?\n\nA. Du lịch Trung Quốc\nB. Xem phim không cần phụ đề\nC. Phục vụ công việc\nD. Tự mua hàng, chốt đơn\n\nBình luận cho cô Thảo biết nha 😄",ht:"#cothaotiengtrung #hoctiengtrung",gc:""},
{id:"b2",d:0,g:"20:30",dt:"Phụ huynh cấp 2–3",nd:"Con học tiếng Trung, viết được chữ mà không dám nói?\n\nLớp cô Thảo chỉ 6–10 bạn, bạn nào cũng được mở miệng nói.\n\n📍 Lớp tối KĐT Thanh Hà, học sau Tết\n📞 Zalo cô Thảo: 0366534081",ht:"#cothaotiengtrung #tiengtrungthanhha #tiengtrunghocsinh",gc:""},
{id:"b3",d:1,g:"20:30",dt:"Người mới bắt đầu",nd:"\"Mình chưa biết chữ nào, học được không cô?\"\n\nĐược ạ. Lớp mới bắt đầu từ phát âm, rồi tập chào hỏi, giới thiệu bản thân.\n\n📍 Lớp tối KĐT Thanh Hà, học sau Tết\nBình luận \"mới\", cô Thảo tư vấn ạ.",ht:"#cothaotiengtrung #tiengtrungthanhha #tiengtrungchonguoimoi",gc:""},
{id:"b4",d:2,g:"11:45",dt:"Mọi người (mẹo học)",nd:"\"Tôi học ở nhà\" nói thế nào?\n\n❌ 我学习在家。\n✅ 我在家学习。\nWǒ zài jiā xuéxí.\n\nNơi chốn nói trước, hành động nói sau.\n\nĐố bạn: \"Tôi ăn cơm ở nhà\" nói sao?",ht:"#cothaotiengtrung #hoctiengtrung #tiengtrunggiaotiep",gc:"Đáp án, trả lời ở bình luận sau vài tiếng: 我在家吃饭。Wǒ zài jiā chī fàn."},
{id:"b5",d:2,g:"20:30",dt:"Sinh viên",nd:"Sinh viên rảnh buổi tối, học thêm một ngoại ngữ nhé?\n\nTiếng Trung giao tiếp, thêm một kỹ năng trước khi ra trường.\n\n📍 Lớp tối KĐT Thanh Hà, học sau Tết\nChưa biết gì hay đã học rồi đều có lớp.\n📞 Zalo cô Thảo: 0366534081",ht:"#cothaotiengtrung #tiengtrungthanhha #sinhvienhadong",gc:""},
{id:"b6",d:3,g:"11:45",dt:"Người đi làm văn phòng",nd:"Khách Trung Quốc gọi đến, bạn nói gì?\n\n请稍等。\nQǐng shāo děng.\nXin chờ một chút.\n\n📍 Lớp giao tiếp buổi tối, KĐT Thanh Hà\n📞 Zalo cô Thảo: 0366534081",ht:"#cothaotiengtrung #tiengtrungcongso #tiengtrunggiaotiep",gc:""},
{id:"b7",d:3,g:"20:30",dt:"Đã học sơ cấp 1–2–3–4",nd:"Đã học sơ cấp 1, 2, 3 hay 4 rồi bỏ dở?\n\nĐừng vội học lại từ đầu. Nhắn cô Thảo bạn học đến đâu, cô tư vấn nên học tiếp từ chỗ nào.\n\n📍 Lớp giao tiếp buổi tối, KĐT Thanh Hà\nBình luận \"sơ cấp\" + số của bạn ạ.",ht:"#cothaotiengtrung #tiengtrungthanhha #tiengtrunggiaotiep",gc:""},
{id:"b8",d:4,g:"09:00",dt:"Mọi người (1/1)",nd:"新年快乐！\nXīnnián kuàilè!\nChúc mừng năm mới!\n\nNăm 2027 bạn muốn học xong điều gì? Viết xuống đây, cuối năm mình cùng xem lại nha 🎉",ht:"#cothaotiengtrung #hoctiengtrung #2027",gc:"Bài riêng cho ngày 1/1. Tuần sau cô thay bằng bài khác."},
{id:"b9",d:5,g:"09:00",dt:"Cư dân Thanh Hà",nd:"Cư dân Thanh Hà ơi, học tiếng Trung không cần đi xa nữa ạ.\n\nLớp tối ngay trong khu:\n• Người mới bắt đầu\n• Người đã học sơ cấp 1–2–3–4\n• Lớp nhỏ 6–10 bạn\n\n📞 Zalo cô Thảo: 0366534081",ht:"#cothaotiengtrung #tiengtrungthanhha #kdtthanhha",gc:""},
{id:"b10",d:5,g:"20:00",dt:"Người đi làm nhà xưởng",nd:"Máy hỏng, báo sếp Trung thế nào?\n\n机器坏了。\nJīqì huài le.\nMáy hỏng rồi.\n\nHọc đúng câu mình cần, mai đi làm dùng luôn.\n\n📍 Lớp giao tiếp buổi tối, KĐT Thanh Hà\n📞 Zalo cô Thảo: 0366534081",ht:"#cothaotiengtrung #tiengtrungnhaxuong #tiengtrunggiaotiep",gc:""},
{id:"b11",d:6,g:"20:00",dt:"Tất cả đối tượng",nd:"TIẾNG TRUNG GIAO TIẾP BUỔI TỐI, KĐT THANH HÀ\n\n✅ Học sinh cấp 2–3, sinh viên, người đi làm\n✅ Người mới và người đã học sơ cấp 1–2–3–4\n✅ Lớp nhỏ 6–10 bạn, học sau Tết\n\nNhắn cô: bạn học đến đâu, tối nào rảnh?\n📞 Zalo: 0366534081",ht:"#cothaotiengtrung #tiengtrungthanhha #tiengtrunggiaotiep",gc:""},
{id:"b12",d:1,g:"11:45",dt:"Phụ huynh cấp 2–3",nd:"Nhắc con học thì con cáu. Không nhắc thì bố mẹ lo.\n\nCô Thảo không ép. Cô đặt mục tiêu cùng con, giải thích vì sao cần học, rồi để con tự sắp xếp thời gian.\n\n📍 Lớp tối KĐT Thanh Hà, học sau Tết\n📞 Zalo cô Thảo: 0366534081",ht:"#cothaotiengtrung #tiengtrungthanhha #tiengtrunghocsinh",gc:""},
{id:"b13",d:4,g:"20:00",dt:"Người mới, mục tiêu đầu năm",nd:"Mục tiêu nhỏ cho năm mới: tự giới thiệu bằng tiếng Trung.\n\n我叫……，我是越南人。\nWǒ jiào..., wǒ shì Yuènánrén.\nTôi tên là..., tôi là người Việt Nam.\n\nĐiền tên bạn rồi đọc to 3 lần nhé!\n\n📍 Lớp cho người mới, KĐT Thanh Hà, học sau Tết",ht:"#cothaotiengtrung #tiengtrungthanhha #tiengtrungchonguoimoi",gc:""},
{id:"b14",d:6,g:"09:00",dt:"Mọi người (mẹo học)",nd:"\"Tôi rất bận\" nói thế nào?\n\n❌ 我是很忙。\n✅ 我很忙。\nWǒ hěn máng.\n\nTả trạng thái thì dùng 很, không thêm 是.\n\nĐố bạn: \"Tôi rất vui\" nói sao?",ht:"#cothaotiengtrung #hoctiengtrung #tiengtrunggiaotiep",gc:"Đáp án, trả lời ở bình luận sau vài tiếng: 我很高兴。Wǒ hěn gāoxìng."}];
/* BDG_V tăng khi thêm bài gốc mới (BDG_NEW): danh sách cô đã sửa được nối thêm đúng một lần, bài cô xóa sau đó không hiện lại */
const BDG_V=2,BDG_NEW=["b12","b13","b14"];
const bdgL=()=>{const o=QT.d.ts.bai||{},l=o.list?((o.v||1)<BDG_V?[...o.list,...BDG_DEF.filter(p=>BDG_NEW.includes(p.id)&&!o.list.some(x=>x.id==p.id))]:o.list):BDG_DEF;return JSON.parse(JSON.stringify(l))};
const bdgDone=p=>!!p.xong&&qtMon(p.xong)==qtMon(qtToday());
function bdgPut(l){if(JSON.stringify(l).length>45000){ask("Phần bài đăng đã quá dài, Google Sheets không nhận. Cô xóa bớt bài cũ giúp em.",null,1);return false}qtPut("ts","bai",{list:l,v:BDG_V});return true}
/* gõ chữ: lưu ngay, không vẽ lại để khỏi mất con trỏ */
function bdgSet(id,k,v,draw){const l=bdgL(),p=l.find(x=>x.id==id);if(!p)return;p[k]=v;if(k=="d")BDG.d=v;bdgPut(l);if(draw)gvDraw()}
const bdgFit=t=>{t.style.height="auto";t.style.height=t.scrollHeight+4+"px"};
async function bdgCopy(id,btn){const p=bdgL().find(x=>x.id==id);if(!p)return;const ok=await qtCopy([p.nd.trim(),(p.ht||"").trim()].filter(Boolean).join("\n\n"));
 btn.textContent=ok?"✅ Đã sao chép":"Máy chặn sao chép, cô bôi đen rồi chép";setTimeout(()=>{btn.textContent="📋 Sao chép bài"},2500)}
function bdgAdd(){const l=bdgL();l.push({id:"b"+Date.now().toString(36),d:BDG.d,g:"20:30",dt:"",nd:"",ht:"#cothaotiengtrung #tiengtrungthanhha",gc:""});if(bdgPut(l))gvDraw()}
function bdgDel(id){ask("Xóa bài đăng này?",()=>{bdgPut(bdgL().filter(x=>x.id!=id));gvDraw()})}
function bdgHtml(){if(BDG.d==null)BDG.d=(new Date().getDay()+6)%7;
 const l=bdgL(),mon=qtMon(qtToday()),now=(new Date().getDay()+6)%7,show=l.filter(p=>p.d==BDG.d).sort((a,b)=>(a.g||"").localeCompare(b.g||""));
 return `<div class="bdgd">${BDG_TH.map((t,i)=>{const a=l.filter(p=>p.d==i),n=a.filter(bdgDone).length;return `<button class="${i==BDG.d?"on":""}" onclick="BDG.d=${i};gvDraw()"><b>${t}${i==now?" · hôm nay":""}</b><small>${qtDM(qtAdd(mon,i))} · ${a.length&&n==a.length?"✅ đã đăng":a.length+" bài"}</small></button>`}).join("")}</div>
<p class="ctx">Bấm vào ô để sửa, trang tự lưu. Nút sao chép lấy cả bài và hashtag.</p>
<div class="bdgl">${show.map(p=>{const dn=bdgDone(p);return `<div class="card bdgc ${dn?"dn":""}"><div class="bdgh"><label class="qtf">Giờ đăng <input class="tin" type="time" value="${gvE(p.g)}" onchange="bdgSet('${p.id}','g',this.value,1)"></label><label class="qtf">Ngày <select class="tin" onchange="bdgSet('${p.id}','d',+this.value,1)">${BDG_TH.map((t,i)=>`<option value="${i}" ${i==p.d?"selected":""}>${t}</option>`).join("")}</select></label><label class="qtf bdgt">Đối tượng <input class="tin" value="${gvE(p.dt)}" oninput="bdgSet('${p.id}','dt',this.value)"></label></div>
<label class="qtf">Bài đăng <textarea class="tin bdgn" rows="8" oninput="bdgFit(this);bdgSet('${p.id}','nd',this.value)">
${gvE(p.nd)}</textarea></label>
<label class="qtf">Hashtag <input class="tin" value="${gvE(p.ht)}" oninput="bdgSet('${p.id}','ht',this.value)"></label>
<label class="qtf">Ghi chú riêng của cô (không sao chép) <input class="tin" value="${gvE(p.gc)}" oninput="bdgSet('${p.id}','gc',this.value)"></label>
<div class="row"><button class="btn sm" onclick="bdgCopy('${p.id}',this)">📋 Sao chép bài</button><button class="btn o sm" onclick="bdgSet('${p.id}','xong','${dn?"":qtToday()}',1)">${dn?"↶ Chưa đăng":"✓ Đánh dấu đã đăng"}</button><button class="btn o sm" onclick="bdgDel('${p.id}')">Xóa</button></div></div>`}).join("")||`<div class="card ctx">Ngày này chưa có bài.</div>`}</div>
<div class="row"><button class="btn o sm" onclick="bdgAdd()">＋ Thêm bài cho ${BDG_TH[BDG.d]}</button></div>`}
/* gắn nút vào hàng nút của tab Tuyển sinh */
if(typeof qtTs=="function"&&typeof gvDraw=="function"){const _t=qtTs,_g=gvDraw;
 qtTs=window.qtTs=function(F){const on=QT.ui.tsf=="bai",h=_t(F),i=h.indexOf('<div class="row">'),j=h.indexOf("</div>",i);if(i<0||j<0)return h;
  return h.slice(0,j)+`<button class="btn sm ${on?"":"o"}" onclick="QT.ui.tsf='bai';gvDraw()">📝 Bài đăng</button></div>`+(on?bdgHtml():h.slice(j+6))};
 gvDraw=function(){_g.apply(this,arguments);document.querySelectorAll("#gv .bdgn").forEach(bdgFit)}}
(function(){const st=document.createElement("style");st.textContent=`
.bdgd{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin:12px 0}.bdgd button{border:1px solid var(--b);background:var(--c);color:var(--t);border-radius:12px;padding:8px 6px;font:inherit;cursor:pointer;text-align:center}.bdgd small{display:block;opacity:.75;font-size:.8rem}.bdgd button.on{background:#5c1730;color:#fff;border-color:#5c1730}
.bdgl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,420px),1fr));gap:14px;align-items:start}.bdgl .card{margin:0}.bdgc.dn{border-color:#2e7d4f}
.bdgh{display:flex;gap:10px;flex-wrap:wrap}.bdgh .bdgt{flex:1 1 170px}.bdgc .tin{width:100%;box-sizing:border-box}.bdgc .bdgn{font-family:Nunito,Inter,system-ui,sans-serif;font-size:1rem;font-weight:400;line-height:1.55;resize:vertical;overflow:hidden}
@media(max-width:700px){.bdgd{grid-template-columns:repeat(4,1fr)}}`;document.head.appendChild(st)})();
