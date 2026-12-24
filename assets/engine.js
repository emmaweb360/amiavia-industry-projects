(function(){
"use strict";
var META=[
['mara-lens-studio','Mara Lens Studio','Portfolio website','Wedding photography','Lagos'],
['northline-architecture','Northline Architecture','Portfolio website','Architecture and interiors','Accra'],
['kente-and-co','Kente and Co','Ecommerce website','Fashion retail','Accra'],
['freshbox-grocers','FreshBox Grocers','Ecommerce website','Online grocery','Nairobi'],
['farmgate-exchange','FarmGate Exchange','Marketplace','Agriculture marketplace','Ibadan'],
['profix-hub','ProFix Hub','Marketplace','Home services marketplace','Lagos'],
['the-market-brief','The Market Brief','Blog for posting articles','Business publishing','Lagos'],
['wellness-weekly','Wellness Weekly','Blog for posting articles','Health publishing','Nairobi'],
['brightpath-academy','BrightPath Academy','Education website','Secondary education','Abuja'],
['codestart-institute','CodeStart Institute','Education website','Technology training','Lagos'],
['medlearn-pro','MedLearn Pro','LMS','Healthcare training','Accra'],
['skillbridge-corporate','SkillBridge Corporate','LMS','Employee training','Johannesburg'],
['founders-circle','Founders Circle','Membership website','Business membership club','Lagos'],
['fitlife-members','FitLife Members','Membership website','Fitness membership','Nairobi'],
['invoiceflow','InvoiceFlow','SaaS website or application','Accounting software','Lagos'],
['clinicdesk','ClinicDesk','SaaS website or application','Healthcare operations software','Accra'],
['citypulse-news','CityPulse News','News website','Local news','Lagos'],
['agriwatch-news','AgriWatch News','News website','Agriculture news','Ibadan'],
['findadoctor-ng','FindADoctor NG','Directory website','Healthcare directory','Lagos'],
['lagos-eats-guide','Lagos Eats Guide','Directory website','Restaurant directory','Lagos'],
['staynest-hotels','StayNest Hotels','Booking website','Hotel booking','Abuja'],
['stylebook-salons','StyleBook Salons','Booking website','Beauty booking','Accra'],
['clean-water-initiative','Clean Water Initiative','NGO website','Water and sanitation NGO','Kano'],
['girls-code-africa','Girls Code Africa','NGO website','Girls technology education','Lagos'],
['city-services-portal','City Services Portal','Government website','Municipal government','Abuja'],
['taxhelp-centre','TaxHelp Centre','Government website','Revenue and tax services','Lagos'],
['solarhome-launch','SolarHome','Landing page','Solar energy launch','Ibadan'],
['finapp-waitlist','FinApp','Landing page','Fintech product launch','Lagos'],
['neighbourhood-hub','Neighbourhood Hub','Community website','Residents community','Lagos'],
['creator-collective','Creator Collective','Community website','Creator community','Accra'],
['payapi-docs','PayAPI Docs','Documentation website','Fintech API documentation','Lagos'],
['healthos-help','HealthOS Help Centre','Documentation website','Health software documentation','Accra'],
['student-portal','Northgate University Student Portal','Web portal','University portal','Abuja'],
['supplier-portal','BuildMart Supplier Portal','Web portal','Manufacturing supplier portal','Lagos'],
['agent-evaluation-console','Agent Evaluation Console','Agentic services','AI agent evaluation','Lagos'],
['multi-agent-research-desk','Multi-Agent Research Desk','Agentic services','Multi-agent research workflows','Lagos'],
['rag-document-assistant','RAG Document Assistant','Agentic services','Document answers with sources','Lagos'],
['ai-workflow-automation-studio','AI Workflow Automation Studio','Agentic services','Business workflow automation','Lagos'],
['deployment-debugging-console','Deployment and Debugging Console','Agentic services','Deployment and production debugging','Lagos'],
['meta-business-setup-desk','Meta Business Setup Desk','Agentic services','Meta Business setup support','Lagos']
];
var MODES={
'kara':null,
'mara-lens-studio':['enquiry','Check your date','Tell us about your day'],
'northline-architecture':['enquiry','Book a consultation','Start your project'],
'kente-and-co':['cart','Add to bag','Shop the collection'],
'freshbox-grocers':['cart','Add to basket','Shop fresh food'],
'farmgate-exchange':['cart','Add to order','Buy from farmers'],
'profix-hub':['booking','Book this pro','Book a trusted pro'],
'the-market-brief':['read','Read the briefing','Read and subscribe'],
'wellness-weekly':['read','Read the guide','Read and subscribe'],
'brightpath-academy':['apply','Apply for admission','Apply for a place'],
'codestart-institute':['apply','Apply for this cohort','Start learning'],
'medlearn-pro':['learn','Enrol and start','Start this course'],
'skillbridge-corporate':['learn','Enrol your team','Start this course'],
'founders-circle':['join','Apply to join','Join the circle'],
'fitlife-members':['join','Start membership','Join FitLife'],
'invoiceflow':['trial','Start free trial','Try InvoiceFlow'],
'clinicdesk':['trial','Book a walkthrough','See ClinicDesk live'],
'citypulse-news':['read','Read full story','Top stories today'],
'agriwatch-news':['read','Read full story','Top stories today'],
'findadoctor-ng':['booking','Book appointment','Find your doctor'],
'lagos-eats-guide':['booking','Reserve a table','Find your table'],
'staynest-hotels':['booking','Reserve this room','Book your stay'],
'stylebook-salons':['booking','Book this service','Book your appointment'],
'clean-water-initiative':['donate','Donate to this project','Give clean water'],
'girls-code-africa':['donate','Support this programme','Help a girl code'],
'city-services-portal':['service','Start this service','Get it done online'],
'taxhelp-centre':['service','Start this service','File and pay with help'],
'solarhome-launch':['order','Order this package','Power your home'],
'finapp-waitlist':['waitlist','Join the waitlist','Get early access'],
'neighbourhood-hub':['join','Join this group','Join your neighbours'],
'creator-collective':['join','Join the collective','Create with us'],
'payapi-docs':['guide','Open this guide','Build with PayAPI'],
'healthos-help':['guide','Open this guide','Get help fast'],
'student-portal':['service','Open this service','Your student services'],
'supplier-portal':['service','Open this service','Supplier services'],
'agent-evaluation-console':['trial','Book an evaluation','Evaluate your agent'],
'multi-agent-research-desk':['enquiry','Commission research','Research that checks itself'],
'rag-document-assistant':['trial','Try with your documents','Answers with sources'],
'ai-workflow-automation-studio':['enquiry','Automate this workflow','Automate the busywork'],
'deployment-debugging-console':['service','Fix my deployment','Ship it and keep it live'],
'meta-business-setup-desk':['service','Start setup support','Set up Meta Business properly']
};
var CATALOGUE={
'Portfolio website':['Selected work and packages','Browse recent work, packages and starting prices. Open any card for full details.'],
'Ecommerce website':['Shop the range','Search, filter and sort. Add items to your bag and check out in minutes.'],
'Marketplace':['Live listings and trusted pros','Compare prices, ratings and availability before you commit.'],
'Blog for posting articles':['Latest articles and series','Search topics, open a full article and subscribe for the weekly edition.'],
'Education website':['Programmes and admissions','Compare programmes, fees and start dates, then apply online.'],
'LMS':['Course catalogue','Filter by category, open a course to see modules, then enrol and track progress.'],
'Membership website':['Plans, events and member benefits','Compare plans and upcoming sessions, then join online.'],
'SaaS website or application':['Plans and product modules','See exactly what each plan includes before you start.'],
'News website':['Top stories and sections','Search the newsroom, filter by section and read the full story.'],
'Directory website':['Find the right professional','Filter by area and specialty, compare fees and book directly.'],
'Booking website':['Rooms, services and availability','Pick your date, compare prices and confirm your booking.'],
'NGO website':['Campaigns that need you','See where every contribution goes and give in minutes.'],
'Government website':['Services you can complete online','Fees, documents and processing times stated before you start.'],
'Landing page':['Packages and early access','Clear pricing, clear next steps and a person to call.'],
'Community website':['Groups, events and notices','Find your people and reserve your place at the next meetup.'],
'Documentation website':['Guides and references','Search the docs and open a full step by step guide.'],
'Web portal':['Your services in one place','Results, payments, orders and requests without the queue.'],
'Agentic services':['Agentic services and evaluation','Evaluation suites, research workflows, document intelligence, automation, deployment and Meta Business setup with clear prices and working dashboards.']
};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function money(cur,n){if(!n&&n!==0)return'';if(Number(n)===0)return'Free';return cur+' '+Number(n).toLocaleString('en-GB');}
function initials(name){return name.split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w[0];}).join('').toUpperCase();}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function toast(msg){var t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show');},3600);}
function refCode(prefix){return prefix+'-'+Math.random().toString(36).slice(2,8).toUpperCase();}
var body=document.body,view=body.dataset.view,slug=body.dataset.slug;
var meta=null;META.forEach(function(m){if(m[0]===slug)meta=m;});
var base=body.dataset.base||'';
function img(s,n){return base+'assets/img/'+s+'-'+(n||1)+'.jpg';}
function hexLum(hex){var m=/^#?([0-9a-f]{6})$/i.exec(String(hex||''));if(!m)return 1;var n=parseInt(m[1],16);var c=[(n>>16)&255,(n>>8)&255,n&255].map(function(v){v=v/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2];}
function applyTheme(d){var t=d.theme||{};var r=document.documentElement.style;var bg=t.bg||'#faf7f2';var ink=t.ink||'#17202b';var darkBg=hexLum(bg)<0.35;var darkInk=hexLum(ink)<0.35;r.setProperty('--bg',bg);r.setProperty('--dark',darkInk?ink:'#17202b');r.setProperty('--ink',(darkBg&&darkInk)?'#f7f9fc':ink);r.setProperty('--muted',darkBg?'#c7d2e0':'#526071');r.setProperty('--line',darkBg?'rgba(255,255,255,.18)':'rgba(20,30,45,.14)');r.setProperty('--accent',t.accent||'#0f766e');r.setProperty('--accent2',t.accent2||'#e9c46a');r.setProperty('--accentOnDark',hexLum(t.accent2||'#e9c46a')<0.22?'#f2c94c':(t.accent2||'#e9c46a'));r.setProperty('--badgeInk',hexLum(t.accent2||'#e9c46a')<0.22?'#ffffff':'#241a05');body.className='font-'+(t.font||'modern')+' layout-'+(t.layout||'split')+(view==='app'?' appView':'')+(darkBg?' darkTheme':'');}
function waLink(text){var n=slug==='agent-evaluation-console'?'2349031992514':slug==='rag-document-assistant'?'2347017080784':'573144606441';return 'https://wa.me/'+n+'?text='+encodeURIComponent(text);}
if(view==='hub'){renderHub();}
else{
 var d=(window.PROJECT_DATA||{})[slug];
 if(!d||!meta){document.getElementById('app').innerHTML='<main class="wrap" style="padding:4rem 0"><h1>Content is being prepared</h1><p>Please check back shortly.</p></main>';}
 else{applyTheme(d);if(view==='app')renderApp(d);else renderSite(d);}
}
function headerHTML(d,mode){
 var cartBtn=mode==='cart'?'<button class="iconbtn" id="cartBtn" aria-label="Open your bag">🛒<span class="count" id="cartCount">0</span></button>':'';
 return '<div class="topbar"><div class="wrap"><span>'+esc(d.address)+', '+esc(d.hours)+'</span><span><a href="tel:'+esc(d.phone.replace(/\s/g,''))+'">'+esc(d.phone)+'</a>, <a href="mailto:'+esc(d.email)+'">'+esc(d.email)+'</a></span></div></div>'
 +'<header class="site"><div class="wrap nav"><a class="brand" href="./"><span class="mark">'+initials(meta[1])+'</span>'+esc(meta[1])+'</a>'
 +'<nav class="links" aria-label="Main"><a href="#catalogue">Explore</a><a href="#story">About</a><a href="#articles">Stories</a><a href="#faq">Questions</a><a href="#contact">Contact</a>'+cartBtn+'<a class="btn small" href="app/">Open app</a></nav></div></header>';
}
function footerHTML(d){
 return '<footer class="site"><div class="wrap"><div class="footGrid">'
 +'<div><h4>'+esc(meta[1])+'</h4><p>'+esc(d.tagline)+'</p><p>'+esc(d.address)+'<br>'+esc(d.hours)+'</p></div>'
 +'<div><h4>Explore</h4><ul><li><a href="#catalogue">Catalogue</a></li><li><a href="#story">About us</a></li><li><a href="#articles">Stories and guides</a></li><li><a href="app/">App view</a></li></ul></div>'
 +'<div><h4>Help</h4><ul><li><a href="#faq">Questions</a></li><li><a href="#policies">Policies</a></li><li><a href="#contact">Contact us</a></li><li><a href="'+base+'">More industry websites</a></li></ul></div>'
 +'<div><h4>Contact</h4><ul><li><a href="tel:'+esc(d.phone.replace(/\s/g,''))+'">'+esc(d.phone)+'</a></li><li><a href="mailto:'+esc(d.email)+'">'+esc(d.email)+'</a></li><li><a href="'+waLink('Hello Emmanuel, I want a website and app like '+meta[1])+'" target="_blank" rel="noopener">Chat with Emmanuel on WhatsApp</a></li></ul></div>'
 +'</div><div class="footBase"><span>© 2026 '+esc(meta[1])+'. All rights reserved.</span><span>Created by <a href="https://amiavia.netlify.app/"><b>Amiavia</b></a>, friends who show the way. Built by Emmanuel Ariyo Oluwagbemiga. <a href="mailto:emmanueloluwagbemiga360@gmail.com">emmanueloluwagbemiga360@gmail.com</a></span></div></div></footer>'
 +'<a class="wa" href="'+waLink('Hello Emmanuel, I want a website and app like '+meta[1])+'" target="_blank" rel="noopener">Chat on WhatsApp</a>';
}
function renderSite(d){
 var mode=(MODES[slug]||['enquiry','Get started','Explore'])[0];
 var cta=(MODES[slug]||[])[2]||'Explore';
 var cat=CATALOGUE[meta[2]]||['Explore','Browse and choose.'];
 var first=d.items[0]||{};
 var html=headerHTML(d,mode)+'<main>'
 +'<section class="hero"><div class="wrap heroGrid"><div><div class="eyebrow">'+esc(meta[3])+' in '+esc(meta[4])+'</div><h1>'+esc(d.heroTitle)+'</h1><p class="lede">'+esc(d.heroText)+'</p>'
 +'<div class="actions"><a class="btn" href="#catalogue">'+esc(cta)+'</a><a class="btn secondary" href="app/">See the app behind it</a></div>'
 +'<div class="stats">'+d.stats.map(function(s){return '<div class="stat"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>';}).join('')+'</div></div>'
 +'<div class="heroMedia"><img src="'+img(slug,1)+'" alt="'+esc(meta[1])+' in '+esc(meta[4])+'" fetchpriority="high">'
 +'<div class="heroCard"><div><b>'+esc(first.name||'')+'</b><span>'+esc(first.meta||'')+'</span></div><div class="price">'+money(d.currency,first.price)+'</div></div></div>'
 +'</div></section>'
 +'<div class="strip"><div class="wrap"><span><b>Open</b> '+esc(d.hours)+'</span><span><b>Visit</b> '+esc(d.address)+'</span><span><b>Call</b> '+esc(d.phone)+'</span></div></div>'
 +'<section class="block" id="catalogue"><div class="wrap"><div class="sectionHead"><div><div class="eyebrow">'+esc(meta[2])+'</div><h2>'+esc(cat[0])+'</h2></div><p>'+esc(cat[1])+'</p></div>'
 +'<div class="toolbar"><label class="searchbox"><span aria-hidden="true">⌕</span><input id="q" type="search" placeholder="Search by name, area or keyword" aria-label="Search catalogue"></label>'
 +'<select class="select" id="sort" aria-label="Sort catalogue"><option value="featured">Sort: Featured</option><option value="priceAsc">Price: Low to high</option><option value="priceDesc">Price: High to low</option><option value="rating">Highest rated</option><option value="name">Name A to Z</option></select></div>'
 +'<div class="chips" id="chips" role="group" aria-label="Filter by category"></div>'
 +'<div class="grid" id="cards"></div></div></section>'
 +'<section class="block" id="story" style="padding-top:0"><div class="wrap split"><img src="'+img(slug,2)+'" alt="Inside '+esc(meta[1])+'" loading="lazy"><div><div class="eyebrow">About '+esc(meta[1])+'</div><h2>'+esc(d.storyTitle)+'</h2><p class="lede">'+esc(d.about)+'</p><ul class="checklist">'+d.policies.slice(0,3).map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul><a class="btn secondary" href="#contact">Talk to the team</a></div></div></section>'
 +'<section class="block" style="padding-top:0"><div class="wrap"><div class="sectionHead"><div><div class="eyebrow">How it works</div><h2>Clear steps, no surprises</h2></div><p>Every step is confirmed with you before money changes hands or a booking is locked in.</p></div><div class="steps">'
 +d.process.map(function(p,i){return '<div class="step"><b class="num">0'+(i+1)+'</b><h3>'+esc(p[0])+'</h3><p>'+esc(p[1])+'</p></div>';}).join('')+'</div></div></section>'
 +'<section class="block" id="articles" style="padding-top:0"><div class="wrap"><div class="sectionHead"><div><div class="eyebrow">Stories and guides</div><h2>Useful reading from the team</h2></div><p>Open any story to read it in full, then subscribe so the next edition reaches you first.</p></div><div class="grid" id="articleGrid"></div>'
 +'<form class="panel" id="newsForm" style="margin-top:1.4rem"><div class="field full"><h3>Get the weekly update</h3><span class="hint">One email a week with new listings, dates and offers. Unsubscribe any time.</span></div><label class="field">Your name<input name="name" required autocomplete="name"></label><label class="field">Email address<input name="email" type="email" required autocomplete="email"></label><button class="btn" type="submit">Subscribe</button><div class="successBox" id="newsOk" role="status"></div></form></div></section>'
 +'<section class="block" style="padding-top:0"><div class="wrap split"><div><div class="eyebrow">Meet the team</div><h2>Real people, named and accountable</h2><p class="lede">You always know who is handling your order, booking or application, and how to reach them.</p></div><div class="grid" style="grid-template-columns:1fr">'
 +d.team.map(function(t){return '<article class="card teamCard"><div class="avatar" aria-hidden="true">'+initials(t.name)+'</div><h3>'+esc(t.name)+'</h3><div class="cat">'+esc(t.role)+'</div><p>'+esc(t.detail)+'</p></article>';}).join('')+'</div></div></section>'
 +'<section class="block" id="faq" style="padding-top:0"><div class="wrap"><div class="sectionHead"><div><div class="eyebrow">Questions</div><h2>Before you decide</h2></div></div>'
 +d.faqs.map(function(f){return '<div class="faq"><button type="button" aria-expanded="false">'+esc(f[0])+'<span aria-hidden="true">+</span></button><div class="ans">'+esc(f[1])+'</div></div>';}).join('')
 +'<div id="policies" style="margin-top:1.6rem"><h3>Our policies in plain words</h3><ul class="checklist">'+d.policies.map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul></div></div></section>'
 +'<section class="block" id="contact" style="padding-top:0"><div class="wrap contactGrid"><div class="infoCard"><div class="eyebrow" style="color:var(--accent2)">Visit or call</div><h2>'+esc(meta[1])+'</h2><p>'+esc(d.address)+'</p><p>'+esc(d.hours)+'</p><p><a href="tel:'+esc(d.phone.replace(/\s/g,''))+'">'+esc(d.phone)+'</a><br><a href="mailto:'+esc(d.email)+'">'+esc(d.email)+'</a></p><img src="'+img(slug,3)+'" alt="'+esc(meta[1])+' team at work" loading="lazy" style="border-radius:14px;height:220px;width:100%;object-fit:cover;margin-top:1rem"></div>'
 +'<form class="panel" id="contactForm"><div class="field full"><h3>Send an enquiry</h3><span class="hint">We reply within one working day with availability and a clear price.</span></div>'
 +'<label class="field">Your name<input name="name" required autocomplete="name"></label><label class="field">Phone or email<input name="contact" required></label>'
 +'<label class="field full">What do you need<select name="need">'+d.items.slice(0,6).map(function(i){return '<option>'+esc(i.name)+'</option>';}).join('')+'<option>Something else</option></select></label>'
 +'<label class="field full">Details<textarea name="details" placeholder="Date, location, budget or any detail that helps"></textarea></label>'
 +'<button class="btn" type="submit">Send enquiry</button><div class="successBox" id="contactOk" role="status"></div></form></div></section>'
 +'</main>'+footerHTML(d)
 +'<div class="modalBack" id="modalBack" role="dialog" aria-modal="true" aria-label="Details"><div class="modal" id="modal"></div></div>'
 +'<div class="drawerBack" id="drawerBack"></div><aside class="drawer" id="drawer" aria-label="Your bag"></aside>'
 +'<div class="toast" role="status"></div>';
 document.getElementById('app').innerHTML=html;
 wireSite(d,mode);
}
function openModal(html){var b=document.getElementById('modalBack');document.getElementById('modal').innerHTML=html;b.classList.add('show');var c=b.querySelector('.modalClose');if(c)c.focus();b.onclick=function(e){if(e.target===b)closeModal();};}
function closeModal(){document.getElementById('modalBack').classList.remove('show');}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeModal();var dr=document.getElementById('drawer');if(dr){dr.classList.remove('show');document.getElementById('drawerBack').classList.remove('show');}}});
function wireSite(d,mode){
 var cats=['All'];d.items.forEach(function(i){if(cats.indexOf(i.cat)<0)cats.push(i.cat);});
 var state={cat:'All',q:'',sort:'featured'};
 var wish=store('wish-'+slug)||[];
 var cart=store('cart-'+slug)||[];
 var chips=document.getElementById('chips');
 chips.innerHTML=cats.map(function(c){return '<button type="button" class="chip" data-cat="'+esc(c)+'" aria-pressed="'+(c==='All')+'">'+esc(c)+'</button>';}).join('');
 chips.addEventListener('click',function(e){var b=e.target.closest('[data-cat]');if(!b)return;state.cat=b.dataset.cat;chips.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===b);});draw();});
 document.getElementById('q').addEventListener('input',function(e){state.q=e.target.value.toLowerCase();draw();});
 document.getElementById('sort').addEventListener('change',function(e){state.sort=e.target.value;draw();});
 function actionLabel(){return (MODES[slug]||[])[1]||'Get started';}
 function draw(){
  var list=d.items.filter(function(i){return (state.cat==='All'||i.cat===state.cat)&&(!state.q||(i.name+' '+i.cat+' '+i.desc+' '+i.meta).toLowerCase().indexOf(state.q)>-1);});
  if(state.sort==='priceAsc')list=list.slice().sort(function(a,b){return a.price-b.price;});
  if(state.sort==='priceDesc')list=list.slice().sort(function(a,b){return b.price-a.price;});
  if(state.sort==='rating')list=list.slice().sort(function(a,b){return (b.rating||0)-(a.rating||0);});
  if(state.sort==='name')list=list.slice().sort(function(a,b){return a.name.localeCompare(b.name);});
  var el=document.getElementById('cards');
  if(!list.length){el.innerHTML='<div class="empty"><h3>Nothing matches that search</h3><p>Try a shorter word or choose All above.</p></div>';return;}
  el.innerHTML=list.map(function(i){
   var idx=d.items.indexOf(i);var wished=wish.indexOf(idx)>-1;
   var prog=mode==='donate'&&i.price?'<div class="progress" aria-hidden="true"><i style="width:'+Math.min(96,45+idx*6)+'%"></i></div><span class="hint">'+(45+idx*6)+'% of goal reached</span>':'';
   var learn=mode==='learn'?'<div class="progress"><i style="width:'+((store('progress-'+slug)||{})[idx]||0)+'%"></i></div><span class="hint">'+((store('progress-'+slug)||{})[idx]||0)+'% complete</span>':'';
   return '<article class="card"><div class="thumb"><img src="'+img(slug,i.img||1)+'" alt="'+esc(i.name)+'" loading="lazy">'
   +(i.badge?'<span class="badge">'+esc(i.badge)+'</span>':'')
   +'<button class="heart" data-wish="'+idx+'" aria-pressed="'+wished+'" aria-label="Save '+esc(i.name)+' to your list">'+(wished?'♥':'♡')+'</button></div>'
   +'<div class="cardBody"><span class="cat">'+esc(i.cat)+'</span><h3>'+esc(i.name)+'</h3><p>'+esc(i.desc)+'</p><div class="meta">'+esc(i.meta)+'</div>'+prog+learn
   +'<div class="priceRow"><span class="price">'+money(d.currency,i.price)+(i.unit?' <small>'+esc(i.unit)+'</small>':'')+'</span><span class="rating">★ '+Number(i.rating||4.8).toFixed(1)+'</span></div>'
   +'<div style="display:flex;gap:.6rem;flex-wrap:wrap"><button class="btn small" data-act="'+idx+'">'+esc(actionLabel())+'</button><button class="btn small secondary" data-detail="'+idx+'">Details</button><span class="status">'+esc(i.status||'Available')+'</span></div>'
   +'</div></article>';
  }).join('');
 }
 draw();
 document.getElementById('cards').addEventListener('click',function(e){
  var w=e.target.closest('[data-wish]'),a=e.target.closest('[data-act]'),det=e.target.closest('[data-detail]');
  if(w){var i=Number(w.dataset.wish);var p=wish.indexOf(i);if(p>-1)wish.splice(p,1);else wish.push(i);store('wish-'+slug,wish);draw();toast(p>-1?'Removed from your saved list':'Saved to your list');return;}
  if(det){showDetail(d,Number(det.dataset.detail),mode);return;}
  if(a){startAction(d,Number(a.dataset.act),mode,cart,drawCart);}
 });
 document.getElementById('articleGrid').innerHTML=d.articles.map(function(a,i){
  return '<button type="button" class="card articleCard" data-article="'+i+'"><span class="thumb"><img src="'+img(slug,(i%3)+1)+'" alt="" loading="lazy"></span><span class="cardBody"><span class="cat">'+esc(a.cat)+', '+esc(a.date)+', '+esc(a.read)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.excerpt)+'</p><span class="meta" style="color:var(--accent)">Read in full →</span></span></button>';
 }).join('');
 document.getElementById('articleGrid').addEventListener('click',function(e){var b=e.target.closest('[data-article]');if(!b)return;var a=d.articles[Number(b.dataset.article)];
  openModal('<div class="modalHead"><img src="'+img(slug,(Number(b.dataset.article)%3)+1)+'" alt=""><button class="modalClose" onclick="document.getElementById(\'modalBack\').classList.remove(\'show\')" aria-label="Close article">✕</button></div><div class="modalBody"><div class="cat">'+esc(a.cat)+', '+esc(a.date)+', '+esc(a.read)+'</div><h2>'+esc(a.title)+'</h2>'+a.body.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'<div class="actions"><a class="btn" href="#catalogue" onclick="document.getElementById(\'modalBack\').classList.remove(\'show\')">Explore '+esc(meta[1])+'</a><a class="btn secondary" href="app/">Open the app</a></div></div>');
 });
 document.querySelectorAll('.faq button').forEach(function(b){b.addEventListener('click',function(){var f=b.parentElement;f.classList.toggle('open');b.setAttribute('aria-expanded',f.classList.contains('open'));});});
 document.getElementById('newsForm').addEventListener('submit',function(e){e.preventDefault();var f=new FormData(e.target);var subs=store('subs-'+slug)||[];subs.push({name:f.get('name'),email:f.get('email'),at:new Date().toISOString()});store('subs-'+slug,subs);var ok=document.getElementById('newsOk');ok.innerHTML='<b>You are subscribed.</b> The next edition of '+esc(meta[1])+' will reach '+esc(f.get('email'))+' this week.';ok.classList.add('show');toast('Subscription confirmed');e.target.querySelectorAll('input').forEach(function(i){i.value='';});});
 document.getElementById('contactForm').addEventListener('submit',function(e){e.preventDefault();var f=new FormData(e.target);var ref=refCode('ENQ');var list=store('enquiries-'+slug)||[];list.push({ref:ref,name:f.get('name'),need:f.get('need'),at:new Date().toISOString()});store('enquiries-'+slug,list);var ok=document.getElementById('contactOk');ok.innerHTML='<b>Enquiry received.</b> Your reference is <b>'+ref+'</b>. '+esc(meta[1])+' will reply to '+esc(f.get('contact'))+' within one working day.';ok.classList.add('show');toast('Enquiry sent with reference '+ref);});
 function drawCart(){
  var count=cart.reduce(function(s,c){return s+c.qty;},0);
  var cc=document.getElementById('cartCount');if(cc)cc.textContent=count;
  var dr=document.getElementById('drawer');
  var sub=cart.reduce(function(s,c){return s+d.items[c.idx].price*c.qty;},0);
  var delivery=sub?Math.round(sub*0.04):0;
  dr.innerHTML='<div class="drawerHead"><h3 style="margin:0">Your bag ('+count+')</h3><button class="iconbtn" id="closeDrawer" aria-label="Close bag">✕</button></div>'
  +'<div class="drawerItems">'+(cart.length?cart.map(function(c,ci){var i=d.items[c.idx];return '<div class="cartItem"><img src="'+img(slug,i.img||1)+'" alt=""><div style="flex:1"><b>'+esc(i.name)+'</b><div class="hint">'+esc(i.meta)+'</div><div class="price" style="font-size:1.05rem">'+money(d.currency,i.price*c.qty)+'</div><span class="qty"><button data-dec="'+ci+'" aria-label="Reduce quantity">−</button><b>'+c.qty+'</b><button data-inc="'+ci+'" aria-label="Increase quantity">+</button></span> <button class="miniBtn" data-remove="'+ci+'">Remove</button></div></div>';}).join(''):'<div class="empty"><h3>Your bag is empty</h3><p>Add something from the catalogue to get started.</p></div>')+'</div>'
  +(cart.length?'<div class="drawerFoot"><div class="totalRow"><span>Subtotal</span><span>'+money(d.currency,sub)+'</span></div><div class="totalRow"><span>Delivery</span><span>'+money(d.currency,delivery)+'</span></div><div class="totalRow"><span>Total</span><span>'+money(d.currency,sub+delivery)+'</span></div><p class="hint">Pay on delivery, by transfer or by card at checkout. Prices include taxes where they apply.</p><button class="btn" id="checkoutBtn" style="width:100%">Check out</button></div>':'');
  var cd=document.getElementById('closeDrawer');if(cd)cd.onclick=closeDrawer;
  dr.querySelectorAll('[data-inc]').forEach(function(b){b.onclick=function(){cart[Number(b.dataset.inc)].qty++;store('cart-'+slug,cart);drawCart();};});
  dr.querySelectorAll('[data-dec]').forEach(function(b){b.onclick=function(){var c=cart[Number(b.dataset.dec)];c.qty--;if(c.qty<1)cart.splice(Number(b.dataset.dec),1);store('cart-'+slug,cart);drawCart();};});
  dr.querySelectorAll('[data-remove]').forEach(function(b){b.onclick=function(){cart.splice(Number(b.dataset.remove),1);store('cart-'+slug,cart);drawCart();};});
  var co=document.getElementById('checkoutBtn');if(co)co.onclick=function(){closeDrawer();flowForm(d,mode,'Checkout',money(d.currency,sub+delivery)+' total including delivery',function(ref){cart=[];store('cart-'+slug,cart);drawCart();});};
 }
 function closeDrawer(){document.getElementById('drawer').classList.remove('show');document.getElementById('drawerBack').classList.remove('show');}
 var cb=document.getElementById('cartBtn');if(cb)cb.onclick=function(){drawCart();document.getElementById('drawer').classList.add('show');document.getElementById('drawerBack').classList.add('show');};
 document.getElementById('drawerBack').onclick=closeDrawer;
 drawCart();
 window._drawCards=draw;
}
function showDetail(d,idx,mode){
 var i=d.items[idx];
 var extra='';
 if(mode==='learn'){var mods=['Foundations and core concepts','Guided practice with real cases','Assessment and feedback','Certificate and next steps'];extra='<h3>What you will cover</h3><ul class="checklist">'+mods.map(function(m){return '<li>'+m+'</li>';}).join('')+'</ul>';}
 if(mode==='donate'){extra='<h3>Where your gift goes</h3><ul class="checklist"><li>70% goes directly to field work and materials</li><li>20% covers local team training and transport</li><li>10% covers reporting, audits and safeguarding</li></ul>';}
 if(mode==='guide'){extra='<h3>Before you start</h3><ul class="checklist"><li>Have your account details and reference number ready</li><li>Follow the steps in order and save after each one</li><li>Contact support with your reference if anything fails</li></ul>';}
 openModal('<div class="modalHead"><img src="'+img(slug,i.img||1)+'" alt="'+esc(i.name)+'"><button class="modalClose" onclick="document.getElementById(\'modalBack\').classList.remove(\'show\')" aria-label="Close details">✕</button></div>'
 +'<div class="modalBody"><div class="cat">'+esc(i.cat)+', '+esc(i.status||'Available')+'</div><h2>'+esc(i.name)+'</h2><p>'+esc(i.desc)+'</p><p class="meta">'+esc(i.meta)+'</p>'
 +'<div class="priceRow"><span class="price">'+money(d.currency,i.price)+(i.unit?' <small>'+esc(i.unit)+'</small>':'')+'</span><span class="rating">★ '+Number(i.rating||4.8).toFixed(1)+' from verified customers</span></div>'
 +extra+'<h3>Good to know</h3><ul class="checklist">'+d.policies.slice(0,3).map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul>'
 +'<div class="actions"><button class="btn" id="modalAct">'+esc((MODES[slug]||[])[1]||'Get started')+'</button><a class="btn secondary" href="tel:'+esc(d.phone.replace(/\s/g,''))+'">Call '+esc(d.phone)+'</a></div></div>');
 document.getElementById('modalAct').onclick=function(){closeModal();var cart=store('cart-'+slug)||[];startAction(d,idx,mode,cart,function(){});if(mode==='cart'){var cb=document.getElementById('cartBtn');if(cb)cb.click();}};
}
function startAction(d,idx,mode,cart,drawCart){
 var i=d.items[idx];
 if(mode==='cart'){
  var found=null;cart.forEach(function(c){if(c.idx===idx)found=c;});
  if(found)found.qty++;else cart.push({idx:idx,qty:1});
  store('cart-'+slug,cart);if(drawCart)drawCart();
  var cc=document.getElementById('cartCount');if(cc)cc.textContent=cart.reduce(function(s,c){return s+c.qty;},0);
  toast(i.name+' added to your bag');return;
 }
 if(mode==='read'||mode==='guide'){
  var a=d.articles[idx%d.articles.length];
  openModal('<div class="modalHead"><img src="'+img(slug,i.img||1)+'" alt=""><button class="modalClose" onclick="document.getElementById(\'modalBack\').classList.remove(\'show\')" aria-label="Close">✕</button></div><div class="modalBody"><div class="cat">'+esc(i.cat)+'</div><h2>'+esc(i.name)+'</h2><p>'+esc(i.desc)+'</p><p class="meta">'+esc(i.meta)+'</p>'+a.body.map(function(p){return '<p>'+esc(p)+'</p>';}).join('')+'<div class="actions"><button class="btn" id="saveGuide">Save for later</button><a class="btn secondary" href="app/">Open the app</a></div></div>');
  document.getElementById('saveGuide').onclick=function(){var s=store('saved-'+slug)||[];if(s.indexOf(i.name)<0)s.push(i.name);store('saved-'+slug,s);toast('Saved to your reading list');};
  return;
 }
 var titles={booking:'Confirm your booking',apply:'Application form',learn:'Enrol now',join:'Membership application',trial:'Start your trial',donate:'Make your donation',service:'Service request',order:'Place your order',waitlist:'Join the waitlist',enquiry:'Send your enquiry'};
 flowForm(d,mode,titles[mode]||'Get started',i.name+', '+money(d.currency,i.price)+(i.unit?' '+i.unit:''),function(ref){
  if(mode==='learn'){var p=store('progress-'+slug)||{};p[idx]=Math.max(p[idx]||0,25);store('progress-'+slug,p);if(window._drawCards)window._drawCards();}
 },i);
}
function flowForm(d,mode,title,summary,onDone,item){
 var dateField=(mode==='booking'||mode==='apply'||mode==='service'||mode==='order')?'<label class="field">Preferred date<input type="date" name="date" required min="2026-12-23"></label>':'';
 var timeField=mode==='booking'?'<label class="field">Preferred time<select name="time"><option>09:00</option><option>11:00</option><option>13:00</option><option>15:00</option><option>17:00</option></select></label>':'';
 var qtyField=(mode==='booking'||mode==='order')?'<label class="field">How many people or units<input type="number" name="qty" value="1" min="1" max="50" required></label>':'';
 var amountField=mode==='donate'?'<label class="field">Donation amount ('+esc(d.currency)+')<input type="number" name="amount" value="10000" min="500" step="500" required></label><label class="field">Frequency<select name="freq"><option>One time</option><option>Monthly</option><option>Quarterly</option></select></label>':'';
 var payField=(mode==='cart'||mode==='booking'||mode==='order'||mode==='donate'||mode==='join')?'<label class="field">Payment method<select name="pay"><option>Bank transfer</option><option>Card</option><option>Pay on arrival</option><option>Mobile money</option></select></label>':'';
 openModal('<div class="modalBody"><button class="modalClose" style="position:static;float:right" onclick="document.getElementById(\'modalBack\').classList.remove(\'show\')" aria-label="Close form">✕</button>'
 +'<div class="cat">'+esc(meta[1])+'</div><h2>'+esc(title)+'</h2><p class="meta">'+esc(summary)+'</p>'
 +'<form class="panel" id="flowForm" style="border:0;padding:0;background:transparent">'
 +'<label class="field">Full name<input name="name" required autocomplete="name"></label>'
 +'<label class="field">Phone number<input name="phone" required autocomplete="tel" pattern="[0-9+ ]{7,20}" title="Enter a valid phone number"></label>'
 +'<label class="field full">Email address<input name="email" type="email" required autocomplete="email"></label>'
 +dateField+timeField+qtyField+amountField+payField
 +'<label class="field full">Anything we should know<textarea name="notes" placeholder="Optional details that help us serve you better"></textarea></label>'
 +'<button class="btn" type="submit" style="grid-column:1/-1">Confirm and continue</button>'
 +'<p class="hint" style="grid-column:1/-1">Your details stay with '+esc(meta[1])+'. We never sell personal data. A confirmation with your reference number appears here and is saved on this device.</p>'
 +'</form><div class="successBox" id="flowOk" role="status"></div></div>');
 document.getElementById('flowForm').addEventListener('submit',function(e){
  e.preventDefault();var f=new FormData(e.target);
  var prefix={booking:'BKG',apply:'APP',learn:'ENR',join:'MEM',trial:'TRL',donate:'DON',service:'REQ',order:'ORD',waitlist:'WAIT',enquiry:'ENQ',cart:'ORD'}[mode]||'REF';
  var ref=refCode(prefix);
  var rec={ref:ref,mode:mode,item:item?item.name:summary,name:f.get('name'),email:f.get('email'),date:f.get('date')||'',amount:f.get('amount')||'',at:new Date().toISOString()};
  var list=store('records-'+slug)||[];list.unshift(rec);store('records-'+slug,list);
  var ok=document.getElementById('flowOk');
  var next={booking:'Show this reference at arrival. A reminder will be sent before your appointment.',donate:'Thank you for giving. Your receipt and impact update will follow by email.',apply:'Our admissions team will review and reply within three working days.',learn:'Your course is open in the app view. Module one is ready when you are.',join:'Welcome aboard. Your member card and first event invite are on the way.',trial:'Your workspace is ready. Open the app view to see it working.',service:'Track this request any time in the app view with your reference.',order:'We will confirm delivery timing by phone within two working hours.',waitlist:'You are on the list. Early access invites go out in order.',cart:'Your order is confirmed. Delivery updates will follow by phone and email.'}[mode]||'We will be in touch shortly.';
  ok.innerHTML='<b>Confirmed.</b> Reference <b>'+ref+'</b> for '+esc(rec.item)+'. '+next+'<div class="actions"><a class="btn small" href="app/">Open the app view</a><button class="btn small secondary" onclick="document.getElementById(\'modalBack\').classList.remove(\'show\')">Done</button></div>';
  ok.classList.add('show');e.target.style.display='none';toast('Confirmed with reference '+ref);
  if(onDone)onDone(ref);
 });
}
function renderApp(d){
 var a=d.app;
 var savedRecords=store('appRecords-'+slug);
 var records=savedRecords||a.records.slice();
 var tasksState=store('appTasks-'+slug)||{};
 var settings=store('appSettings-'+slug)||{name:meta[1]+' team',email:d.email,alerts:'Daily summary'};
 var userRecords=(store('records-'+slug)||[]).map(function(r){return{id:r.ref,name:r.name,detail:r.item,status:'New from website',amount:r.amount?d.currency+' '+Number(r.amount).toLocaleString():'',date:(r.at||'').slice(0,10)};});
 var allRecords=userRecords.concat(records);
 var maxChart=Math.max.apply(null,a.chart.concat([1]));
 var days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 var modules=[['overview','Overview'],['records','Records'],['tasks','Tasks'],['calendar','Calendar'],['messages','Messages'],['settings','Settings']];
 function navBtns(cls){return modules.map(function(m,i){return '<button type="button" data-module="'+m[0]+'" aria-current="'+(i===0?'page':'false')+'">'+m[1]+'</button>';}).join('');}
 var html='<div class="appShell"><aside class="sidebar"><a class="brand" href="../"><span class="mark">'+initials(meta[1])+'</span>'+esc(meta[1])+'</a>'
 +'<nav class="sideNav" aria-label="App modules">'+navBtns()+'</nav>'
 +'<a class="btn light small" href="../">View public website</a>'
 +'<div class="sideUser"><b>'+esc(a.role)+'</b><span>'+esc(d.address)+'</span><span>'+esc(d.hours)+'</span></div></aside>'
 +'<main class="appMain"><div class="appHead"><div><div class="eyebrow">'+esc(meta[3])+' operations</div><h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">Good day, '+esc(a.role)+'</h1><p class="lede" style="margin:0">Here is what needs attention at '+esc(meta[1])+' today, Wednesday 23 December 2026.</p></div>'
 +'<div style="display:flex;gap:.7rem;flex-wrap:wrap"><button class="btn secondary" id="exportBtn">Export records</button><button class="btn" id="newRecordBtn">New record</button></div></div>'
 +'<section class="module show" data-panel="overview"><div class="kpis">'
 +a.kpis.map(function(k){return '<div class="kpi"><span>'+esc(k[0])+'</span><b>'+esc(k[1])+'</b><span class="delta">'+esc(k[2])+'</span></div>';}).join('')
 +'</div><div class="panelCard"><div class="sectionHead" style="margin-bottom:.4rem"><div><h3>Activity this week</h3><span class="hint">Orders, bookings and enquiries by day</span></div><span class="pill">Live</span></div><div class="chart">'
 +a.chart.map(function(v,i){return '<div class="chartCol"><b>'+v+'</b><i style="height:'+Math.max(8,Math.round(v/maxChart*130))+'px"></i><span>'+days[i]+'</span></div>';}).join('')
 +'</div></div><div class="panelCard"><h3>Latest records</h3><div id="miniRecords"></div><button class="btn small secondary" data-goto="records">Open all records</button></div></section>'
 +'<section class="module" data-panel="records"><div class="panelCard"><div class="toolbar"><label class="searchbox"><span aria-hidden="true">⌕</span><input id="recQ" type="search" placeholder="Search records by name, reference or status" aria-label="Search records"></label>'
 +'<select class="select" id="recFilter" aria-label="Filter by status"><option value="">All statuses</option></select></div><div class="tableWrap"><table><thead><tr><th>Reference</th><th>Name</th><th>Detail</th><th>Amount</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody id="recBody"></tbody></table></div></div></section>'
 +'<section class="module" data-panel="tasks"><div class="panelCard"><h3>Today at '+esc(meta[1])+'</h3><div id="taskList">'
 +a.tasks.map(function(t,i){return '<label class="task'+(tasksState[i]?' done':'')+'"><input type="checkbox" data-task="'+i+'" '+(tasksState[i]?'checked':'')+'><span>'+esc(t)+'</span></label>';}).join('')
 +'</div><form id="taskForm" style="display:flex;gap:.7rem;margin-top:1.1rem;flex-wrap:wrap"><input name="task" required placeholder="Add a task for the team" style="flex:1 1 220px;min-width:0;border:1px solid var(--line);border-radius:999px;padding:.75rem 1.1rem" aria-label="New task"><button class="btn small" type="submit">Add task</button></form></div></section>'
 +'<section class="module" data-panel="calendar"><div class="panelCard"><h3>Week ahead</h3>'
 +days.map(function(day,i){var r=allRecords[i%allRecords.length]||{};return '<div class="notif"><i></i><div><b>'+day+' '+(23+i>31?i-8:23+i)+' December</b><div class="hint">'+esc(r.detail||'Team planning')+' with '+esc(r.name||'the team')+' at '+(9+i)+':00</div></div><span class="pill" style="margin-left:auto">'+esc(r.status||'Planned')+'</span></div>';}).join('')
 +'</div></section>'
 +'<section class="module" data-panel="messages"><div class="panelCard"><h3>Notifications</h3>'
 +a.notifications.map(function(n){return '<div class="notif"><i></i><div>'+esc(n)+'</div><button class="miniBtn" data-ack style="margin-left:auto">Mark read</button></div>';}).join('')
 +'</div><div class="panelCard"><h3>Send a message to customers</h3><form id="msgForm"><label class="field full">Message<textarea name="msg" required placeholder="Write a clear update for your customers"></textarea></label><button class="btn small" type="submit" style="margin-top:.8rem">Send update</button></form></div></section>'
 +'<section class="module" data-panel="settings"><div class="panelCard"><h3>Workspace settings</h3><form class="panel" id="settingsForm" style="border:0;padding:0;background:transparent">'
 +'<label class="field">Display name<input name="name" value="'+esc(settings.name)+'"></label><label class="field">Contact email<input name="email" type="email" value="'+esc(settings.email)+'"></label>'
 +'<label class="field">Email alerts<select name="alerts"><option'+(settings.alerts==='Daily summary'?' selected':'')+'>Daily summary</option><option'+(settings.alerts==='Every new record'?' selected':'')+'>Every new record</option><option'+(settings.alerts==='Weekly summary'?' selected':'')+'>Weekly summary</option></select></label>'
 +'<label class="field">Opening hours<input name="hours" value="'+esc(d.hours)+'"></label>'
 +'<button class="btn" type="submit">Save settings</button></form></div>'
 +'<div class="panelCard"><h3>About this app</h3><p class="hint">This is the operating view behind the '+esc(meta[1])+' website. Website orders, bookings and enquiries appear here as records. Changes you make are saved on this device.</p>'
 +'<p><b>Created by <a href="https://amiavia.netlify.app/">Amiavia</a>, friends who show the way.</b> Built by Emmanuel Ariyo Oluwagbemiga.<br><a href="mailto:emmanueloluwagbemiga360@gmail.com">emmanueloluwagbemiga360@gmail.com</a>, <a href="https://wa.me/573144606441" target="_blank" rel="noopener">WhatsApp Emmanuel</a></p></div></section>'
 +'<footer style="margin-top:2rem;border-top:1px solid var(--line);padding-top:1.2rem;color:var(--muted)"><b>Created by <a href="https://amiavia.netlify.app/">Amiavia</a>, friends who show the way.</b> Built by Emmanuel Ariyo Oluwagbemiga. <a href="mailto:emmanueloluwagbemiga360@gmail.com">emmanueloluwagbemiga360@gmail.com</a>, <a href="https://wa.me/573144606441" target="_blank" rel="noopener">Chat on WhatsApp</a></footer>'
 +'</main></div><nav class="bottomNav" aria-label="App modules">'+modules.slice(0,5).map(function(m,i){return '<button type="button" data-module="'+m[0]+'" aria-current="'+(i===0?'page':'false')+'">'+m[1]+'</button>';}).join('')+'</nav>'
 +'<div class="modalBack" id="modalBack" role="dialog" aria-modal="true"><div class="modal" id="modal"></div></div><div class="toast" role="status"></div>';
 document.getElementById('app').innerHTML=html;
 function goto(name){
  document.querySelectorAll('[data-panel]').forEach(function(p){p.classList.toggle('show',p.dataset.panel===name);});
  document.querySelectorAll('[data-module]').forEach(function(b){b.setAttribute('aria-current',b.dataset.module===name?'page':'false');});
  window.scrollTo({top:0,behavior:'smooth'});
 }
 document.querySelectorAll('[data-module]').forEach(function(b){b.onclick=function(){goto(b.dataset.module);};});
 document.querySelectorAll('[data-goto]').forEach(function(b){b.onclick=function(){goto(b.dataset.goto);};});
 var statuses=[];allRecords.forEach(function(r){if(statuses.indexOf(r.status)<0)statuses.push(r.status);});
 var filter=document.getElementById('recFilter');
 filter.innerHTML='<option value="">All statuses</option>'+statuses.map(function(s){return '<option>'+esc(s)+'</option>';}).join('');
 function rowHTML(r,i){return '<tr><td><b>'+esc(r.id)+'</b></td><td>'+esc(r.name)+'</td><td>'+esc(r.detail)+'</td><td>'+esc(r.amount||'Not stated')+'</td><td>'+esc(r.date)+'</td><td><span class="pill">'+esc(r.status)+'</span></td><td><button class="miniBtn" data-advance="'+i+'">Advance</button></td></tr>';}
 function drawRecords(){
  var q=(document.getElementById('recQ').value||'').toLowerCase(),f=filter.value;
  var list=allRecords.map(function(r,i){return[r,i];}).filter(function(pair){var r=pair[0];return(!f||r.status===f)&&(!q||(r.id+' '+r.name+' '+r.detail+' '+r.status).toLowerCase().indexOf(q)>-1);});
  document.getElementById('recBody').innerHTML=list.length?list.map(function(pair){return rowHTML(pair[0],pair[1]);}).join(''):'<tr><td colspan="7">No records match. Clear the search to see everything.</td></tr>';
  document.getElementById('miniRecords').innerHTML='<div class="tableWrap"><table><tbody>'+allRecords.slice(0,4).map(function(r,i){return rowHTML(r,i);}).join('')+'</tbody></table></div>';
  document.querySelectorAll('[data-advance]').forEach(function(b){b.onclick=function(){
   var r=allRecords[Number(b.dataset.advance)];
   var flow=['New from website','New','Pending','In progress','Confirmed','Completed','Paid','Delivered','Published','Done'];
   var idx=flow.indexOf(r.status);r.status=idx>-1&&idx<flow.length-1?flow[idx+1]:'Completed';
   records=allRecords.slice(userRecords.length);store('appRecords-'+slug,records);
   drawRecords();toast(r.id+' moved to '+r.status);
  };});
 }
 document.getElementById('recQ').addEventListener('input',drawRecords);
 filter.addEventListener('change',drawRecords);
 drawRecords();
 document.querySelectorAll('[data-task]').forEach(function(c){c.addEventListener('change',function(){tasksState[c.dataset.task]=c.checked;store('appTasks-'+slug,tasksState);c.closest('.task').classList.toggle('done',c.checked);toast(c.checked?'Task completed. Well done.':'Task reopened');});});
 document.getElementById('taskForm').addEventListener('submit',function(e){e.preventDefault();var v=new FormData(e.target).get('task');var label=document.createElement('label');label.className='task';label.innerHTML='<input type="checkbox"><span>'+esc(v)+'</span>';document.getElementById('taskList').appendChild(label);e.target.reset();toast('Task added for the team');});
 document.querySelectorAll('[data-ack]').forEach(function(b){b.onclick=function(){b.textContent='Read';b.disabled=true;toast('Notification marked as read');};});
 document.getElementById('msgForm').addEventListener('submit',function(e){e.preventDefault();e.target.reset();toast('Update sent to customers');});
 document.getElementById('settingsForm').addEventListener('submit',function(e){e.preventDefault();var f=new FormData(e.target);store('appSettings-'+slug,{name:f.get('name'),email:f.get('email'),alerts:f.get('alerts')});toast('Settings saved');});
 document.getElementById('exportBtn').onclick=function(){
  var csv='Reference,Name,Detail,Amount,Date,Status\n'+allRecords.map(function(r){return[r.id,r.name,r.detail,r.amount,r.date,r.status].map(function(x){return '"'+String(x||'').replace(/"/g,'""')+'"';}).join(',');}).join('\n');
  var aEl=document.createElement('a');aEl.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));aEl.download=slug+'-records.csv';aEl.click();toast('Records exported as CSV');
 };
 document.getElementById('newRecordBtn').onclick=function(){
  openModal('<div class="modalBody"><button class="modalClose" style="position:static;float:right" onclick="document.getElementById(\'modalBack\').classList.remove(\'show\')" aria-label="Close">✕</button><div class="cat">'+esc(meta[1])+'</div><h2>New record</h2>'
  +'<form class="panel" id="newRecForm" style="border:0;padding:0;background:transparent"><label class="field">Customer or record name<input name="name" required></label><label class="field">Amount<input name="amount" placeholder="'+esc(d.currency)+' 0"></label><label class="field full">Detail<input name="detail" required placeholder="What is this record for"></label><label class="field">Status<select name="status"><option>New</option><option>Pending</option><option>In progress</option><option>Confirmed</option></select></label><button class="btn" type="submit">Save record</button></form></div>');
  document.getElementById('newRecForm').addEventListener('submit',function(e){e.preventDefault();var f=new FormData(e.target);
   var rec={id:refCode('REC'),name:f.get('name'),detail:f.get('detail'),amount:f.get('amount'),date:'2026-12-23',status:f.get('status')};
   records.unshift(rec);allRecords=userRecords.concat(records);store('appRecords-'+slug,records);drawRecords();closeModal();goto('records');toast('Record '+rec.id+' saved');});
 };
}
function renderHub(){
 body.className='font-modern';
 var types=['All types'];META.forEach(function(m){if(types.indexOf(m[2])<0)types.push(m[2]);});
 var html='<header class="hubHero"><div class="wrap"><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center"><a class="amiaviaMark" href="https://amiavia.netlify.app/">ami<em>a</em>via<i>.</i></a><nav style="display:flex;gap:1.2rem;flex-wrap:wrap"><a href="#work" style="color:#faf3e8;font-weight:800;text-decoration:none">Industry work</a><a href="#process" style="color:#faf3e8;font-weight:800;text-decoration:none">How we build</a><a href="#contact" style="color:#faf3e8;font-weight:800;text-decoration:none">Start yours</a></nav></div>'
 +'<svg class="wayline" viewBox="0 0 1200 70" aria-hidden="true"><path d="M10 58 Q 300 10 600 38 T 1160 14" fill="none" stroke="#c96a4e" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 16"/><rect x="1152" y="6" width="16" height="16" transform="rotate(45 1160 14)" fill="#e9c46a"/></svg>'
 +'<div class="eyebrow" style="color:#e9c46a">Meet Emmanuel, your friend on the way</div><h1>Your business idea, brought to life.</h1>'
 +'<p class="lede">I am Emmanuel Ariyo Oluwagbemiga, founder of Amiavia. Below is live proof across the industries I build for. Open any project to see the public website your customers would use, then open its app to see the operating view your team would run every day. Search, filter, book, buy and enquire. Everything works.</p>'
 +'<div class="actions"><a class="btn" href="#work" style="background:#c96a4e;border-color:#c96a4e">Explore the work</a><a class="btn light" href="'+waLink('Hello Emmanuel, I want a website and app for my business')+'" target="_blank" rel="noopener">Chat on WhatsApp</a></div>'
 +'<div class="stats"><div class="stat"><b>17</b><span>website types covered</span></div><div class="stat"><b>34</b><span>industry projects live</span></div><div class="stat"><b>6</b><span>agentic service builds</span></div><div class="stat"><b>1</b><span>partner from idea to launch</span></div></div>'
 +'</div></header><main>'
 +'<section class="block" id="agentic" style="padding-bottom:0"><div class="wrap"><div class="sectionHead"><div><div class="eyebrow">Agentic services</div><h2>AI agent evaluation and agentic workflows</h2></div><p>The closest match to Emmanuel on LinkedIn. Evaluation, multi-agent research, document intelligence, automation, deployment and Meta Business setup, each with a working app behind it.</p></div><div class="grid" id="agenticGrid"></div></div></section>'
 +'<section class="block" id="work"><div class="wrap"><div class="sectionHead"><div><div class="eyebrow">Industry proof gallery</div><h2>Find your industry, open it, test it</h2></div><p>Every project carries real prices, real content, working search and a complete customer journey, plus the dashboard behind it.</p></div>'
 +'<div class="toolbar"><label class="searchbox"><span aria-hidden="true">⌕</span><input id="hubQ" type="search" placeholder="Search industry, city or project" aria-label="Search projects"></label></div>'
 +'<div class="chips" id="hubChips" role="group" aria-label="Filter by website type"></div><div class="grid" id="hubGrid"></div></div></section>'
 +'<section class="block" id="process" style="padding-top:0"><div class="wrap"><div class="sectionHead"><div><div class="eyebrow">How we build yours</div><h2>From brand guideline to live business</h2></div><p>Send your buyer brand guideline, logo, colours, fonts and tone of voice before design begins. We build around your brand, never around a template.</p></div><div class="steps">'
 +'<div class="step"><b class="num">01</b><h3>Share your brand</h3><p>Guideline, logo, colours, fonts, tone and the customers you want to win.</p></div>'
 +'<div class="step"><b class="num">02</b><h3>See your direction</h3><p>Homepage and key journeys designed for your industry, reviewed with you.</p></div>'
 +'<div class="step"><b class="num">03</b><h3>Build and connect</h3><p>Website, app view, payments, booking, forms and notifications working together.</p></div>'
 +'<div class="step"><b class="num">04</b><h3>Launch and grow</h3><p>Live links, training for your team and improvements as customers arrive.</p></div>'
 +'</div></div></section>'
 +'<section class="block" id="contact" style="padding-top:0"><div class="wrap contactGrid"><div class="infoCard"><div class="eyebrow" style="color:#e9c46a">Start your project</div><h2>Tell Emmanuel what you are building</h2><p>Websites that sell, book, teach, collect payment and run your daily work, with AI leverage and agentic production where they earn their place.</p><p><a href="mailto:emmanueloluwagbemiga360@gmail.com">emmanueloluwagbemiga360@gmail.com</a><br><a href="https://wa.me/573144606441" target="_blank" rel="noopener">WhatsApp +57 314 4606441</a><br><a href="https://www.facebook.com/profile.php?id=61594851332390" target="_blank" rel="noopener">Find me on Facebook</a></p></div>'
 +'<form class="panel" id="hubForm"><div class="field full"><h3>Request a build</h3><span class="hint">Reply within one working day with next steps and a clear price range.</span></div><label class="field">Your name<input name="name" required></label><label class="field">Phone or email<input name="contact" required></label><label class="field full">What are you building<select name="type">'+types.slice(1).map(function(t){return '<option>'+esc(t)+'</option>';}).join('')+'</select></label><label class="field full">About your business<textarea name="details" placeholder="Industry, city, what the website must do, and your timeline"></textarea></label><button class="btn" type="submit">Send request</button><div class="successBox" id="hubOk" role="status"></div></form></div></section>'
 +'</main><footer class="site"><div class="wrap"><div class="footGrid"><div><h4>Amiavia</h4><p>Friends who show the way. Business services, AI leverage and agentic production for growing companies.</p></div>'
 +'<div><h4>Work</h4><ul><li><a href="#work">Industry projects</a></li><li><a href="https://amiavia.netlify.app/">Main Amiavia website</a></li><li><a href="https://amiavia-products.netlify.app/">Product collection</a></li></ul></div>'
 +'<div><h4>Contact</h4><ul><li><a href="mailto:emmanueloluwagbemiga360@gmail.com">Email Emmanuel</a></li><li><a href="https://wa.me/573144606441" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="https://www.facebook.com/profile.php?id=61594851332390" target="_blank" rel="noopener">Facebook</a></li></ul></div>'
 +'<div><h4>Before we start</h4><p>Ask for the buyer brand guideline, logo, colours, fonts and tone before design begins.</p></div></div>'
 +'<div class="footBase"><span><b>Created by <a href="https://amiavia.netlify.app/">Amiavia</a>, friends who show the way.</b> Built by Emmanuel Ariyo Oluwagbemiga.</span><span>© 2026 Amiavia</span></div></div></footer>'
 +'<a class="wa" href="'+waLink('Hello Emmanuel, I want a website and app for my business')+'" target="_blank" rel="noopener">Chat on WhatsApp</a><div class="toast" role="status"></div>';
 document.getElementById('app').innerHTML=html;
 var state={type:'All types',q:''};
 var chips=document.getElementById('hubChips');
 chips.innerHTML=types.map(function(t){return '<button type="button" class="chip" data-type="'+esc(t)+'" aria-pressed="'+(t==='All types')+'">'+esc(t)+'</button>';}).join('');
 chips.addEventListener('click',function(e){var b=e.target.closest('[data-type]');if(!b)return;state.type=b.dataset.type;chips.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===b);});draw();});
 document.getElementById('hubQ').addEventListener('input',function(e){state.q=e.target.value.toLowerCase();draw();});
 function draw(){
  var list=META.filter(function(m){return((state.type==='All types'&&m[2]!=='Agentic services')||m[2]===state.type)&&(!state.q||m.join(' ').toLowerCase().indexOf(state.q)>-1);});
  document.getElementById('hubGrid').innerHTML=list.length?list.map(function(m){
   var d=(window.PROJECT_DATA||{})[m[0]]||{};
   return '<article class="card hubCard"><div class="thumb"><img src="assets/img/'+m[0]+'-1.jpg" alt="'+esc(m[1])+'" loading="lazy"><span class="badge">'+esc(m[2])+'</span></div><div class="cardBody"><span class="cat">'+esc(m[3])+', '+esc(m[4])+'</span><h3>'+esc(m[1])+'</h3><p>'+esc(d.tagline||'')+'</p><div class="hubActions"><a class="btn small" href="projects/'+m[0]+'/">Open website</a><a class="btn small secondary" href="projects/'+m[0]+'/app/">Open app</a></div></div></article>';
  }).join(''):'<div class="empty"><h3>No project matches that search</h3><p>Try an industry like hotel, school, clinic or marketplace.</p></div>';
 }
 function drawAgentic(){
  document.getElementById('agenticGrid').innerHTML=META.filter(function(m){return m[2]==='Agentic services';}).map(function(m){
   var d=(window.PROJECT_DATA||{})[m[0]]||{};
   return '<article class="card hubCard"><div class="thumb"><img src="assets/img/'+m[0]+'-1.jpg" alt="'+esc(m[1])+'" loading="lazy"><span class="badge">Agentic services</span></div><div class="cardBody"><span class="cat">'+esc(m[3])+', '+esc(m[4])+'</span><h3>'+esc(m[1])+'</h3><p>'+esc(d.tagline||'')+'</p><div class="hubActions"><a class="btn small" href="projects/'+m[0]+'/">Open website</a><a class="btn small secondary" href="projects/'+m[0]+'/app/">Open app</a></div></div></article>';
  }).join('');
 }
 drawAgentic();
 draw();
 document.getElementById('hubForm').addEventListener('submit',function(e){e.preventDefault();var f=new FormData(e.target);var ref=refCode('AMI');var ok=document.getElementById('hubOk');ok.innerHTML='<b>Request received.</b> Reference <b>'+ref+'</b>. Emmanuel will reply to '+esc(f.get('contact'))+' within one working day.';ok.classList.add('show');toast('Request sent with reference '+ref);});
}
})();
