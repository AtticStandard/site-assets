/* TERMINAL PAGE: the published date, the live vendor, model, SKU, country and index counts, the contents highlight
   and the chips on phones. The rest of the page is static. */
(function(){
  'use strict';
  var MONTH = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var API = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1/rpc/get_coverage_page', KEY = 'sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';
  function $(id){ return document.getElementById(id); }
  var SRC = (document.currentScript && document.currentScript.src) || '';
  /* The overview figure showed the ATOM-era dashboard; it now shows the rebuilt Terminal (Models view,
     November 23, 2026 publication, with an example price entered). Folds into the page image when the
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
  var TABS = [
    { id:'tml-t1', n:'Contract tracking and settlement', c:'Contract settlement', q:'Is this period’s bill right?',
      d:'Once a contract is priced on the Clause, its page in the Terminal settles each period from the published index, so both sides work from the same figures.',
      g:['The value settled each period, against the value signed', 'Each part of the price beside its own index level', 'Every bill since signing, against the fixed price at signing', 'The terms as signed, and how much of the term has run'],
      w:[['Buyer', 'Checks each bill against the published index level before paying it.'], ['Vendor', 'Issues each invoice from the same figure the buyer checks it against.'], ['Advisor', 'Shows a client how a drafted clause settles, period by period.']],
      img:'contracts-settlement.jpg', bar:'Terminal · Contracts', l:['How the Clause sets the price', '/clause#cla-h'],
      alt:'The Terminal view of a simulated contract on the flagship index: the settled value against the signed value, each part of the price against its index, and each bill against the fixed price at signing' },
    { id:'tml-t2', n:'Pricing history', c:'Pricing history', q:'What has this model cost since we signed?',
      d:'The record behind every price in your contract: how each model’s market price has moved since it went on sale, with your own rate against it.',
      g:['The market price of each model at every publication', 'The range between the lowest and highest vendor', 'Your own rate drawn against the market', 'Every lasting price change, dated, with its size'],
      w:[['Buyer', 'Sees whether a rate kept pace with the market before it comes up for renewal.'], ['Vendor', 'Sees how its list price moved against everyone selling the same model.'], ['Advisor', 'Documents the price history behind a renewal or a dispute.']],
      img:'models-history.jpg', bar:'Terminal · Models · Price history', l:null,
      alt:'The Terminal price history for one model: the market price at each publication, the range across vendors and your own price against it' },
    { id:'tml-t3', n:'Vendor comparison', c:'Vendor comparison', q:'Who sells this model for less, and where does our rate rank?',
      d:'Before you sign or renew, the whole market for the model you are buying, not one vendor’s list.',
      g:['Every vendor selling the same model, lowest price first', 'Your own rate as a marked row among them', 'Each listing as published: plan, unit, price and source', 'The model’s specifications beside its prices'],
      w:[['Buyer', 'Checks a quoted rate against every vendor before signing.'], ['Vendor', 'Sees where its price ranks for each model it sells.'], ['Advisor', 'Benchmarks a client’s quote against the market.']],
      img:'models-vendors.jpg', bar:'Terminal · Models · Vendors', l:null,
      alt:'The Terminal table for one model: every vendor, lowest price first, with your own price as a marked row among them' },
    { id:'tml-t4', n:'Market landscape', c:'Market landscape', q:'How settled are prices in this part of the market?',
      d:'The structure behind each index, so you know how much a segment’s prices tend to move before you commit to it.',
      g:['How many vendors compete, by type of vendor', 'How far their prices differ for the same model', 'How concentrated the segment is among its largest vendors', 'How often prices change, and by how much'],
      w:[['Buyer', 'Judges how much a segment’s prices move before committing for longer.'], ['Vendor', 'Sees how crowded its segment is and how often rivals reprice.'], ['Advisor', 'Explains a segment’s price risk to a client.']],
      img:'indexes-behavior.jpg', bar:'Terminal · Indexes · Flagship', l:['How to read the inference market', '/primer'],
      alt:'The Terminal view of one index: its split by vendor type, price dispersion, vendor concentration and repricing' }];
  var OVR = ['The Terminal is where subscribers work with the prices Attic Standard publishes: every vendor’s price for every model it tracks, the indexes those prices make, and the contracts priced against them.',
    'It has four views, each answering a question that buyers, vendors and advisors ask before a contract is signed and while it runs. Every figure carries its source and publication date, so it can be cited.'];
  function esc(x){ return String(x).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function sections(){
    var o = $('tml-o'), sub = $('tml-s'); if(!o || !sub || !SRC || $('tml-t1')) return;
    var IMG = SRC.replace(/\/site\/[^\/]*$/, '/site/img/terminal/'), host = sub.parentNode;
    TABS.forEach(function(t, i){
      var s = document.createElement('section'); s.className = 'tml-blk tml-tb'; s.id = t.id;
      s.innerHTML = '<div class="tml-ta"><p class="tml-lbl">' + esc(t.n) + '</p><h2>' + esc(t.q) + '</h2><p class="tml-ld">' + esc(t.d) + '</p>'
        + '<p class="tml-lbl tml-sl">What you get</p><ul class="tml-gets">' + t.g.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
        + '<p class="tml-lbl tml-sl">Who uses it</p><div class="tml-wu">' + t.w.map(function(x){ return '<p><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</p>'; }).join('') + '</div>'
        + (t.l ? '<a class="tml-more" href="' + t.l[1] + '">' + esc(t.l[0]) + ' →</a>' : '') + '</div>'
        + '<figure class="tml-tf"><div class="tml-tbar" aria-hidden="true"><i></i><i></i><i></i></div><div class="tml-scr"><img src="' + IMG + t.img + '" alt="' + esc(t.alt) + '" width="1600" height="900" loading="' + (i ? 'lazy' : 'eager') + '" decoding="async"></div></figure>';
      host.insertBefore(s, sub);
    });
    /* A short overview stays on top for readers who land on this page first: what the Terminal is, and
       how the four sections below are arranged. */
    o.innerHTML = '<h2>Overview</h2><p class="tml-lede">' + esc(OVR[0]) + '</p><p class="tml-lede">' + esc(OVR[1]) + '</p>';
    var ii = $('tml-i'); if(ii) ii.parentNode.removeChild(ii);
    var nav = [['tml-o', 'Overview']].concat(TABS.map(function(t){ return [t.id, t.c]; }), [['tml-s', 'Subscription']]);
    var toc = document.querySelector('.tml-toc'), first = toc && toc.querySelector('a');
    if(toc && first){ var tpl = first.cloneNode(true); [].slice.call(toc.querySelectorAll('a')).forEach(function(a){ a.parentNode.removeChild(a); });
      nav.forEach(function(x, i){ var a = tpl.cloneNode(true); a.setAttribute('href', '#' + x[0]); a.classList.toggle('tml-on', !i); a.querySelector('b').textContent = i + 1; a.querySelector('span').textContent = x[1]; toc.appendChild(a); }); }
    var chips = document.querySelector('.tml-chips');
    if(chips) chips.innerHTML = nav.map(function(x, i){ return '<a href="#' + x[0] + '"' + (i ? '' : ' class="tml-on"') + '>' + esc(x[1]) + '</a>'; }).join('');
    [].slice.call(document.querySelectorAll('.tml-sheet dd')).forEach(function(d){ if(/Procurement, finance/.test(d.textContent)) d.textContent = 'Buyers, vendors and advisors'; });
    var cov = sub.querySelector('.tml-x:not(.tml-h)');
    if(cov) cov.textContent = 'Contract tracking and settlement, pricing history, vendor comparison and the market landscape, with a citation for every figure';
  }
  function init(){
    sections(); shot(); pub(); counts(); strip();
    var links = [].slice.call(document.querySelectorAll('.tml-toc a, .tml-chips a')), chips = document.querySelector('.tml-chips');
    var ids = links.map(function(a){ return a.getAttribute('href').slice(1); }).filter(function(v, i, s){ return v && s.indexOf(v) === i; });
    var els = ids.map(function(id){ return document.getElementById(id); }).filter(Boolean);
    if(!els.length || !window.IntersectionObserver) return;
    var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if(!en.isIntersecting) return; var id = en.target.id;
      links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('tml-on', hit);
        if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left:a.offsetLeft - 16, behavior:'smooth' }); }); }); }, { rootMargin:'-30% 0px -60% 0px' });
    els.forEach(function(el){ io.observe(el); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
