/* Chak & Go — app.js : one script that powers every static page */
(function () {
  "use strict";
  var CG = window.CG;
  var PAGE = document.body.getAttribute("data-page") || "home";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- icons ---------------- */
  var I = {
    sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"/></svg>',
    moon:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a1 1 0 0 0-1.3-1.2A10 10 0 1 0 21.7 15.8a1 1 0 0 0-1.2-1.3z"/></svg>',
    drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.4 6 10.5a6 6 0 1 1-12 0C6 9.4 12 3 12 3z"/></svg>',
    sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a9 9 0 0 1 0 12"/></svg>',
    mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>',
    menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.5.7.7-2.4-.2-.3A8 8 0 0 1 12 4zm4.6 10.3c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.6 4c2 .8 2 .6 2.4.5a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z"/></svg>',
    insta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
    phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 4.5 4.5L17 15l4 1.5v3a1.5 1.5 0 0 1-1.7 1.5A17 17 0 0 1 4 6.7 1.5 1.5 0 0 1 6.5 3z"/></svg>',
    pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20C4 10 12 4 21 4c0 9-6 16-16 16-.5 0-1 0-1-.5z"/><path d="M9 15c3-3 6-4 9-5"/></svg>',
    wheat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V9"/><path d="M12 9c0-2 1.5-3.5 3.5-3.5C15.5 7.5 14 9 12 9zM12 9c0-2-1.5-3.5-3.5-3.5C8.5 7.5 10 9 12 9z"/><path d="M12 14c0-2 1.5-3.5 3.5-3.5C15.5 12.5 14 14 12 14zM12 14c0-2-1.5-3.5-3.5-3.5C8.5 12.5 10 14 12 14z"/></svg>',
    heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.5-9.3-9C1 8.7 2.6 5.5 6 5.5c2 0 3.2 1.2 4 2.3.8-1.1 2-2.3 4-2.3 3.4 0 5 3.2 3.3 6.5C19 16.5 12 21 12 21z"/></svg>',
    check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6z"/></svg>',
    hand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-.5V5.5a1.5 1.5 0 0 1 3 0V11m0-.5V7a1.5 1.5 0 0 1 3 0v6.5c0 3.6-2.4 6.5-6 6.5-2 0-3.4-.8-4.4-2L5 15c-.6-.9.4-2 1.4-1.6L8 14"/></svg>',
    flask:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 8.5A2 2 0 0 0 6.7 21h10.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M8 21l1.5-2.5h5L16 21"/></svg>'
  };
  function veg(sz){ sz = sz||30; return '<svg viewBox="0 0 30 30" width="'+sz+'" height="'+sz+'" aria-label="Vegetarian"><rect x="1.6" y="1.6" width="26.8" height="26.8" rx="4" fill="#fff" stroke="#1e8f3e" stroke-width="2.4"/><circle cx="15" cy="15" r="6.6" fill="#1e8f3e"/></svg>'; }
  window.__cgIcon = function(n){ return I[n] || ""; };
  function fillIcons(){ document.querySelectorAll("[data-ic]").forEach(function(el){ el.innerHTML = I[el.getAttribute("data-ic")] || ""; }); }

  /* ---------------- sound engine ---------------- */
  var actx = null;
  var soundOn = (localStorage.getItem("cg-sound") !== "off");
  function ctx(){ try { if(!actx){ var A = window.AudioContext||window.webkitAudioContext; if(!A) return null; actx = new A(); } if(actx.state==="suspended") actx.resume(); } catch(e){ return null; } return actx; }
  function blip(freq, opt){
    if(!soundOn) return; var c = ctx(); if(!c) return; opt = opt||{};
    var t = c.currentTime, dur = opt.dur||0.12, vol = opt.vol||0.05;
    var o = c.createOscillator(), g = c.createGain();
    o.type = opt.type||"sine"; o.frequency.setValueAtTime(freq, t);
    if(opt.slideTo) o.frequency.exponentialRampToValueAtTime(opt.slideTo, t+dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t+dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+dur+0.02);
  }
  function sfx(name){
    if(!soundOn) return;
    if(name==="pop") blip(300, {slideTo:540, dur:0.11, type:"triangle", vol:0.06});
    else if(name==="tick") blip(680, {dur:0.05, type:"sine", vol:0.035});
    else if(name==="on"){ blip(420,{slideTo:660,dur:0.09,type:"sine",vol:0.05}); }
    else if(name==="off"){ blip(520,{slideTo:300,dur:0.11,type:"sine",vol:0.05}); }
    else if(name==="ok"){ blip(523,{dur:0.09,vol:0.05,type:"triangle"}); setTimeout(function(){blip(784,{dur:0.14,vol:0.05,type:"triangle"});},90); }
  }

  /* ---------------- theme + accent ---------------- */
  var root = document.documentElement;
  function theme(){ return root.getAttribute("data-theme")||"light"; }
  function accent(){ return root.getAttribute("data-accent")||"terracotta"; }
  function setTheme(t){ root.setAttribute("data-theme", t); try{localStorage.setItem("cg-theme", t);}catch(e){} syncUI(); }
  function setAccent(a){ root.setAttribute("data-accent", a); try{localStorage.setItem("cg-accent", a);}catch(e){} syncUI(); }
  function toggleTheme(){ setTheme(theme()==="dark"?"light":"dark"); sfx(theme()==="dark"?"off":"on"); }

  var ACCENTS = [
    ["terracotta","#CF5033"], ["leaf","#2E9E68"], ["ocean","#1E77BE"], ["berry","#9A2A3D"], ["gold","#C68A1B"]
  ];

  function syncUI(){
    var tb = document.getElementById("themeBtn");
    if(tb){ tb.innerHTML = theme()==="dark" ? I.sun : I.moon; tb.setAttribute("aria-label", theme()==="dark"?"Switch to light":"Switch to dark"); }
    var sb = document.getElementById("soundBtn");
    if(sb){ sb.innerHTML = soundOn ? I.sound : I.mute; sb.classList.toggle("is-off", !soundOn); sb.setAttribute("aria-label", soundOn?"Mute sounds":"Unmute sounds"); }
    document.querySelectorAll(".swatch").forEach(function(s){ s.setAttribute("aria-pressed", s.dataset.accent===accent()); });
    document.querySelectorAll(".mode-btn").forEach(function(m){ m.setAttribute("aria-pressed", m.dataset.mode===theme()); });
  }

  /* ---------------- header + footer ---------------- */
  var NAV = [
    ["Home","index.html","home"], ["About","about.html","about"], ["Products","products.html","products"],
    ["Testimonials","testimonials.html","testimonials"], ["FAQs","faqs.html","faqs"], ["Contact","contact.html","contact"]
  ];
  function navLinks(cls){
    return NAV.map(function(n,i){
      var active = (n[2]===PAGE) ? " active" : "";
      var idx = cls==="mm" ? '<span class="idx">0'+(i+1)+'</span>' : "";
      return '<a class="'+(active)+'" href="'+n[1]+'">'+n[0]+idx+'</a>';
    }).join("");
  }
  function buildHeader(){
    var swatches = ACCENTS.map(function(a){
      return '<button class="swatch" data-accent="'+a[0]+'" style="background:'+a[1]+'" aria-label="'+a[0]+' accent"></button>';
    }).join("");
    return ''+
    '<nav class="nav" id="nav"><div class="container nav__inner">'+
      '<a class="brand" href="index.html" aria-label="Chak &amp; Go home">'+
        '<img class="logo-ink" src="images/logo-ink.png" alt="Chak &amp; Go">'+
        '<img class="logo-cream" src="images/logo-cream.png" alt="">'+
      '</a>'+
      '<div class="nav__links">'+navLinks("")+'</div>'+
      '<div class="nav__tools">'+
        '<button class="icon-btn" id="soundBtn" type="button"></button>'+
        '<div class="pal-wrap">'+
          '<button class="icon-btn" id="palBtn" type="button" aria-label="Change colour theme">'+I.drop+'</button>'+
          '<div class="pal-pop" id="palPop" role="menu">'+
            '<h5>Accent</h5><div class="swatches">'+swatches+'</div>'+
            '<h5>Mode</h5><div class="modes">'+
              '<button class="mode-btn" data-mode="light" type="button">Day</button>'+
              '<button class="mode-btn" data-mode="dark" type="button">Night</button>'+
            '</div>'+
          '</div>'+
        '</div>'+
        '<button class="icon-btn" id="themeBtn" type="button"></button>'+
        '<a class="btn btn-primary btn-sm hide-mobile" href="products.html">Order now</a>'+
        '<button class="icon-btn burger" id="burger" type="button" aria-label="Open menu">'+I.menu+'</button>'+
      '</div>'+
    '</div></nav>'+
    '<div class="mobile-menu" id="mobileMenu">'+
      '<button class="icon-btn mm-close" id="mmClose" type="button" aria-label="Close menu">'+I.close+'</button>'+
      navLinks("mm")+
      '<a class="btn btn-primary btn-lg" href="products.html" style="margin-top:1.5rem">Order now '+I.arrow+'</a>'+
    '</div>';
  }
  function buildFooter(){
    return ''+
    '<div class="cta-band section">'+
      '<div class="container">'+
        '<span class="eyebrow eyebrow--plain" style="color:rgba(255,255,255,.75)">Delivered pan-India</span>'+
        '<h2 class="h-section" style="margin:.6rem 0 .8rem">Ready to try a pack?</h2>'+
        '<p class="lead">Pack of 5 · ₹'+CG.PRICE+' · order in two taps on WhatsApp.</p>'+
        '<div style="display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;margin-top:1.6rem">'+
          '<a class="btn btn-wa btn-lg" href="'+CG.waLink("Hi Chak & Go! I'd like to place an order.")+'" target="_blank" rel="noopener">'+I.wa+' Order on WhatsApp</a>'+
          '<a class="btn btn-ghost btn-lg" href="products.html" style="--line:rgba(255,255,255,.4);color:#fff">See the snacks</a>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<footer class="footer"><div class="container">'+
      '<div class="footer__top">'+
        '<div class="footer__brand">'+
          '<img src="images/logo-cream.png" alt="Chak &amp; Go">'+
          '<p>Homemade snacks from dates, nuts and seeds, with a list you can read.</p>'+
          '<div class="footer__social">'+
            '<a href="'+CG.INSTAGRAM+'" target="_blank" rel="noopener" aria-label="Instagram">'+I.insta+'</a>'+
            '<a href="'+CG.waLink("Hi Chak & Go!")+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+I.wa+'</a>'+
            '<a href="mailto:'+CG.EMAIL+'" aria-label="Email">'+I.mail+'</a>'+
          '</div>'+
        '</div>'+
        '<div class="footer__col"><h5>Explore</h5>'+
          '<a href="index.html">Home</a><a href="about.html">Our story</a><a href="testimonials.html">Reviews</a><a href="faqs.html">FAQs</a></div>'+
        '<div class="footer__col"><h5>Snacks</h5>'+
          CG.PRODUCTS.map(function(p){return '<a href="product.html?slug='+p.slug+'">'+p.name+'</a>';}).join("")+'</div>'+
        '<div class="footer__col"><h5>Reach us</h5>'+
          '<a href="'+CG.waLink("Hi Chak & Go!")+'" target="_blank" rel="noopener">WhatsApp · +91 79779 10943</a>'+
          '<a href="mailto:'+CG.EMAIL+'">'+CG.EMAIL+'</a>'+
          '<a href="'+CG.INSTAGRAM+'" target="_blank" rel="noopener">@chakandgo</a>'+
          '<div class="subscribe" style="max-width:none">'+
            '<input id="subEmail" type="email" placeholder="Email for restocks & drops" aria-label="Email">'+
            '<button class="btn btn-primary btn-sm" id="subBtn" type="button">Join</button>'+
          '</div>'+
          '<div id="subStatus" class="form-status" style="margin-top:.6rem"></div>'+
        '</div>'+
      '</div>'+
      '<div class="footer__bottom">'+
        '<span>© '+new Date().getFullYear()+' Chak &amp; Go · Made by Anmol &amp; Jasbeer</span>'+
        '<span class="made">Bas Chak and Go <span class="hearts heart-beat">'+I.heart+'</span></span>'+
      '</div>'+
    '</div></footer>';
  }

  /* ---------------- product card ---------------- */
  function card(p, delay){
    return ''+
    '<a class="pcard reveal '+(delay||"")+'" href="product.html?slug='+p.slug+'" aria-label="'+p.name+'">'+
      '<div class="pcard__media" style="background:'+p.body+'">'+
        '<img src="'+p.thumb+'" alt="'+p.name+'" loading="lazy">'+
        '<span class="pcard__badge">'+p.line+'</span>'+
        '<span class="pcard__veg">'+veg(20)+'</span>'+
      '</div>'+
      '<div class="pcard__body">'+
        '<span class="pcard__kicker">'+p.flavour+'</span>'+
        '<span class="pcard__title">'+p.name+'</span>'+
        '<span class="pcard__desc">'+p.desc+'</span>'+
        '<div class="pcard__foot">'+
          '<span class="price-stamp"><b>₹'+CG.PRICE+'</b><small>Pack of 5</small></span>'+
          '<span class="pcard__cta">View '+I.arrow+'</span>'+
        '</div>'+
      '</div>'+
    '</a>';
  }

  /* ---------------- renderers ---------------- */
  function renderGrid(id, list){
    var el = document.getElementById(id); if(!el) return;
    var ds = ["","d1","d2","d3"];
    el.innerHTML = (list||CG.PRODUCTS).map(function(p,i){ return card(p, ds[i%ds.length]); }).join("");
  }

  var rot = { i:0, timer:null, slides:[] };
  function renderRotator(){
    var stage = document.getElementById("rotStage"); if(!stage) return;
    stage.innerHTML = CG.PRODUCTS.map(function(p,i){
      return '<div class="rotator__slide'+(i===0?" is-active":"")+'" data-i="'+i+'"><img src="'+p.image+'" alt="'+p.name+'"></div>';
    }).join("");
    var dots = document.getElementById("rotDots");
    dots.innerHTML = CG.PRODUCTS.map(function(p,i){ return '<button type="button" class="'+(i===0?"on":"")+'" data-i="'+i+'" aria-label="'+p.name+'"></button>'; }).join("");
    rot.slides = Array.prototype.slice.call(stage.children);
    updateRotLabel();
    dots.querySelectorAll("button").forEach(function(b){ b.addEventListener("click", function(){ go(parseInt(b.dataset.i,10)); restart(); }); });
    var wrap = document.getElementById("rotator");
    wrap.addEventListener("mouseenter", stop); wrap.addEventListener("mouseleave", start);
    start();
  }
  function updateRotLabel(){
    var p = CG.PRODUCTS[rot.i], lab = document.getElementById("rotLabel");
    if(lab) lab.innerHTML = '<div class="name">'+p.name+'</div><div class="tag">'+p.tagline+'</div>';
  }
  function go(n){
    var prev = rot.i;
    rot.i = (n+CG.PRODUCTS.length)%CG.PRODUCTS.length;
    rot.slides.forEach(function(s,i){
      s.classList.remove("is-active","is-prev");
      if(i===rot.i) s.classList.add("is-active");
      else if(i===prev) s.classList.add("is-prev");
    });
    document.querySelectorAll("#rotDots button").forEach(function(b,i){ b.classList.toggle("on", i===rot.i); });
    updateRotLabel();
  }
  function start(){ if(reduce||rot.timer) return; rot.timer = setInterval(function(){ go(rot.i+1); }, 2000); }
  function stop(){ if(rot.timer){ clearInterval(rot.timer); rot.timer=null; } }
  function restart(){ stop(); start(); }

  function renderTestimonials(id, list){
    var el = document.getElementById(id); if(!el) return;
    el.innerHTML = (list||CG.TESTIMONIALS).map(function(t){
      var initials = t.by.split(" ").slice(0,2).map(function(w){return w[0];}).join("");
      return '<figure class="tcard reveal"><div class="stars">★★★★★</div>'+
        '<p>“'+t.q+'”</p>'+
        '<figcaption class="by"><span class="av">'+initials+'</span><span><b>'+t.by+'</b><small>'+t.meta+'</small></span></figcaption>'+
        '</figure>';
    }).join("");
  }

  function renderFAQ(id, list){
    var el = document.getElementById(id); if(!el) return;
    el.innerHTML = (list||CG.FAQS).map(function(f,i){
      return '<div class="faq__item"><button class="faq__q" type="button" aria-expanded="false">'+
        '<span>'+f.q+'</span><span class="sign"></span></button>'+
        '<div class="faq__a"><div class="faq__a-inner">'+f.a+'</div></div></div>';
    }).join("");
    // plus/minus sign
    el.querySelectorAll(".sign").forEach(function(s){ s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'; });
    el.querySelectorAll(".faq__q").forEach(function(q){
      q.addEventListener("click", function(){
        var item = q.parentElement, open = item.classList.contains("open");
        item.classList.toggle("open"); q.setAttribute("aria-expanded", !open);
        var a = item.querySelector(".faq__a");
        a.style.maxHeight = open ? "0px" : (a.firstElementChild.scrollHeight + 40) + "px";
        sfx("tick");
      });
    });
  }

  function renderPDP(){
    var host = document.getElementById("pdp"); if(!host) return;
    var slug = new URLSearchParams(location.search).get("slug");
    var p = CG.getProduct(slug) || CG.PRODUCTS[0];
    document.title = p.name + " · Chak & Go";
    var qty = 1;
    var facts = p.facts.map(function(f){ return '<div class="fact"><b>'+f[0]+'</b><small>'+f[1]+'</small></div>'; }).join("");
    var chips = p.ingredients.map(function(x){ return '<span>'+x+'</span>'; }).join("");
    host.style.setProperty("--pc", p.color);
    host.innerHTML = ''+
      '<div class="pdp__media">'+
        '<img src="'+p.image+'" alt="'+p.name+'"></div>'+
      '<div class="pdp__info">'+
        '<a class="pdp__back" href="products.html">'+I.back+' All snacks</a>'+
        '<span class="eyebrow">'+p.flavour+' · '+p.line+'</span>'+
        '<h1>'+p.name+'</h1>'+
        '<p class="lead" style="color:var(--muted)">'+p.tagline+'</p>'+
        '<div class="pdp__price"><b>₹'+CG.PRICE+'</b><span>for a pack of 5 · free delivery pan-India</span></div>'+
        '<div class="pdp__facts">'+facts+'</div>'+
        '<div class="stack">'+p.long.map(function(t){return '<p style="color:var(--muted)">'+t+'</p>';}).join("")+'</div>'+
        '<p style="margin-top:1rem;font-family:var(--font-mono);font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">The whole list</p>'+
        '<div class="ing-chips">'+chips+'</div>'+
        '<p style="font-size:.86rem;color:var(--muted)">'+ (p.note||"") +'</p>'+
        '<div class="pdp__buy">'+
          '<div class="qty"><button type="button" id="qMinus" aria-label="Fewer">–</button><span id="qVal">1</span><button type="button" id="qPlus" aria-label="More">+</button></div>'+
          '<a class="btn btn-wa btn-lg" id="orderBtn" target="_blank" rel="noopener">'+I.wa+' Order on WhatsApp</a>'+
        '</div>'+
        '<p style="margin-top:.9rem;font-size:.84rem;color:var(--muted);display:flex;align-items:center;gap:.4rem">'+veg(16)+' Pure veg · best before 3 months · store cool in summer</p>'+
      '</div>';
    function upd(){
      document.getElementById("qVal").textContent = qty;
      document.getElementById("orderBtn").href = CG.waLink(CG.orderText(p, qty));
    }
    upd();
    document.getElementById("qMinus").addEventListener("click", function(){ if(qty>1){qty--; upd(); sfx("tick");} });
    document.getElementById("qPlus").addEventListener("click", function(){ if(qty<20){qty++; upd(); sfx("pop");} });
    document.getElementById("orderBtn").addEventListener("click", function(){ sfx("ok"); });
    return p;
  }

  function renderContactCards(){
    var el = document.getElementById("contactCards"); if(!el) return;
    var rows = [
      [I.wa,"WhatsApp","+91 79779 10943", CG.waLink("Hi Chak & Go!"), true],
      [I.mail,"Email", CG.EMAIL, "mailto:"+CG.EMAIL, false],
      [I.insta,"Instagram","@chakandgo", CG.INSTAGRAM, true],
      [I.pin,"Delivery","Pan-India · shipped from our kitchen", "products.html", false]
    ];
    el.innerHTML = rows.map(function(r){
      var tgt = r[4] ? ' target="_blank" rel="noopener"' : "";
      return '<a class="ccard reveal" href="'+r[3]+'"'+tgt+'><span class="ic">'+r[0]+'</span><span><small>'+r[1]+'</small><b>'+r[2]+'</b></span></a>';
    }).join("");
  }

  /* ---------------- forms ---------------- */
  function status(el, kind, html){ el.className = "form-status show " + kind; el.innerHTML = html; }
  function api(path, body){
    return fetch(path, { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(body) })
      .then(function(r){ if(!r.ok) throw new Error("bad"); return r.json(); });
  }
  function wireContact(){
    var f = document.getElementById("contactForm"); if(!f) return;
    var st = document.getElementById("contactStatus");
    f.addEventListener("submit", function(e){
      e.preventDefault();
      var data = {
        name: f.name.value.trim(), email: f.email.value.trim(),
        phone: f.phone.value.trim(), topic: f.topic.value,
        message: f.message.value.trim(), source: "static"
      };
      if(!data.name || !data.message){ status(st,"err","Add your name and a message so we can reply."); return; }
      var btn = f.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Sending…";
      api("/api/contact", data).then(function(){
        status(st,"ok","Got it, thank you. We reply from "+CG.EMAIL+" usually within a day.");
        f.reset(); sfx("ok");
      }).catch(function(){
        var msg = "Hi Chak & Go! I'm "+data.name+" ("+(data.topic||"a question")+").\n"+data.message;
        status(st,"ok",'Message ready. Finish sending it here: <a href="'+CG.waLink(msg)+'" target="_blank" rel="noopener" style="color:var(--accent);font-weight:700">WhatsApp</a> or <a href="mailto:'+CG.EMAIL+'?subject=Chak%20%26%20Go%20enquiry&body='+encodeURIComponent(data.message)+'" style="color:var(--accent);font-weight:700">email</a>.');
        sfx("ok");
      }).then(function(){ btn.disabled = false; btn.textContent = "Send message"; });
    });
  }
  function wireSubscribe(){
    var btn = document.getElementById("subBtn"); if(!btn) return;
    var inp = document.getElementById("subEmail"), st = document.getElementById("subStatus");
    function submit(){
      var email = (inp.value||"").trim();
      if(!/.+@.+\..+/.test(email)){ status(st,"err","That email looks off. Mind checking?"); return; }
      api("/api/subscribe", {email:email, source:"footer"}).then(function(){
        status(st,"ok","You're on the list. We only email when it matters."); inp.value=""; sfx("ok");
      }).catch(function(){
        status(st,"ok","Thanks! Drop us a line at "+CG.EMAIL+" and we'll add you."); sfx("ok");
      });
    }
    btn.addEventListener("click", submit);
    inp.addEventListener("keydown", function(e){ if(e.key==="Enter") submit(); });
  }

  /* ---------------- wiring ---------------- */
  function wireHeader(){
    document.getElementById("themeBtn").addEventListener("click", toggleTheme);
    document.getElementById("soundBtn").addEventListener("click", function(){
      soundOn = !soundOn; try{localStorage.setItem("cg-sound", soundOn?"on":"off");}catch(e){}
      syncUI(); if(soundOn){ sfx("on"); }
    });
    var palBtn = document.getElementById("palBtn"), palPop = document.getElementById("palPop");
    palBtn.addEventListener("click", function(e){ e.stopPropagation(); palPop.classList.toggle("open"); sfx("tick"); });
    document.addEventListener("click", function(e){ if(!palPop.contains(e.target) && e.target!==palBtn){ palPop.classList.remove("open"); } });
    document.querySelectorAll(".swatch").forEach(function(s){ s.addEventListener("click", function(){ setAccent(s.dataset.accent); sfx("pop"); }); });
    document.querySelectorAll(".mode-btn").forEach(function(m){ m.addEventListener("click", function(){ setTheme(m.dataset.mode); sfx(m.dataset.mode==="dark"?"off":"on"); }); });

    var burger = document.getElementById("burger"), mm = document.getElementById("mobileMenu"), mmClose = document.getElementById("mmClose");
    function openMenu(){ mm.classList.add("open"); document.body.style.overflow="hidden"; sfx("pop"); }
    function closeMenu(){ mm.classList.remove("open"); document.body.style.overflow=""; }
    burger.addEventListener("click", openMenu);
    mmClose.addEventListener("click", closeMenu);
    mm.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", closeMenu); });

    var nav = document.getElementById("nav");
    function onScroll(){ nav.classList.toggle("scrolled", window.scrollY>8); }
    window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
    syncUI();
  }
  function wireGlobalSfx(){
    document.addEventListener("click", function(e){
      var b = e.target.closest(".btn");
      if(b && !b.classList.contains("btn-wa")){ sfx("pop"); }
    });
    // one gesture to unlock audio on browsers with autoplay policy
    window.addEventListener("pointerdown", function once(){ ctx(); window.removeEventListener("pointerdown", once); }, {once:true});
  }
  function wireReveal(){
    var els = document.querySelectorAll(".reveal");
    if(!("IntersectionObserver" in window) || reduce){ els.forEach(function(el){el.classList.add("in");}); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    }, {threshold:0.12, rootMargin:"0px 0px -6% 0px"});
    els.forEach(function(el){ io.observe(el); });
  }
  function hideIntro(){
    var v = document.getElementById("introVeil"); if(!v) return;
    setTimeout(function(){ v.classList.add("gone"); setTimeout(function(){ v.remove(); }, 700); }, reduce?150:900);
  }

  /* ---------------- boot ---------------- */
  document.getElementById("site-header").innerHTML = buildHeader();
  document.getElementById("site-footer").innerHTML = buildFooter();
  wireHeader(); wireGlobalSfx(); wireSubscribe(); fillIcons();

  if(PAGE==="home"){ renderRotator(); renderGrid("homeProducts", CG.PRODUCTS); renderTestimonials("homeTesti", CG.TESTIMONIALS.slice(0,3)); }
  if(PAGE==="products"){ renderGrid("allProducts", CG.PRODUCTS); }
  if(PAGE==="product"){ var pp = renderPDP(); if(pp){ renderGrid("relatedProducts", CG.PRODUCTS.filter(function(x){return x.slug!==pp.slug;})); } }
  if(PAGE==="testimonials"){ renderTestimonials("allTesti", CG.TESTIMONIALS); }
  if(PAGE==="faqs"){ renderFAQ("faqList", CG.FAQS); }
  if(PAGE==="contact"){ renderContactCards(); wireContact(); }

  // reveal must run after dynamic content is injected
  wireReveal();
  window.addEventListener("load", hideIntro);
  // ensure reveal catches late-injected nodes
  setTimeout(wireReveal, 60);
})();
