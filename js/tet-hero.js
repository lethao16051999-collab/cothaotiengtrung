/* ===== Trang trí Tết quanh ảnh cô Thảo ở trang chủ (31/12/2026) =====
   Tự hiện trong khoảng ngày TET_NGAY (trùng nền Tết ở js/le.js), hết ngày tự về như thường.
   Năm sau: thêm một dòng ngày. Xem thử bất cứ lúc nào: mở trang chủ với ?tet=1 */
(function(){
var TET_NGAY=[]; /* CHƯA BẬT, chờ cô duyệt. Bật: [["2027-01-31","2027-02-14"]] */
var TDL_NGAY=[["2026-12-31","2027-01-03"]]; /* Tết Dương lịch: nền banner đỏ tươi + ảnh 元旦 cô gửi thay ảnh cô; xem thử: ?tdl=1 */
var d=new Date(),p=function(n){return(n<10?"0":"")+n},h=d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());
var trong=function(l){return l.some(function(k){return h>=k[0]&&h<=k[1]})},q=location.search;
var tdl=/[?&]tdl=1/.test(q)||(!/[?&]tet=1/.test(q)&&trong(TDL_NGAY));
if(!tdl&&!/[?&]tet=1/.test(q)&&!trong(TET_NGAY))return;
var hero=document.getElementById("hm2");if(!hero)return;var R=hero.querySelector(".h2-r");
if(tdl){ /* chỉ đổi nền + ảnh, không thêm trang trí */
var a=document.getElementById("h2anh"),c=document.createElement("style");
a.className="";a.width=1245;a.height=1698;a.alt="元旦 – Tết Dương lịch 2027";a.src="img/tet-duong-lich.webp?v=1";
c.textContent=".hero.hm2.tdl{background:#ba3926;min-height:max(min(640px,80vh),480px)}.hm2.tdl:before,.hm2.tdl .h2-ring,.hm2.tdl .h2-cloud{display:none}"
+".hm2.tdl .h2-r{align-items:stretch}.hm2.tdl .h2-r img{position:absolute;top:0;right:3%;height:100%;width:auto;max-width:none;max-height:none;filter:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}"
+"@media(max-width:1100px) and (min-width:861px){.hm2.tdl .h2-r img{width:100%;height:100%;right:0;object-fit:contain}}"
+"@media(max-width:860px){.hm2.tdl .h2-r{height:auto;margin-top:6px}.hm2.tdl .h2-r img{position:relative;right:0;width:100%;max-width:440px;height:auto;-webkit-mask-image:linear-gradient(transparent,#000 7%);mask-image:linear-gradient(transparent,#000 7%)}}";
document.head.appendChild(c);hero.classList.add("tdl");return}
function hoa(l){return l.map(function(a){return '<use href="#t-'+a[0]+'" transform="translate('+a[1]+' '+a[2]+') rotate('+(a[4]||0)+') scale('+a[3]+')"/>'}).join("")}
function lixi(x,y,day,s,c){return '<g transform="translate('+x+' '+y+')"><g class="t-du '+c+'"><path d="M0 0V'+day+'" stroke="#f3d77a" stroke-width="1.6"/><g transform="translate(0 '+day+') scale('+s+')"><use href="#t-lx"/></g></g></g>'}
function lien(x,chu,c){return '<g transform="translate('+x+' 62)"><g class="t-du '+c+'"><path d="M0-14L-24 4M0-14L24 4" stroke="#f3d77a" stroke-width="1.6"/><rect x="-33" y="2" width="66" height="9" rx="4.5" fill="#c9a227"/><rect x="-28" y="9" width="56" height="236" fill="#c8102e"/><rect x="-23" y="16" width="46" height="222" fill="none" stroke="#f3d77a" stroke-width="1.5"/><rect x="-33" y="243" width="66" height="9" rx="4.5" fill="#c9a227"/>'
 +chu.split("").map(function(k,i){return '<text x="0" y="'+(57+i*53)+'" text-anchor="middle" font-size="40" font-weight="900" fill="#ffe59a" font-family="Noto Serif SC,Noto Serif CJK SC,serif">'+k+'</text>'}).join("")
 +'<path d="M0 252v12M-5 268v26M0 268v32M5 268v26" stroke="#e0233d" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="265" r="6" fill="#f3d77a"/></g></g>'}
var canh='d="M-250-150Q-190-120-150-82T-46-34M-176-104Q-150-116-118-112M-128-66Q-150-44-146-16M-92-50Q-66-66-36-68"';
var H=[[-216,-128,.8],[-186,-108,1.15,20],[-160,-122,.75,40],[-124,-113,1.05,10],[-152,-80,1,50],[-140,-46,.8,5],[-146,-16,1.05,30],[-116,-62,1.2,15],[-88,-50,.85,60],[-66,-62,.75,8],[-36,-69,1,25],[-46,-34,1.1,45],[-72,-38,.6,0]];
function nhanh(loai,mau){return '<path '+canh+' fill="none" stroke="'+mau+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
 +[[-200,-104],[-134,-92],[-104,-78],[-160,-34],[-52,-50],[-20,-76],[-30,-26]].map(function(a,i){return '<circle cx="'+a[0]+'" cy="'+a[1]+'" r="5" fill="'+(i%2?"#8fbf5a":(loai=="mai"?"#ffd23c":"#ff9dbb"))+'"/>'}).join("")
 +hoa(H.map(function(a){return[loai,a[0],a[1],a[2]*.74,a[3]]}))}
function canhHoa(id,m1,m2,nhuy){var s="";for(var i=0;i<5;i++)s+='<path d="M0-2C-11-8-10-21 0-19 10-21 11-8 0-2z" transform="rotate('+i*72+')" fill="'+m1+'" stroke="'+m2+'" stroke-width="1"/>';
 for(i=0;i<10;i++)s+='<path d="M0 0V-9" transform="rotate('+i*36+')" stroke="'+nhuy+'" stroke-width="1"/>';return '<g id="'+id+'">'+s+'<circle r="3.6" fill="'+nhuy+'"/></g>'}
var defs='<defs>'+canhHoa("t-mai","#ffd23c","#e8a90c","#b8461b")+canhHoa("t-dao","#ff9dbb","#e8608c","#b3164a")
 +'<g id="t-lx"><rect x="-23" y="0" width="46" height="68" rx="5" fill="#d9152f" stroke="#f3d77a" stroke-width="2"/><path d="M-22 3Q0 30 22 3" fill="#b30d24" stroke="#f3d77a" stroke-width="1.6"/><circle cy="38" r="14" fill="#f3d77a"/><text y="45" text-anchor="middle" font-size="19" font-weight="900" fill="#b30d24" font-family="Noto Serif SC,Noto Serif CJK SC,serif">福</text></g>'
 +'<path id="t-cung" d="M-9 97A260 260 0 0 1 449 97"/></defs>';
var sau='<svg class="t-sau" viewBox="0 0 440 440" aria-hidden="true">'+defs+nhanh("dao","#5b3424")+'<g transform="translate(418 0) scale(-1 1)">'+nhanh("mai","#5b3424")+'</g>'
 +lien(-62,"恭喜发财","t1")+lien(502,"新年快乐","t2")
 +'<text class="t-chu" font-size="38" text-anchor="middle"><textPath href="#t-cung" startOffset="50%">Chúc mừng năm mới</textPath></text></svg>';
var tr='<svg class="t-truoc" viewBox="0 0 440 440" aria-hidden="true">'
 +'<g transform="translate(-22 366) rotate(-22) scale(1.15)"><use href="#t-lx"/></g><g transform="translate(18 362) rotate(6) scale(1.15)"><use href="#t-lx"/></g>'+hoa([["dao",-52,446,1.5,10],["dao",-18,456,1.15,40],["mai",22,452,1.4,20],["dao",54,456,.95,0]])
 +'<g transform="translate(424 362) rotate(-6) scale(1.15)"><use href="#t-lx"/></g><g transform="translate(464 366) rotate(22) scale(1.15)"><use href="#t-lx"/></g>'+hoa([["mai",388,456,.95,0],["mai",420,452,1.4,30],["dao",458,456,1.15,10],["mai",492,446,1.5,50]])+'</svg>';
var st=document.createElement("style");
st.textContent=".hm2.tet{--r:min(430px,56vh,31vw);min-height:max(min(600px,78vh),calc(var(--r)*1.5))}"
+".hm2.tet .h2-r img{max-height:calc(var(--r)*1.2)}.hm2.tet .h2-ring{width:var(--r);bottom:calc(var(--r)*.2)}"
+".t-sau,.t-truoc{position:absolute;left:50%;bottom:calc(var(--r)*.2);width:var(--r);height:var(--r);margin-left:calc(var(--r)/-2);overflow:visible;pointer-events:none}.t-truoc{z-index:4}"
+".t-chu{font:900 38px Nunito,sans-serif;fill:#ffe59a;letter-spacing:.02em;paint-order:stroke;stroke:#7a0f24;stroke-width:5px;stroke-linejoin:round}"
+".t-du{animation:tdu 4.5s ease-in-out infinite;transform-origin:0 0}.t2{animation-delay:-2s}@keyframes tdu{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}"
+"@media(max-width:860px){.hm2.tet{--r:min(250px,64vw)}.hm2.tet .h2-r{height:calc(var(--r)*1.62)}}"
+"@media(prefers-reduced-motion:reduce){.t-du{animation:none}}";
document.head.appendChild(st);hero.classList.add("tet");
R.querySelector(".h2-ring").insertAdjacentHTML("afterend",sau);R.insertAdjacentHTML("beforeend",tr);
})();
