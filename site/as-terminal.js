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
  /* OVERVIEW (November 30, 2026): a list of the Terminal's views beside one screen, in the homepage order.
     The selected view shows its screen; picking another swaps it. Each view can carry a short list of
     what it shows (pts), drawn under its line when selected; empty until the Terminal enhancements land. */
  var VIEWS = [
    { n:'Contract tracking and settlement', d:'Once a contract is priced on the Clause, the Terminal shows each bill against its index and the price you signed.', img:'contracts-settlement.jpg', pts:[],
      alt:'The Terminal view of a simulated $10 million contract on the flagship index: the settled value against the signed value, each part of the price against its index, and each bill under the Clause against the fixed price at signing' },
    { n:'Pricing history', d:'How the market price of each model in your contract has moved, with your own rate drawn against it.', img:'models-history.jpg', pts:[],
      alt:'The Terminal price history for one model: the market price by week, the range across vendors and your own price as a dashed line' },
    { n:'Vendor comparison', d:'Every vendor selling the same model, ranked by price, with your rate among them, so you know where your contract sits before you sign or renew.', img:'models-vendors.jpg', pts:[],
      alt:'The Terminal week table for one model: every vendor, cheapest first, with your own price as a marked row among them' },
    { n:'Market landscape', d:'How each part of the market is structured: how many vendors compete in it, how far their prices differ and how often they change them.', img:'indexes-behavior.jpg', pts:[],
      alt:'The Terminal view of one index: its split by vendor type, price dispersion, vendor concentration, repricing and volatility' }];
  function esc(x){ return String(x).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function views(){
    var box = document.querySelector('#tml-o .tml-v3'); if(!box || !SRC) return;
    var IMG = SRC.replace(/\/site\/[^\/]*$/, '/site/img/terminal/');
    var lede = document.querySelector('#tml-o p');
    if(lede && /One subscription opens the market/.test(lede.textContent)) lede.textContent = 'Follow each contract against its index, and the market behind every model you buy: every vendor’s price, the indexes those prices make and where your own price sits.';
    box.className = 'tml-vw';
    box.innerHTML = '<div class="tml-vl" role="tablist" aria-label="Terminal views">' + VIEWS.map(function(v, i){
        return '<button type="button" role="tab" id="tmlT' + i + '" aria-controls="tmlP" aria-selected="' + (i ? 'false' : 'true') + '" class="tml-vi' + (i ? '' : ' tml-on') + '"><b>' + esc(v.n) + '</b><span>' + esc(v.d) + '</span>'
          + (v.pts.length ? '<ul>' + v.pts.map(function(t){ return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</button>'; }).join('') + '</div>'
      + '<div class="tml-vs" id="tmlP" role="tabpanel" aria-labelledby="tmlT0"><div class="tml-fr">' + VIEWS.map(function(v, i){
        return '<img src="' + IMG + v.img + '" alt="' + esc(v.alt) + '" width="1600" height="900" loading="' + (i ? 'lazy' : 'eager') + '" decoding="async"' + (i ? ' hidden' : '') + '>'; }).join('') + '</div></div>';
    var tabs = [].slice.call(box.querySelectorAll('.tml-vi')), imgs = [].slice.call(box.querySelectorAll('.tml-fr img')), panel = box.querySelector('.tml-vs');
    function pick(k){ tabs.forEach(function(t, i){ t.classList.toggle('tml-on', i === k); t.setAttribute('aria-selected', i === k ? 'true' : 'false'); t.tabIndex = i === k ? 0 : -1; });
      imgs.forEach(function(im, i){ im.hidden = i !== k; }); panel.setAttribute('aria-labelledby', 'tmlT' + k); }
    tabs.forEach(function(t, i){ t.addEventListener('click', function(){ pick(i); });
      t.addEventListener('keydown', function(e){ if(e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault(); var k = (i + (e.key === 'ArrowDown' ? 1 : tabs.length - 1)) % tabs.length; pick(k); tabs[k].focus(); }); });
    pick(0);
  }
  function init(){
    shot(); pub(); counts(); strip(); views();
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
