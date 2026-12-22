(function(){
if(document.getElementById('hdr'))return;
var old=document.querySelector('header.top')||document.querySelector('header');
var tb=document.getElementById('topbar');if(tb)tb.remove();
var css="#hdr{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:80!important;background:rgba(251,247,243,.86)!important;backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);box-shadow:0 1px 0 rgba(102,8,34,.10)!important;padding:env(safe-area-inset-top) 0 0!important;margin:0!important;border:0!important;font-family:'IBM Plex Sans Hebrew',system-ui,sans-serif;transform:none!important}"+
"#hdr .wrap{display:flex!important;align-items:center;justify-content:space-between;height:68px!important;width:min(1100px,100% - 40px)!important;max-width:none!important;margin-inline:auto!important;padding:0!important;gap:12px}"+
"#hdr a{text-decoration:none!important;white-space:nowrap}#hdr .brand{display:flex;align-items:center;gap:10px;color:#2A0A12!important;font-size:15px;font-weight:400}"+
"#hdr .brand img{height:32px!important;width:auto!important;border-radius:0!important;display:block}"+
"#hdr nav{display:flex;gap:6px;align-items:center}#hdr nav a.lk{display:none;color:#2A0A12!important;font-size:15px;padding:8px 12px;font-weight:400!important}#hdr nav a.lk:hover{color:#660822!important}"+
"#hdr .mode{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#2A0A12;background:transparent;border:0;cursor:pointer;padding:0}#hdr .mode svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}"+
"#hdr .don{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 20px;font-size:15px;font-weight:600;background:#660822;color:#fff!important;border-radius:4px}#hdr .don:hover{background:#4E0619}"+
"#hdr .lang-btn,#hdr .s-btn{background:transparent!important;border:1px solid rgba(102,8,34,.16)!important;color:#2A0A12!important;height:44px!important;min-width:44px!important}#hdr .s-btn{width:44px!important}"+
"@media (min-width:900px){#hdr nav a.lk{display:inline-block}}@media (max-width:520px){#hdr .brand span{display:none}#hdr .don{padding:0 14px}}"+
".sdr{position:fixed;inset:0;z-index:200;visibility:hidden;font-family:'IBM Plex Sans Hebrew',system-ui,sans-serif}.sdr.on{visibility:visible}"+
".sdr .sc{position:absolute;inset:0;background:rgba(20,6,10,.4);opacity:0;transition:opacity .4s}.sdr.on .sc{opacity:1}"+
".sdr nav{position:absolute;inset-block:0;inset-inline-start:0;width:min(86vw,380px);background:#FBF7F3;padding:calc(env(safe-area-inset-top) + 76px) 28px 40px;overflow-y:auto;transform:translateX(100%);transition:transform .6s cubic-bezier(.22,1,.36,1)}.sdr.on nav{transform:none}"+
".sdr nav a{display:block;padding:12px 0;font-size:21px;font-weight:300;color:#2A0A12!important;text-decoration:none!important;border-bottom:1px solid rgba(102,8,34,.12)}"+
".sdr .x{position:absolute;top:calc(env(safe-area-inset-top) + 14px);inset-inline-start:20px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(102,8,34,.16);display:grid;place-items:center;background:none;color:#2A0A12;cursor:pointer}.sdr .x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}"+
"#hdr .roadb{display:inline-flex!important;align-items:center;justify-content:center;height:44px;padding:0 8px;border-radius:4px;background:#fff;box-shadow:0 0 0 1px rgba(102,8,34,.16);transition:box-shadow .2s,transform .2s}#hdr .roadb:hover{box-shadow:0 0 0 1.5px #660822}#hdr .roadb img{height:30px;width:auto;display:block}@media (max-width:520px){#hdr .roadb{height:40px;padding:0 6px}#hdr .roadb img{height:24px}}.hdr-end,.backbtn,.brandlink{display:none!important}.chipnav{top:calc(68px + env(safe-area-inset-top))!important}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var h=document.createElement('header');h.id='hdr';h.className='top';
h.innerHTML='<div class="wrap"><a class="brand" href="index.html"><img src="logo.webp" alt="חב״ד – כל הלב לכל אחד"><span>ים המלח · מצדה</span></a>'+
'<nav><a class="lk" href="about.html">אודות</a><a class="lk" href="index.html#experiences">פעילות</a><a class="lk" href="index.html#today">זמנים</a><a class="lk" href="#contact">צור קשר</a>'+
'<button class="mode" id="sdrBtn" type="button" aria-label="תפריט" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button>'+
'<a class="roadb tap" href="minyan.html" aria-label="חב״ד על הדרך – הקפה עלינו, המניין עליך"><img src="img/chabad-road.webp" alt="חב״ד על הדרך"></a><a class="don" href="index.html#donate">תרומה</a></nav></div>';
var sp=document.createElement('div');sp.id='hdrSp';sp.style.cssText='height:calc(68px + env(safe-area-inset-top));flex:none';
if(old){old.replaceWith(sp);}else document.body.insertBefore(sp,document.body.firstChild);document.body.insertBefore(h,document.body.firstChild);
var L=[['index.html','דף הבית'],['about.html','אודותינו'],['rebbe.html','הרבי שלי'],['minyan.html','מניין וקפה – חב״ד על הדרך'],['travel.html','לנופשים – שבת, עירוב, אוכל וחוף'],['hotels.html','מלונות וזמני הגעה'],['mikve.html','מקווה נשים'],['bar-mitzvah.html','בר ובת מצווה במצדה'],['torah.html','אות בספר תורה'],['heritage.html','בר מצווה באתרי מורשת'],['chatan.html','שבת חתן במלון'],['simcha.html','הרצאה "תמיד בשמחה"'],['index.html#faq','שאלות נפוצות'],['index.html#donate','תרומה'],['#contact','צור קשר']];
var d=document.createElement('div');d.className='sdr';d.id='sdr';d.setAttribute('aria-hidden','true');
d.innerHTML='<div class="sc"></div><nav aria-label="כל העמודים"><button class="x" type="button" aria-label="סגירה"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+L.map(function(x){return '<a href="'+x[0]+'">'+x[1]+'</a>'}).join('')+'</nav>';
document.body.appendChild(d);
var b=document.getElementById('sdrBtn');
function tg(v){d.classList.toggle('on',v);d.setAttribute('aria-hidden',!v);b.setAttribute('aria-expanded',v);document.documentElement.style.overflow=v?'hidden':''}
b.onclick=function(){tg(true)};d.querySelector('.x').onclick=function(){tg(false)};d.querySelector('.sc').onclick=function(){tg(false)};
d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){tg(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)});
})();
