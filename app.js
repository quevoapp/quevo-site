/* QUEVO SITE SCRIPT: demos, animations, menu and forms. Release status and links live in config.js, not here. */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = window.matchMedia('(max-width: 860px)');
  function $(s,r){ return (r||document).querySelector(s); }
  function $$(s,r){ return [].slice.call((r||document).querySelectorAll(s)); }

  /* ================= Demo content: example songs with original abstract artwork (no real album art) ================= */
  var T = [
    {t:"Snooze",a:"SZA",g:'R&B',bpm:102,key:'8A',svg:'<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b1d6b"/><stop offset="1" stop-color="#d9567f"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><circle cx="50" cy="46" r="24" fill="#ffc9a1"/><path d="M0 70 Q25 60 50 70 T100 70 V100 H0Z" fill="#2a0f3d" opacity=".7"/>'},
    {t:"SICKO MODE",a:"Travis Scott",g:'Hip-Hop',bpm:92,key:'5A',svg:'<rect width="100" height="100" fill="#f5b700"/><path d="M20 70 L20 38 L35 54 L50 28 L65 54 L80 38 L80 70Z" fill="#111"/><rect x="20" y="75" width="60" height="7" fill="#111"/>'},
    {t:"As It Was",a:"Harry Styles",g:'Pop',bpm:118,key:'11B',svg:'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8fa3"/><stop offset="1" stop-color="#ffd6a5"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><circle cx="50" cy="100" r="72" fill="#fff" opacity=".22"/><circle cx="50" cy="100" r="52" fill="#fff" opacity=".3"/><circle cx="50" cy="100" r="32" fill="#fff" opacity=".6"/><circle cx="74" cy="26" r="9" fill="#fff"/>'},
    {t:"Calm Down",a:"Rema",g:'Afrobeats',bpm:104,key:'3A',svg:'<rect width="100" height="100" fill="#0b6b4f"/><circle cx="50" cy="32" r="18" fill="#ff9f1c"/><path d="M0 62 L100 34 V48 L0 76Z" fill="#ffcf33"/><path d="M0 82 L100 54 V66 L0 94Z" fill="#ff6b35"/>'},
    {t:"Don't You Worry Child",a:"Swedish House Mafia",g:'House',bpm:124,key:'9A',svg:'<rect width="100" height="100" fill="#08162f"/><path d="M10 22H40V50H70V80H92" stroke="#35e0ff" stroke-width="3" fill="none"/><path d="M8 70H30V38H58V14" stroke="#ff4fa3" stroke-width="3" fill="none"/><circle cx="40" cy="22" r="4" fill="#35e0ff"/><circle cx="70" cy="50" r="4" fill="#35e0ff"/><circle cx="30" cy="70" r="4" fill="#ff4fa3"/>'},
    {t:"One Kiss",a:"Calvin Harris & Dua Lipa",g:'Dance',bpm:128,key:'6A',svg:'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e11d74"/><stop offset="1" stop-color="#6d28d9"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><circle cx="50" cy="50" r="12" fill="none" stroke="#fff" stroke-width="3"/><circle cx="50" cy="50" r="25" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="50" cy="50" r="38" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/><circle cx="50" cy="50" r="52" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>'},
    {t:"Do I Wanna Know?",a:"Arctic Monkeys",g:'Alternative',bpm:110,key:'2B',svg:'<rect width="100" height="100" fill="#e9e2d0"/><circle cx="50" cy="50" r="30" fill="none" stroke="#222" stroke-width="2"/><ellipse cx="50" cy="50" rx="44" ry="14" fill="none" stroke="#222" stroke-width="2" transform="rotate(-25 50 50)"/><circle cx="50" cy="50" r="13" fill="#222"/><circle cx="80" cy="33" r="5" fill="#d94f2b"/>'},
    {t:"Despacito",a:"Luis Fonsi & Daddy Yankee",g:'Latin',bpm:96,key:'4A',svg:'<rect width="100" height="100" fill="#1c0f2e"/><circle cx="50" cy="50" r="28" fill="#f4b400"/><circle cx="61" cy="43" r="26" fill="#1c0f2e"/><circle cx="22" cy="24" r="2.5" fill="#f4b400"/><circle cx="80" cy="76" r="3" fill="#f4b400"/><circle cx="26" cy="80" r="2" fill="#f4b400"/>'}
  ];
  var GENRES = ['R&B','Hip-Hop','Pop','Afrobeats','House','Dance','Alternative','Latin'];
  (function(){
    var css = '';
    T.forEach(function(t,i){ t.i = i; css += '.a'+i+'{background-image:url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+t.svg+'</svg>') + '")}'; });
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  })();
  function tr(k){ return T[((k%8)+8)%8]; }
  function bv(i,k){ return 6 + ((i*7 + k*5) % 21); }   // illustrative vote count

  var UP='<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>', PLUS='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
      CHK='<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>', NOTE='<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>',
      SRCH='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/></svg>', PULSE='<svg viewBox="0 0 24 24"><path d="M3 12h3l2-6 4 12 3-9 2 3h4"/></svg>',
      DRAG='<svg viewBox="0 0 24 24"><path d="M5 9h14M5 15h14"/></svg>', SHARE='<svg viewBox="0 0 24 24"><path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 12v7h14v-7"/></svg>';
  var WF = (function(){ var s='', h=[30,55,40,80,50,95,45,70,35,85,60,40,75,55,90,45,65,35,80,50,60,95,40,70,55,30,75,50]; h.forEach(function(x){ s+='<i style="height:'+x+'%"></i>'; }); return s; })();
  var AV = ['#D5FF40','#b8a4f2','#ffd6a5','#8ee8d0','#ff9fb3'], AVL = ['MJ','KT','AL','DR','SO'];

  /* ----- building blocks (all text here is fictional demo content) ----- */
  function hdr(n){ return '<div class="ah"><img class="lg" src="assets/logo.png" alt=""><div class="ht"><b>Demo Party</b><span>Code: DEMO7</span></div><span class="pl">'+NOTE+n+' songs</span></div>'; }
  function tabs(a){ return '<div class="at"><span class="'+(a===0?'on':'')+'">Queue</span><span class="'+(a===1?'on':'')+'">Find a song</span></div>'; }
  function np(t){ return '<div class="np"><div class="nh"><span>NOW PLAYING</span><em>DJ tracked</em></div><div class="nb"><i class="art big a'+t.i+'"></i><div class="tt"><b>'+t.t+'</b><span class="ar">'+t.a+'</span></div></div><div class="wf">'+WF+'</div></div>'; }
  function rq(t,v){ return '<div class="rq" data-v="'+v+'"><i class="art a'+t.i+'"></i><div class="tt"><b>'+t.t+'</b><span class="ar">'+t.a+'</span></div><button class="vb" type="button" aria-label="Vote for '+t.t+' (demo)">'+UP+'<span class="vn">'+v+'</span></button></div>'; }
  function res(t,on){ return '<div class="rq"><i class="art a'+t.i+'"></i><div class="tt"><b>'+t.t+'</b><span class="ar">'+t.a+'</span></div><span class="gn">'+t.g+'</span><button class="ad'+(on?' on':'')+'" type="button" aria-label="Add '+t.t+' (demo)">'+(on?CHK:PLUS)+'</button></div>'; }
  function resApp(t,on){ return '<div class="rq"><i class="art a'+t.i+'"></i><div class="tt"><b>'+t.t+'</b><span class="ar">'+t.a+'</span>'+(on?'<span class="meta">In queue &middot; Vote instead</span>':'')+'</div><button class="ad'+(on?' on':'')+'" type="button" aria-label="'+(on?'Vote for ':'Add ')+t.t+' (demo)">'+(on?UP:PLUS)+'</button></div>'; }
  function chips(g){ var i = GENRES.indexOf(g), s=''; for (var j=0;j<4;j++){ var x = GENRES[(i+j)%8]; s += '<span class="'+(j===0?'on':'')+'">'+x+'</span>'; } return '<div class="gchips">'+s+'</div>'; }
  function guests(n){ var s=''; for (var i=0;i<Math.min(5,n);i++) s+='<i style="background:'+AV[i]+'">'+AVL[i]+'</i>'; return '<span class="avs">'+s+'</span>'; }
  function sorted(list){ return list.slice().sort(function(a,b){ return b.v-a.v; }); }
  function queueRows(k,n){ var l=[]; for (var j=1;j<=n;j++){ var t=tr(k+j); l.push({t:t,v:bv(t.i,k)}); } return sorted(l).map(function(o){ return rq(o.t,o.v); }).join(''); }

  /* ----- views ----- */
  var VIEW = {
    queue:function(k){ return hdr(5)+tabs(0)+np(tr(k))+'<div class="lab">Up next</div><div class="ul">'+queueRows(k,5)+'</div>'; },
    search:function(k){ var t=tr(k), s=''; for (var j=0;j<6;j++) s+=resApp(tr(k+j), j===1); return hdr(5)+tabs(1)+'<div class="sb">'+SRCH+'<span>Search any song or artist...</span></div>'+chips(t.g)+'<div class="lab">Based on your party\'s requests &middot; '+t.g+'</div><div class="ul">'+s+'</div>'; },
    party:function(k){ var n=12+(k%5), c=''; 'DEMO7'.split('').forEach(function(ch){ c+='<b>'+ch+'</b>'; });
      return hdr(5)+tabs(0)+'<div class="pcc"><div class="lab">You joined the party</div><div class="cd">'+c+'</div><div class="gu">'+guests(5)+'<span><span class="vn">'+n+'</span> guests here</span></div><small>Request songs and vote on what plays next</small></div>'+np(tr(k))+'<div class="lab">Up next</div><div class="ul">'+queueRows(k,3)+'</div>'; },
    req:function(k){ var t=tr(k); return rq(t,bv(t.i,k)); },
    np:function(k){ return np(tr(k)); },
    res:function(k){ return res(tr(k),false); },
    sbar:function(){ return '<div class="sb">'+SRCH+'<span>Search any song or artist...</span></div>'; },
    vbtn:function(k){ return '<div class="vbig" role="img" aria-label="Vote button (demo)">'+UP+'<span class="vn">'+(20+k*3)+'</span></div>'; },
    pcard:function(k){ var n=9+k*3, c=''; 'DEMO7'.split('').forEach(function(ch){ c+='<b>'+ch+'</b>'; });
      return '<div class="pcc"><div class="lab">Party code &middot; demo</div><div class="cd">'+c+'</div><div class="gu">'+guests(5)+'<span><span class="vn">'+n+'</span> guests joined</span></div></div>'; },
    djnow:function(k){ var t=tr(k); return '<div class="dj"><div class="k">NOW PLAYING &middot; DJ TRACKED</div><div class="r"><i class="art big a'+t.i+'"></i><div class="tt"><b style="font-size:1.25em">'+t.t+'</b><span class="ar">'+t.a+'</span><div class="chipbpm"><span>'+t.bpm+' BPM</span><span>'+t.key+'</span></div></div></div><span class="mkb">Mark Played &amp; Next</span></div>'; },
    djrow:function(k){ var t=tr(k), v=bv(t.i,k); return '<div class="djr" data-v="'+v+'"><i class="art a'+t.i+'"></i><div class="tt"><b>'+t.t+'</b><span class="ar">'+t.a+'</span><span class="st"><span class="vn">'+v+'</span> votes &middot; '+t.bpm+' BPM &middot; '+t.key+'</span></div><span class="setc">Set current</span></div>'; },
    trend:function(k){ return '<div class="trd">'+PULSE+'Trending: '+tr(k).g+'<u>View insights &rsaquo;</u></div>'; },
    genbars:function(k){ var l=[], base=[34,26,18,12,10]; for (var j=0;j<5;j++) l.push(tr(k+j+1).g); var s=''; l.forEach(function(g,j){ s+='<div class="g"><span>'+g+'</span><span class="t"><i data-w="'+base[j]*2+'"></i></span><em>'+base[j]+'%</em></div>'; }); return s; },
    dash:function(k){ var now=tr(k), l=[]; for (var j=1;j<=5;j++){ var t=tr(k+j); l.push({t:t,v:bv(t.i,k+j)}); } l=sorted(l); var tot=0, rows='';
      l.forEach(function(o,j){ tot+=o.v; rows+='<div class="djr" data-v="'+o.v+'"><i class="art a'+o.t.i+'"></i><div class="tt"><b>'+o.t.t+'</b><span class="ar">'+o.t.a+'</span><span class="st"><span class="vn">'+o.v+'</span> votes &middot; '+o.t.bpm+' BPM &middot; '+o.t.key+'</span>'+(j===0?'<span class="rec">Recommended next</span>':'')+'</div><span class="setc">Set current</span>'+DRAG+'</div>'; });
      return '<div class="dh"><img class="lg" src="assets/logo.png" alt=""><div><b>Demo Party<em>DJ</em></b><small>Code: DEMO7</small></div><span class="pl">'+NOTE+'5 songs</span></div>'+
        '<div class="dtabs"><span class="on">Dashboard</span><span>Find a song</span><span>Controls</span></div>'+
        '<div class="stats"><div><b>24</b><span>Guests</span></div><div><b>5</b><span>Requests</span></div><div><b>'+tot+'</b><span>Votes</span></div></div>'+
        '<div class="dcols"><div><div class="dcard"><div class="k">NOW PLAYING &middot; DJ TRACKED</div><div class="rw"><i class="art a'+now.i+'"></i><div><h4>'+now.t+'</h4><span class="ar">'+now.a+'</span><div class="chipbpm"><span>'+now.bpm+' BPM</span><span>'+now.key+'</span></div></div></div><span class="mkb mk">Mark Played &amp; Next</span><div class="note">Tracked in Quevo &mdash; not connected to DJ playback.</div></div><div class="dtr">'+PULSE+'Trending: '+now.g+'<u>View insights &rsaquo;</u></div></div>'+
        '<div><div class="rh"><b>Requests (5)</b><span class="ab">+ Add song</span></div><div class="ul">'+rows+'</div></div></div>'; }
  };

  /* ----- FLIP re-sort so a song visibly moves up when votes change ----- */
  function resort(ul, sel){
    var kids = $$(sel, ul), tops = kids.map(function(k){ return k.offsetTop; });
    kids.slice().sort(function(a,b){ return ((+b.dataset.v) - (+a.dataset.v)) || ((+b.dataset.t || 0) - (+a.dataset.t || 0)); }).forEach(function(k){ ul.appendChild(k); });
    kids.forEach(function(k,i){ var d = tops[i] - k.offsetTop; if (d) { k.style.transition='none'; k.style.transform='translateY('+d+'px)'; void k.offsetHeight; k.style.transition='transform .7s cubic-bezier(.2,.7,.2,1)'; k.style.transform=''; } });
  }
  var vseq = 0;
  function bump(row, n){ var vn = $('.vn', row); var v = (+row.dataset.v) + n; row.dataset.v = v; row.dataset.t = ++vseq; vn.textContent = v; var b = $('.vb', row); if (b) { b.classList.add('on'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }

/* ----- live components ----- */
  var lives = [];
  function Live(el, n){
    this.el = el; this.type = el.dataset.live; this.k = +el.dataset.k || 0; this.n = n; this.c = 0; this.vis = false;
    this.w = document.createElement('div'); this.w.className = 'lw'; el.appendChild(this.w);
    this.render();
  }
  Live.prototype.render = function(){
    this.w.innerHTML = VIEW[this.type](this.k);
    if (this.type === 'genbars') { var w = this.w; requestAnimationFrame(function(){ requestAnimationFrame(function(){ $$('i[data-w]', w).forEach(function(i){ i.style.width = i.dataset.w + '%'; }); }); }); }
  };
  Live.prototype.next = function(){
    var s = this, press = $('.mk', this.w), isApp = this.el.classList.contains('app');
    if (press) press.classList.add('press');
    var go = function(){
      s.k = (s.k + 1) % 8;
      if (isApp) {
        var old = s.w, nw = document.createElement('div'); nw.className = 'lw in'; nw.innerHTML = VIEW[s.type](s.k);
        s.el.appendChild(nw); s.w = nw; void nw.offsetHeight; nw.classList.remove('in'); old.style.opacity = 0;
        setTimeout(function(){ if (old.parentNode) old.parentNode.removeChild(old); }, 700);
      } else { s.render(); s.w.classList.remove('out'); }
    };
    if (isApp) { setTimeout(go, press ? 380 : 0); }
    else { setTimeout(function(){ s.w.classList.add('out'); }, press ? 380 : 0); setTimeout(go, press ? 780 : 400); }
  };
  Live.prototype.vote = function(){
    this.c++;
    var ul = $('.ul', this.w), rows = ul ? $$('.rq[data-v], .djr[data-v]', ul) : [];
    if (rows.length > 2) { var r = 1 + (this.c * 2 + this.n) % (rows.length - 1); bump(rows[r], 1 + (this.c % 2)); setTimeout(function(){ resort(ul, '.rq[data-v], .djr[data-v]'); }, 900); return; }
    var one = $('.rq[data-v], .djr[data-v]', this.w);
    if (one) { bump(one, 1); return; }
    var vn = $('.vn', this.w); if (vn) { vn.textContent = (+vn.textContent) + 1; var b = $('.vbig', this.w); if (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }
  };
  var holdUntil = 0;
  ['pointerdown','touchstart','wheel','keydown'].forEach(function(ev){ document.addEventListener(ev, function(e){ var t = e.target; if (t && t.closest && t.closest('.screen, .phone, .how-phone, .fl, .cw, .lscr, #pdemo')) holdUntil = Date.now() + 9000; }, {passive:true}); });
  document.addEventListener('mouseover', function(e){ var t = e.target; if (t && t.closest && t.closest('.screen, .how-phone, .lscr')) holdUntil = Date.now() + 5000; }, {passive:true});
  var STATIC = {genbars:1, sbar:1, trend:0, vbtn:1};
  Live.prototype.tick = function(){
    if (!this.vis || document.hidden) return;
    if (STATIC[this.type]) return;
    this.t = (this.t || 0) + 1;
    if (Date.now() < holdUntil) return;
    if (this.t % 4 === 0) this.next(); else this.vote();
  };
  $$('[data-live]').forEach(function(el, n){ lives.push(new Live(el, n)); });
  if (!reduce) {
    var vio = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(e){ e.target._live.vis = e.isIntersecting; }); }, {rootMargin:'80px'}) : null;
    lives.forEach(function(L, n){ L.el._live = L; if (vio) vio.observe(L.el); else L.vis = true; setTimeout(function(){ setInterval(function(){ L.tick(); }, 6200 + (n % 5) * 340); }, 3200 + (n % 7) * 500); });
  }
  /* interactive: tap any demo vote or add button */
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.vb, .ad') : null; if (!b || !b.closest('[data-live], #reqPane, #votePane, #screen, .fl')) return;
    var on = b.classList.toggle('on'), vn = $('.vn', b);
    if (b.classList.contains('vb') && vn) {
      var row = b.closest('[data-v]'), v = +vn.textContent + (on ? 1 : -1); vn.textContent = v;
      if (row) { row.dataset.v = v; row.dataset.t = ++vseq; var ul = row.parentNode, sel = '.rq[data-v], .djr[data-v]';
        if (ul && $$(sel, ul).length > 1) { clearTimeout(ul._rs); ul._rs = setTimeout(function(){ resort(ul, sel); }, 450); } }
    }
    if (b.classList.contains('ad')) b.innerHTML = on ? CHK : PLUS;
  });

  /* DJ dashboard: Set current / Mark Played & Next really change the queue */
  function trackOf(row){ var a = $('.art', row), m = a && /\ba(\d)\b/.exec(a.className); return m ? T[+m[1]] : null; }
  function dashSetCurrent(dash, row){
    var t = trackOf(row), card = $('.dcard', dash), ul = row.parentNode; if (!t || !card) return;
    card.style.opacity = .15;
    setTimeout(function(){
      $('.rw .art', card).className = 'art a' + t.i; $('h4', card).textContent = t.t; $('.ar', card).textContent = t.a;
      var cb = $$('.chipbpm span', card); if (cb[0]) cb[0].textContent = t.bpm + ' BPM'; if (cb[1]) cb[1].textContent = t.key;
      var tr2 = $('.dtr', dash); if (tr2 && tr2.firstChild) { var tn = tr2.lastChild; }
      card.style.opacity = 1;
    }, 260);
    var used = {}; $$('.djr', ul).forEach(function(r){ var x = trackOf(r); if (x) used[x.i] = 1; }); used[t.i] = 1;
    var nx = null; for (var j = 1; j <= 8; j++){ var c = T[(t.i + j) % 8]; if (!used[c.i]) { nx = c; break; } }
    row.style.transition = 'opacity .3s, transform .3s'; row.style.opacity = 0; row.style.transform = 'translateX(14px)';
    setTimeout(function(){
      if (row.parentNode) row.parentNode.removeChild(row);
      if (nx) { var v = bv(nx.i, nx.i + 3), h = document.createElement('div'); h.innerHTML = '<div class="djr" data-v="' + v + '"><i class="art a' + nx.i + '"></i><div class="tt"><b>' + nx.t + '</b><span class="ar">' + nx.a + '</span><span class="st"><span class="vn">' + v + '</span> votes &middot; ' + nx.bpm + ' BPM &middot; ' + nx.key + '</span></div><span class="setc">Set current</span></div>'; var nr = h.firstChild; nr.style.opacity = 0; ul.appendChild(nr); void nr.offsetHeight; nr.style.transition = 'opacity .4s'; nr.style.opacity = 1; }
      resort(ul, '.djr[data-v]');
      $$('.rec', ul).forEach(function(r){ r.parentNode.removeChild(r); });
      var top = $('.djr', ul); if (top) $('.tt', top).insertAdjacentHTML('beforeend', '<span class="rec">Recommended next</span>');
      var tot = 0; $$('.djr', ul).forEach(function(r){ tot += +r.dataset.v; }); var sb = $$('.stats b', dash); if (sb[2]) sb[2].textContent = tot;
    }, 320);
  }
  document.addEventListener('click', function(e){
    var el = e.target.closest ? e.target.closest('.setc, .mkb, .mk') : null; if (!el) return; var dash = el.closest('.dashc'); if (!dash || !dash.closest('.zoom')) return;
    var row = el.classList.contains('setc') ? el.closest('.djr') : $('.ul .djr', dash); if (row) dashSetCurrent(dash, row);
  });

  /* crowd voting card: the big button and the song row are one linked control */
  (function(){
    var vr = $('.vrow'); if (!vr) return; var reqEl = vr.children[0], bigEl = vr.children[1];
    function sync(){ var row = $('.rq[data-v]', reqEl), big = $('.vbig', bigEl), vn = big && $('.vn', big); if (!row || !vn) return; var on = !!$('.vb.on', row); vn.textContent = row.dataset.v; big.classList.toggle('on', on); }
    sync();
    if ('MutationObserver' in window) new MutationObserver(sync).observe(reqEl, {subtree:true, childList:true, attributes:true, characterData:true});
    function press(){ var row = $('.rq[data-v]', reqEl), vb = row && $('.vb', row); if (!vb) return; vb.click(); var big = $('.vbig', bigEl); if (big) { big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop'); } sync(); }
    var big0 = $('.vbig', bigEl); if (big0) { big0.setAttribute('role', 'button'); big0.setAttribute('tabindex', '0'); big0.setAttribute('aria-label', 'Vote (demo)'); }
    bigEl.addEventListener('click', press);
    bigEl.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); } });
  })();

  /* no first-paint transitions on phone screens */
  $$('.screen').forEach(function(s){ s.classList.add('init'); requestAnimationFrame(function(){ requestAnimationFrame(function(){ setTimeout(function(){ s.classList.remove('init'); }, 60); }); }); });

  /* ================= menu ================= */
  var mb = $('#menuBtn'), mn = $('#mnav'), mp = $('#menuPath');
  function setMenu(o){ mn.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); mp.setAttribute('d', o ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'); }
  mb.addEventListener('click', function(){ setMenu(!mn.classList.contains('open')); });
  mn.addEventListener('click', function(e){ if (e.target.tagName === 'A') setMenu(false); });

  /* ================= hero: one coordinated state (phone screen + floating cards + selector) ================= */
  var stage = $('#stage'), scene = $('#scene'), phone = $('#phone');
  var hpanes = $$('#screen .pane'), chipEls = $$('.chip'), slots = {f1:$('#hc1'), f2:$('#hc2'), f3:$('#hc3'), f4:$('#hc4')};
  var cur = -1, heroK = 0, hTimers = [], pausedUntil = 0, lastBucket = -1, auto = null;
  var mx = 0, my = 0, tmx = 0, tmy = 0, rx = 0, ry = 0, tRy = -12, p = 0, dr = 0, dragging = false;
  function hLater(fn, ms){ hTimers.push(setTimeout(fn, ms)); }
  function hClear(){ hTimers.forEach(clearTimeout); hTimers = []; }
  function topQueue(k){ var best = null; for (var j = 1; j <= 5; j++){ var t = tr(k + j), v = bv(t.i, k); if (!best || v > best.v) best = {t:t, v:v}; } return best; }
  function setSlot(name, html, show){ var el = slots[name], box = el.closest('.fl'); if (!show) { box.classList.add('off'); return; } el.innerHTML = html; void box.offsetWidth; box.classList.remove('off'); }
  function pulse(){ var pl = $('#scene .plus'); if (pl) { pl.classList.remove('go'); void pl.offsetWidth; pl.classList.add('go'); } }
  function activate(i){
    if (i === cur) return;
    hClear(); cur = i; heroK = (heroK + 1) % 8; var k = heroK, type = ['queue','search','party'][i];
    var pane = hpanes[i]; pane.innerHTML = '<div class="lw">' + VIEW[type](k) + '</div>';
    hpanes.forEach(function(m, n){ m.classList.toggle('on', n === i); });
    chipEls.forEach(function(c){ c.classList.toggle('on', +c.dataset.chip === i); c.setAttribute('aria-pressed', +c.dataset.chip === i); });
    ['f1','f2','f3','f4'].forEach(function(n){ slots[n].closest('.fl').classList.add('off'); });
    hLater(function(){
      if (i === 0) { var top = topQueue(k); setSlot('f1', rq(top.t, top.v), true); setSlot('f2', np(tr(k)), true); setSlot('f4', '<div class="vbig">' + UP + '<span class="vn">' + top.v + '</span></div>', true); }
      if (i === 1) { setSlot('f1', res(tr(k), false), true); }
    }, 420);
    if (reduce) return;
    if (i === 0) hLater(function(){ var ul = $('.ul', pane), rows = ul ? $$('.rq[data-v]', ul) : []; if (rows[2]) { bump(rows[2], 2); pulse(); hLater(function(){ resort(ul, '.rq[data-v]'); }, 900); } }, 2200);
    if (i === 1) hLater(function(){
      var r0 = $$('.ul .rq', pane)[0]; if (r0) { var b = $('.ad', r0); b.classList.add('on'); b.innerHTML = UP; $('.tt', r0).insertAdjacentHTML('beforeend', '<span class="meta">Request sent &middot; vote instead</span>'); }
      var c = $('#hc1 .ad'); if (c) { c.classList.add('on'); c.innerHTML = CHK; }
      hLater(function(){ setSlot('f2', rq(tr(k), 1), true); }, 600);
    }, 2400);
  }
  function selectScreen(i){ pausedUntil = Date.now() + 9000; activate(i); }
  chipEls.forEach(function(c){ c.addEventListener('click', function(){ selectScreen(+c.dataset.chip); }); });

  function onScroll(){
    var r = stage.getBoundingClientRect(), span = stage.offsetHeight - window.innerHeight;
    if (mobile.matches) { tRy = -8; return; }
    p = Math.min(1, Math.max(0, -r.top / span));
    var b = Math.min(2, Math.floor(p * 3)); if (b !== lastBucket) { lastBucket = b; activate(b); }
    tRy = reduce ? -10 : -12 + Math.sin(p * Math.PI * 3) * 9;
  }
  function tilt(el, rxv, ryv){ el.style.transform = 'rotateX('+rxv.toFixed(2)+'deg) rotateY('+ryv.toFixed(2)+'deg)'; el.style.setProperty('--ry', ryv.toFixed(2)+'deg'); }
  var gP = $('#gPhone'), hP = $('#hPhone'), tab = $('#tablet');
  function inView(el){ var r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; }
  function frame(){
    var m = mobile.matches;
    if (m) { tmx = 0; tmy = 0; }
    mx += (tmx - mx) * .07; my += (tmy - my) * .07;
    if (!dragging) dr += (0 - dr) * .09;
    rx += ((-my * 5 + 3) - rx) * .08; ry += ((tRy + mx * 8) - ry) * .07;
    phone.dataset.dr = dr.toFixed(1);
    if (inView(scene)) { tilt(phone, rx, ry + dr); if (!m) { scene.style.setProperty('--mx', mx.toFixed(3)); scene.style.setProperty('--my', my.toFixed(3)); scene.style.setProperty('--p', p.toFixed(3)); } }
    if (gP && inView(gP)) tilt(gP, m ? 2 : rx*.5+3, m ? 6 : 10+mx*8);
    if (hP && inView(hP)) tilt(hP, m ? 2 : rx*.4+3, m ? -8 : -12+mx*6);
    if (tab) { if (m) tab.style.transform = ''; else if (inView(tab)) tab.style.transform = 'rotateY('+(10+mx*5).toFixed(2)+'deg) rotateX(4deg)'; }
    requestAnimationFrame(frame);
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  /* drag to rotate (horizontal only; vertical scrolling stays native) */
  var sx = 0, sdr = 0, started = false;
  if (!reduce) {
    window.addEventListener('pointermove', function(e){ if (e.pointerType === 'touch' || dragging) return; tmx = (e.clientX / window.innerWidth - .5) * 2; tmy = (e.clientY / window.innerHeight - .5) * 2; }, {passive:true});
    scene.addEventListener('pointerdown', function(e){
      if (e.button > 0) return; var r = phone.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      sx = e.clientX; sdr = dr; started = false; dragging = true;
    });
    window.addEventListener('pointermove', function(e){
      if (!dragging) return; var dx = e.clientX - sx;
      if (!started && Math.abs(dx) > 7) { started = true; phone.classList.add('grab'); }
      if (started) { dr = Math.max(-36, Math.min(36, sdr + dx * .4)); pausedUntil = Date.now() + 9000; }
    });
    var endDrag = function(){ dragging = false; started = false; phone.classList.remove('grab'); };
    window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);
    requestAnimationFrame(frame);
  } else { tilt(phone, 2, -8); if (gP) tilt(gP, 3, 10); if (hP) tilt(hP, 3, -12); }
  function setupMode(){
    clearInterval(auto);
    if (mobile.matches && !reduce) auto = setInterval(function(){ if (inView(scene) && !document.hidden && Date.now() > pausedUntil && Date.now() > holdUntil) { activate((cur + 1) % 3); } }, 9500);
    onScroll(); if (cur < 0) activate(0);
  }
  window.addEventListener('resize', setupMode); setupMode();

  /* ================= how it works: one phone, four synchronized screens ================= */
  var steps = $$('.stp'), hImgs = $$('#howScreen .pane'), hCur = 0, hTimer = null, infoEl = $('#stepInfo'), seq = [], round = 0;
  var infos = ['Name your party and get a party code to share.','Guests join from their phones with the code or by scanning the party QR code.','Search any song and add it to the queue.','Vote on requests. The most-wanted songs rise in the queue.'];
  function later(fn, ms){ seq.push(setTimeout(fn, ms)); }
  function clearSeq(){ seq.forEach(clearTimeout); seq = []; }
  var reqPane = $('#reqPane'), votePane = $('#votePane');
  function playRequest(){
    clearSeq(); round++;
    var t = tr(round * 3 + 1), o1 = tr(round * 3 + 4), o2 = tr(round * 3 + 6), q = t.t.toLowerCase().slice(0, 8);
    reqPane.innerHTML = '<div class="lw">'+hdr(5)+tabs(1)+'<div class="sb">'+SRCH+'<span class="typed"></span><span class="caret"></span></div>'+chips(t.g)+'<div class="lab">Results</div><div class="ul rs">'+[t,o1,o2].map(function(x){ return resApp(x,false); }).join('')+'</div></div>';
    var typed = $('.typed', reqPane), rs = $$('.rs .rq', reqPane); rs.forEach(function(r){ r.style.opacity = 0; r.style.transform = 'translateY(10px)'; r.style.transition = 'opacity .5s, transform .5s'; });
    if (reduce) { typed.textContent = q; rs.forEach(function(r){ r.style.opacity = 1; r.style.transform = 'none'; }); return; }
    for (var i = 1; i <= q.length; i++) (function(i){ later(function(){ typed.textContent = q.slice(0, i); }, 500 + i * 110); })(i);
    var tEnd = 500 + q.length * 110 + 250;
    rs.forEach(function(r, j){ later(function(){ r.style.opacity = 1; r.style.transform = 'none'; }, tEnd + j * 160); });
    later(function(){ var b = $('.ad', rs[0]); b.classList.add('on'); b.innerHTML = UP; var s = $('.tt', rs[0]); s.insertAdjacentHTML('beforeend', '<span class="meta">Request sent &middot; vote instead</span>'); }, tEnd + 1500);
  }
  function playVote(){
    clearSeq(); round++;
    var base = round * 3, l = [{t:tr(base+1),v:15},{t:tr(base+2),v:12},{t:tr(base+3),v:10},{t:tr(base+5),v:7}];
    votePane.innerHTML = '<div class="lw">'+hdr(5)+tabs(0)+np(tr(base))+'<div class="lab">Up next</div><div class="ul vl">'+l.map(function(o){ return rq(o.t,o.v); }).join('')+'</div></div>';
    var ul = $('.vl', votePane), rows = $$('.rq', ul), target = rows[2];
    if (reduce) return;
    [1300, 2000, 2700, 3400].forEach(function(ms, j){ later(function(){ bump(target, 1); if (j === 3) later(function(){ resort(ul, '.rq'); }, 400); }, ms); });
  }
  function setStep(i, user){
    hCur = i; clearSeq();
    steps.forEach(function(s,k){ var on = k===i; s.classList.toggle('on', on); s.setAttribute('aria-selected', on);
      var bar = $('.bar i', s); if (bar){ bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; } });
    hImgs.forEach(function(m,k){ m.classList.toggle('on', k===i); if (k===i && m.loading) m.loading = 'eager'; });
    if (infoEl) infoEl.textContent = infos[i];
    if (i === 2) playRequest(); else if (i === 3) playVote();
    if (user) restartTimer();
  }
  function restartTimer(){ clearInterval(hTimer); if (!reduce) hTimer = setInterval(function(){ if (Date.now() > holdUntil) setStep((hCur+1)%4, false); }, 11000); }
  steps.forEach(function(s,k){ s.addEventListener('click', function(){ setStep(k, true); }); });
  var howEl = $('#how');
  if ('IntersectionObserver' in window) new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { restartTimer(); if (hCur > 1) setStep(hCur, false); } else { clearInterval(hTimer); clearSeq(); } }); }, {threshold:.25}).observe(howEl);
  var hp = $('#howPhone'), hmx = 0;
  if (!reduce && !mobile.matches) window.addEventListener('pointermove', function(e){ if (e.pointerType==='touch' || !inView(hp)) return; hmx = (e.clientX / window.innerWidth - .5) * 2; hp.style.transform = 'rotateY('+(-14+hmx*8).toFixed(1)+'deg) rotateX(4deg)'; hp.style.setProperty('--ry', (-14+hmx*8)+'deg'); }, {passive:true});
  playRequest(); playVote(); clearSeq();

  /* ================= hosts: create and share a party (demo) ================= */
  var pd = $('#pdemo'), pdName = $('#pdName'), pdGo = $('#pdGo'), pdN = $('#pdN'), pdAv = $('#pdAv'), pdTimers = [];
  function pdLater(fn, ms){ pdTimers.push(setTimeout(fn, ms)); }
  function pdReset(){ pdTimers.forEach(clearTimeout); pdTimers = []; pd.classList.remove('made'); pdName.innerHTML = '<span class="caret"></span>'; pdGo.classList.remove('press'); pdN.textContent = '0'; pdAv.innerHTML = ''; }
  function pdFinal(){ pd.classList.add('made'); pdName.textContent = 'Rooftop Sessions'; pdN.textContent = '14'; pdAv.innerHTML = guests(5); $$('i', pdAv).forEach(function(i){ i.classList.add('in-v'); }); }
  function pdPlay(){
    pdReset(); var name = 'Rooftop Sessions';
    for (var i = 1; i <= name.length; i++) (function(i){ pdLater(function(){ pdName.innerHTML = name.slice(0, i) + '<span class="caret"></span>'; }, 400 + i * 75); })(i);
    var t = 400 + name.length * 75 + 500;
    pdLater(function(){ pdGo.classList.add('press'); }, t);
    pdLater(function(){ pdGo.classList.remove('press'); pdName.textContent = name; pd.classList.add('made'); }, t + 350);
    for (var g = 1; g <= 14; g++) (function(g){ pdLater(function(){ pdN.textContent = g; if (g <= 5) { pdAv.innerHTML = guests(g); $$('i', pdAv).forEach(function(i){ i.classList.add('in-v'); }); } }, t + 1100 + g * 280); })(g);
    pdLater(pdPlay, t + 1100 + 14 * 280 + 3500);
  }
  if (reduce || !('IntersectionObserver' in window)) pdFinal();
  else { pdReset(); new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) pdPlay(); else pdReset(); }); }, {threshold:.5}).observe(pd); }

  /* ================= reveal + stagger (transform only, no layout shift) ================= */
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in-v'); io.unobserve(en.target); } }); }, {threshold:.1});
    $$('.rv, .ben li, .tags span, details').forEach(function(el,k){ if (!el.classList.contains('rv')) { el.classList.add('rv'); el.style.setProperty('--i', k%5); } io.observe(el); });
  }

  /* ================= download: one config controls everything ================= */
  (function(){
    var C = QUEVO_CONFIG; if (!C.released || !C.appStoreUrl) return;
    $('#dlSoon').hidden = true; $('#dlLiveWrap').hidden = false; $('#dlLive').href = C.appStoreUrl;
    if (!C.siteUrl) return;
    var url = C.siteUrl.replace(/\/$/, '') + C.downloadPath;
    var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
    s.onload = function(){
      try {
        var q = qrcode(0, 'M'); q.addData(url); q.make(); var n = q.getModuleCount(), d = '';
        for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) d += 'M'+(c+2)+' '+(r+2)+'h1v1h-1z';
        $('#dlQrSvg').innerHTML = '<svg viewBox="0 0 '+(n+4)+' '+(n+4)+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#0D0D0F"/></svg>';
        $('#dlQr').hidden = false;
      } catch(e) {}
    };
    document.head.appendChild(s);
  })();

  /* ================= DJ dashboard: tap to enlarge ================= */
  var zoom = $('#zoom'), zBody = $('#zoomBody'), zLast = null;
  function openZ(){ zLast = document.activeElement; zBody.innerHTML = '<div class="lscr"><div class="dashc"><div class="lw">' + VIEW.dash(5) + '</div></div></div>'; zoom.hidden = false; document.body.style.overflow = 'hidden'; $('#zClose').focus(); }
  function closeZ(){ zoom.hidden = true; zBody.innerHTML = ''; document.body.style.overflow = ''; if (zLast) zLast.focus(); }
  var lap = $('#lapBtn'); lap.addEventListener('click', openZ); lap.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZ(); } });
  $('#zClose').addEventListener('click', closeZ);
  zoom.addEventListener('click', function(e){ if (e.target === zoom) closeZ(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !zoom.hidden) closeZ(); });

  /* ================= modal ================= */
  var modal = $('#modal'), lastFocus = null;
  function openM(){ lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(function(){ $('#f-name').focus(); }, 30); }
  function closeM(){ modal.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  $$('[data-open-form]').forEach(function(b){ b.addEventListener('click', openM); });
  $('#mClose').addEventListener('click', closeM);
  modal.addEventListener('click', function(e){ if (e.target === modal) closeM(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { setMenu(false); if (!modal.hidden) closeM(); } });
  if (location.hash === '#partner') openM();

  var form = $('#djForm'), out = $('#djOut'), copyWrap = $('#djCopy');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var v = function(id){ return document.getElementById(id).value.trim(); };
    if (!v('f-name') || !/.+@.+\..+/.test(v('f-email'))) { out.textContent = 'Please add your name and a valid email address.'; out.classList.add('on'); copyWrap.hidden = true; return; }
    out.textContent = 'Founding DJ interest\nName: ' + v('f-name') + '\nDJ or stage name: ' + (v('f-stage')||'-') + '\nEmail: ' + v('f-email') +
      '\nInstagram or website: ' + (v('f-link')||'-') + '\nLocation: ' + (v('f-loc')||'-') + '\nEvent types: ' + (v('f-events')||'-') +
      '\nInterest: ' + v('f-int') + '\nNotes: ' + (v('f-msg')||'-');
    out.classList.add('on'); copyWrap.hidden = false;
  });
  function copyText(btn, text, label, node){
    function done(m){ btn.textContent = m; setTimeout(function(){ btn.textContent = label; }, 2000); }
    function sel(){ var r = document.createRange(); r.selectNodeContents(node); var s = getSelection(); s.removeAllRanges(); s.addRange(r); done('Selected'); }
    try { navigator.clipboard.writeText(text).then(function(){ done('Copied'); }, sel); } catch(e){ sel(); }
  }
  $('#copyBtn').addEventListener('click', function(){ copyText(this, out.textContent, 'Copy message', out); });
  $('#mailCopy').addEventListener('click', function(){ var t = $('#mailTxt'); copyText(this, t.textContent, 'Copy email', t); });
})();
