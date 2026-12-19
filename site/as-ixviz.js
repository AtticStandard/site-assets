/* Indexes page charts, December 16, 2026.
   Index behavior: each row becomes a strip with every published index as a dot on one
   scale and the selected index lit, with its rank under the strip.
   Index composition: four stacked grey bars in a 2 x 2 grid (model origin, vendor base,
   vendor type, vendors per model), labelled on the bar: groups of 8% or more above,
   the smaller groups together below; any label that would collide joins the group below.
   Market KPIs: all nine on one 0 to 100% strip, a dot at the value and the middle half
   shaded where it is measured.
   The card draws first; this script redraws its three blocks from the published data,
   and leaves the card's own drawing in place if the data cannot be read. */
(function(){
  var API = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1', KEY = 'sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';
  var NS = 'http://www.w3.org/2000/svg';
  function get(p){ return fetch(API + p, { headers:{ apikey:KEY } }).then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function f1(v){ return (+v).toFixed(1); }
  function ord(n){ var t = n % 100; return n + (t >= 11 && t <= 13 ? 'th' : ({ 1:'st', 2:'nd', 3:'rd' }[n % 10] || 'th')); }
  var DATE = null;
  function date(){
    if(DATE) return DATE;
    DATE = Promise.resolve((window.AS && window.AS.activeDate) || get('/site_config?id=eq.1&select=active_date').then(function(c){ return c[0].active_date; }))
      .then(function(d){ return String(d).slice(0, 10); });
    return DATE;
  }

  /* ---------- styles ---------- */
  var css = ''
    + '#atomIC .ixv-flat{margin:0 0 var(--s5);font-size:var(--fs-ui);color:var(--l4)}'
    + '#atomIC .ixv-sw{flex:1 1 0;min-width:60px;display:flex;flex-direction:column;gap:2px;padding-top:9px}'
    + '#atomIC .bh-r.ixv-r{align-items:flex-start}'
    + '#atomIC .bh .ixv-st{display:block;width:100%;height:20px;overflow:visible;margin-top:-9px}'
    + '#atomIC .ixv-rk{margin:0;padding-left:1px;font-size:var(--fs-label);line-height:1.4;color:var(--l4);font-variant-numeric:tabular-nums}'
    + '#atomIC .ixv-key{display:inline-flex;align-items:center;gap:var(--s4);flex-wrap:wrap;font-size:var(--fs-ui);color:var(--l4)}'
    + '#atomIC .ixv-key span{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}'
    + '#atomIC .ixv-key i{display:inline-block;border-radius:50%}'
    + '#atomIC .ixv-cmp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s6) var(--s6)}'
    + '#atomIC .ixv-c{min-width:0;display:flex;flex-direction:column;gap:var(--s4)}'
    + '#atomIC .ixv-plot{display:flex;flex-direction:column;gap:6px}'
    + '#atomIC .ixv-lr{display:flex;gap:4px;min-height:40px}'
    + '#atomIC .ixv-lr.ixv-up{align-items:flex-end}'
    + '#atomIC .ixv-lr>div{min-width:0;display:flex}'
    + '#atomIC .ixv-bar{display:flex;gap:4px}'
    + '#atomIC .ixv-bar i{display:block;height:14px;border-radius:3px;min-width:3px}'
    + '#atomIC .ixv-l{display:flex;flex-direction:column;white-space:nowrap;line-height:1.3}'
    + '#atomIC .ixv-l.L{align-items:flex-start;text-align:left;padding-left:7px;border-left:1px solid var(--axis)}'
    + '#atomIC .ixv-l.R{align-items:flex-end;text-align:right;padding-right:7px;border-right:1px solid var(--axis);margin-left:auto}'
    + '#atomIC .ixv-l span{font-size:var(--fs-ui);color:var(--l4)}'
    + '#atomIC .ixv-l b{font-size:15px;font-weight:600;color:var(--l1);font-variant-numeric:tabular-nums}'
    + '#atomIC .ixv-note{margin:var(--s4) 0 0;font-size:var(--fs-ui);line-height:1.5;color:var(--l4)}'
    + '#atomMK .mk-bar.ixv-mb{height:auto;background:none;overflow:visible}'
    + '#atomMK .ixv-ks{display:block;width:100%;height:24px;overflow:visible}'
    + '@media (max-width:767px){#atomIC .ixv-cmp{grid-template-columns:minmax(0,1fr)}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- index behavior ---------- */
  var BH = null, MEAS = ['dispersion', 'concentration_pct', 'repricing_pct', 'volatility_pct'], DIR = { Input:'Input', Cached:'Cached Input', Output:'Output' };
  function bhData(){
    if(!BH) BH = date().then(function(d){ return get('/index_behaviour_snapshot?date=eq.' + d + '&select=index_code,direction,dispersion,concentration_pct,repricing_pct,volatility_pct'); });
    return BH;
  }
  function strip(W, vals, me, lo, hi){
    var x = function(v){ return 7 + (hi > lo ? (v - lo) / (hi - lo) : .5) * (W - 14); };
    var o = '<line x1="7" x2="' + (W - 7) + '" y1="10" y2="10" stroke="var(--border)" stroke-width="1"/>';
    vals.forEach(function(v){ o += '<circle cx="' + x(v).toFixed(1) + '" cy="10" r="3.5" fill="var(--bar-3)" fill-opacity=".8"/>'; });
    o += '<circle cx="' + x(me).toFixed(1) + '" cy="10" r="7.5" fill="none" stroke="var(--l1)" stroke-opacity=".35"/><circle cx="' + x(me).toFixed(1) + '" cy="10" r="4.5" fill="var(--l1)"/>';
    return o;
  }
  function behaviour(card, code){
    var bh = card.querySelector('.bh:not(.cmp)'); if(!bh || bh.dataset.ixv === code) return;
    bhData().then(function(rows){
      if(!bh.isConnected) return;
      var cols = [].slice.call(bh.children), done = 0;
      cols.forEach(function(col, ci){
        var m = MEAS[ci]; if(!m) return;
        var all = rows.map(function(r){ return r[m]; }).filter(function(v){ return v != null; }).map(Number);
        if(!all.length) return;
        var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
        [].slice.call(col.querySelectorAll('.bh-r')).forEach(function(r){
          var dn = (r.querySelector('.bh-dir') || {}).textContent, d = DIR[(dn || '').trim()]; if(!d) return;
          var same = rows.filter(function(x){ return x.direction === d && x[m] != null; });
          var mine = same.filter(function(x){ return x.index_code === code; })[0]; if(!mine) return;
          var me = Number(mine[m]), others = same.filter(function(x){ return x !== mine; }).map(function(x){ return Number(x[m]); });
          var rank = others.filter(function(v){ return v > me; }).length + 1, n = others.length + 1;
          var bar = r.querySelector('.bh-bar'); if(!bar) return;
          var sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'ixv-st'); sv.setAttribute('role', 'img');
          sv.setAttribute('aria-label', dn + ': ' + (r.querySelector('.bh-v') || {}).textContent + ', ' + ord(rank) + ' of ' + n + ' indexes');
          sv._d = [others, me, lo, hi];
          var sw = document.createElement('span'); sw.className = 'ixv-sw'; sw.appendChild(sv);
          var rk = document.createElement('span'); rk.className = 'ixv-rk'; rk.textContent = ord(rank) + ' of ' + n + ' indexes'; sw.appendChild(rk);
          bar.replaceWith(sw); r.classList.add('ixv-r');
          done++;
        });
        var sc = col.querySelector('.bh-sc'); if(sc) sc.remove();
      });
      if(done){
        var note = bh.parentElement.querySelector('.sec-note');
        if(note) note.innerHTML = '<span class="ixv-key"><span><i style="width:9px;height:9px;background:var(--l1)"></i>This index</span><span><i style="width:7px;height:7px;background:var(--bar-3)"></i>Every other published index</span></span>';
        bh.dataset.ixv = code; drawStrips(bh);
      }
    }).catch(function(e){ console.error('Attic Standard behavior strips unavailable:', e); });
  }
  function drawStrips(root){
    [].slice.call(root.querySelectorAll('svg.ixv-st')).forEach(function(sv){
      var W = Math.round(sv.getBoundingClientRect().width); if(W < 60 || W === sv._w) return;
      sv._w = W; sv.setAttribute('viewBox', '0 0 ' + W + ' 20');
      sv.innerHTML = strip(W, sv._d[0], sv._d[1], sv._d[2], sv._d[3]);
    });
  }

  /* ---------- index composition ---------- */
  var TONES = ['var(--bar-1)', 'var(--bar-2)', 'var(--bar-3)', 'var(--bar-4)', 'var(--bar-5)'], TH = 8;
  var TYPE = { 'Inference Platforms':'Inference platforms', 'Cloud Marketplaces':'Cloud marketplaces', 'Model Developers':'Model developers', 'Neocloud':'Neoclouds', 'Neoclouds':'Neoclouds' };
  var DEPTH = { 1:'Single vendor', 2:'Two vendors', 3:'Three to five', 4:'Six or more' };
  function topN(list, n){
    list = list.slice().sort(function(a, b){ return b.v - a.v; });
    if(list.length <= n + 1) return list;
    var rest = list.slice(n).reduce(function(a, x){ return a + x.v; }, 0);
    return list.slice(0, n).concat([{ n:'Other', v:rest }]);
  }
  function block(title, desc, parts){
    parts = parts.map(function(p, i){ return { n:p.n, v:p.v, t:TONES[i] || TONES[4] }; });
    var c = document.createElement('div'); c.className = 'ixv-c';
    c.innerHTML = '<div><div class="bh-t">' + esc(title) + '</div><div class="bh-d">' + esc(desc) + '</div></div>'
      + '<div class="ixv-plot"><div class="ixv-lr ixv-up"></div><div class="ixv-bar" role="img"></div><div class="ixv-lr ixv-dn"></div></div>';
    var up = c.querySelector('.ixv-up'), bar = c.querySelector('.ixv-bar');
    bar.setAttribute('aria-label', title + ': ' + parts.map(function(p){ return p.n + ' ' + f1(p.v) + ' percent'; }).join(', '));
    parts.forEach(function(p, i){
      var seg = document.createElement('i'); seg.style.flex = p.v + ' 1 0'; seg.style.background = p.t; seg.title = p.n + ' ' + f1(p.v) + '%'; bar.appendChild(seg);
      var cell = document.createElement('div'); cell.style.flex = p.v + ' 1 0'; cell._p = p; cell._i = i; up.appendChild(cell);
    });
    c._parts = parts;
    return c;
  }
  function label(p, side){ return '<div class="ixv-l ' + side + '"><span>' + esc(p.n) + '</span><b>' + f1(p.v) + '%</b></div>'; }
  function labelDown(list){
    var v = list.reduce(function(a, p){ return a + p.v; }, 0);
    return '<div class="ixv-l R"><b>' + f1(v) + '%</b><span>' + esc(list.map(function(p){ return p.n; }).join(', ')) + '</span></div>';
  }
  /* Labels go above where they fit; the rest join one label below the bar's end. */
  function placeLabels(c){
    var parts = c._parts, up = c.querySelector('.ixv-up'), dn = c.querySelector('.ixv-dn'), cells = [].slice.call(up.children);
    var below = parts.filter(function(p){ return p.v < TH; });
    cells.forEach(function(cell){ cell.innerHTML = ''; });
    var above = parts.filter(function(p){ return p.v >= TH; });
    var last = parts.length - 1;
    above.forEach(function(p){ var cell = cells[parts.indexOf(p)]; cell.innerHTML = label(p, parts.indexOf(p) === last ? 'R' : 'L'); if(parts.indexOf(p) === last) cell.style.justifyContent = 'flex-end'; });
    /* The group below is always the tail of the bar: a label that collides takes every
       segment after it down with it, so the label below always names the bar's end. */
    for(var guard = 0; guard < 8; guard++){
      var hit = null, shown = cells.filter(function(cl){ return cl.firstChild; });
      for(var k = 0; k < shown.length - 1 && !hit; k++){
        var a = shown[k].firstChild.getBoundingClientRect(), b = shown[k + 1].firstChild.getBoundingClientRect();
        if(a.right + 8 > b.left) hit = shown[k + 1];
      }
      var lastShown = shown[shown.length - 1];
      if(!hit && lastShown){ var r = lastShown.firstChild.getBoundingClientRect(), u = up.getBoundingClientRect(); if(r.right > u.right + 1 || r.left < u.left - 1) hit = lastShown; }
      if(!hit) break;
      for(var q = hit._i; q < cells.length; q++){ cells[q].innerHTML = ''; if(below.indexOf(parts[q]) < 0) below.push(parts[q]); }
    }
    var first = Math.min.apply(null, below.map(function(p){ return parts.indexOf(p); }).concat([parts.length]));
    for(var q2 = first; q2 < parts.length; q2++){ cells[q2].innerHTML = ''; if(below.indexOf(parts[q2]) < 0) below.push(parts[q2]); }
    below.sort(function(a, b){ return parts.indexOf(a) - parts.indexOf(b); });
    dn.innerHTML = below.length ? labelDown(below) : '';
    dn.style.display = below.length ? '' : 'none';
  }
  function composition(card, code){
    var cmp = card.querySelector('.bh.cmp'); if(!cmp || cmp.dataset.ixv === code) return;
    cmp.dataset.ixv = code;
    date().then(function(d){
      return Promise.all([
        get('/index_values?index_code=eq.' + encodeURIComponent(code) + '&date=eq.' + d + '&select=composition_origin,composition_country,composition_type'),
        get('/v_index_vendor_depth?index_code=eq.' + encodeURIComponent(code) + '&date=eq.' + d + '&select=bucket,skus,share_pct').catch(function(){ return []; })
      ]);
    }).then(function(r){
      var row = r[0][0], depth = r[1]; if(!row || !cmp.isConnected) throw new Error('no composition');
      var og = (row.composition_origin || []), unk = og.filter(function(x){ return /unknown|unconfirmed/i.test(x.country); }).reduce(function(a, x){ return a + Number(x.share_pct); }, 0);
      var blocks = [];
      var o = topN(og.filter(function(x){ return !/unknown|unconfirmed/i.test(x.country); }).map(function(x){ return { n:x.country, v:Number(x.share_pct) }; }), 4);
      if(o.length) blocks.push(block('Model origin', 'Country where each model was built, by share of SKUs', o));
      var b = topN((row.composition_country || []).map(function(x){ return { n:x.country, v:Number(x.share_pct) }; }), 4);
      if(b.length) blocks.push(block('Vendor base', 'Country where each selling vendor is based, by share of SKUs', b));
      var t = (row.composition_type || []).map(function(x){ return { n:TYPE[x.vendor_type] || x.vendor_type, v:Number(x.share_pct) }; }).sort(function(a, b){ return b.v - a.v; });
      if(t.length) blocks.push(block('Vendor type', 'Kind of vendor selling each SKU, by share of SKUs', t));
      var dp = depth.slice().sort(function(a, b){ return a.bucket - b.bucket; }).map(function(x){ return { n:DEPTH[x.bucket] || x.bucket, v:Number(x.share_pct) }; });
      if(dp.length) blocks.push(block('Vendors per model', 'Number of vendors selling each SKU’s model, by share of SKUs', dp));
      [].slice.call(cmp.parentElement.querySelectorAll(':scope > .ixv-cmp, :scope > .ixv-note')).forEach(function(n){ n.remove(); });
      var wrap = document.createElement('div'); wrap.className = 'ixv-cmp';
      blocks.forEach(function(x){ wrap.appendChild(x); });
      var cs = getComputedStyle(cmp); wrap.style.marginTop = cs.marginTop; wrap.style.marginBottom = cs.marginBottom;
      cmp.style.display = 'none'; cmp.insertAdjacentElement('afterend', wrap);
      if(unk > 0){
        var note = document.createElement('p'); note.className = 'ixv-note';
        note.textContent = 'Model origin is confirmed for ' + (100 - Number(f1(unk))).toFixed(1) + '% of SKUs.';
        wrap.insertAdjacentElement('afterend', note);
      }
      cmp._ixv = wrap; layoutCmp(wrap);
    }).catch(function(e){ cmp.dataset.ixv = ''; console.error('Attic Standard composition bars unavailable:', e); });
  }
  function layoutCmp(wrap){ [].slice.call(wrap.querySelectorAll('.ixv-c')).forEach(placeLabels); }

  /* ---------- market KPIs ---------- */
  var KP = null;
  function kpiData(){
    if(!KP) KP = Promise.all([get('/kpi_registry?select=kpi_code,kpi_title'), date()]).then(function(r){
      return get('/kpi_market_snapshot?select=kpi_code,value,p25,p75&date=eq.' + r[1]).then(function(s){
        var by = {}; s.forEach(function(x){ by[x.kpi_code] = x; });
        var t = {}; r[0].forEach(function(k){ t[String(k.kpi_title).trim()] = by[k.kpi_code]; });
        return t;
      });
    });
    return KP;
  }
  var BAND = { 'Caching Discount':1, 'Repricing Depth':1, 'Multi-Vendor Spread':1 };
  function kstrip(W, v, b){
    var x = function(q){ return 7 + Math.max(0, Math.min(100, q)) / 100 * (W - 14); }, o = '';
    o += '<line x1="7" x2="' + (W - 7) + '" y1="12" y2="12" stroke="var(--border)" stroke-width="2" stroke-linecap="round"/>';
    [0, 25, 50, 75, 100].forEach(function(t){ o += '<line x1="' + x(t).toFixed(1) + '" x2="' + x(t).toFixed(1) + '" y1="8" y2="16" stroke="var(--axis)" stroke-width="1"/>'; });
    if(b) o += '<rect x="' + x(b[0]).toFixed(1) + '" y="6" width="' + Math.max(x(b[1]) - x(b[0]), 3).toFixed(1) + '" height="12" rx="2" fill="var(--l1)" fill-opacity=".16"/>';
    o += '<circle cx="' + x(v).toFixed(1) + '" cy="12" r="8" fill="none" stroke="var(--l1)" stroke-opacity=".35"/><circle cx="' + x(v).toFixed(1) + '" cy="12" r="5" fill="var(--l1)"/>';
    return o;
  }
  function kpis(){
    var mk = document.getElementById('atomMK'); if(!mk) return;
    var cells = [].slice.call(mk.querySelectorAll('.mk-grid > div')).filter(function(c){ return c.querySelector('.mk-bar') && !c.querySelector('.ixv-ks'); });
    if(!cells.length) return;
    kpiData().then(function(T){
      cells.forEach(function(c){
        var t = (c.querySelector('.mk-t') || {}).textContent, k = T[(t || '').trim()], bar = c.querySelector('.mk-bar'); if(!k || !bar || k.value == null) return;
        var v = Number(k.value), b = BAND[t.trim()] && k.p25 != null && k.p75 != null ? [Number(k.p25), Number(k.p75)] : null;
        var sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'ixv-ks'); sv.setAttribute('role', 'img');
        sv.setAttribute('aria-label', t + ': ' + f1(v) + ' percent' + (b ? ', middle half ' + f1(b[0]) + ' to ' + f1(b[1]) + ' percent' : ''));
        sv._d = [v, b]; bar.innerHTML = ''; bar.classList.add('ixv-mb'); bar.appendChild(sv);
      });
      drawK();
    }).catch(function(e){ console.error('Attic Standard KPI strips unavailable:', e); });
  }
  function drawK(){
    [].slice.call(document.querySelectorAll('#atomMK svg.ixv-ks')).forEach(function(sv){
      var W = Math.round(sv.getBoundingClientRect().width); if(W < 60 || W === sv._w) return;
      sv._w = W; sv.setAttribute('viewBox', '0 0 ' + W + ' 24'); sv.innerHTML = kstrip(W, sv._d[0], sv._d[1]);
    });
  }

  /* ---------- an index that has not moved since its base (December 19, 2026) ----------
     When every price component of the selected index has stood at 100.00 at every publication since
     its base, a note under the details row says so, so the flat line reads as measured, not missing. */
  var FLAT = {};
  function flat(card, code){
    function show(base){
      var all = document.querySelectorAll('#atomIC .ixv-flat'), note = all[0] || null;
      for(var i = 1; i < all.length; i++) all[i].remove();
      if(!base){ if(note) note.remove(); return; }
      if(!note){ note = document.createElement('p'); note.className = 'as-note ixv-flat'; }
      var at = document.querySelector('#atomIC .isel-meta');
      if(at && note.previousElementSibling !== at) at.parentNode.insertBefore(note, at.nextSibling);
      var d = window.AS && AS.fmtDate ? AS.fmtDate(base) : base;
      note.textContent = 'No list price in this index has changed since its ' + d + ' base, so every price component stands at 100.0.';
    }
    if(code in FLAT){ show(FLAT[code]); return; }
    get('/v_index_rebased?index_code=eq.' + encodeURIComponent(code) + '&select=date,level&order=date.asc').then(function(rows){
      var still = rows.length > 1 && rows.every(function(r){ return Math.abs(+r.level - 100) < 0.005; });
      FLAT[code] = still ? rows[0].date : null;
      var now = document.getElementById('selCode'); if(!now || now.textContent.trim() === code) show(FLAT[code]);
    }).catch(function(){ FLAT[code] = null; });
  }

  /* ---------- wiring ---------- */
  function run(){
    var card = document.getElementById('atom-index-card'), codeEl = document.getElementById('selCode');
    if(card && codeEl){ var code = codeEl.textContent.trim(); if(code){ behaviour(card, code); composition(card, code); flat(card, code); } }
    kpis();
  }
  var tm = 0; function soon(){ clearTimeout(tm); tm = setTimeout(run, 60); }
  function start(){
    var ic = document.getElementById('atomIC'), mk = document.getElementById('atomMK');
    if(ic) new MutationObserver(function(ms){ if(ms.some(function(m){ return [].slice.call(m.addedNodes).some(function(n){ return n.nodeType === 1 && !/ixv-/.test(n.className || '') && !(n.closest && n.closest('.ixv-cmp')) && n.tagName !== 'svg'; }); })) soon(); }).observe(ic, { childList:true, subtree:true });
    if(mk) new MutationObserver(soon).observe(mk, { childList:true, subtree:true });
    run();
    var rt = 0; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(function(){
      [].slice.call(document.querySelectorAll('#atomIC .bh')).forEach(drawStrips);
      [].slice.call(document.querySelectorAll('#atomIC .ixv-cmp')).forEach(layoutCmp); drawK();
    }, 140); });
    if(mk) mk.addEventListener('click', function(e){ if(e.target.closest('.mk-tab')) setTimeout(drawK, 0); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
