(function(){var f=document.querySelector('footer');if(!f||document.querySelector('.fin'))return;
var css=".fin{--e:cubic-bezier(.22,1,.36,1);--acc2:#F78B29;position:relative;min-height:100svh;padding:0!important;margin:0!important;color:#fff;display:grid;align-items:center;overflow:hidden;font-family:'IBM Plex Sans Hebrew',system-ui,sans-serif;background:#1A0508}"+
".fin .ph{position:absolute;inset:0}.fin .ph img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0!important}"+
".fin::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(10,8,6,.85),rgba(10,8,6,.35))}"+
".fin .wrap{position:relative;z-index:2;display:grid;gap:34px;padding-block:110px!important;width:min(1100px,100% - 40px)!important;max-width:none!important;margin-inline:auto!important;padding-inline:0!important}"+
".fin .ov{display:block;color:#F78B29!important;font-size:14px;font-weight:600;margin-bottom:10px}"+
".fin h2{color:#fff!important;font-size:clamp(46px,7vw,96px)!important;line-height:.98!important;letter-spacing:-.03em;font-weight:300!important;margin:0!important}"+
".fin h2 .l2{display:block;color:#F78B29!important}"+
".fin p.lead{color:rgba(255,255,255,.82)!important;font-size:18px;line-height:1.6;margin:18px 0 0;max-width:40ch}"+
".fin .cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}"+
".fin .btn{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 24px;border-radius:4px!important;font:600 16px 'IBM Plex Sans Hebrew',system-ui,sans-serif;text-decoration:none!important;cursor:pointer;border:1px solid transparent;transition:transform .2s,background .2s}"+
".fin .btn:active{transform:scale(.97)}.fin .btn-o{background:#F78B29!important;color:#1A0508!important}.fin .btn-o:hover{background:#ff9a3d!important}"+
".fin .btn-g{background:transparent!important;color:#fff!important;border-color:rgba(255,255,255,.6)!important}.fin .btn-g:hover{background:rgba(255,255,255,.1)!important}"+
".fin .gform{background:rgba(255,255,255,.12);backdrop-filter:blur(22px) saturate(1.3);-webkit-backdrop-filter:blur(22px) saturate(1.3);border:1px solid rgba(255,255,255,.22);border-radius:28px;padding:26px;display:grid;gap:14px;max-width:520px;width:100%}"+
".fin .fl{position:relative}"+
".fin .fl input,.fin .fl textarea{width:100%;font:inherit;font-weight:300;font-size:17px;color:#fff;background:transparent;border:0;border-bottom:1px solid rgba(255,255,255,.45);border-radius:0;padding:24px 2px 10px;outline:0;resize:none;transition:border-color .3s;box-shadow:none}"+
".fin .fl input:focus,.fin .fl textarea:focus{border-color:#F78B29}"+
".fin .fl label{position:absolute;inset-inline-start:2px;top:22px;color:rgba(255,255,255,.7);pointer-events:none;transition:transform .3s var(--e),font-size .3s,color .3s;transform-origin:right top}"+
".fin .fl input:focus+label,.fin .fl input:not(:placeholder-shown)+label,.fin .fl textarea:focus+label,.fin .fl textarea:not(:placeholder-shown)+label{transform:translateY(-20px);font-size:12.5px;color:#F78B29}"+
".fin .gform .btn{width:100%;margin-top:6px}"+
".fin .err{font-size:14px;color:#FFD2C2}.fin .meta{font-size:14px;color:rgba(255,255,255,.75)}.fin .meta a{color:#fff!important;text-decoration:underline}"+
"@media (min-width:900px){.fin .wrap{grid-template-columns:1fr 1fr;align-items:center}}"+
"@media (max-width:899px){.fin .wrap{padding-block:80px!important}.fin .cta .btn{flex:1;padding:0 12px;white-space:nowrap}}";
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var waze='https://waze.com/ul?q=%D7%A7%D7%A0%D7%99%D7%95%D7%9F%20%D7%A4%D7%98%D7%A8%D7%94%20%D7%A2%D7%99%D7%9F%20%D7%91%D7%95%D7%A7%D7%A7&navigate=yes';
var d=document.createElement('div');
d.innerHTML='<section class="fin" id="contact"><div class="ph"><img src="img/lounge.webp" alt="פינת הישיבה בבית חב״ד, קניון פטרה" loading="lazy"></div><div class="wrap">'+
'<div><span class="ov">צור קשר</span><h2>הדלת פתוחה.<span class="l2">בואו לבקר.</span></h2>'+
'<p class="lead">קניון פטרה, קומה שנייה · עין בוקק. חניה במקום, ימים א׳–ה׳ 8:00–20:00. בשבתות ובחגים סגור.</p>'+
'<div class="cta"><a class="btn btn-o" href="'+waze+'">ניווט בוויז</a><a class="btn btn-g" href="https://maps.app.goo.gl/ofrv53r6NBozvVew5">גוגל מפות</a><a class="btn btn-g" href="https://www.facebook.com/shimon.elharar.9">פייסבוק</a></div></div>'+
'<form class="gform" novalidate>'+
'<div class="fl"><input name="name" placeholder=" " autocomplete="name"><label>שם מלא</label></div>'+
'<div class="fl"><input name="phone" type="tel" inputmode="tel" placeholder=" " autocomplete="tel"><label>טלפון</label></div>'+
'<div class="fl"><textarea name="msg" rows="3" placeholder=" "></textarea><label>במה נוכל לעזור?</label></div>'+
'<div class="err" role="alert"></div><button class="btn btn-o" type="submit">שליחה בוואטסאפ</button>'+
'<div class="meta">או ישירות: הרב שמעון אלהרר <a href="tel:+972547770695">054-777-0695</a> · <a href="mailto:chabadds@gmail.com">chabadds@gmail.com</a></div></form>'+
'</div></section>';
f.parentNode.insertBefore(d.firstElementChild,f);
document.addEventListener('submit',function(e){if(e.defaultPrevented)return;var g=e.target.closest&&e.target.closest('.gform');if(!g)return;e.preventDefault();var n=g.name.value.trim(),p=g.phone.value.replace(/[^\d+]/g,''),m=g.msg.value.trim(),er=g.querySelector('.err');if(!n||p.length<9){er.textContent='נא למלא שם וטלפון.';return}er.textContent='';var t='שלום, פנייה מהאתר:\nשם: '+n+'\nטלפון: '+g.phone.value.trim()+(m?'\n\n'+m:'');location.href='https://wa.me/972547770695?text='+encodeURIComponent(t)});})();
