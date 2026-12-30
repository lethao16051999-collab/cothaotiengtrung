/* ===== Chế độ ban đêm cho cả web · 30/12/2026 =====
   Nạp trong <head> của từng trang. Nút 🌙/☀️: đặt vào phần tử có thuộc tính data-ban-dem nếu trang có, không thì là nút nổi góc dưới bên trái.
   Lưu lựa chọn: localStorage ct_dem = "1" (dùng chung mọi trang). Màu tối do thư viện Dark Reader (MIT, js/lib/darkreader.min.js) tính từ màu gốc của trang,
   chỉ tải khi bật ban đêm. Phần tử không muốn đổi màu: thêm luật vào GIU bên dưới. Không gắn vào ppt/ (slide chiếu lớp) và các trang khóa mật khẩu. */
(function(){
if(window.BanDem)return;
var KHOA='ct_dem',LIB=document.currentScript.src.replace(/ban-dem\.js.*$/,'lib/darkreader.min.js'),de=document.documentElement;
var MAU={mode:1,brightness:105,contrast:92,sepia:8,darkSchemeBackgroundColor:'#1b1517',darkSchemeTextColor:'#eee3d6'};
var GIU={ignoreInlineStyle:['html'],ignoreImageAnalysis:[],invert:[],css:'.bd-nut{color:#ffe7a3!important;background:#3a2029!important;border-color:#8a6d2a!important}'};
function doc(){try{return localStorage.getItem(KHOA)==='1'}catch(e){return false}}
var on=doc();
function chay(){if(!window.DarkReader)return;DarkReader.setFetchMethod(window.fetch);on?DarkReader.enable(MAU,GIU):DarkReader.disable()}
function nen(){on?de.style.setProperty('background-color','#1b1517','important'):de.style.removeProperty('background-color');
  var s=document.getElementById('bd-nen');
  if(on&&!s){s=document.createElement('style');s.id='bd-nen';s.className='darkreader';s.textContent='html,body{background-color:#1b1517!important;color-scheme:dark}';document.head.appendChild(s)}
  if(!on&&s)s.remove()}
function ve(){document.querySelectorAll('.bd-nut').forEach(function(b){b.textContent=on?'☀️':'🌙';b.title=on?'Chuyển sang ban ngày':'Bật chế độ ban đêm';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',on)});de.toggleAttribute('data-dem',on)}
function dat(v,luu){on=v;if(luu)try{localStorage.setItem(KHOA,v?'1':'0')}catch(e){}
  nen();ve();
  if(on&&!window.DarkReader){var s=document.createElement('script');s.src=LIB;s.onload=chay;document.head.appendChild(s)}else chay();
  window.dispatchEvent(new CustomEvent('bandem',{detail:on}))}
if(on){nen();de.setAttribute('data-dem','');document.write('<script src="'+LIB+'"><\/script><script>BanDem.chay()<\/script>')}
function gan(){
  document.head.insertAdjacentHTML('beforeend','<style>.bd-nut{display:grid;place-items:center;width:42px;height:42px;padding:0;border-radius:50%;border:1px solid #d9c49a;background:#fffaf0;font-size:19px;line-height:1;cursor:pointer;flex:none}.bd-nut:focus-visible{outline:3px solid #c9a227;outline-offset:2px}.bd-noi{position:fixed;z-index:60;left:max(12px,env(safe-area-inset-left,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));box-shadow:0 3px 12px rgba(0,0,0,.22)}@media print{.bd-nut{display:none}}</style>');
  var o=document.querySelector('[data-ban-dem]'),b=document.createElement('button');b.type='button';b.className='bd-nut'+(o?'':' bd-noi');b.onclick=function(){dat(!on,true)};(o||document.body).appendChild(b);ve()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',gan):gan();
addEventListener('storage',function(e){if(e.key===KHOA)dat(doc(),false)});
addEventListener('pageshow',function(e){if(e.persisted&&doc()!==on)dat(doc(),false)});
window.BanDem={chay:chay,dat:function(v){dat(v,true)},bat:function(){return on}};
})();
