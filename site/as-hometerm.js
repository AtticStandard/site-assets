/* ═══ HOMEPAGE: THE TERMINAL SECTION (#hpTerm) AND TERMINAL-FIRST WORDING (November 27, 2026) ═══
   The Terminal is the way in and the Clause the next step. A new section above the Clause section
   shows what the Terminal answers: are we paying the market price? Four points sit on the left and
   step every six seconds, like the five drivers but stacked, with a thin bar beside the current point
   filling from top to bottom; the monitor on the right shows that point's screen (widescreen shots of
   the Terminal, real data from the November 23, 2026 publication, in site/img/terminal). Hovering
   pauses the steps, picking a point stops them there, and nothing moves for readers who ask for
   reduced motion or while the section is off screen.
   The wording changes below fold into the homepage embeds when they are next edited. */
(function(){
var src = (document.currentScript && document.currentScript.src) || '';
var IMG = src.replace(/\/site\/[^\/]*$/, '/site/img/terminal/');
/* Whenever the points and the screen stack in one column (991px and narrower), each point carries its own
   screen under its line and nothing rotates (November 30, 2026). Checked live, so resizing or turning a
   tablet switches between the two layouts. */
var ONECOL = window.matchMedia ? window.matchMedia('(max-width:991px)') : { matches:false };
/* Order (December 4, 2026): the Terminal's own views, from the market to the contract: the indexes, a model,
   a vendor, then contract settlement. The wording stays at the level of what each view is for; the screens are
   from the December 14, 2026 publication (retaken December 19, 2026), and the vendor view leaves out the vendor's name. */
var PTS = [
  { n:'Market benchmarks', d:'Independent reference prices for every segment of the inference market, the basis on which contracts are priced and settled.',
    img:'indexes-level.jpg', t:'Terminal \u00b7 Indexes', alt:'The Terminal view of the flagship index: input and output index levels and the output index by week since December 2025' },
  { n:'Model prices', d:'The prevailing market rate for each model across every vendor that sells it, against which any negotiated price can be tested.',
    img:'models-price.jpg', t:'Terminal \u00b7 Models', alt:'The Terminal view of one model: the market median for input, cached input and output, and the range from the lowest to the highest vendor by week' },
  { n:'Vendor positioning', d:'Each vendor\u2019s price level relative to the market, measured across comparable models to inform sourcing and renewal decisions.',
    img:'vendors-level.jpg', t:'Terminal \u00b7 Vendors', alt:'The Terminal view of one vendor, its name left out: its price level against the market, its rank among vendors and its price level by week since December 2025' },
  { n:'Contract settlement', c:1, d:'Index-linked settlement for contracts priced under the Clause, with buyer and vendor working from a single, verifiable set of figures.',
    img:'contracts-bill.jpg', t:'Terminal \u00b7 Contracts', alt:'The Terminal view of a simulated $10 million contract on the flagship index: the December settled value against the signed value, each part of the price against its index, and the monthly bill against the fixed price at signing' }];

/* The section's styles, kept with it (homepage only). */
var CSS = `@media (min-width:1200px){body .as-hero p.as-prose{max-width:none !important}body .as-hero p.as-prose .as-pl{display:block}}body .as-frl{position:absolute;inset:0;pointer-events:none}body .as-frl a{position:absolute;pointer-events:auto;white-space:nowrap;line-height:1;display:flex;align-items:flex-end;box-sizing:border-box;border-radius:8px;transition:background .15s}body .as-frl a:hover{background:rgba(255,255,255,.03)}body .as-frl i{display:none}body .as-fr-n{display:flex;flex-direction:column}body .as-fr-n .as-lgr{order:-1;margin:0 0 var(--s4)}body .as-fr-n .as-frl{position:static;display:flex;flex-wrap:wrap;gap:var(--s3) var(--s5);margin-top:var(--s4);pointer-events:auto}body .as-fr-n .as-frl a{position:static;display:inline;font-size:var(--fs-ui);padding:0;border-radius:0}body .as-fr-n .as-frl a:hover{background:none}body .as-fr-n .as-frl i{display:inline-block;width:12px;height:9px;border-radius:2px;border:1px solid;margin-right:8px;vertical-align:-1px}svg.as-vx .as-fr-hide{display:none!important}body #hpTerm .as-tm{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;align-items:start}body #hpTerm .as-tm-l .as-sh{margin-bottom:0}body #hpTerm .as-tm-pts{display:flex;flex-direction:column;margin-top:var(--s5)}body #hpTerm .as-tm-t{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:2px minmax(0,1fr);column-gap:18px;padding:14px 0}body #hpTerm .as-tm-t:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:2px}body #hpTerm .as-tm-bar{position:relative;background:var(--border);border-radius:1px;overflow:hidden}body #hpTerm .as-tm-fill{position:absolute;left:0;top:0;width:2px;height:0;background:var(--l1)}body #hpTerm .as-tm-x{min-width:0}body #hpTerm .as-tm-n{display:block;font-size:var(--fs-lead);font-weight:600;line-height:var(--lh-ui);color:var(--l3);transition:color .15s}body #hpTerm .as-tm-t:hover .as-tm-n,body #hpTerm .as-tm-t[aria-selected="true"] .as-tm-n{color:var(--l1)}body #hpTerm .as-tm-d{display:block;margin-top:4px;font-size:var(--fs-ui);line-height:1.55;color:var(--l4)}body #hpTerm .as-tm-mon{background:var(--surface-raised);border:1px solid var(--border);border-radius:10px;padding:12px;box-shadow:0 30px 80px rgba(0,0,0,.45)}body #hpTerm .as-tm-top{display:flex;align-items:center;gap:6px;height:14px;margin:-2px 2px 10px}body #hpTerm .as-tm-top i{width:7px;height:7px;border-radius:50%;background:#3A4048}body #hpTerm .as-tm-top em{margin-left:10px;font-style:normal;font-size:10px;font-weight:500;letter-spacing:1.2px;text-transform:uppercase;color:var(--l5);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}body #hpTerm .as-tm-scr{position:relative;aspect-ratio:16/9;overflow:hidden;border:1px solid var(--border);border-radius:4px;background:var(--bg)}body #hpTerm .as-tm-scr img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;opacity:0;transition:opacity .5s ease}body #hpTerm .as-tm-scr img.on{opacity:1}body #hpTerm .as-tm-r{grid-column:2;grid-row:1 / span 2}body #hpTerm .as-tm-l{grid-column:1;grid-row:1}body #hpTerm .as-sf{grid-column:1;grid-row:2;align-self:end;margin-top:var(--s6)}@media (prefers-reduced-motion:reduce){body #hpTerm .as-tm-scr img{transition:none}}@media (max-width:991px){body #hpTerm .as-tm{grid-template-columns:none;gap:var(--s5)}body #hpTerm .as-tm-l,body #hpTerm .as-tm-r,body #hpTerm .as-sf{grid-column:auto;grid-row:auto}body #hpTerm .as-sf{margin-top:var(--s2)}}body #hpTerm .as-tm-scr img{color:transparent;font-size:0}body #hpTerm .as-tm-pm{display:none}body #hpTerm .as-tm-pm .as-tm-scr img{opacity:1}@media (max-width:991px){body #hpTerm .as-tm-r{display:none}body #hpTerm .as-tm-pm{display:block;margin:var(--s4) 0 0}body #hpTerm .as-tm-pm+.as-tm-t{margin-top:var(--s7)}body #hpTerm .as-tm-t{grid-template-columns:minmax(0,1fr);cursor:default;padding:0!important}body #hpTerm .as-tm-bar{display:none}body #hpTerm .as-tm-n{color:var(--l1)!important}body #hpTerm .as-tm-d{color:var(--l3)}}@media (max-width:767px){body #hpTerm .as-tm-mon{padding:8px;border-radius:8px}body #hpTerm .as-tm-top{margin-bottom:8px}body #hpTerm .as-tm-t{padding:10px 0}}`;
function styles(){ if(document.getElementById('asHomeTermCss')) return; var st = document.createElement('style'); st.id = 'asHomeTermCss'; st.textContent = CSS; document.head.appendChild(st); }

function txt(el, from, to){ if(el && el.textContent.indexOf(from) > -1) el.textContent = el.textContent.replace(from, to); }
function find(sel, has){ return [].slice.call(document.querySelectorAll(sel)).filter(function(e){ return e.textContent.indexOf(has) > -1; })[0]; }

/* The wording: the hero says what the indexes show before what contracts do with them, and its main
   button opens the Terminal; the Clause becomes the step after; the close offers the comparison. */
function words(){
  var hp = find('.as-hero p.as-prose', 'price their contracts against');
  if(hp) hp.innerHTML = '<span class="as-pl">Attic Standard is the independent price reporting agency for AI inference.</span> <span class="as-pl">It converts official list prices into indexes that buyers and vendors use to discover the market price and settle their contracts.</span>';
  var cs0 = find('#hpClause .as-ss', 'Your bill follows'); if(cs0) cs0.textContent = 'Your bill follows an Attic Standard index, at a price neither side sets, for the whole term.';
  /* The indexes follow the Clause as what a contract settles on (November 29, 2026). */
  var ih = document.querySelector('#hpHeat h2.as-st'); if(ih) ih.textContent = 'Attic Standard indexes every segment of the inference market.';
  var is = document.querySelector('#hpHeat .as-ss'); if(is) is.textContent = 'Your contract can settle on a published, blended or custom index, and start from its spot price.';
  var ch = document.querySelector('#hpCov h2.as-st'); if(ch) ch.textContent = 'Every index is built from vendor list prices worldwide.';
  var cv = document.querySelector('#hpCov .as-ss'); if(cv) cv.textContent = 'Each price is captured at source and verified, so each index reflects prices across the market rather than any single rate card.';
  /* The drivers move the price on both sides of the signature; the research is for the people who buy, not who spend. */
  txt(find('#hpDrivers h2.as-st', 'keeps moving after you sign'), 'The price of AI inference keeps moving after you sign.', 'The price of AI inference keeps moving, before and after you buy.');
  txt(find('#hpDrivers .as-ss', 'Your contract is exposed to five drivers'), 'Your contract is exposed to five drivers of price volatility, each moving on its own schedule and in either direction.', 'Five drivers of price volatility, each moving in either direction, leave your contract exposed.');
  txt(find('#hpPubs .as-ss', 'approve AI spend'), 'negotiate and approve AI spend', 'negotiate and approve AI contracts');
  txt(find('#hpCov .as-ss', 'so your contract follows'), 'so your contract follows the whole market', 'so the benchmark reflects the whole market');
  txt(find('.as-sec .as-ss', 'Every figure your contract settles on'), 'Every figure your contract settles on traces back', 'Every published figure traces back');
  var p = find('.as-sec p.as-prose', 'how the Clause would have priced');
  if(p){ p.textContent = 'A 30-minute session compares the models you use with the benchmark, before you negotiate or renew.';
    var cs = p.closest('.as-sec'), h = cs.querySelector('h2.as-st'); txt(h, 'Put the market price in your next AI contract.', 'Bring the market price to your next AI contract.');
  }
  /* November 29, 2026: the hero goes back to the published diagram (vendor prices, the index, your contract
     price, the market-adjusted bill) with its contract button and the one-page overview; the frames are retired. */
  txt(find('#hpClause a', 'Explore every contract on the Clause page'), 'Explore every contract on the Clause page', 'Explore the Clause');
}

/* The hero diagram in two frames (option C, November 27, 2026): the Terminal frame holds everything from
   the vendor prices to the index, the Clause frame the contract price and the bill, and each frame carries
   its own link. The vendor fan is refitted to start inside the Terminal frame, clear of its name and line.
   Below 992px, where the site shows a legend, the frame texts give way: the legend sits above the diagram
   and the two links below it. */
var NS = 'http://www.w3.org/2000/svg', NARROW = window.matchMedia ? window.matchMedia('(max-width:991px)') : { matches:false };
function el(tag, at){ var e = document.createElementNS(NS, tag); for(var k in at) e.setAttribute(k, at[k]); return e; }
function frames(){
  var s = document.querySelector('svg.as-vx'); if(!s || s.querySelector('.as-fr')) return;
  var lines = [].slice.call(s.querySelectorAll('polyline')).filter(function(l){ return !l.closest('.as-s-series'); }), gold = lines.filter(function(l){ return /gold/.test(l.getAttribute('style') || ''); })[0];
  var idx = lines.filter(function(l){ return l !== gold; })[0]; if(!idx || !gold) return;
  function pts(l){ return l.getAttribute('points').trim().split(/\s+/).map(function(p){ p = p.split(','); return [+p[0], +p[1]]; }); }
  var ip = pts(idx), ix = ip.map(function(p){ return p[0]; }), gx = pts(gold).map(function(p){ return p[0]; }), x1 = Math.max.apply(null, ix);
  var vb0 = (s.getAttribute('viewBox') || '0 28 1200 168').split(/\s+/).map(Number), mid = vb0[1] + vb0[3] / 2, cy = ip[0][1];
  var ref = [].slice.call(s.querySelectorAll('text')).filter(function(t){ return t.textContent.trim() === 'Attic Standard index'; })[0];
  var tx = vb0[0] + 1, cx = x1 + 6, ce = Math.max(Math.max.apply(null, gx) + 40, vb0[0] + vb0[2] - 1);
  var fan = s.querySelector('g.as-s-series'), bb = null, m = null;
  if(fan && fan.getBBox && fan.transform && fan.transform.baseVal.numberOfItems){ bb = fan.getBBox(); m = fan.transform.baseVal.consolidate().matrix; m = { a:m.a, d:m.d, e:m.e, f:m.f }; }
  var vl = [].slice.call(s.querySelectorAll('text')).filter(function(t){ return t.textContent.trim() === 'Vendor prices'; })[0];
  var FP = fan ? [].slice.call(fan.querySelectorAll('polyline')).map(pts) : [];
  var g = el('g', { 'class':'as-fr', 'aria-hidden':'true' }), R = [], T = [];
  function frame(x, w, stroke, fill, name, line){
    var r = el('rect', { x:x, width:w, rx:8, fill:fill, stroke:stroke, 'stroke-opacity':'.55', 'vector-effect':'non-scaling-stroke' }); g.appendChild(r); R.push(r);
    var a = el('text', { x:x, 'font-family':'Roboto, sans-serif', 'font-weight':'600', 'letter-spacing':'1', style:'fill:' + (stroke === '#8B93A0' ? 'var(--l2)' : stroke) }); a.textContent = name;
    var b = el('text', { x:x, 'font-family':'Roboto, sans-serif', style:'fill:var(--l4)' }); b.textContent = line;
    a._x = b._x = x; g.appendChild(a); g.appendChild(b); T.push(a, b);
  }
  frame(tx, x1 - 6 - tx, '#8B93A0', 'rgba(255,255,255,.025)', 'ATTIC STANDARD TERMINAL', 'Discover and monitor the market price');
  frame(cx, ce - cx, '#D4AF37', 'rgba(212,175,55,.05)', 'ATTIC STANDARD CLAUSE', 'Contract and settle on the index');
  s.insertBefore(g, s.firstChild);
  /* The Clause frame now names the gold line, so its own label goes (the phone legend keeps it). */
  [].slice.call(s.querySelectorAll('text')).forEach(function(t){ if(/^(Your contract price|Contract price)$/.test(t.textContent.trim())){ t.classList.add('as-fr-hide'); t.style.display = 'none'; } });
  /* The two links, real HTML anchors over the frames. */
  var fig = s.closest('figure') || s.parentNode, L = document.createElement('div'); L.className = 'as-frl';
  L.innerHTML = '<a href="/terminal" data-x0="' + tx + '" data-x="' + (x1 - 6) + '"><i style="border-color:#8B93A0"></i>Explore the Terminal &rarr;</a><a href="/clause" data-x0="' + cx + '" data-x="' + ce + '"><i style="border-color:#D4AF37"></i>Explore the Clause &rarr;</a>';
  s.parentNode.insertBefore(L, s.nextSibling);
  var A2 = [].slice.call(L.querySelectorAll('a')), last = '';
  /* Layout in screen pixels, on the site's spacing scale: the frames keep a minimum height (240px with their
     texts, 160px on tablets and 120px on phones without them), their texts sit 24px in from the edges, and the
     vendor fan fills the space between the frame name and its line. Wider screens keep the drawing's own shape. */
  function layout(){
    var w = s.getBoundingClientRect().width; if(!w) return;
    var sc = w / vb0[2], n = NARROW.matches, fs = ref ? parseFloat(getComputedStyle(ref).fontSize) || 12 : 12, px = fs * sc;
    var minH = n ? (w < 600 ? 120 : 160) : 256, H = Math.max(vb0[3], minH / sc), y0 = mid - H / 2;
    var vbs = [vb0[0], +y0.toFixed(2), vb0[2], +H.toFixed(2)].join(' ');
    if(vbs !== last){ last = vbs; s.setAttribute('viewBox', vbs); }
    fig.classList.toggle('as-fr-n', n);
    var top = y0 + 1, h = H - 2, pad = (n ? 16 : 24) / sc;
    R.forEach(function(r){ r.setAttribute('y', top.toFixed(2)); r.setAttribute('height', h.toFixed(2)); });
    T.forEach(function(t, i){ t.style.fontSize = (i % 2 ? fs : fs * .9).toFixed(2) + 'px'; t.style.display = n ? 'none' : '';
      t.setAttribute('x', (t._x + pad).toFixed(2)); t.setAttribute('y', (top + pad + fs * .8 + (i % 2 ? fs * 1.7 : 0)).toFixed(2)); });
    /* The fan: same convergence point, starting one padding inside the frame, between the name and the line. */
    if(m){ var xr = m.a * (bb.x + bb.width) + m.e, xl = tx + pad, A = (xr - xl) / bb.width, E = xr - A * (bb.x + bb.width);
      var lo = top + (n ? pad : pad + fs * 2.7 + 16 / sc), hi = top + h - (n ? pad : pad + fs * 1.1 + 16 / sc);
      var yt = m.d * bb.y + m.f, yb = m.d * (bb.y + bb.height) + m.f, k = Math.min(1, (cy - lo) / Math.max(1, cy - yt), (hi - cy) / Math.max(1, yb - cy));
      var D = k * m.d, F = k * m.f + cy * (1 - k);
      fan.setAttribute('transform', 'matrix(' + [A, 0, 0, D, E, F].map(function(v){ return +v.toFixed(4); }).join(',') + ')');
      /* The fan's label rests 8px above the highest line at its own position, not in the air above it. */
      if(vl){ var lx = +vl.getAttribute('x'), rx = (lx - E) / A, yMin = Infinity;
        FP.forEach(function(P){ for(var j = 1; j < P.length; j++) if(P[j - 1][0] <= rx && P[j][0] >= rx){ var u = (rx - P[j - 1][0]) / ((P[j][0] - P[j - 1][0]) || 1), yy = P[j - 1][1] + u * (P[j][1] - P[j - 1][1]); if(yy < yMin) yMin = yy; break; } });
        if(yMin < Infinity) vl.setAttribute('y', (D * yMin + F - 8 / sc).toFixed(2)); } }
    if(n){ A2.forEach(function(a){ a.style.cssText = ''; }); return; }
    var fr = fig.getBoundingClientRect(), sr = s.getBoundingClientRect();
    /* Each frame is one link: its own area, with the link text at its bottom left. */
    A2.forEach(function(a){ var a0 = +a.getAttribute('data-x0'), a1 = +a.getAttribute('data-x'), P = pad * sc;
      a.style.cssText = 'font-size:' + px.toFixed(2) + 'px;left:' + (sr.left - fr.left + (a0 - vb0[0]) * sc).toFixed(1) + 'px;width:' + ((a1 - a0) * sc).toFixed(1) + 'px;top:' + (sr.top - fr.top + (top - y0) * sc).toFixed(1) + 'px;height:' + (h * sc).toFixed(1) + 'px;padding:0 ' + P.toFixed(1) + 'px ' + (P - px * .2).toFixed(1) + 'px'; });
  }
  layout();
  if(ref && window.MutationObserver){ var mo = new MutationObserver(layout); mo.observe(ref, { attributes:true, attributeFilter:['font-size', 'style'] }); if(ref.parentNode) mo.observe(ref.parentNode, { attributes:true, attributeFilter:['font-size', 'style'] }); }
  if(window.ResizeObserver) new ResizeObserver(layout).observe(s);
  if(NARROW.addEventListener) NARROW.addEventListener('change', layout);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
}

function section(){
  var cl = document.getElementById('hpClause'); if(!cl || document.getElementById('hpTerm')) return;
  var host = cl.parentElement, wrap = document.createElement('div'); wrap.className = host.className || 'w-embed'; wrap.style.cssText = host.style.cssText;
  wrap.innerHTML = '<section class="as-sec" id="hpTerm" aria-labelledby="hpTermH"><div class="as-tm">'
    + '<div class="as-tm-l"><div class="as-sh"><div><h2 class="as-st" id="hpTermH">See your contract against the market it follows.</h2>'
    + '<p class="as-ss">In the Attic Standard Terminal, both sides of a contract see the index it settles on, the prices behind it, and what each bill comes to under the Clause.</p></div></div>'
    + '<div class="as-tm-pts" role="tablist" aria-orientation="vertical" aria-label="What the Terminal shows">'
    + PTS.map(function(p, i){ return '<button type="button" class="as-tm-t' + (p.c ? ' as-tm-c' : '') + '" role="tab" id="hpTmT' + i + '" aria-controls="hpTmP" aria-selected="false" data-i="' + i + '"><span class="as-tm-bar"><span class="as-tm-fill"></span></span><span class="as-tm-x"><span class="as-tm-n">' + p.n + '</span><span class="as-tm-d">' + p.d + '</span></span></button>'
      /* On a phone each point carries its own screen, right under its line (November 30, 2026). */
      + ('<div class="as-tm-pm"><div class="as-tm-mon"><div class="as-tm-top" aria-hidden="true"><i></i><i></i><i></i><em>' + p.t + '</em></div><div class="as-tm-scr"><img class="on" src="' + IMG + p.img + '" alt="' + p.alt + '" width="1600" height="900" loading="lazy" decoding="async"></div></div></div>'); }).join('')
    + '</div></div>'
    + '<div class="as-tm-r" id="hpTmP" role="tabpanel"><div class="as-tm-mon"><div class="as-tm-top" aria-hidden="true"><i></i><i></i><i></i><em></em></div><div class="as-tm-scr">'
    + PTS.map(function(p, i){ return '<img src="' + IMG + p.img + '" alt="' + p.alt + '" width="1600" height="900" loading="lazy" decoding="async"' + (i ? ' aria-hidden="true"' : '') + '>'; }).join('')
    + '</div></div></div>'
    + '<div class="as-sf"><p class="as-note">Source: Attic Standard Terminal, screens from the December 14, 2026 publication.</p><a class="as-sf-a" href="/terminal">Explore the Terminal &rarr;</a></div></div></section>';
  /* November 29, 2026: the Terminal follows the Clause and the indexes, as the place to see a contract against its market. */
  var heat = document.getElementById('hpHeat'), after = heat && heat.parentElement;
  if(after) after.parentNode.insertBefore(wrap, after.nextSibling); else host.parentNode.insertBefore(wrap, host);
  /* The footnote and link sit in the left column, their bottom level with the screen's (November 29, 2026). */
  rotate(wrap.querySelector('#hpTerm'));
  /* November 29, 2026: the IOSCO section follows the indexes, so the number is followed by why it can be
     trusted, before the Terminal. */
  var io = [].slice.call(document.querySelectorAll('section h2')).filter(function(h){ return /IOSCO/.test(h.textContent); })[0];
  var ios = io && io.closest('section');
  /* The IOSCO section shares its embed with coverage, research and the close, so only the section
     itself moves, in a wrapper of its own, between the indexes and the Terminal (November 29, 2026). */
  if(ios && after){ var iw = document.createElement('div'); iw.className = after.className || 'w-embed'; iw.style.cssText = after.style.cssText; after.parentNode.insertBefore(iw, after.nextSibling); iw.appendChild(ios); }
  /* Coverage follows the indexes, before IOSCO: what goes into each index, then why it can be trusted
     (November 29, 2026). It also shares an embed, so the section moves on its own. */
  var cov = document.getElementById('hpCov');
  if(cov && after){ var cw = document.createElement('div'); cw.className = after.className || 'w-embed'; cw.style.cssText = after.style.cssText; after.parentNode.insertBefore(cw, after.nextSibling); cw.appendChild(cov); }
}

/* The steps: six seconds a point, the bar beside it filling as its time runs, as the drivers do. */
function rotate(sec){
  var bs = [].slice.call(sec.querySelectorAll('.as-tm-t')), ims = [].slice.call(sec.querySelectorAll('.as-tm-r .as-tm-scr img')), lab = sec.querySelector('.as-tm-top em');
  var STEP = 6000, auto = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), paused = false, seen = !window.IntersectionObserver, el0 = 0, last = null, sel = 0;
  function show(i){ sel = i;
    bs.forEach(function(b, n){ var on = n === i; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; b.querySelector('.as-tm-fill').style.height = on && !auto ? '100%' : '0'; });
    ims.forEach(function(m, n){ var on = n === i; m.classList.toggle('on', on); if(on){ m.removeAttribute('aria-hidden'); m.loading = 'eager'; } else m.setAttribute('aria-hidden', 'true'); });
    lab.textContent = PTS[i].t; sec.querySelector('.as-tm-r').setAttribute('aria-labelledby', 'hpTmT' + i);
  }
  function loop(ts){ if(!auto) return;
    if(last != null && !paused && seen && !document.hidden && !ONECOL.matches) el0 += ts - last; last = ts;
    var f = bs[sel].querySelector('.as-tm-fill'); f.style.height = Math.min(100, el0 / STEP * 100).toFixed(2) + '%';
    if(el0 >= STEP){ el0 = 0; show((sel + 1) % PTS.length); }
    requestAnimationFrame(loop); }
  function stop(){ auto = false; }
  var box = sec.querySelector('.as-tm');
  box.addEventListener('mouseenter', function(){ paused = true; }); box.addEventListener('mouseleave', function(){ paused = false; });
  box.addEventListener('focusin', function(){ paused = true; }); box.addEventListener('focusout', function(){ paused = false; });
  sec.querySelector('.as-tm-pts').addEventListener('click', function(e){ var b = e.target.closest('.as-tm-t'); if(!b) return; stop(); show(+b.getAttribute('data-i')); });
  sec.querySelector('.as-tm-pts').addEventListener('keydown', function(e){
    if(e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault(); stop();
    show((sel + (e.key === 'ArrowDown' ? 1 : PTS.length - 1)) % PTS.length); bs[sel].focus(); });
  if(window.IntersectionObserver) new IntersectionObserver(function(es){ seen = es[0].isIntersecting; }, { threshold:0.35 }).observe(sec);
  show(0);
  if(auto) requestAnimationFrame(loop);
}

function start(){ if(!document.getElementById('hpClause')) return; styles(); words(); section(); }
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
