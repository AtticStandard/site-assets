/* COVERAGE PAGE (staging): every figure, table and the vendor directory filled from the
   published coverage payload (get_coverage_page), the channel toggles and search, the vendor
   assessments, the contents highlight and the request form (Web3forms, like the contact
   drawer). The markup carries the November 9, 2026 figures, so the page reads correctly
   even if the data cannot be loaded. */
(function(){
  'use strict';
  var SRC = (document.currentScript && document.currentScript.src) || '';
  var API = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1/rpc/get_coverage_page', KEY = 'sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';
  var MONTH = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var CH = { 'Model Developer':['Model developer','Model developers','Their own models, at their own list price','#C9CDD3',0],
             'Cloud Marketplace':['Cloud marketplace','Cloud marketplaces','Many developers&rsquo; models inside a cloud catalog','#9AA0A8',1],
             'Inference Platform':['Inference platform','Inference platforms','Hosted open and licensed models across modalities','#7D848F',2],
             'Neocloud':['Neocloud','Neoclouds','Inference on their own GPU capacity','#5C626B',3] };
  var UNITS = { Multimodal:'Per 1,000 tokens: input, cached input, output', Text:'Per 1,000 tokens: input, cached input, output',
                Image:'Per image, per megapixel, per generation, per step', Video:'Per second, per video, per megapixel',
                Audio:'Per minute, per 1,000 tokens', Voice:'Per 1,000 characters, per 1,000 tokens' };
  var MIXC = { Multimodal:'var(--bar-1)', Video:'var(--bar-2)', Text:'var(--bar-3)', Image:'var(--bar-4)', Audio:'var(--bar-5)', Voice:'var(--bar-6)' };
  var IXN = { TXT:'Text', MML:'Multimodal', IMG:'Image', IMP:'Image by area', VID:'Video', VDC:'Video by clip', AUD:'Speech to text', VOC:'Text to speech',
              EMB:'Embeddings', DEV:'Model developers', CLD:'Cloud marketplaces', PLT:'Inference platforms', NCL:'Neoclouds', FLG:'Flagship', COR:'Core',
              CMP:'Compact', PRP:'Unpublished weights', OSS:'Published weights', OWC:'Restricted weights', USA:'United States', CHN:'China', RSN:'Reasoning', COD:'Coding' };
  var CUR = { EUR:', euros', CNY:', yuan' };
  var CHEV = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.6 L6 6.4 L11 1.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var LENS = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function int(n){ return Math.round(Number(n)).toLocaleString('en-US'); }
  function longDate(iso){ var p = String(iso).slice(0, 10).split('-'); return MONTH[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }
  function set(id, h){ var e = $(id); if(e) e.innerHTML = h; }
  /* Single-value bars follow the site's data marks: --bar on a --border-soft track, the value beside it. */
  function bar(frac, label){ return '<div class="cov-bar"><em><i style="width:' + (Math.max(frac, 0.004) * 100).toFixed(2) + '%"></i></em>' + (label != null ? '<span>' + label + '</span>' : '') + '</div>'; }
  /* Parts of a whole take --bar-1..4, ordered largest to smallest; a fifth part and beyond, darker still. */
  var RAMP = ['var(--bar-1)', 'var(--bar-2)', 'var(--bar-3)', 'var(--bar-4)', 'var(--bar-5)', 'var(--bar-6)'];
  /* Legend with values (site rule C), above the bar it keys. */
  function key(items){ return '<div class="as-lgv">' + items.map(function(it){ return '<span class="as-lg"><span class="as-lg-k k-bar" style="--k:' + it.c + '"></span>' + it.n + (it.v ? ' <b>' + it.v + '</b>' : '') + (it.note ? ' <span class="as-lg-n">' + it.note + '</span>' : '') + '</span>'; }).join('') + '</div>'; }
  function ixName(code){ var p = String(code).split(' '), n = IXN[p[1]] || p[1], c = CUR[p[2]] || '';
    return esc(n + c) + '&nbsp;<span class="cov-nw">(<a class="cov-ixc" href="/indexes?index=' + code.toLowerCase().replace(/\s+/g, '-') + '#atom-index-card">' + esc(code) + '</a>)</span>'; }
  function slug(v){ return v.slug || String(v.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function more(label, fn){ var d = document.createElement('div'); d.className = 'cov-more'; d.setAttribute('role', 'button'); d.tabIndex = 0; d.innerHTML = label + ' <span>&darr;</span>';
    d.addEventListener('click', fn); d.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); fn(); } }); return d; }

  /* ---------- the market ---------- */
  function glance(s){
    [s.Vendors, s.Pricing_Services, s.Models, s.SKUs, s.Countries, s.Indexes].forEach(function(v, i){ if(v != null && !isNaN(+v)) set('covG' + i, int(v)); });
  }
  function countries(list){
    var box = $('covCty'); if(!box || !list || !list.length) return;
    var mx = Math.max.apply(null, list.map(function(c){ return +c.share; })), h = '<div class="cov-h">Country</div><div class="cov-h cov-r cov-x">Vendors</div><div class="cov-h cov-r cov-x">Models</div><div class="cov-h cov-r">SKUs</div><div class="cov-h">Share of SKUs</div>';
    list.forEach(function(c, i){ var hd = i >= 6 ? ' cov-hide cov-xr' : '';
      h += '<div class="cov-nm' + hd + '">' + esc(c.country) + '</div><div class="cov-r cov-x' + hd + '">' + int(c.vendors) + '</div><div class="cov-r cov-x' + hd + '">' + int(c.models) + '</div><div class="cov-r cov-b' + hd + '">' + int(c.skus) + '</div><div class="' + hd.trim() + '">' + bar(c.share / mx, (+c.share).toFixed(1) + '%') + '</div>'; });
    box.innerHTML = h;
    if(list.length > 6){ var m = more('Show the other ' + (list.length - 6) + ' countries', function(){ [].slice.call(box.querySelectorAll('.cov-xr')).forEach(function(e){ e.classList.remove('cov-hide'); }); m.remove(); }); box.appendChild(m); }
  }
  function modalities(list){
    var box = $('covMod'); if(!box || !list || !list.length) return;
    var mx = Math.max.apply(null, list.map(function(m){ return +m.skus; })), h = '<div class="cov-h">Modality</div><div class="cov-h cov-x">Priced in</div><div class="cov-h">&nbsp;</div><div class="cov-h cov-r">SKUs</div>';
    list.forEach(function(m){ h += '<div class="cov-nm">' + esc(m.modality) + '</div><div class="cov-x">' + (UNITS[m.modality] || '') + '</div><div>' + bar(m.skus / mx) + '</div><div class="cov-r cov-b">' + int(m.skus) + '</div>'; });
    box.innerHTML = h;
  }
  function channels(list){
    if(!list || !list.length) return;
    /* Largest first, so the ramp reinforces the order; the table below follows the same order and swatches. */
    list = list.slice().sort(function(a, b){ return b.skus - a.skus; });
    var tot = list.reduce(function(a, c){ return a + +c.skus; }, 0), st = $('covStack'), box = $('covChn');
    if(st){
      st.innerHTML = list.map(function(c, i){ var k = CH[c.channel] || [c.channel, c.channel]; return '<div style="flex:' + c.skus + ';background:' + RAMP[i] + '" title="' + esc(k[1]) + ', ' + Math.round(c.skus / tot * 100) + '%"></div>'; }).join('');
      var old = st.parentNode.querySelector('.cov-stack-l, .as-lgv'); if(old) old.remove();
      var w = document.createElement('div'); w.innerHTML = key(list.map(function(c, i){ var k = CH[c.channel] || [c.channel, c.channel];
        return { c:RAMP[i], n:esc(k[1]), v:Math.round(c.skus / tot * 100) + '%' }; }));
      st.parentNode.insertBefore(w.firstChild, st);
    }
    if(box){ var h = '<div class="cov-h">Channel</div><div class="cov-h cov-x">What it sells</div><div class="cov-h cov-r">Vendors</div><div class="cov-h cov-r cov-x">Pricing services</div><div class="cov-h cov-r">SKUs</div>';
      list.forEach(function(c, i){ var k = CH[c.channel] || [c.channel, c.channel, ''];
        h += '<div class="cov-nm"><span class="cov-sw" style="background:' + RAMP[i] + '"></span>' + esc(k[1]) + '</div><div class="cov-x">' + k[2] + '</div><div class="cov-r">' + int(c.vendors) + '</div><div class="cov-r cov-x">' + int(c.services) + '</div><div class="cov-r cov-b">' + int(c.skus) + '</div>'; });
      box.innerHTML = h; }
  }

  /* ---------- vendor directory ---------- */
  var V = [], filt = 'all', q = '', all = false, open = null, GATE = null;
  function logo(v){
    var l = v.logo; if(l && l.paths && l.paths.length) return '<span class="cov-lg"><svg viewBox="' + esc(l.vb || '0 0 24 24') + '" aria-hidden="true">' + l.paths.map(function(p){ return '<path d="' + esc(p.d) + '"' + (p.o != null && p.o < 1 ? ' fill-opacity="' + p.o + '"' : '') + '/>'; }).join('') + '</svg></span>';
    return '<span class="cov-lg">' + esc(String(v.name).replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map(function(w){ return w[0]; }).join('').toUpperCase()) + '</span>';
  }
  /* Field logos (December 14, 2026): every logo is cropped to its own drawing and given the same visual
     weight (area-normalized, so a wordmark is wider and shorter than a mark), in one white, with no
     partial opacity. */
  var FITC = null;
  function lgFit(l){
    if(l._fit) return l._fit;
    var ns = 'http://www.w3.org/2000/svg', vb = String(l.vb || '0 0 24 24').split(/[\s,]+/).map(Number), f = { vb:vb.join(' '), a:vb[2] / vb[3] || 1 };
    try {
      if(!FITC){ FITC = document.createElementNS(ns, 'svg'); FITC.setAttribute('style', 'position:absolute;left:-9999px;top:0;width:10px;height:10px;visibility:hidden'); document.body.appendChild(FITC); }
      var g = document.createElementNS(ns, 'g'); l.paths.forEach(function(p){ var e = document.createElementNS(ns, 'path'); e.setAttribute('d', p.d); g.appendChild(e); });
      FITC.appendChild(g); var bb = g.getBBox(); FITC.removeChild(g);
      if(bb.width > 0 && bb.height > 0) f = { vb:[bb.x, bb.y, bb.width, bb.height].map(function(n){ return +n.toFixed(2); }).join(' '), a:bb.width / bb.height };
    } catch(e){}
    return (l._fit = f);
  }
  function lgDim(l, sz){
    var a = lgFit(l).a, w = sz * Math.sqrt(a), h = sz / Math.sqrt(a);
    if(w > 1.9 * sz){ w = 1.9 * sz; h = w / a; }
    if(h > 1.1 * sz){ h = 1.1 * sz; w = h * a; }
    return { w:w, h:h };
  }
  function lgSvg(l, x, y, w, h){
    return '<svg class="cvf-lg" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" viewBox="' + esc(lgFit(l).vb) + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + l.paths.map(function(p){ return '<path d="' + esc(p.d) + '"/>'; }).join('') + '</svg>';
  }
  function panel(v){
    var k = CH[v.channel] || [v.channel], mix = Object.keys(v.mix || {}).map(function(m){ return [m, v.mix[m]]; }).sort(function(a, b){ return b[1] - a[1]; });
    var mx = key(mix.map(function(m, i){ return { c:RAMP[i] || RAMP[5], n:esc(m[0]), v:int(m[1]) }; }))
      + '<div class="cov-mix">' + mix.map(function(m, i){ return '<i style="flex:' + m[1] + ';background:' + (RAMP[i] || RAMP[5]) + '"></i>'; }).join('') + '</div>';
    var c = (v.contrib || []).slice().sort(function(a, b){ return b[1] - a[1]; }), cb;
    if(c.length){
      var top = Math.max(c[0][1], 1), t = '<div class="cov-h">Index</div><div class="cov-h cov-x">Share of basket SKUs</div><div class="cov-h cov-r">Models in basket</div>';
      c.forEach(function(r, i){ var hd = i >= 5 ? ' cov-hide cov-xr' : '';
        t += '<div class="' + hd.trim() + '">' + ixName(r[0]) + '</div><div class="cov-x' + hd + '">' + bar(r[1] / top, (+r[1]).toFixed(2) + '%') + '</div><div class="cov-r' + hd + '"><b style="color:var(--l1);margin-right:4px">' + int(r[2]) + '</b>&nbsp;of ' + int(r[3]) + '</div>'; });
      cb = '<div><p class="cov-lbl" style="margin:0 0 var(--s2)">Contribution to published indexes</p><div class="cov-tb2 cov-cb">' + t + '</div></div>';
    } else cb = '<p class="cov-why">' + esc(v.reason || 'This vendor&rsquo;s prices are tracked, and its models are not yet admitted to an index basket.') + '</p>';
    var p = document.createElement('div'); p.className = 'cov-pan'; p.id = 'v-' + slug(v);
    p.innerHTML = '<div class="cov-ph"><span class="cov-lbl">Coverage assessment &middot; ' + esc(k[0]) + ' &middot; published ' + esc(longDate(GATE)) + '</span><button type="button" class="cov-copy">Copy link to this vendor</button></div>'
      + '<div class="cov-two"><div class="cov-fact2"><span class="cov-lbl">Tracked since</span><b>' + esc(longDate(v.since)) + '</b><span>Prices captured at source from the vendor&rsquo;s own published rates.</span></div>'
      + '<div class="cov-fact2"><span class="cov-lbl">Models by modality</span>' + mx + '</div></div>' + cb;
    var box = p.querySelector('.cov-cb');
    if(box && c.length > 5) box.appendChild(more('Show the other ' + (c.length - 5) + ' indexes', function(){ [].slice.call(box.querySelectorAll('.cov-xr')).forEach(function(e){ e.classList.remove('cov-hide'); }); this.remove(); }));
    p.querySelector('.cov-copy').addEventListener('click', function(e){
      e.stopPropagation(); var url = location.origin + location.pathname + '#v-' + slug(v), b = this;
      var ok = function(){ b.textContent = 'Link copied'; setTimeout(function(){ b.textContent = 'Copy link to this vendor'; }, 1600); };
      if(navigator.clipboard) navigator.clipboard.writeText(url).then(ok, function(){ history.replaceState(null, '', '#v-' + slug(v)); ok(); }); else { history.replaceState(null, '', '#v-' + slug(v)); ok(); }
    });
    return p;
  }
  function draw(){
    var box = $('covVd'); if(!box) return;
    var list = V.filter(function(v){ return (filt === 'all' || v.channel === filt) && (!q || String(v.name).toLowerCase().indexOf(q) >= 0); });
    var show = all || q ? list : list.slice(0, 10);
    box.innerHTML = '<div class="cov-h">&nbsp;</div><div class="cov-h">Vendor</div><div class="cov-h cov-x">Channel</div><div class="cov-h cov-x">Country</div><div class="cov-h cov-r cov-x">Models</div><div class="cov-h cov-r">SKUs</div><div class="cov-h cov-r cov-x">Indexes</div><div class="cov-h">&nbsp;</div>';
    if(!show.length){ var n = document.createElement('div'); n.className = 'cov-fnote'; n.style.gridColumn = '1/-1'; n.textContent = 'No vendor matches this search.'; box.appendChild(n); }
    show.forEach(function(v){
      var on = open === v.name, o = on ? ' cov-op' : '', cells = [
        ['', logo(v)], ['cov-nm', esc(v.name)], ['cov-x', esc((CH[v.channel] || [v.channel])[0])], ['cov-x', esc(v.country || '')],
        ['cov-r cov-x', int(v.models)], ['cov-r cov-b', int(v.skus)],
        ['cov-r cov-x', (v.contrib && v.contrib.length) ? int(v.contrib.length) : '<span class="cov-tag">Tracked</span>'], ['cov-chev', CHEV]];
      var row = cells.map(function(c){ var d = document.createElement('div'); d.className = ('cov-row ' + c[0] + o).trim(); d.innerHTML = c[1]; return d; });
      row.forEach(function(d){
        d.addEventListener('click', function(){ open = on ? null : v.name; draw(); if(!on){ var p = $('v-' + slug(v)); if(p && p.getBoundingClientRect().top < 80) p.scrollIntoView({ block:'nearest' }); } });
        d.addEventListener('mouseenter', function(){ row.forEach(function(x){ x.classList.add('cov-hov'); }); });
        d.addEventListener('mouseleave', function(){ row.forEach(function(x){ x.classList.remove('cov-hov'); }); });
        box.appendChild(d);
      });
      row[1].setAttribute('role', 'button'); row[1].tabIndex = 0; row[1].setAttribute('aria-expanded', on ? 'true' : 'false');
      row[1].addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); this.click(); } });
      if(on) box.appendChild(panel(v));
    });
    if(!all && !q && list.length > 10) box.appendChild(more('Show all ' + list.length + ' vendors', function(){ all = true; draw(); }));
  }
  function tools(){
    var t = $('covTools'); if(!t) return;
    var tabs = [['all', 'All']].concat(Object.keys(CH).map(function(k){ return [k, CH[k][1]]; }));
    t.innerHTML = '<div class="cov-vtw"><div class="cov-vt" role="tablist">' + tabs.map(function(x, i){ return '<button type="button" class="cov-vt-b' + (i ? '' : ' cov-on') + '" role="tab" aria-selected="' + (i ? 'false' : 'true') + '" data-ch="' + esc(x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div></div>'
      + '<label class="cov-srch">' + LENS + '<input type="search" placeholder="Find a vendor" aria-label="Find a vendor" autocomplete="off"></label>';
    t.addEventListener('click', function(e){ var b = e.target.closest('.cov-vt-b'); if(!b) return; filt = b.getAttribute('data-ch'); all = false;
      [].slice.call(t.querySelectorAll('.cov-vt-b')).forEach(function(x){ var on = x === b; x.classList.toggle('cov-on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); }); draw(); });
    var tm = 0; t.querySelector('input').addEventListener('input', function(){ var v = this.value; clearTimeout(tm); tm = setTimeout(function(){ q = v.trim().toLowerCase(); draw(); }, 120); });
  }

  /* ---------- concept A (December 1, 2026): the market field ----------
     The page drops its tables. Every vendor is a block sized by its SKUs, in its channel's column, in the
     dotted vendor texture of the homepage field; the field is the vendor directory (select a block for the
     coverage assessment, or find a vendor by name). Type of model and country follow as one full-width
     strip each, the same width, with an even legend under it. Sections: At a glance, The market, By type
     of model, By country, Inclusion criteria. */
  var ORDER = [['cov-g', 'At a glance'], ['cov-w', 'Countries'], ['cov-c', 'Vendors'], ['cov-m', 'Modalities'], ['cov-i', 'Inclusion criteria']];
  /* Titles and subtitles as on the other inner pages: a plain noun title, then one sentence (December 1, 2026). */
  var HEADS = { 'cov-g':['At a glance', 'Every list price is captured at source from the vendor that sets it, and verified before publication.'],
                'cov-w':['Countries', 'Where the vendors behind the indexes are headquartered, each marked by its share of SKUs.'],
                'cov-c':['Vendors', 'Every tracked vendor, sized by its SKUs and grouped by the channel that carries most of them.'],
                'cov-m':['Modalities', 'Each modality is priced in the unit its vendors bill in, so prices are compared only within it. The speech to text index draws on Audio, text to speech on Voice and embeddings on Text.'],
                'cov-i':['Inclusion criteria', 'What a vendor needs for its prices to enter coverage.'] };
  var CHO = ['Inference Platform', 'Model Developer', 'Cloud Marketplace', 'Neocloud'], FV = [], fsel = null, fq = '';
  function restructure(){
    var g = $('cov-g'); if(!g || $('cvField')) return;
    var host = g.parentNode, at = g.nextSibling;
    ORDER.slice(1).forEach(function(x){ var e = $(x[0]); if(e){ host.insertBefore(e, at); at = e.nextSibling; } });
    var v = $('cov-v'); if(v) v.parentNode.removeChild(v);
    Object.keys(HEADS).forEach(function(id){ var e = $(id); if(!e) return; var h2 = e.querySelector('h2'), ld = e.querySelector('.cov-lede'); if(h2) h2.textContent = HEADS[id][0]; if(ld) ld.textContent = HEADS[id][1]; });
    /* Source lines name what each section counts. */
    [['cov-w', 'vendors and SKUs by country'], ['cov-c', 'vendors and SKUs by channel'], ['cov-m', 'SKUs by modality']].forEach(function(x){ var e = $(x[0]), sr = e && e.querySelector('.cov-src'); if(!sr) return;
      var d = sr.querySelector('.cov-d'), dt = d ? d.textContent : ''; sr.innerHTML = 'Source: Attic Standard, ' + x[1] + ' as of <span class="cov-d">' + esc(dt) + '</span>. Figures update with each index publication.'; });
    var c = $('cov-c');
    if(c){
      [].slice.call(c.querySelectorAll('.cov-stk, #covChn')).forEach(function(e){ e.parentNode.removeChild(e); });
      var f = document.createElement('div'); f.className = 'cvf'; f.id = 'cvField';
      f.innerHTML = '<div class="cvf-cols"></div><div class="cvf-tools"><label class="cov-srch">' + LENS + '<input type="search" placeholder="Find a vendor" aria-label="Find a vendor" autocomplete="off"></label>'
        + '<p class="cvf-read" aria-live="polite">Select a vendor for its coverage assessment. Individual vendors&rsquo; prices are shown only in the Terminal: the public site publishes market indexes.</p></div><div class="cvf-pan"></div>';
      c.insertBefore(f, c.querySelector('.cov-src'));
    }
    [['cov-m', 'covMod'], ['cov-w', 'covCty']].forEach(function(x){ var b = $(x[1]); if(b){ b.className = 'cvs'; b.innerHTML = ''; } });
    var toc = document.querySelector('.cov-toc'), a0 = toc && toc.querySelector('a');
    if(toc && a0){ var tpl = a0.cloneNode(true); tpl.classList.remove('w--current');
      [].slice.call(toc.querySelectorAll('a')).forEach(function(a){ a.parentNode.removeChild(a); });
      ORDER.forEach(function(x, i){ var a = tpl.cloneNode(true); a.setAttribute('href', '#' + x[0]); a.classList.toggle('cov-on', !i); a.querySelector('b').textContent = i + 1; a.querySelector('span').textContent = x[1]; toc.appendChild(a); }); }
    var ch = document.querySelector('.cov-chips');
    if(ch) ch.innerHTML = ORDER.map(function(x, i){ return '<a href="#' + x[0] + '"' + (i ? '' : ' class="cov-on"') + '>' + esc(x[1]) + '</a>'; }).join('');
  }
  function squarify(items, x, y, w, h){
    var out = [], tot = items.reduce(function(a, it){ return a + it.v; }, 0); if(!tot) return out;
    var sc = w * h / tot, rest = items.map(function(it){ return { k:it.k, a:it.v * sc }; });
    function worst(row, side){ var s = 0, mx = 0, mn = Infinity; row.forEach(function(r){ s += r.a; mx = Math.max(mx, r.a); mn = Math.min(mn, r.a); }); return Math.max(side * side * mx / (s * s), s * s / (side * side * mn)); }
    while(rest.length){
      var side = Math.min(w, h), row = [rest[0]], i = 1;
      while(i < rest.length && worst(row.concat([rest[i]]), side) <= worst(row, side)){ row.push(rest[i]); i++; }
      rest = rest.slice(i); var s = row.reduce(function(a, r){ return a + r.a; }, 0);
      if(w >= h){ var cw = s / h, yy = y; row.forEach(function(r){ var hh = r.a / cw; out.push({ k:r.k, x:x, y:yy, w:cw, h:hh }); yy += hh; }); x += cw; w -= cw; }
      else { var rh = s / w, xx = x; row.forEach(function(r){ var ww = r.a / rh; out.push({ k:r.k, x:xx, y:y, w:ww, h:rh }); xx += ww; }); y += rh; h -= rh; }
    }
    return out;
  }
  function fieldDraw(){
    var f = $('cvField'), cols = f && f.querySelector('.cvf-cols'); if(!cols || !FV.length) return;
    var tot = FV.reduce(function(a, v){ return a + v.skus; }, 0), narrow = cols.clientWidth < 720;
    var chs = CHO.map(function(k){ var vs = FV.filter(function(v){ return v.channel === k; }); return { k:k, vs:vs, skus:vs.reduce(function(a, v){ return a + v.skus; }, 0) }; }).filter(function(c){ return c.skus; });
    cols.classList.toggle('cvf-st', narrow);
    cols.innerHTML = chs.map(function(c){ var n = CH[c.k] || [c.k, c.k];
      return '<div class="cvf-c" style="flex:' + c.skus + ' 1 0"><div class="cvf-h"><p class="cov-lbl">' + esc(n[1]) + '</p><span><b>' + Math.round(c.skus / tot * 100) + '%</b> of SKUs &middot; ' + c.vs.length + ' vendors</span></div><div class="cvf-b"></div></div>'; }).join('');
    var boxes = [].slice.call(cols.querySelectorAll('.cvf-b'));
    chs.forEach(function(c, ci){
      var b = boxes[ci], W = Math.max(b.clientWidth, 40), H = narrow ? Math.max(120, Math.round(c.skus / tot * 760)) : 440, P = 1.5;
      var h = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + esc((CH[c.k] || [c.k, c.k])[1]) + '"><defs><pattern id="cvfDots' + ci + '" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#1b1e23"/><circle cx="3" cy="3" r="1.05" fill="#4a505a"/></pattern></defs>';
      squarify(c.vs.map(function(v){ return { k:v, v:v.skus }; }), 0, 0, W, H).forEach(function(r){
        var v = r.k, i = FV.indexOf(v), bw = Math.max(r.w - 2 * P, 1), bh = Math.max(r.h - 2 * P, 1), on = fsel === v ? ' cvf-on' : '', dim = fq && String(v.name).toLowerCase().indexOf(fq) < 0 ? ' cvf-dim' : '';
        h += '<g class="cvf-v' + on + dim + '" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(v.name) + ', ' + int(v.skus) + ' SKUs"><rect fill="url(#cvfDots' + ci + ')" x="' + (r.x + P).toFixed(1) + '" y="' + (r.y + P).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '"/>';
        /* December 14, 2026: each vendor shows its logo in white, as in the vendor table. Tiles with room
           carry the logo and the SKU count in a tag at the top left; smaller tiles carry the logo alone in
           the same corner, shrinking only where the tile is too small for it; the name shows in the line under the field on hover, as before. */
        var L = v.logo && v.logo.paths && v.logo.paths.length ? v.logo : null, m = Math.min(bw, bh), x0 = r.x + P, y0 = r.y + P;
        h += '<title>' + esc(v.name) + ', ' + int(v.skus) + ' SKUs</title>';
        var LS = 18, PD = 8, d = L ? lgDim(L, LS) : null, kt = int(v.skus) + ' SKUs', tw = d ? PD + d.w + 7 + kt.length * 5.7 + PD - 2 : 0;
        if(L && bw >= tw + 1 && bh > 44){
          h += '<rect class="cvf-tg" x="' + (x0 + .5).toFixed(1) + '" y="' + (y0 + .5).toFixed(1) + '" width="' + tw.toFixed(1) + '" height="34"/>' + lgSvg(L, x0 + .5 + PD, y0 + .5 + (34 - d.h) / 2, d.w, d.h) + '<text x="' + (x0 + .5 + PD + d.w + 7).toFixed(1) + '" y="' + (y0 + 21.5).toFixed(1) + '" class="cvf-k">' + esc(kt) + '</text>'; }
        else if(L && m >= 14){ var pd = m >= 38 ? PD : 3, k = Math.min(1, (bw - 1 - 2 * pd) / d.w, (bh - 1 - 2 * pd) / d.h), lw = d.w * k, lh = d.h * k;
          if(LS * k >= 7){ var bxh = pd === PD ? Math.max(34, lh + 2 * pd) : lh + 2 * pd;
            h += '<rect class="cvf-tg" x="' + (x0 + .5).toFixed(1) + '" y="' + (y0 + .5).toFixed(1) + '" width="' + (lw + 2 * pd).toFixed(1) + '" height="' + bxh.toFixed(1) + '"/>' + lgSvg(L, x0 + .5 + pd, y0 + .5 + (bxh - lh) / 2, lw, lh); } }
        else if(bw > 76 && bh > 36){ var mxc = Math.floor((bw - 18) / 6.7), nm = String(v.name); if(nm.length > mxc) nm = nm.slice(0, Math.max(mxc - 1, 3)) + '…';
          h += '<rect class="cvf-tg" x="' + (x0 + .5).toFixed(1) + '" y="' + (y0 + .5).toFixed(1) + '" width="' + Math.min(nm.length * 6.9 + 16, bw - 1).toFixed(1) + '" height="36"/><text x="' + (r.x + 9).toFixed(1) + '" y="' + (r.y + 19).toFixed(1) + '" class="cvf-n">' + esc(nm) + '</text><text x="' + (r.x + 9).toFixed(1) + '" y="' + (r.y + 33).toFixed(1) + '" class="cvf-k">' + int(v.skus) + ' SKUs</text>'; }
        h += '</g>'; });
      b.innerHTML = h + '</svg>';
    });
  }
  function fieldRead(v){
    var r = $('cvField') && $('cvField').querySelector('.cvf-read'); if(!r) return;
    if(!v){ var nm = FV.filter(function(x){ return String(x.name).toLowerCase().indexOf(fq) >= 0; }).length;
      r.innerHTML = fq ? (nm ? nm + (nm === 1 ? ' vendor matches. Press Enter to open it.' : ' vendors match. Press Enter to open the first.') : 'No vendor matches this search.') : 'Select a vendor for its coverage assessment. Individual vendors&rsquo; prices are shown only in the Terminal: the public site publishes market indexes.'; return; }
    r.innerHTML = '<b>' + esc(v.name) + '</b> &middot; ' + esc((CH[v.channel] || [v.channel])[0]) + ' &middot; ' + esc(v.country || '') + ' &middot; ' + int(v.models) + ' models &middot; ' + int(v.skus) + ' SKUs';
  }
  /* The assessment under the field (December 1, 2026): one line for the vendor (name, channel, country,
     models, SKUs, then the copy link), then one grid: labels on the left, and every bar starting on the same
     line and ending on the same line, inside a measure that does not stretch on wide screens. */
  function fieldPanel(v){
    var mix = Object.keys(v.mix || {}).map(function(m){ return [m, +v.mix[m]]; }).sort(function(a, b){ return b[1] - a[1]; }), mt = mix.reduce(function(a, m){ return a + m[1]; }, 0) || 1;
    var c = (v.contrib || []).slice().sort(function(a, b){ return b[1] - a[1]; });
    var h = '<div class="cvp-r"><p class="cov-lbl">Tracked since</p><div class="cvp-c"><span class="cvp-t">' + esc(longDate(v.since)) + ', captured at source from the vendor&rsquo;s own published rates</span></div></div>'
      + '<div class="cvp-r"><p class="cov-lbl">Models by modality</p><div class="cvp-c"><div class="cvp-g"><div class="cvs-bar cvp-mix">' + mix.map(function(m, i){ return '<i style="flex:' + m[1] + ' 1 0;background:' + (RAMP[i] || RAMP[5]) + '"></i>'; }).join('') + '</div></div>'
      + '<p class="cvp-lg">' + mix.map(function(m, i){ return '<span><i style="background:' + (RAMP[i] || RAMP[5]) + '"></i>' + esc(m[0]) + ' <b>' + int(m[1]) + '</b></span>'; }).join('') + '</p></div></div>';
    if(c.length){
      h += '<div class="cvp-r"><p class="cov-lbl">Contribution to published indexes</p><div class="cvp-c"><div class="cvp-g cvp-hd"><span>Share of basket SKUs</span><span></span><span>Models in basket</span></div></div></div>';
      c.forEach(function(r, i){ h += '<div class="cvp-r cvp-ix' + (i >= 5 ? ' cov-hide cvp-more' : '') + '"><div class="cvp-n">' + ixName(r[0]) + '</div><div class="cvp-c"><div class="cvp-g"><em><i style="width:' + Math.max(+r[1], .4).toFixed(2) + '%"></i></em><span>' + (+r[1]).toFixed(1) + '%</span><span><b>' + int(r[2]) + '</b> of ' + int(r[3]) + '</span></div></div></div>'; });
    } else h += '<div class="cvp-r"><p class="cov-lbl">Index baskets</p><div class="cvp-c"><span class="cvp-t">' + esc(v.reason || 'This vendor’s prices are tracked, and its models are not yet admitted to an index basket.') + '</span></div></div>';
    var p = document.createElement('div'); p.className = 'cvp'; p.id = 'v-' + slug(v); p.innerHTML = h;
    if(c.length > 5){ var m = more('Show the other ' + (c.length - 5) + ' indexes', function(){ [].slice.call(p.querySelectorAll('.cvp-more')).forEach(function(e){ e.classList.remove('cov-hide'); }); m.remove(); }); m.className = 'cov-more cvs-more cvp-sh'; p.appendChild(m); }
    return p;
  }
  function fieldOpen(v, scroll){
    var slot = $('cvField') && $('cvField').querySelector('.cvf-pan'); if(!slot) return;
    fsel = fsel === v ? null : v; slot.innerHTML = '';
    if(fsel){ var hd = document.createElement('div'); hd.className = 'cvf-ph';
      hd.innerHTML = logo(v) + '<b>' + esc(v.name) + '</b><span>' + esc((CH[v.channel] || [v.channel])[0]) + ' &middot; ' + esc(v.country || '') + ' &middot; ' + int(v.models) + ' models &middot; ' + int(v.skus) + ' SKUs</span><button type="button" class="cvf-cp">Copy link to this vendor</button>';
      hd.querySelector('.cvf-cp').addEventListener('click', function(){ var url = location.origin + location.pathname + '#v-' + slug(v), b = this;
        var ok = function(){ b.textContent = 'Link copied'; setTimeout(function(){ b.textContent = 'Copy link to this vendor'; }, 1600); };
        if(navigator.clipboard) navigator.clipboard.writeText(url).then(ok, function(){ history.replaceState(null, '', '#v-' + slug(v)); ok(); }); else { history.replaceState(null, '', '#v-' + slug(v)); ok(); } });
      slot.appendChild(hd); slot.appendChild(fieldPanel(v)); if(scroll) setTimeout(function(){ slot.scrollIntoView({ block:'nearest', behavior:'smooth' }); }, 60); }
    fieldDraw();
  }
  function fieldInit(){
    var f = $('cvField'); if(!f) return;
    FV = V.slice();
    var cols = f.querySelector('.cvf-cols');
    function pick(e){ var g = e.target.closest && e.target.closest('.cvf-v'); return g ? FV[+g.getAttribute('data-i')] : null; }
    cols.addEventListener('mouseover', function(e){ fieldRead(pick(e)); });
    cols.addEventListener('mouseleave', function(){ fieldRead(null); });
    cols.addEventListener('focusin', function(e){ fieldRead(pick(e)); });
    cols.addEventListener('click', function(e){ var v = pick(e); if(v) fieldOpen(v, true); });
    cols.addEventListener('keydown', function(e){ if(e.key !== 'Enter' && e.key !== ' ') return; var v = pick(e); if(v){ e.preventDefault(); fieldOpen(v, true); } });
    var inp = f.querySelector('input'), tm = 0;
    inp.addEventListener('input', function(){ var x = this.value; clearTimeout(tm); tm = setTimeout(function(){ fq = x.trim().toLowerCase(); fieldDraw(); fieldRead(null); }, 120); });
    inp.addEventListener('keydown', function(e){ if(e.key !== 'Enter') return; var m = FV.filter(function(x){ return fq && String(x.name).toLowerCase().indexOf(fq) >= 0; })[0]; if(m){ e.preventDefault(); if(fsel !== m) fieldOpen(m, true); } });
    var lastW = 0;
    if(window.ResizeObserver) new ResizeObserver(function(){ var w = cols.clientWidth; if(Math.abs(w - lastW) > 2){ lastW = w; fieldDraw(); } }).observe(cols);
    fieldDraw();
    var hsh = location.hash.replace(/^#v-/, ''), hit = hsh && FV.filter(function(v){ return slug(v) === hsh; })[0];
    if(hit) setTimeout(function(){ fieldOpen(hit, true); }, 200);
  }
  /* By type of model: the composition stack of the Indexes page (14px, parts largest first in --bar-1..,
     a 4px gap), with its key under it: swatch, name, share, then the SKUs and the unit. */
  function stackA(id, segs){
    var box = $(id); if(!box || !segs.length) return;
    var tot = segs.reduce(function(a, x){ return a + x.v; }, 0);
    box.className = 'cvk';
    box.innerHTML = '<div class="cvk-st">' + segs.map(function(x, i){ return '<i style="width:calc(' + (100 * x.v / tot).toFixed(2) + '% - 3px);background:' + (RAMP[i] || RAMP[5]) + '"></i>'; }).join('') + '</div>'
      + '<div class="cvk-key">' + segs.map(function(x, i){ return '<span class="k"><s style="background:' + (RAMP[i] || RAMP[5]) + '"></s>' + esc(x.n) + ' <b>' + (100 * x.v / tot).toFixed(1) + '%</b> <u>' + x.d + '</u></span>'; }).join('') + '</div>';
  }
  /* By country: the map of the Indexes page, drawn the same way. Countries with a tracked vendor are lit; a
     marker sits on each capital, sized by the country's SKUs (core, ring and halo, with the pulse), and each
     marker carries a label on a lead, placed where it collides with no other label or marker. The map is
     equirectangular (x = 474.9 + 2.794 lon, y = 234.7 - 2.794 lat, viewBox -8 -8 1016 407). On tablets and
     phones the labels give way to the list under the map, as on the Indexes page. */
  var CAP = { 'United States':[-77.04, 38.9, 'Washington DC'], 'China':[116.4, 39.9, 'Beijing'], 'France':[2.35, 48.86, 'Paris'], 'Germany':[13.4, 52.52, 'Berlin'],
              'Netherlands':[4.9, 52.37, 'Amsterdam'], 'South Korea':[126.98, 37.57, 'Seoul'], 'United Kingdom':[-0.13, 51.51, 'London'], 'Japan':[139.69, 35.69, 'Tokyo'],
              'Singapore':[103.8, 1.35, 'Singapore'], 'Italy':[12.5, 41.9, 'Rome'], 'Russia':[94.7, 59.6, 'Russia'], 'India':[77.2, 28.6, 'New Delhi'],
              'Luxembourg':[6.13, 49.61, 'Luxembourg'], 'Canada':[-75.7, 45.4, 'Ottawa'], 'Israel':[35.2, 31.8, 'Jerusalem'] };
  function shr(v, t){ var x = 100 * v / t; return x < .05 ? '&lt;0.1%' : x.toFixed(1) + '%'; }
  function capXY(n){ var c = CAP[n]; return c ? [474.9 + 2.794 * c[0], 234.7 - 2.794 * c[1]] : null; }
  function mapLabels(box, list, tot){
    var w = box.querySelector('.cvm-w'), layer = box.querySelector('.cvm-l'), leads = box.querySelector('.cvm-leads'), svg = box.querySelector('svg');
    if(!w || !layer || !svg || getComputedStyle(layer).display === 'none') return;
    var sc = svg.getBoundingClientRect().width / 1016; if(!sc) return;
    var placed = [], marks = list.map(function(c){ var p = capXY(c.country); return p ? { x:p[0], y:p[1], r:c._halo * .55 } : null; }).filter(Boolean);
    layer.innerHTML = ''; leads.innerHTML = ''; var miss = 0;
    list.forEach(function(c){
      var p = capXY(c.country); if(!p) return;
      var el = document.createElement('span'); el.className = 'cvm-lb';
      el.innerHTML = '<span class="n">' + esc(c.country.toUpperCase()) + '</span><span class="r">SKUs <span class="v">' + shr(c.skus, tot) + '</span><span class="s"> &middot; </span>Vendors <span class="v">' + int(c.vendors) + '</span></span>';
      layer.appendChild(el);
      var bw = el.offsetWidth / sc, bh = el.offsetHeight / sc, g = c._halo * .6 + 4, hit = null;
      var cand = [[0, g + 12, 'b'], [0, -(g + 12) - bh, 't'], [g + 14, -bh / 2, 'r'], [-(g + 14) - bw, -bh / 2, 'l'], [0, g + 40, 'b'], [0, -(g + 40) - bh, 't'],
                  [g + 46, -bh / 2, 'r'], [-(g + 46) - bw, -bh / 2, 'l'], [g + 30, g + 26, 'r'], [-(g + 30) - bw, g + 26, 'l'], [g + 30, -(g + 26) - bh, 'r'], [-(g + 30) - bw, -(g + 26) - bh, 'l'],
                  [-(g + 80) - bw, -bh / 2, 'l'], [g + 80, -bh / 2, 'r'], [0, -(g + 70) - bh, 't'], [0, g + 70, 'b'],
                  [-(g + 120) - bw, -bh / 2, 'l'], [-(g + 120) - bw, -(g + 40) - bh, 'l'], [-(g + 120) - bw, g + 30, 'l'], [-(g + 60) - bw, -(g + 60) - bh, 'l'],
                  [0, -(g + 100) - bh, 't'], [-(g + 170) - bw, -bh / 2, 'l'], [-(g + 170) - bw, -(g + 50) - bh, 'l'], [g + 120, -(g + 50) - bh, 'r']];
      for(var i = 0; i < cand.length && !hit; i++){
        var k = cand[i], L = k[2] === 'b' || k[2] === 't' ? p[0] - bw / 2 : p[0] + k[0], T = k[2] === 'b' || k[2] === 't' ? p[1] + k[1] : p[1] + k[1];
        var R = { l:L - 3, t:T - 3, r:L + bw + 3, b:T + bh + 3 };
        if(R.l < -8 || R.r > 1008 || R.t < -8 || R.b > 399) continue;
        var bad = placed.some(function(q){ return R.l < q.r && q.l < R.r && R.t < q.b && q.t < R.b; })
          || marks.some(function(m){ return m.x + m.r > R.l && m.x - m.r < R.r && m.y + m.r > R.t && m.y - m.r < R.b; });
        if(!bad) hit = { L:L, T:T, R:R, side:k[2] };
      }
      if(!hit){ layer.removeChild(el); miss++; return; }
      placed.push(hit.R);
      el.style.left = ((hit.L + 8) / 1016 * 100).toFixed(3) + '%'; el.style.top = ((hit.T + 8) / 407 * 100).toFixed(3) + '%';
      var ex = hit.side === 'r' ? hit.L : hit.side === 'l' ? hit.L + bw : p[0], ey = hit.side === 'b' ? hit.T : hit.side === 't' ? hit.T + bh : Math.max(hit.T, Math.min(p[1], hit.T + bh));
      var d = Math.hypot(ex - p[0], ey - p[1]) || 1, sx = p[0] + (ex - p[0]) / d * c._halo * .6, sy = p[1] + (ey - p[1]) / d * c._halo * .6;
      leads.insertAdjacentHTML('beforeend', '<line class="mk-lead" x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '"/><circle class="mk-lead-end" cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r=".76"/>');
    });
    /* Where the map is too small to label every country, the list under it shows them all. */
    box.classList.toggle('cvm-all', miss > 0);
  }
  function countryMap(list){
    var box = $('covCty'); if(!box || !list || !list.length) return;
    list = list.slice().sort(function(a, b){ return b.skus - a.skus; });
    var tot = list.reduce(function(a, c){ return a + +c.skus; }, 0), mx = +list[0].skus, lit = {};
    list.forEach(function(c){ lit[c.country] = c; var f = Math.sqrt(c.skus / mx); c._halo = f < .2 ? 7.1 : 7.1 + 22.6 * f; c._ring = c._halo * .512; c._core = Math.max(2, 2 + 3.2 * f); });
    box.className = 'cvm';
    box.innerHTML = '<div class="cvm-w"><svg class="cvm-svg" viewBox="-8 -8 1016 407" role="img" aria-label="Countries where tracked vendors are headquartered, each marked on its capital and sized by its SKUs"></svg><div class="cvm-l"></div></div>'
      + '<div class="cvm-list">' + list.map(function(c){ return '<div><b>' + esc(c.country) + '</b><span>' + shr(c.skus, tot) + ' of SKUs &middot; ' + int(c.vendors) + ' vendor' + (+c.vendors === 1 ? '' : 's') + '</span></div>'; }).join('') + '</div>';
    var base = SRC.replace(/\/site\/[^\/]*$/, '/site/data/world-geometry.json');
    fetch(base).then(function(r){ return r.json(); }).then(function(g){
      var svg = box.querySelector('svg'), h = '<g>';
      Object.keys(g).forEach(function(n){ h += '<path class="cvm-c' + (lit[n] ? ' lit' : '') + '" d="' + g[n] + '"></path>'; });
      h += '</g><g class="cvm-leads"></g><g class="cvm-marks">';
      list.forEach(function(c, i){ var p = capXY(c.country); if(!p) return; var x = p[0].toFixed(1), y = p[1].toFixed(1);
        h += '<g><title>' + esc(c.country + ' (' + CAP[c.country][2] + ') · ' + int(c.skus) + ' SKUs · ' + (100 * c.skus / tot).toFixed(1) + '% of SKUs · ' + c.vendors + ' vendors') + '</title>'
          + '<circle class="mk-pulse" cx="' + x + '" cy="' + y + '" r="' + c._core.toFixed(1) + '" style="animation-delay:' + (i * .26).toFixed(2) + 's"/><circle class="mk-halo" cx="' + x + '" cy="' + y + '" r="' + c._halo.toFixed(1) + '"/>'
          + '<circle class="mk-ring" vector-effect="non-scaling-stroke" cx="' + x + '" cy="' + y + '" r="' + c._ring.toFixed(1) + '"/><circle class="mk-core" cx="' + x + '" cy="' + y + '" r="' + c._core.toFixed(1) + '"/></g>'; });
      svg.innerHTML = h + '</g>';
      var run = function(){ mapLabels(box, list, tot); }; run();
      if(window.ResizeObserver){ var lw = 0; new ResizeObserver(function(){ var ww = svg.getBoundingClientRect().width; if(Math.abs(ww - lw) > 4){ lw = ww; run(); } }).observe(svg); }
    }).catch(function(){ var w = box.querySelector('.cvm-w'); if(w) w.parentNode.removeChild(w); });
  }
  function stripsA(p){
    var md = (p.modalities || []).slice().sort(function(a, b){ return b.skus - a.skus; });
    stackA('covMod', md.map(function(m){ return { n:m.modality, v:+m.skus, d:int(m.skus) + ' SKUs' }; }));
    countryMap(p.countries);
  }

  function fill(p){
    GATE = p.gate; var date = longDate(GATE);
    set('covPub', date); [].slice.call(document.querySelectorAll('.cov-d')).forEach(function(e){ e.textContent = date; });
    glance(p.summary || {});
    if($('cvField')) stripsA(p); else { countries(p.countries); modalities(p.modalities); channels(p.channels); }
    V = (p.vendors || []).slice().sort(function(a, b){ return b.skus - a.skus || String(a.name).localeCompare(b.name); });
    var h = location.hash.replace(/^#v-/, ''), hit = h && V.filter(function(v){ return slug(v) === h; })[0];
    if(hit){ open = hit.name; all = true; }
    if($('cvField')){ fieldInit(); return; }
    draw();
    if(hit) setTimeout(function(){ var e = $('v-' + slug(hit)); if(e) e.scrollIntoView({ block:'center' }); }, 300);
  }

  function init(){
    restructure();
    tools();
    var links = [].slice.call(document.querySelectorAll('.cov-toc a, .cov-chips a')), chips = document.querySelector('.cov-chips');
    var ids = links.map(function(a){ return a.getAttribute('href').slice(1); }).filter(function(v, i, s){ return v && s.indexOf(v) === i; });
    var els = ids.map(function(id){ return document.getElementById(id); }).filter(Boolean);
    if(els.length && window.IntersectionObserver){
      /* Contents marker (December 2, 2026, the same on every page): the section marked is the last one whose title has reached the
       line a contents link lands it on, 48px under the header; a click marks its own link at once; at the foot of the page, the last section. */
    var vis = els.filter(function(el){ return el.offsetParent; }), cur = null, lock = 0, tick = false;
    function mark(id){ links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('cov-on', hit);
      if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left:a.offsetLeft - 16, behavior:'smooth' }); }); }
    function pick(){ if(Date.now() < lock || !vis.length) return; var hd = document.getElementById('atomHeader'), line = (hd ? hd.getBoundingClientRect().bottom : 102) + 49, id = vis[0].id;
      vis.forEach(function(el){ var h = el.querySelector('h2') || el; if(h.getBoundingClientRect().top <= line) id = el.id; });
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = vis[vis.length - 1].id;
      if(id !== cur){ cur = id; mark(id); } }
    window.addEventListener('scroll', function(){ if(tick) return; tick = true; requestAnimationFrame(function(){ tick = false; pick(); }); }, { passive:true });
    links.forEach(function(a){ a.addEventListener('click', function(){ lock = Date.now() + 1200; cur = a.getAttribute('href').slice(1); mark(cur); }); });
    pick();
    }
    DATA.then(fill).catch(function(e){ console.error('Attic Standard coverage data unavailable:', e); });
  }
  var DATA = window.COV_TEST ? Promise.resolve(window.COV_TEST) : fetch(API, { method:'POST', headers:{ apikey:KEY, 'Content-Type':'application/json' }, body:'{}' })
    .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
