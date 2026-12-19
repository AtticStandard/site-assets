/* TERMINAL PAGE: the published date, the live vendor, model, SKU, country and index counts, the contents highlight
   and the chips on phones. The rest of the page is static. */
(function(){
  'use strict';
  var MONTH = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var API = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1/rpc/get_coverage_page', KEY = 'sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';
  function $(id){ return document.getElementById(id); }
  var SRC = (document.currentScript && document.currentScript.src) || '';
  /* The overview figure showed the ATOM-era dashboard; it now shows the rebuilt Terminal (Models view,
     December 14, 2026 publication, with an example price entered, retaken December 19, 2026). Folds into the page image when the
     Terminal page is next edited (November 27, 2026). */
  function shot(){
    var im = document.querySelector('img[src*="terminal-dashboard"]'); if(!im || !SRC) return;
    im.removeAttribute('srcset'); im.removeAttribute('sizes');
    im.src = SRC.replace(/\/site\/[^\/]*$/, '/site/img/terminal/terminal-models.jpg');
    im.width = 2400; im.height = 1350; im.style.height = 'auto';
    im.alt = 'The Attic Standard Terminal, Models view: pinned models, the model finder with your price, and the market median for each leg';
  }
  function pub(){
    var b = $('trmPub'), d = window.AS && window.AS.activeDate; if(!b || !d || !d.then) return;
    d.then(function(v){ var p = String(v).slice(0, 10).split('-'); b.textContent = MONTH[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }).catch(function(){});
  }
  function counts(){
    if(!window.fetch || !$('trmV')) return;
    fetch(API, { method:'POST', headers:{ apikey:KEY, 'Content-Type':'application/json' }, body:'{}' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(p){
      var s = p && p.summary; if(!s) return;
      [['trmV', s.Vendors], ['trmM', s.Models], ['trmS', s.SKUs], ['trmC', s.Countries], ['trmI', s.Indexes]].forEach(function(x){ var e = $(x[0]); if(e && x[1] != null && !isNaN(+x[1])) e.textContent = (+x[1]).toLocaleString('en-US'); });
    }).catch(function(){});
  }
  /* One model across every vendor selling it, input per 1,000 tokens, one price per vendor, from the
     published week (get_terminal_strip). The static strip in the markup's text is the fallback. */
  var STRIP = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1/rpc/get_terminal_strip';
  function money(v){ var s = (+v).toFixed(6).replace(/0+$/, '').replace(/\.$/, ''); return '$' + s; }
  function nice(mx){ var e = Math.pow(10, Math.floor(Math.log(mx) / Math.LN10)), st = [1, 2, 2.5, 5, 10].map(function(m){ return m * e / 2; }).filter(function(x){ return mx / x <= 4; })[0] || e; return { step:st, max:Math.ceil(mx / st) * st }; }
  function draw(d){
    var box = $('trmStrip'); if(!box || !d || !d.points || !d.points.length) return;
    var pts = d.points.map(function(x){ return { p:+x.p, dev:!!x.dev }; }), lo = pts[0].p, hi = pts[pts.length - 1].p;
    var ax = nice(hi * 1.04), pc = function(p){ return (100 * p / ax.max).toFixed(2) + '%'; }, h = '<i class="tml-ax"></i>';
    for(var t = 0, i = 0; t <= ax.max + 1e-12; t = ++i * ax.step){ var tr = i === 0 ? '0' : (Math.abs(t - ax.max) < 1e-12 ? '-100%' : '-50%');
      h += '<i class="tml-tk" style="left:' + pc(t) + '"></i><span class="tml-tl" style="left:' + pc(t) + ';transform:translateX(' + tr + ')">' + (t ? money(t) : '$0') + '</span>'; }
    var groups = {}; pts.forEach(function(x){ (groups[x.p] = groups[x.p] || []).push(x); });
    var mode = null; Object.keys(groups).forEach(function(k){ if(!mode || groups[k].length > groups[mode].length) mode = k; });
    Object.keys(groups).forEach(function(k){ var g = groups[k].sort(function(a, b){ return a.dev - b.dev; }), n = g.length, cols = n > 4 ? 4 : 1;
      g.forEach(function(x, j){ var c = j % cols, r = Math.floor(j / cols), off = (c - (cols - 1) / 2) * 11;
        h += '<b class="tml-dt' + (x.dev ? ' tml-dv' : '') + '" style="left:calc(' + pc(+k) + ' + ' + off + 'px);bottom:' + (34 + r * 11) + 'px"></b>'; }); });
    if(hi > lo) h += '<span class="tml-vl" style="left:' + pc(lo) + '">' + money(lo) + '</span><span class="tml-vl" style="left:' + pc(hi) + '">' + money(hi) + '</span>';
    var mg = groups[mode], devIn = mg.some(function(x){ return x.dev; });
    if(mg.length > 1) h += '<span class="tml-cl2" style="left:' + pc(+mode) + '">' + mg.length + ' vendors at ' + money(+mode) + (devIn ? ', its developer among them' : '') + '</span>';
    box.innerHTML = h;
    var n = pts.length, ratio = (hi / lo).toFixed(1).replace(/\.0$/, ''), sp = box.closest('.tml-sp');
    box.setAttribute('aria-label', d.model + ' input prices across ' + n + ' vendors, from ' + money(lo) + ' to ' + money(hi) + ' per 1,000 tokens');
    if(sp){
      var hd = sp.querySelector('.tml-sp-h b'), nt = sp.querySelector('.tml-nt'), src = sp.querySelector('.tml-src');
      if(hd) hd.textContent = d.model + ', input per 1,000 tokens';
      if(nt) nt.textContent = n + ' vendors sell the same model, and the highest charges ' + ratio + ' times the lowest. The Terminal names each one, with its plan and its price history.';
      if(src && d.week){ var w = String(d.week).slice(0, 10).split('-'); src.textContent = 'Source: Attic Standard, ' + d.model + ' input prices, ' + MONTH[+w[1] - 1] + ' ' + (+w[2]) + ', ' + w[0] + '. Figures update with each index publication.'; }
    }
  }
  var FALLBACK = { model:'GLM-5.3', week:'2026-11-09', points:[0.0005, 0.00075, 0.0009, 0.00117, 0.00119].concat(Array(15).fill(0.0014), [0.0014, 0.00168, 0.00175, 0.0028]).map(function(p, i){ return { p:p, dev:i === 20 }; }) };
  function strip(){
    draw(FALLBACK);
    if(!window.fetch) return;
    fetch(STRIP, { method:'POST', headers:{ apikey:KEY, 'Content-Type':'application/json' }, body:'{}' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){ if(d && d.points) draw(d); }).catch(function(){});
  }
  /* THE FOUR TABS (December 1, 2026): the page is about what the Terminal delivers, anchored on the four
     tabs the homepage shows. Each tab is its own section: the question it answers, what a subscriber gets
     in it, who uses it for what, at most one link, and the same screen the homepage shows, kept moderate.
     The overview list and the pricing intelligence figures leave the page (coverage lives on Coverage). */
  /* Ordered from the market to the contract, as on the homepage. Each section is titled with the view's name,
     its question is the subtitle, and its contents answer it (December 1, 2026); d is the homepage description. */
  /* December 4, 2026: the four sections follow the Terminal's own views, in its order (Indexes, Models, Vendors,
     Contracts), with the homepage names and the screens from the December 14, 2026 publication (retaken December 19, 2026). The wording sets
     out what each view is for in a pricing decision; the vendor screen leaves out the vendor's name. */
  var TABS = [
    { id:'tml-t1', n:'Market benchmarks', c:'Market benchmarks', q:'What is the market price of AI inference in each segment, and how far has it moved since your contract was priced?',
      d:'Independent reference prices for every segment of the inference market, the basis on which contracts are priced and settled.',
      g:['Index levels for input, cached input and output, measured against a fixed base', 'Spot prices in each segment\u2019s own pricing unit, the opening point for a contract rate', 'The structure behind each index: vendor concentration, price dispersion and repricing', 'The complete record of every index since its base period'],
      w:[['Buyer', 'Establishes the market reference before committing to a term, and measures how far prices have moved since signature.'], ['Vendor', 'Reads the competitive structure of each segment it sells into, including how often rivals reprice.'], ['Advisor', 'Grounds a client\u2019s sourcing strategy in independent market evidence.']],
      sw:['Index level', 'Market structure'], img2:'indexes-structure.jpg', alt2:'The Terminal view behind the flagship index: its composition by vendor type, price dispersion, vendor concentration, repricing incidence and index volatility',
      img:'indexes-level.jpg', bar:'Terminal \u00b7 Indexes', l:['How to read the inference market', '/primer'],
      alt:'The Terminal view of the flagship index: input and output index levels and the output index by week since December 2025' },
    { id:'tml-t2', n:'Model prices', c:'Model prices', q:'Is the rate on the table in line with what the market charges for the same model?',
      d:'The prevailing market rate for each model across every vendor that sells it, against which any negotiated price can be tested.',
      g:['The market median for each price component, with the range from the lowest to the highest vendor', 'Every vendor listing the model, ranked by price, with plan, unit and source', 'Your own rate positioned against the median and the full vendor range', 'The price record since first listing, with each sustained change dated and measured'],
      w:[['Buyer', 'Tests a quotation against the full market before signature or renewal.'], ['Vendor', 'Sees where its list price sits for every model it sells.'], ['Advisor', 'Benchmarks a client\u2019s proposed terms with figures any counterparty can verify.']],
      sw:['Market price', 'Your price'], img2:'models-history.jpg', alt2:'The Terminal price record for one model since February 2026: the output market median by week, the range across vendors and a subscriber\u2019s own price as a dashed line against it',
      img:'models-price.jpg', bar:'Terminal \u00b7 Models', l:null,
      alt:'The Terminal view of one model: the market median for input, cached input and output, and the range from the lowest to the highest vendor by week' },
    { id:'tml-t3', n:'Vendor positioning', c:'Vendor positioning', q:'How does each vendor price against the market across its whole catalog, and how has that position changed?',
      d:'Each vendor\u2019s price level relative to the market, measured across comparable models to inform sourcing and renewal decisions.',
      g:['Price level: what the vendor charges for every $100 the market charges for the same models', 'Rank among vendors with ten or more comparable models', 'The price level over time, from the vendor\u2019s first indexed week', 'The vendor record: models, SKUs, price changes and index membership'],
      w:[['Buyer', 'Compares vendors on price across a portfolio of models, rather than one list price at a time.'], ['Vendor', 'Measures its competitive position against the market and the effect of each repricing.'], ['Advisor', 'Supports vendor selection and renewal recommendations with an independent measure.']],
      sw:['Price level', 'Model prices'], img2:'vendors-models.jpg', alt2:'The Terminal vendor record, the vendor\u2019s name left out: its price for each model it lists, its rank among the vendors that list the model and its distance from the market median',
      img:'vendors-level.jpg', bar:'Terminal \u00b7 Vendors', l:null,
      alt:'The Terminal view of one vendor, its name left out: its price level against the market, its rank among vendors and its price level by week since December 2025' },
    { id:'tml-t4', n:'Contract settlement', c:'Contract settlement', q:'What does each bill come to under the Clause, and how does it compare with the fixed price agreed at signing?',
      d:'Index-linked settlement for contracts priced under the Clause, with buyer and vendor working from a single, verifiable set of figures.',
      g:['Settled value against signed value, for each month and for the contract to date', 'Each price component beside its index level, with the floor and cap applied', 'The bill under the Clause against the fixed price at signing', 'Contract terms and the share of the term settled'],
      w:[['Buyer', 'Verifies each invoice against the published index before payment.'], ['Vendor', 'Invoices from the same published figure the buyer sees.'], ['Advisor', 'Demonstrates how a drafted clause settles in practice, month by month.']],
      sw:['Bill', 'Settlement'], img2:'contracts-month.jpg', alt2:'The Terminal settlement table for December 2026: the five simulated contracts, then each model\u2019s settled and signed price on every leg, its share of the commitment and the month\u2019s value against the signed value',
      img:'contracts-bill.jpg', bar:'Terminal \u00b7 Contracts', l:['How the Clause sets the price', '/clause#cla-h'],
      alt:'The Terminal view of a simulated $10 million contract on the flagship index: the December settled value against the signed value, each part of the price against its index, and the monthly bill against the fixed price at signing' }];
  function esc(x){ return String(x).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  var SWCSS = '.tml-tf .tml-tbar em{margin-left:10px;font-style:normal;font-size:11px;font-weight:500;letter-spacing:1.2px;text-transform:uppercase;color:var(--l5);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}'
    + '.tml-tb .tml-tf{position:relative;margin-bottom:22px}'
    + '.tml-tf .tml-prog{position:absolute;left:-1px;right:-1px;top:100%;margin-top:7px;display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '.tml-tf .tml-prog button{all:unset;box-sizing:border-box;cursor:pointer;display:block;padding:6px 0}'
    + '.tml-tf .tml-prog span{display:block;position:relative;height:2px;border-radius:1px;background:var(--border);overflow:hidden}'
    + '.tml-tf .tml-prog i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--l1)}'
    + '.tml-tf .tml-prog button:hover span{background:var(--l5)}.tml-tf .tml-prog button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}'
    + '.tml-tf .tml-scr{position:relative}.tml-tf .tml-scr img{position:absolute;inset:0;opacity:0;transition:opacity .5s ease}.tml-tf .tml-scr img.on{opacity:1;position:relative}'
    + '@media (prefers-reduced-motion:reduce){.tml-tf .tml-scr img{transition:none}}';
  function swStyles(){ if(document.getElementById('tmlSwCss')) return; var st = document.createElement('style'); st.id = 'tmlSwCss'; st.textContent = SWCSS; document.head.appendChild(st); }
  function sections(){
    swStyles();
    var o = $('tml-o'), sub = $('tml-s'); if(!o || !sub || !SRC || $('tml-t1')) return;
    var IMG = SRC.replace(/\/site\/[^\/]*$/, '/site/img/terminal/'), host = sub.parentNode;
    TABS.forEach(function(t, i){
      var s = document.createElement('section'); s.className = 'tml-blk tml-tb'; s.id = t.id;
      s.innerHTML = '<div class="tml-ta"><h2>' + esc(t.n) + '</h2><p class="tml-ld">' + esc(t.q) + '</p>'
        + '<p class="tml-lbl tml-sl">In this view</p><ul class="tml-gets">' + t.g.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
        + '<p class="tml-lbl tml-sl">Used by</p><div class="tml-wu">' + t.w.map(function(x){ return '<p><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</p>'; }).join('') + '</div>'
        + (t.l ? '<a class="tml-more" href="' + t.l[1] + '">' + esc(t.l[0]) + ' →</a>' : '') + '</div>'
        /* Two screens per view (December 4, 2026): the view itself, then one layer beneath it. As on the homepage,
           the window bar names the screen shown, and under the frame one thin line per screen fills over six
           seconds before the next screen comes up; hovering pauses it, picking a line stops it there, and
           nothing moves for readers who ask for reduced motion. */
        + '<figure class="tml-tf"><div class="tml-tbar" aria-hidden="true"><i></i><i></i><i></i><em>' + esc(t.bar + ' \u00b7 ' + t.sw[0]) + '</em></div>'
        + '<div class="tml-scr"><img class="on" src="' + IMG + t.img + '" alt="' + esc(t.alt) + '" width="1600" height="900" loading="' + (i ? 'lazy' : 'eager') + '" decoding="async">'
        + '<img src="' + IMG + t.img2 + '" alt="' + esc(t.alt2) + '" aria-hidden="true" width="1600" height="900" loading="lazy" decoding="async"></div>'
        + '<div class="tml-prog" role="group" aria-label="Screens">' + t.sw.map(function(x, j){ return '<button type="button" data-j="' + j + '" aria-pressed="' + (j ? 'false' : 'true') + '" aria-label="' + esc(x) + '"><span><i></i></span></button>'; }).join('') + '</div></figure>';
      host.insertBefore(s, sub);
      (function(t, s){
        var pg = s.querySelector('.tml-prog'), bs = [].slice.call(pg.querySelectorAll('button')), ims = [].slice.call(s.querySelectorAll('.tml-scr img')), lab = s.querySelector('.tml-tbar em'), fig = s.querySelector('.tml-tf');
        var STEP = 6000, auto = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), cur = 0, el0 = 0, last = null, seen = !window.IntersectionObserver, hold = false;
        function fills(){ bs.forEach(function(b, n){ b.querySelector('i').style.width = n === cur ? (auto ? Math.min(100, el0 / STEP * 100).toFixed(2) : '100') + '%' : '0'; }); }
        function show(j){ cur = j; el0 = 0; lab.textContent = t.bar + ' \u00b7 ' + t.sw[j];
          bs.forEach(function(b, n){ b.setAttribute('aria-pressed', n === j ? 'true' : 'false'); });
          ims.forEach(function(m, n){ var on = n === j; m.classList.toggle('on', on); if(on){ m.removeAttribute('aria-hidden'); m.loading = 'eager'; } else m.setAttribute('aria-hidden', 'true'); });
          fills(); }
        function loop(ts){ if(!auto) return; if(last != null && seen && !hold && !document.hidden) el0 += ts - last; last = ts;
          if(el0 >= STEP) show((cur + 1) % ims.length); else fills(); requestAnimationFrame(loop); }
        pg.addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b) return; auto = false; show(+b.getAttribute('data-j')); });
        fig.addEventListener('mouseenter', function(){ hold = true; }); fig.addEventListener('mouseleave', function(){ hold = false; });
        if(window.IntersectionObserver) new IntersectionObserver(function(es){ seen = es[0].isIntersecting; if(seen) ims.forEach(function(m){ m.loading = 'eager'; }); }, { threshold:0.5 }).observe(fig);
        show(0); if(auto) requestAnimationFrame(loop);
      })(t, s);
    });
    [o, $('tml-i')].forEach(function(e){ if(e) e.parentNode.removeChild(e); });
    var nav = TABS.map(function(t){ return [t.id, t.c]; }).concat([['tml-s', 'Subscription']]);
    var toc = document.querySelector('.tml-toc'), first = toc && toc.querySelector('a');
    if(toc && first){ var tpl = first.cloneNode(true); [].slice.call(toc.querySelectorAll('a')).forEach(function(a){ a.parentNode.removeChild(a); });
      nav.forEach(function(x, i){ var a = tpl.cloneNode(true); a.setAttribute('href', '#' + x[0]); a.classList.toggle('tml-on', !i); a.querySelector('b').textContent = i + 1; a.querySelector('span').textContent = x[1]; toc.appendChild(a); }); }
    var chips = document.querySelector('.tml-chips');
    if(chips) chips.innerHTML = nav.map(function(x, i){ return '<a href="#' + x[0] + '"' + (i ? '' : ' class="tml-on"') + '>' + esc(x[1]) + '</a>'; }).join('');
    [].slice.call(document.querySelectorAll('.tml-sheet dd')).forEach(function(d){ if(/Procurement, finance/.test(d.textContent)) d.textContent = 'Buyers, vendors and advisors'; });
    var nt = sub.querySelector('.tml-nt'); if(nt) nt.parentNode.removeChild(nt);
    var cov = sub.querySelector('.tml-x:not(.tml-h)');
    if(cov) cov.textContent = 'Market benchmarks, model prices, vendor positioning and contract settlement, with the source cited for every figure';
  }
  function init(){
    sections(); shot(); pub(); counts(); strip();
    var links = [].slice.call(document.querySelectorAll('.tml-toc a, .tml-chips a')), chips = document.querySelector('.tml-chips');
    var ids = links.map(function(a){ return a.getAttribute('href').slice(1); }).filter(function(v, i, s){ return v && s.indexOf(v) === i; });
    var els = ids.map(function(id){ return document.getElementById(id); }).filter(Boolean);
    if(!els.length || !window.IntersectionObserver) return;
    /* Contents marker (December 2, 2026, the same on every page): the section marked is the last one whose title has reached the
       line a contents link lands it on, 48px under the header; a click marks its own link at once; at the foot of the page, the last section. */
    var vis = els.filter(function(el){ return el.offsetParent; }), cur = null, lock = 0, tick = false;
    function mark(id){ links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('tml-on', hit);
      if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left:a.offsetLeft - 16, behavior:'smooth' }); }); }
    function pick(){ if(Date.now() < lock || !vis.length) return; var hd = document.getElementById('atomHeader'), line = (hd ? hd.getBoundingClientRect().bottom : 102) + 49, id = vis[0].id;
      vis.forEach(function(el){ var h = el.querySelector('h2') || el; if(h.getBoundingClientRect().top <= line) id = el.id; });
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = vis[vis.length - 1].id;
      if(id !== cur){ cur = id; mark(id); } }
    window.addEventListener('scroll', function(){ if(tick) return; tick = true; requestAnimationFrame(function(){ tick = false; pick(); }); }, { passive:true });
    links.forEach(function(a){ a.addEventListener('click', function(){ lock = Date.now() + 1200; cur = a.getAttribute('href').slice(1); mark(cur); }); });
    pick();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
