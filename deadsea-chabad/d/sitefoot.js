(function(){
var f=document.querySelector('footer');if(!f)return;
var css=".sf{background:#F4ECE6!important;color:#2A0A12!important;padding:clamp(48px,7vw,88px) 0 calc(110px + env(safe-area-inset-bottom))!important;font-family:'IBM Plex Sans Hebrew',system-ui,sans-serif;font-size:16px;line-height:1.55;text-align:start}"+
".sf *{box-sizing:border-box}.sf .sfw{width:min(1100px,100% - 40px);margin-inline:auto;display:grid;gap:clamp(36px,5vw,56px)}"+
".sf a{color:inherit!important;font-weight:inherit!important;text-decoration:none}.sf a:hover{color:#660822!important;text-decoration:underline;text-underline-offset:3px}"+
".sf .sft{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}"+
".sf .sfb{display:flex;align-items:center;gap:18px}.sf .sfb img{height:clamp(64px,7vw,84px);width:auto;display:block}"+
".sf .sfb p{margin:0;font-size:clamp(20px,2.2vw,26px);line-height:1.2;font-weight:600;color:#2A0A12;max-width:22ch}.sf .sfb p span{display:block;font-size:16px;font-weight:400;color:#7C6066;margin-top:6px}"+
".sf .sfa{display:flex;gap:10px;flex-wrap:wrap}.sf .sfa a{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 22px;border-radius:12px;font-weight:600;font-size:16px;white-space:nowrap;text-decoration:none!important}"+
".sf .sfa a{font-weight:600!important}.sf .sfa .p{background:#660822;color:#fff!important}.sf .sfa .p:hover{background:#4E0619;color:#fff!important}.sf .sfa .s{background:#FBF7F3;color:#660822!important}.sf .sfa .s:hover{background:#fff}"+
".sf .sfc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:32px}"+
".sf h3{margin:0 0 14px!important;font-size:17px!important;font-weight:600!important;color:#660822!important;letter-spacing:0!important}.sf ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}.sf li{font-size:16px}"+
".sf .sfl{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 24px;padding-top:24px;border-top:0;font-size:14px;color:#5A3F45;background:none}"+
".sf .sfl span{display:flex;flex-wrap:wrap;gap:6px 18px}.sf .sfl a{color:#5A3F45!important;text-decoration:underline;text-underline-offset:3px}"+
"@media (max-width:900px){.sf .sfc{grid-template-columns:1fr 1fr;gap:30px 20px}}"+
"@media (max-width:560px){.sf .sft{flex-direction:column;align-items:flex-start}.sf .sfa{width:100%}.sf .sfa a{flex:1}.sf .sfc .sfk{grid-column:1/-1}.sf .sfl{flex-direction:column}}"+
"@media (min-width:900px){.sf{padding-bottom:56px!important}}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var waze='https://waze.com/ul?q=%D7%A7%D7%A0%D7%99%D7%95%D7%9F%20%D7%A4%D7%98%D7%A8%D7%94%20%D7%A2%D7%99%D7%9F%20%D7%91%D7%95%D7%A7%D7%A7&navigate=yes';
function L(a){return a.map(function(x){return '<li><a href="'+x[1]+'"'+(/^https?:/.test(x[1])?' target="_blank" rel="noopener"':'')+'>'+x[0]+'</a></li>'}).join('')}
f.className='sf';f.removeAttribute('style');
f.innerHTML='<div class="sfw">'+
'<div class="sft"><a class="sfb" href="index.html" aria-label="בית חב״ד ים המלח – דף הבית"><img src="logo.webp" alt="בית חב״ד ים המלח"><p>בית חב״ד ים המלח ומצדה<span>הכתובת שלכם לכל עניין יהודי באזור</span></p></a>'+
'<div class="sfa"><a class="p" href="index.html#donate">תרומה</a><a class="s" href="'+waze+'" target="_blank" rel="noopener">ניווט בוויז</a></div></div>'+
'<nav class="sfc" aria-label="ניווט באתר">'+
'<div><h3>בית חב״ד</h3><ul>'+L([['דף הבית','index.html'],['הסיפור שלנו','about.html'],['הרבי שלי','rebbe.html'],['הזמנים השבוע','index.html#week'],['שאלות נפוצות','index.html#faq'],['תרומה','index.html#donate']])+'</ul></div>'+
'<div><h3>לנופשים</h3><ul>'+L([['מניין וקפה – חב״ד על הדרך','minyan.html'],['שבת במלון ועירוב','hotels.html'],['מקווה נשים','mikve.html'],['מטיילים כשר','travel.html'],['הרצאת תמיד בשמחה','simcha.html']])+'</ul></div>'+
'<div><h3>אירועים</h3><ul>'+L([['בר ובת מצווה במצדה','bar-mitzvah.html'],['בר מצווה באתרי מורשת','heritage.html'],['אות בספר התורה','torah.html'],['שבת חתן במלון','chatan.html']])+'</ul></div>'+
'<div class="sfk"><h3>צור קשר</h3><ul><li>קניון פטרה, קומה שנייה, עין בוקק</li><li><a href="tel:+972547770695">054-777-0695</a></li><li><a href="mailto:chabadds@gmail.com">chabadds@gmail.com</a></li><li>דואר: ת״ד 896, ערד 89107</li><li><a href="https://www.facebook.com/shimon.elharar.9" target="_blank" rel="noopener">פייסבוק</a></li></ul></div>'+
'</nav>'+
'<div class="sfl"><span><a href="accessibility.html">הצהרת נגישות</a><a href="terms.html">תנאי שימוש</a><a href="privacy.html">מדיניות פרטיות</a></span><span>צילום ים המלח: יוסי רייניץ · האתר פותח ועוצב ע״י&nbsp;<a href="https://wa.me/972535035770" target="_blank" rel="noopener">מענדי אלהרר</a></span></div>'+
'</div>';
})();
