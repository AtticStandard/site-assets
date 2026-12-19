/* ═══ THE MAP (December 19, 2026) ═══
   One map for the whole site, so every place it appears reads the same: the homepage coverage section, the
   Terminal sign-in page, and the Coverage and Contact page headers (drawn from this file as static SVGs).
   Land is a grid of dots (site/data/world-dots.json, 9 units a dot, x = 680 + 4 lon, y = 338 - 4 lat);
   countries where a tracked vendor is headquartered are lit; each such country carries one marker on its
   capital, sized by its share of SKUs. Neutral throughout: no blue land and no green, since green on this
   site signals movement and liveness only. Labels sit on leads where they collide with nothing; where the
   map is too narrow to label every country, a list under it carries them all.
   ASMap.render(el, coverage, { mode:'data' | 'backdrop' })  draws into el; coverage is the get_coverage_page
   payload (countries with country, skus, vendors).  ASMap.svg(dots, countries, opt) returns the SVG markup
   (used in the browser and by the header build).  ASMap.legend() returns the marker key. */
(function(root){
  'use strict';
  var W = 1440, H = 549;
  /* Capitals (lon, lat). A country with vendors and no entry here takes the middle of its own dots. */
  var CAP = { 'United States':[-77.04, 38.9], 'China':[116.4, 39.9], 'France':[2.35, 48.86], 'Germany':[13.4, 52.52],
    'Netherlands':[4.9, 52.37], 'South Korea':[126.98, 37.57], 'United Kingdom':[-0.13, 51.51], 'Japan':[139.69, 35.69],
    'Singapore':[103.8, 1.35], 'Italy':[12.5, 41.9], 'Russia':[37.62, 55.75], 'India':[77.2, 28.6], 'Luxembourg':[6.13, 49.61],
    'Canada':[-75.7, 45.4], 'Israel':[35.2, 31.8], 'Spain':[-3.7, 40.42], 'Switzerland':[7.45, 46.95], 'Sweden':[18.07, 59.33],
    'Finland':[24.94, 60.17], 'Ireland':[-6.26, 53.35], 'Australia':[149.13, -35.28], 'Brazil':[-47.88, -15.79], 'Taiwan':[121.56, 25.03],
    'United Arab Emirates':[54.37, 24.45], 'Saudi Arabia':[46.72, 24.71], 'Poland':[21.01, 52.23], 'Norway':[10.75, 59.91],
    'Denmark':[12.57, 55.68], 'Belgium':[4.35, 50.85], 'Austria':[16.37, 48.21], 'Indonesia':[106.85, -6.21], 'Vietnam':[105.85, 21.03],
    'Greece':[23.73, 37.98], 'Estonia':[24.75, 59.44], 'Bulgaria':[23.32, 42.7], 'Mexico':[-99.13, 19.43], 'Turkey':[32.85, 39.93] };
  /* One palette for every map. In the browser the tokens; in the static header pictures their values. */
  var TOK = { land:'var(--l5)', lit:'var(--l2)', mark:'var(--l1)', lead:'var(--l3)' };
  var HEX = { land:'#7D848F', lit:'#E3E3E3', mark:'#FFFFFF', lead:'#A6ACB6' };
  var SPEC = { landR:1.75, litR:2.1, landO:.3, litO:.82, ringFillO:.05, ringStrokeO:.5, leadO:.7 };
  function proj(lon, lat){ return [680 + 4 * lon, 338 - 4 * lat]; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function int(v){ return Number(v).toLocaleString('en-US'); }
  function shr(v, t){ var x = 100 * v / t; return x < .05 ? '&lt;0.1%' : x.toFixed(1) + '%'; }

  function cells(dots){
    if(dots._c) return dots._c;
    var out = [];
    dots.enc.split(';').forEach(function(t){ var a = t.split(','); out.push([+a[0] * 9 + 4.5, +a[1] * 9 + 4.5, dots.names[+a[2]] || '']); });
    return (dots._c = out);
  }
  function place(dots, name){
    var c = CAP[name]; if(c) return proj(c[0], c[1]);
    var xs = 0, ys = 0, n = 0; cells(dots).forEach(function(d){ if(d[2] === name){ xs += d[0]; ys += d[1]; n++; } });
    return n ? [xs / n, ys / n] : null;
  }
  /* Marker size from the country's share of all SKUs: the ring by its square root, so area follows share. */
  function size(f){ var q = Math.sqrt(Math.max(0, f)); return { ring:6 + 26 * q, core:2.4 + 3.2 * q }; }

  /* The SVG. opt: { colors: TOK | HEX, viewBox, scaleDots (header pictures), marks (default true), extra (markup on top) } */
  function svg(dots, countries, opt){
    opt = opt || {}; var C = opt.colors || TOK, k = opt.dotScale || 1;
    var list = (countries || []).filter(function(c){ return +c.vendors > 0; });
    var tot = list.reduce(function(a, c){ return a + +c.skus; }, 0) || 1, lit = {};
    list.forEach(function(c){ lit[c.country] = 1; });
    var land = '', on = '';
    cells(dots).forEach(function(d){
      if(lit[d[2]]) on += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + (SPEC.litR * k) + '"/>';
      else land += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + (SPEC.landR * k) + '"/>';
    });
    var h = '<g fill="' + C.land + '" fill-opacity="' + SPEC.landO + '">' + land + '</g><g fill="' + C.lit + '" fill-opacity="' + SPEC.litO + '">' + on + '</g>';
    h += '<g class="asm-leads" stroke="' + C.lead + '" stroke-opacity="' + SPEC.leadO + '" fill="' + C.lead + '"></g>';
    if(opt.marks !== false){
      h += '<g class="asm-marks">';
      list.slice().sort(function(a, b){ return b.skus - a.skus; }).forEach(function(c){
        var p = place(dots, c.country); if(!p) return; var s = size(c.skus / tot), m = opt.markScale || 1;
        h += '<g><title>' + esc(c.country + ': ' + shr(c.skus, tot).replace('&lt;', '<') + ' of SKUs, ' + c.vendors + ' vendor' + (+c.vendors === 1 ? '' : 's')) + '</title>'
          + '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (s.ring * m).toFixed(1) + '" fill="' + C.mark + '" fill-opacity="' + SPEC.ringFillO + '" stroke="' + C.mark + '" stroke-opacity="' + SPEC.ringStrokeO + '" stroke-width="1" vector-effect="non-scaling-stroke"/>'
          + '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (s.core * m).toFixed(1) + '" fill="' + C.mark + '"/></g>';
      });
      h += '</g>';
    }
    if(opt.extra) h += opt.extra;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (opt.viewBox || ('0 0 ' + W + ' ' + H)) + '"' + (opt.par ? ' preserveAspectRatio="' + opt.par + '"' : '')
      + (opt.label ? ' role="img" aria-label="' + esc(opt.label) + '"' : ' aria-hidden="true"') + '>' + h + '</svg>';
  }

  /* The marker key: three markers at small, middle and large shares. */
  function legend(){
    var a = size(.02), b = size(.2), c = size(.7), s = .46;
    function m(x, z){ return '<circle cx="' + x + '" cy="15" r="' + (z.ring * s).toFixed(1) + '" class="asm-kr"/><circle cx="' + x + '" cy="15" r="' + (z.core * s).toFixed(1) + '" class="asm-kc"/>'; }
    return '<span class="asm-key"><svg viewBox="0 0 64 30" aria-hidden="true">' + m(6, a) + m(22, b) + m(48, c) + '</svg><span>Marker size: share of SKUs</span></span>';
  }

  /* Labels: country, then its share of SKUs and vendors, each on a lead, in the first free place. */
  function labels(box, dots, list, tot){
    var layer = box.querySelector('.asm-l'), leads = box.querySelector('.asm-leads'), sv = box.querySelector('svg');
    if(!layer || !leads || !sv || getComputedStyle(layer).display === 'none') return 0;
    var sc = sv.getBoundingClientRect().width / W; if(!sc) return 0;
    var placed = [], marks = [], miss = 0, K = W / 1016;
    list.forEach(function(c){ var p = place(dots, c.country); if(p) marks.push({ x:p[0], y:p[1], r:size(c.skus / tot).ring + 2 }); });
    layer.innerHTML = ''; leads.innerHTML = '';
    list.forEach(function(c){
      var p = place(dots, c.country); if(!p) return;
      var el = document.createElement('span'); el.className = 'asm-lb';
      el.innerHTML = '<span class="n">' + esc(c.country.toUpperCase()) + '</span><span class="r"><span class="v">' + shr(c.skus, tot) + '</span> of SKUs<span class="s"> &middot; </span><span class="v">' + int(c.vendors) + '</span> vendor' + (+c.vendors === 1 ? '' : 's') + '</span>';
      layer.appendChild(el);
      var bw = el.offsetWidth / sc, bh = el.offsetHeight / sc, g = size(c.skus / tot).ring + 4, hit = null;
      var o = [[0, 12, 'b'], [0, -12, 't'], [14, 0, 'r'], [-14, 0, 'l'], [0, 40, 'b'], [0, -40, 't'], [46, 0, 'r'], [-46, 0, 'l'], [30, 26, 'r'], [-30, 26, 'l'],
               [30, -26, 'r'], [-30, -26, 'l'], [-80, 0, 'l'], [80, 0, 'r'], [0, -70, 't'], [0, 70, 'b'], [-120, 0, 'l'], [-120, -40, 'l'], [-120, 30, 'l'],
               [-60, -60, 'l'], [0, -100, 't'], [-170, 0, 'l'], [-170, -50, 'l'], [120, -50, 'r'], [170, 0, 'r'], [170, 40, 'r']];
      for(var i = 0; i < o.length && !hit; i++){
        var dx = o[i][0] * K, dy = o[i][1] * K, sd = o[i][2], L, T;
        if(sd === 'b'){ L = p[0] - bw / 2; T = p[1] + g + dy; }
        else if(sd === 't'){ L = p[0] - bw / 2; T = p[1] - g + dy - bh; }
        else if(sd === 'r'){ L = p[0] + g + dx; T = p[1] + dy - bh / 2; }
        else { L = p[0] - g + dx - bw; T = p[1] + dy - bh / 2; }
        var R = { l:L - 4, t:T - 4, r:L + bw + 4, b:T + bh + 4 };
        if(R.l < 0 || R.r > W || R.t < 0 || R.b > H) continue;
        var bad = placed.some(function(q){ return R.l < q.r && q.l < R.r && R.t < q.b && q.t < R.b; })
          || marks.some(function(m){ return m.x + m.r > R.l && m.x - m.r < R.r && m.y + m.r > R.t && m.y - m.r < R.b; });
        if(!bad) hit = { L:L, T:T, R:R, side:sd };
      }
      if(!hit){ layer.removeChild(el); miss++; return; }
      placed.push(hit.R);
      el.style.left = (hit.L / W * 100).toFixed(3) + '%'; el.style.top = (hit.T / H * 100).toFixed(3) + '%';
      var ex = hit.side === 'r' ? hit.L : hit.side === 'l' ? hit.L + bw : p[0],
          ey = hit.side === 'b' ? hit.T : hit.side === 't' ? hit.T + bh : Math.max(hit.T, Math.min(p[1], hit.T + bh));
      var d = Math.hypot(ex - p[0], ey - p[1]) || 1, r0 = size(c.skus / tot).ring, sx = p[0] + (ex - p[0]) / d * r0, sy = p[1] + (ey - p[1]) / d * r0;
      if(d > r0 + 3) leads.insertAdjacentHTML('beforeend', '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/><circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="1.3"/>');
    });
    return miss;
  }

  var CSS = '.asm{display:flex;flex-direction:column;gap:var(--s5)}.asm-w{position:relative}.asm-w>svg{display:block;width:100%;height:auto}'
    + '.asm-l{position:absolute;inset:0;pointer-events:none}'
    + '.asm-lb{position:absolute;font-family:var(--font-sans);white-space:nowrap;background:rgba(24,26,31,.9);border:1px solid var(--border);border-radius:4px;padding:4px 8px;line-height:14px}'
    + '.asm-lb .n{display:block;font-size:var(--fs-label);font-weight:600;letter-spacing:.4px;color:var(--l2)}'
    + '.asm-lb .r{display:block;margin-top:2px;font-size:var(--fs-label);color:var(--l4);font-variant-numeric:tabular-nums}.asm-lb .v{color:var(--l1);font-weight:600}.asm-lb .s{color:var(--l5)}'
    + '.asm-list{display:none;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--s4) var(--s5)}.asm-list>div{display:flex;flex-direction:column;gap:2px;min-width:0}'
    + '.asm-list b{font-size:13px;font-weight:600;color:var(--l2)}.asm-list span{font-size:12px;color:var(--l4);font-variant-numeric:tabular-nums}'
    + '.asm.asm-all .asm-list{display:grid}'
    + '.asm-key{display:inline-flex;align-items:center;gap:var(--s2);font-size:var(--fs-label);color:var(--l4)}.asm-key svg{width:64px;height:30px;flex-shrink:0}'
    + '.asm-kr{fill:var(--l1);fill-opacity:.05;stroke:var(--l1);stroke-opacity:.5;stroke-width:1}.asm-kc{fill:var(--l1)}'
    + '.asm-bd{position:absolute;inset:0;pointer-events:none}.asm-bd>svg{display:block;width:100%;height:100%}'
    + '@media (max-width:991px){.asm-l,.asm .asm-leads{display:none}.asm-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}}'
    + '@media (max-width:767px){.asm-list{grid-template-columns:repeat(2,minmax(0,1fr))}}';
  function css(){ if(document.getElementById('asmCss')) return; var s = document.createElement('style'); s.id = 'asmCss'; s.textContent = CSS; document.head.appendChild(s); }

  var SRC = (root.document && document.currentScript && document.currentScript.src) || '', DOTS = null;
  function dotsP(){
    if(DOTS) return DOTS;
    var u = SRC ? SRC.replace(/\/site\/[^\/]*$/, '/site/data/world-dots.json') : 'site/data/world-dots.json';
    return (DOTS = fetch(u).then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }));
  }
  function render(el, cov, opt){
    opt = opt || {}; css(); if(!el) return Promise.resolve();
    var list = ((cov && cov.countries) || []).filter(function(c){ return +c.vendors > 0; }).map(function(c){ return { country:c.country, skus:+c.skus, vendors:+c.vendors }; })
      .sort(function(a, b){ return b.skus - a.skus; });
    var tot = list.reduce(function(a, c){ return a + c.skus; }, 0) || 1;
    return dotsP().then(function(dots){
      if(opt.mode === 'backdrop'){
        el.classList.add('asm-bd');
        el.innerHTML = svg(dots, list, { viewBox:'0 -115 ' + W + ' 780', par:'xMidYMid slice' });
        return;
      }
      el.classList.add('asm');
      var s = cov && cov.summary || {};
      el.innerHTML = '<div class="asm-w">' + svg(dots, list, { label:'Countries where tracked vendors are headquartered: ' + list.length + ' countries, each marked on its capital and sized by its share of SKUs' })
        + '<div class="asm-l"></div></div><div class="asm-list">' + list.map(function(c){ return '<div><b>' + esc(c.country) + '</b><span>' + shr(c.skus, tot) + ' of SKUs &middot; ' + int(c.vendors) + ' vendor' + (c.vendors === 1 ? '' : 's') + '</span></div>'; }).join('') + '</div>';
      var sv = el.querySelector('svg'), run = function(){ el.classList.toggle('asm-all', labels(el, dots, list, tot) > 0); };
      run();
      if(root.ResizeObserver){ var lw = 0; new ResizeObserver(function(){ var w = sv.getBoundingClientRect().width; if(Math.abs(w - lw) > 4){ lw = w; run(); } }).observe(sv); }
    });
  }
  var API = { render:render, svg:svg, legend:legend, size:size, proj:proj, CAP:CAP, HEX:HEX, TOK:TOK, SPEC:SPEC, W:W, H:H };
  if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.ASMap = API;
})(typeof window !== 'undefined' ? window : this);
