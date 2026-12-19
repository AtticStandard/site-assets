/* CLAUSE PAGE (staging): every figure filled from the published Clause payload, the
   simulated contract selector and chart, the contents highlight, the model clause
   wording. The print link #clPrint is handled by as-clause-pdf.js. The markup carries the November 9, 2026 figures, so the
   page reads correctly even if the data cannot be loaded. */
(function(){
  'use strict';
  var API = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1/rpc/get_clause_page', KEY = 'sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';
  var MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var MONTH = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var NAMES = { FLG:'Flagship', CMP:'Compact', COR:'Core', DEV:'Model developers', EMB:'Embeddings', TXT:'Text', OSS:'Published weights' };
  var LEG = { output:'output', input:'input', cached:'cached' };
  var ORDER = ['ILLUS-FLG-2026-06','ILLUS-CMP-2026-06','ILLUS-COR-2026-06','ILLUS-BLD-2026-06','ILLUS-DEV-2026-06'];
  var COPY = {
    'ILLUS-FLG-2026-06':{ tab:'Enterprise', buyer:'An enterprise buying flagship models through a cloud marketplace', terms:'$10M a year, flagship models, priced by component' },
    'ILLUS-CMP-2026-06':{ tab:'Product team', buyer:'A product team buying compact models, at a fixed differential to the market', terms:'$3M a year, compact models, fixed differential' },
    'ILLUS-COR-2026-06':{ tab:'AI agent company', buyer:'An AI agent company, mostly cached input, priced a quarter ahead', terms:'$6M a year, core models, priced a quarter ahead' },
    'ILLUS-BLD-2026-06':{ tab:'Enterprise, three years', buyer:'An enterprise with a minimum commitment and a substitution right', terms:'$25M a year minimum commitment, blend of three indexes' },
    'ILLUS-DEV-2026-06':{ tab:'Software company', buyer:'A software company buying direct from model developers, at list price less 15%', terms:'$5M a year, model developers, 15% discount kept' }};
  var ARR = '<svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M0 6h18M13 1l5 5-5 5"/></svg>';

  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function int(n){ return Math.round(Number(n)).toLocaleString('en-US'); }
  function money(n){ return '$' + int(n); }
  function longDate(iso){ var p = String(iso).split('-'); return MONTH[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }
  function mname(ym){ return MONTH[+ym.slice(5, 7) - 1]; }
  function mil(n){ n = Number(n) / 1e6; return '$' + (n % 1 ? n.toFixed(1) : n) + 'M'; }
  function code(c){ var k = c.split(' ')[1]; return esc(NAMES[k] || k) + '&nbsp;<span class="cla-nw">(<a class="cla-ixc" href="/indexes?index=' + c.toLowerCase().replace(/\s+/g, '-') + '#atom-index-card">' + esc(c) + '</a>)</span>'; }
  function set(id, html){ var e = $(id); if(e) e.innerHTML = html; }

  /* ---------- simulated contracts ---------- */
  var LIST = [], GATE = null, cur = 0;
  function model(ct){
    var st = ct.months.filter(function(m){ return m.st && m.ix != null; });
    var fx = +ct.months[0].fx, min = ct.terms && ct.terms.commitment === 'minimum_spend';
    var saved = st.reduce(function(a, m){ return a + (m.fx - m.ix); }, 0);
    var use = st.reduce(function(a, m){ return a + (m.set ? m.fx * (100 / m.set - 1) : m.fx * (m.fx / m.ix - 1)); }, 0);
    var single = ct.legs && ct.legs.length === 1, lim = -1;
    if(single) st.some(function(m, i){ if(m.lim === 'floor' || m.lim === 'cap'){ lim = i; return true; } return false; });
    var unl = lim >= 0 ? st.map(function(m){ return (m.lim === 'floor' || m.lim === 'cap') && m.legs && m.legs[0] ? fx * Number(m.legs[0].idx) / 100 : null; }) : null;
    var legs = (ct.legs || []).map(function(l){ return l; }), idx;
    if(ct.index === 'BLEND') idx = legs.map(function(l){ return Math.round(l.share * 100) + '% ' + code(l.index); }).join(', ');
    else if(legs.length > 1) idx = code(ct.index) + ': ' + legs.map(function(l){ return Math.round(l.share * 100) + '% ' + (LEG[l.leg] || l.leg); }).join(', ');
    else idx = code(ct.index) + ', ' + (LEG[ct.leg] || ct.leg) + (ct.form === 'differential' ? ', at a fixed differential to the spot price' : '');
    var c = COPY[ct.id] || { tab:ct.id, buyer:ct.label, terms:ct.label };
    var start = String(ct.start || '2026-06-01'), endYm = String(ct.months[ct.months.length - 1].ym);
    return { id:ct.id, ct:ct, c:c, fx:fx, st:st, min:min, saved:saved, use:use, unl:unl, lim:lim >= 0 ? [lim, st[lim].lim] : null,
      end:mname(endYm) + ' ' + endYm.slice(0, 4), fixedTd:+ct.fixed_td, indTd:+ct.indexed_td, reset:+ct.reset || 1,
      commit:(min ? mil(ct.commit) + ' a year minimum commitment' : mil(ct.commit) + ' a year') + ' for ' + ct.term + ' months, from ' + longDate(start), idx:idx };
  }

  /* Simulated contracts, idea C (November 30, 2026). Each contract's chart shows the index or indexes it
     is priced on, week by week since May, under the price the Clause set each month, so the reader sees
     what the contract followed. Drawn on the shared chart frame (AS.chart in as-site.js: the weekly
     timeline, the plot full width, redrawn at phone width by as-fluid.js), with the legend with values
     above it (site rule C) and nothing written inside the plot. Gold is the contract price (the homepage and How it works use the same words), the
     fixed price at signing is a dashed reference line, index lines are neutral. No shading. */
  var LEGN = { output:'Output', input:'Input', cached:'Cached input' };
  function fmon(ym){ var d = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7) - 1, 1)); while(d.getUTCDay() !== 1) d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); }
  function nym(ym){ var y = +ym.slice(0, 4), m = +ym.slice(5, 7) + 1; if(m > 12){ m = 1; y++; } return y + '-' + (m < 10 ? '0' : '') + m; }
  function blend(ct){ var acc = {}; (ct.legs || []).forEach(function(l){ (l.series || []).forEach(function(p){ acc[p[0]] = (acc[p[0]] || 0) + Number(p[1]) * Number(l.share); }); });
    return Object.keys(acc).sort().map(function(d){ return [d, acc[d]]; }); }
  var TONE = [['var(--l3)', 1.2], ['var(--l4)', 1], ['var(--l5)', 1]];
  function plan(C){
    var ct = C.ct, legs = ct.legs || [], st = C.st, one = function(v){ return Number(v).toFixed(1); };
    var P = { fix:100, fmt:one, lines:[], gold:st.map(function(m){ return [m.ym, Number(m.set)]; }) };
    var ser = function(l, f){ return (l.series || []).map(function(p){ return [p[0], f ? f(Number(p[1])) : Number(p[1])]; }); };
    if(ct.form === 'differential'){
      var d = Number(ct.diff), s0 = Number(ct.rate) - d;
      P.fix = Number(ct.rate); P.fmt = function(v){ return '$' + Number(v).toFixed(6); };
      P.lines = [{ n:'Index spot price', pts:ser(legs[0], function(v){ return s0 * v / 100; }) }];
      P.gold = st.map(function(m){ return [m.ym, s0 * Number(m.set) / 100 + d]; });
    } else if(ct.index === 'BLEND'){
      P.lines = legs.map(function(l){ return { n:(NAMES[l.index.split(' ')[1]] || l.index) + ' ' + Math.round(l.share * 100) + '%', pts:ser(l) }; });
    } else if(ct.id.indexOf('-DEV-') > 0){
      var k = 1 - (Number(ct.discount) || 0.15);
      P.fix = 100 * k; P.lines = [{ n:'List price', pts:blend(ct) }];
      P.gold = st.map(function(m){ return [m.ym, Number(m.set) * k]; });
    } else if(Number(ct.reset) > 1){
      P.lines = [{ n:'Index', pts:blend(ct) }];
    } else {
      P.lines = legs.map(function(l){ return { n:(LEGN[l.leg] || l.leg) + ' index', pts:ser(l) }; });
    }
    return P;
  }
  function chart(C){
    var box = $('clChart'), AC = window.AS && window.AS.chart, lg = $('clLgd'); if(!box || !AC || !AC.axis || !C.st.length) return;
    var P = plan(C), last = function(a){ return a[a.length - 1][1]; };
    var items = [{ k:'line', c:'var(--gold)', n:'Contract price', v:P.fmt(last(P.gold)) }];
    P.lines.forEach(function(l, i){ if(l.pts.length) items.push({ k:'thin', c:TONE[Math.min(i, 2)][0], n:l.n, v:P.fmt(last(l.pts)) }); });
    items.push({ k:'dash', c:'var(--series-history)', n:'Fixed price at signing', v:P.fmt(P.fix) });
    if(lg){ lg.className = 'as-lgv'; if(AC.legend) AC.legend(lg, items); }
    var draw = function(){
      var c = AC, AX = c.axis('2026-05-04', GATE), all = [P.fix], g = [];
      P.lines.forEach(function(l){ l.pts.forEach(function(p){ all.push(p[1]); }); });
      P.gold.forEach(function(s){ all.push(s[1]); });
      var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), pad = (hi - lo) * 0.08 || P.fix * 0.01; lo -= pad; hi += pad;
      var Y = function(v){ return (c.PB - (v - lo) / (hi - lo) * (c.PB - c.PT)).toFixed(1); };
      var pts = [];
      P.gold.forEach(function(s, i){
        var a = fmon(s[0]), b = i < P.gold.length - 1 ? fmon(P.gold[i + 1][0]) : (fmon(nym(s[0])) <= GATE ? fmon(nym(s[0])) : GATE);
        pts.push([AX.x(a), Y(s[1])], [AX.x(b), Y(s[1])]);
      });
      g.push('<line x1="' + pts[0][0].toFixed(1) + '" x2="' + pts[pts.length - 1][0].toFixed(1) + '" y1="' + Y(P.fix) + '" y2="' + Y(P.fix) + '" class="as-s-hist" stroke-width="1.2" stroke-dasharray="4 4"></line>');
      P.lines.slice().reverse().forEach(function(l, r){ var i = P.lines.length - 1 - r, t = TONE[Math.min(i, 2)];
        g.push('<polyline fill="none" style="stroke: ' + t[0] + '" stroke-width="' + t[1] + '" stroke-linejoin="round" points="' + l.pts.map(function(p){ return AX.x(p[0]).toFixed(1) + ',' + Y(p[1]); }).join(' ') + '"></polyline>'); });
      g.push('<polyline fill="none" style="stroke: var(--gold)" stroke-width="2.2" stroke-linejoin="round" points="' + pts.map(function(p){ return p[0].toFixed(1) + ',' + p[1]; }).join(' ') + '"></polyline>');
      g.push('<circle cx="' + pts[pts.length - 1][0].toFixed(1) + '" cy="' + pts[pts.length - 1][1] + '" r="4" style="fill: var(--gold)"></circle>');
      g.push(AX.svg());
      return c.svg(g.join(''), 'The contract price for the ' + C.c.tab.toLowerCase() + ' contract, ' + mname(C.st[0].ym) + ' to ' + longDate(GATE) + ', with the index it follows and the fixed price at signing');
    };
    if(AC.mount) AC.mount(box, draw); else box.innerHTML = draw();
  }

  /* The one line that says what the Clause did for this contract (November 30, 2026). */
  function what(C){
    var ct = C.ct, floor = C.st.some(function(m){ return m.lim === 'floor' || (m.legs || []).some(function(l){ return l.lim === 'floor'; }); });
    var fl = floor ? ', down to the floor agreed at signing' : '';
    if(ct.form === 'differential') return 'The contract opened at the index spot price ' + (Number(ct.diff) < 0 ? 'less' : 'plus') + ' an agreed $' + String(Math.abs(Number(ct.diff))) + ' per 1,000 tokens, and has followed the market since' + fl + '. Prices per 1,000 tokens.';
    if(ct.index === 'BLEND') return 'The price follows a blend of the three indexes it buys from, at its own weights, and the minimum commitment buys more usage as prices fall.';
    if(ct.id.indexOf('-DEV-') > 0) return 'The 15% discount is kept as a percentage, so the price stays 15% below list as the index moves. List price at signing is 100 on this chart.';
    if(Number(ct.reset) > 1){
      var nx = ct.months.filter(function(m){ return !m.st && m.set != null; }), r = Number(ct.reset);
      return 'Each quarter&rsquo;s price is set from the index before the quarter begins, so every bill is known in advance' +
        (nx.length ? '; ' + mname(nx[0].ym) + ' to ' + mname(nx[Math.min(r, nx.length) - 1].ym) + ' is already set at ' + Number(nx[0].set).toFixed(1) + ', against 100 at signing.' : '.');
    }
    return 'Each part of the price follows its own index, so the fall in cached input shows in the bill directly' + fl + ', rather than averaged into the others.';
  }

  function show(i){
    cur = i; var C = LIST[i]; if(!C) return;
    [].slice.call(document.querySelectorAll('#clTabs .cla-vt-b')).forEach(function(b, n){ var on = n === i; b.classList.toggle('cla-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    var from = C.st.length ? mname(C.st[0].ym) : 'June', last = C.st[C.st.length - 1], date = longDate(GATE);
    /* The result under the chart: the figure, one line on what it is, then what the Clause did. */
    if(C.min){
      set('clBig', money(C.use));
      set('clBigT', 'more usage since ' + from + ' for the same minimum commitment, valued at the price at signing');
    } else {
      set('clBig', money(Math.abs(C.saved)));
      set('clBigT', (C.saved >= 0 ? 'saved' : 'paid above') + ' since ' + from + ' against the fixed price at signing');
    }
    var w = $('clWhat'), top = document.querySelector('#cla-s .cla-simtop');
    if(!w && top){ w = document.createElement('p'); w.id = 'clWhat'; w.className = 'cla-what'; top.appendChild(w); }
    if(w) w.innerHTML = what(C);
    /* The term end and any floor or cap sit in the key table, not inside the chart (November 17, 2026). */
    set('clKt', '<div>Buyer</div><div>' + esc(C.c.buyer) + '</div><div>Commitment</div><div>' + esc(C.commit) + ', to ' + esc(C.end) + '</div><div>Index</div><div>' + C.idx + '</div>' +
      (C.lim ? '<div>' + (C.lim[1] === 'floor' ? 'Floor' : 'Cap') + '</div><div>Applied from ' + mname(C.st[C.lim[0]].ym) + '</div>' : ''));
    chart(C);
  }

  function table(){
    var h = '<div class="cla-h">Contract</div><div class="cla-h cla-x">Terms</div><div class="cla-h cla-r cla-x">At signing</div><div class="cla-h cla-r cla-x">Under the Clause</div><div class="cla-h cla-r">Difference</div>';
    LIST.forEach(function(C){
      h += '<div class="cla-nm">' + esc(C.c.tab) + '</div><div class="cla-x">' + esc(C.c.terms) + '</div><div class="cla-r cla-x">' + money(C.fixedTd) + '</div><div class="cla-r cla-x">' + money(C.min ? C.fixedTd : C.indTd) + '</div>' +
        '<div class="cla-r cla-sv">' + (C.min ? money(C.use) + ' in added usage' : C.saved >= 0 ? money(C.saved) + ' saved' : money(-C.saved) + ' above') + '</div>';
    });
    set('clTbl', h);
  }

  /* ---------- the exposure ---------- */
  function drivers(p){
    var ser = p.series || {}, last = function(k){ var s = ser['AIPI TXT GLB|' + k]; return s && s.length ? +s[s.length - 1][1] - 100 : 0; };
    var tl = last('output'), dc = last('cached'), r = p.reprice || {}, L = p.listings || {};
    var pr = ((p.spread || {}).prices || []).map(Number).sort(function(a, b){ return a - b; }), ratio = pr.length ? pr[pr.length - 1] / pr[0] : 0;
    /* Since Base (December 19, 2026): repricing and turnover count from the May 2026 base, as on the homepage;
       the 13-week figures remain the fallback for older publications. */
    var RB = (p.field || {}).reprice || {}, rn = RB.since ? RB.n : r.n, MA = L.added_may != null, la = MA ? L.added_may : L.added_13w, lg = MA ? L.gone_may : L.gone_13w;
    /* Since November 17, 2026 the five drivers read exactly as on the homepage: the same order, the
       same headline figures and the same breakdown in brackets. Drift shows the input or output index
       leg that has moved most since May; cached input belongs to Component shifts. */
    var pct = function(v, d){ return (v > 0 ? '+' : v < 0 ? '\u2212' : '') + Math.abs(v).toFixed(d) + '%'; };
    var hl = null; Object.keys(ser).forEach(function(k){ if(k.split('|')[1] === 'cached') return; var s = ser[k]; if(!s || !s.length) return; var v = +s[s.length - 1][1] - 100; if(hl === null || Math.abs(v) > Math.abs(hl[1])) hl = [k, v]; });
    if(!hl) hl = ['AIPI TXT GLB|output', tl];
    var hk = hl[0].split('|'), hn = (NAMES[hk[0].split(' ')[1]] || hk[0]) + ' ' + (LEG[hk[1]] || hk[1]);
    var di = -last('input'), dcf = -dc;
    var D = [['Vendor spread', ratio.toFixed(1) + '&times;', '(highest price over lowest for one model, ' + pr.length + ' vendors)'],
             ['Vendor repricing', int(rn), RB.since ? '(sustained price changes since Base)' : '(price changes in 13 weeks: ' + int(r.down) + ' cuts, ' + int(r.up) + ' rises)'],
             ['Price drift', pct(hl[1], 2), '(' + hn.toLowerCase() + ' index since Base)'],
             ['Component shifts', (di > 0.05 && dcf > 0) ? (dcf / di).toFixed(1) + '&times;' : pct(dc, 2), '(cached input ' + pct(dc, 2) + ' vs input ' + pct(-di, 2) + ' since Base)'],
             ['Model turnover', int(+la + +lg), '(model listings ' + (MA ? 'since Base' : 'in 13 weeks') + ': ' + int(la) + ' added, ' + int(lg) + ' withdrawn)']];
    D.forEach(function(d, i){ var e = $('clD' + i); if(!e) return; e.querySelector('.cla-k').textContent = d[0]; e.querySelector('.cla-n').innerHTML = d[1]; e.querySelector('.cla-t').textContent = d[2]; });
    var gap = Math.round(Math.abs(tl) / 100 * 1e7 / 1000) * 1000;
    set('clScaleN', money(gap) + ' a year');
    set('clScaleT', 'What a $10 million contract held at May prices now pays ' + (tl <= 0 ? 'above' : 'below') + ' the market.');
    set('clFact', (MA ? 'Since the May 2026 base' : 'In the last 13 weeks') + ', vendors added <b>' + int(la) + '</b> model listings and withdrew&nbsp;<b>' + int(lg) + '</b>.');
  }

  function fill(p){
    GATE = p.gate; var date = longDate(GATE);
    set('clPub', date);
    drivers(p);
    set('clSrcX', 'Source: Attic Standard, published index levels and listings to ' + date + '. Figures update with each index publication.');
    set('clSrcS', 'Source: Attic Standard, simulated contracts settled on published index levels to ' + date + '. Figures update with each index publication.');
    var by = {}; (p.contracts || []).forEach(function(ct){ by[ct.id] = ct; });
    var ids = ORDER.filter(function(id){ return by[id]; }); (p.contracts || []).forEach(function(ct){ if(ids.indexOf(ct.id) < 0) ids.push(ct.id); });
    LIST = ids.map(function(id){ return model(by[id]); });
    var tabs = $('clTabs');
    if(tabs){ tabs.innerHTML = LIST.map(function(C, i){ return '<button class="cla-vt-b" type="button" role="tab" data-i="' + i + '">' + esc(C.c.tab) + '</button>'; }).join(''); }
    /* /clause?contract=product-team#cla-s opens that contract (the homepage links here). */
    var want = new URLSearchParams(location.search).get('contract'), start = 0;
    if(want) LIST.forEach(function(C, i){ if(String(C.c.tab).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === want) start = i; });
    table(); show(start);
    if(want && location.hash === '#cla-s'){ var s = $('cla-s'); if(s) setTimeout(function(){ var h = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 102; window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY - h - 16); }, 60); }
  }

  /* ---------- wording in line with the homepage (November 30, 2026) ----------
     The exposure leaves this page: the homepage shows the five drivers on the published figures, so
     this page opens on how the Clause works, with the Clause in one sentence as on the homepage. The
     index is published, blended or custom (as the homepage indexes section says), no "spend" in our
     own voice, and the comparison says what substitution does: the price is carried across. */
  var SENT = 'For each billing period, the agreed unit price shall rise or fall with the <em>Attic Standard index</em>, <br class="cla-cq-br">measured from its level at signing.';
  function txt(root, from, to){ if(!root) return; var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n; while((n = w.nextNode())){ if(n.nodeValue.indexOf(from) > -1) n.nodeValue = n.nodeValue.split(from).join(to); } }

  /* How it works (November 30, 2026, idea C refined): one unbroken rail. Before you sign: map what you
     buy, choose the index, set the starting price. A marker, Contract signed, then over the term: settle
     each billing period, its number and the rail from the marker in gold (gold marks only the contract
     price, as on the homepage). Each step has its picture under its line, all four following the
     Enterprise simulated contract: its three flagship models lit in a vendor's catalogue (a schematic),
     blended by component into the Flagship index at the contract's weights, the starting price set from
     the spot price, and its settlement against the index, drawn from the published payload. Labels follow the chart type
     scale: 12px names, 11px axis, 13px keys; phone pictures are drawn at the phone column's width. The terms already
     written close the section, with its one link, to the model clause. 880px wide at most. */
  var PICS = {"s1": {"key": "<div class=\"cla-hw-key\"><span><i class=\"d0\"></i>The vendor&rsquo;s SKUs</span><span><i class=\"d1\"></i>Your models</span></div>", "d": "<svg viewBox=\"0 0 470 92\" aria-hidden=\"true\"><circle cx=\"12.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"53.6\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"74.4\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"95.2\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"116.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"136.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"157.6\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"178.4\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"199.2\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"220.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"240.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"261.6\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"282.4\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.2\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"324.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"344.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"365.6\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"386.4\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"407.2\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"428.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"448.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"12.0\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.8\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"53.6\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"74.4\" cy=\"26.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"95.2\" cy=\"26.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"116.0\" cy=\"26.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"136.8\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"157.6\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"178.4\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"199.2\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"220.0\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"240.8\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"261.6\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"282.4\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.2\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"324.0\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"344.8\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"365.6\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"386.4\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"407.2\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"428.0\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"448.8\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"12.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"53.6\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"74.4\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"95.2\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"116.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"136.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"157.6\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"178.4\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"199.2\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"220.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"240.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"261.6\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"282.4\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.2\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"324.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"344.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"365.6\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"386.4\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"407.2\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"428.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"448.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"12.0\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.8\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"53.6\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"74.4\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"95.2\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"116.0\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"136.8\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"157.6\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"178.4\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"199.2\" cy=\"54.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"220.0\" cy=\"54.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"240.8\" cy=\"54.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"261.6\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"282.4\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.2\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"324.0\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"344.8\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"365.6\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"386.4\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"407.2\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"428.0\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"448.8\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"12.0\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.8\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"53.6\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"74.4\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"95.2\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"116.0\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"136.8\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"157.6\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"178.4\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"199.2\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"220.0\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"240.8\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"261.6\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"282.4\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.2\" cy=\"68.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"324.0\" cy=\"68.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"344.8\" cy=\"68.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"365.6\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"386.4\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"407.2\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"428.0\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"448.8\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"12.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"53.6\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"74.4\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"95.2\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"116.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"136.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"157.6\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"178.4\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"199.2\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"220.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"240.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"261.6\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"282.4\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.2\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"324.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"344.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"365.6\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"386.4\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"407.2\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"428.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"448.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><rect x=\"66.4\" y=\"20.0\" width=\"57.6\" height=\"12\" rx=\"6\" fill=\"none\" stroke=\"var(--l3)\" stroke-opacity=\".6\"/><rect x=\"191.2\" y=\"48.0\" width=\"57.6\" height=\"12\" rx=\"6\" fill=\"none\" stroke=\"var(--l3)\" stroke-opacity=\".6\"/><rect x=\"295.2\" y=\"62.0\" width=\"57.6\" height=\"12\" rx=\"6\" fill=\"none\" stroke=\"var(--l3)\" stroke-opacity=\".6\"/></svg>", "p": "<svg viewBox=\"0 0 314 92\" aria-hidden=\"true\"><circle cx=\"10.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.6\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"55.2\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"77.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"100.4\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"123.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"145.6\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"168.2\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"190.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"213.4\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"236.0\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"258.6\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"281.2\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.8\" cy=\"12.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"10.0\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.6\" cy=\"26.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"55.2\" cy=\"26.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"77.8\" cy=\"26.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"100.4\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"123.0\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"145.6\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"168.2\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"190.8\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"213.4\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"236.0\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"258.6\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"281.2\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.8\" cy=\"26.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"10.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.6\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"55.2\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"77.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"100.4\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"123.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"145.6\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"168.2\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"190.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"213.4\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"236.0\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"258.6\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"281.2\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.8\" cy=\"40.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"10.0\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.6\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"55.2\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"77.8\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"100.4\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"123.0\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"145.6\" cy=\"54.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"168.2\" cy=\"54.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"190.8\" cy=\"54.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"213.4\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"236.0\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"258.6\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"281.2\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.8\" cy=\"54.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"10.0\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.6\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"55.2\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"77.8\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"100.4\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"123.0\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"145.6\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"168.2\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"190.8\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"213.4\" cy=\"68.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"236.0\" cy=\"68.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"258.6\" cy=\"68.0\" r=\"3\" fill=\"var(--l1)\"/><circle cx=\"281.2\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.8\" cy=\"68.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"10.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"32.6\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"55.2\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"77.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"100.4\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"123.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"145.6\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"168.2\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"190.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"213.4\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"236.0\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"258.6\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"281.2\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><circle cx=\"303.8\" cy=\"82.0\" r=\"2\" fill=\"var(--l5)\"/><rect x=\"24.6\" y=\"20.0\" width=\"61.2\" height=\"12\" rx=\"6\" fill=\"none\" stroke=\"var(--l3)\" stroke-opacity=\".6\"/><rect x=\"137.6\" y=\"48.0\" width=\"61.2\" height=\"12\" rx=\"6\" fill=\"none\" stroke=\"var(--l3)\" stroke-opacity=\".6\"/><rect x=\"205.4\" y=\"62.0\" width=\"61.2\" height=\"12\" rx=\"6\" fill=\"none\" stroke=\"var(--l3)\" stroke-opacity=\".6\"/></svg>"}, "s2": {"key": "", "d": "<svg viewBox=\"0 0 470 96\" aria-hidden=\"true\"><path d=\"M14.0 14.0 C 74.0 14.0, 110.0 43, 150 43\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"14.0\" cy=\"14.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M30.0 14.0 C 90.0 14.0, 110.0 78.0, 150 78\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"30.0\" cy=\"14.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M46.0 14.0 C 106.0 14.0, 110.0 22.0, 150 22\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"46.0\" cy=\"14.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M14.0 46.0 C 74.0 46.0, 110.0 50, 150 50\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"14.0\" cy=\"46.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M30.0 46.0 C 90.0 46.0, 110.0 78.0, 150 78\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"30.0\" cy=\"46.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M46.0 46.0 C 106.0 46.0, 110.0 22.0, 150 22\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"46.0\" cy=\"46.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M14.0 78.0 C 74.0 78.0, 110.0 57, 150 57\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"14.0\" cy=\"78.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M30.0 78.0 C 90.0 78.0, 110.0 78.0, 150 78\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"30.0\" cy=\"78.0\" r=\"3\" fill=\"var(--l1)\"/><path d=\"M46.0 78.0 C 106.0 78.0, 110.0 22.0, 150 22\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"46.0\" cy=\"78.0\" r=\"3\" fill=\"var(--l1)\"/><polyline points=\"150.0,22.0 168.0,22.8 186.0,20.0 204.0,21.6 225.0,17.6 243.0,18.8 264.0,15.6 282.0,17.2 300.0,14.0\" fill=\"none\" stroke=\"var(--l1)\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M150 43 C 181.5 43, 181.5 50, 213.0 50\" fill=\"none\" stroke=\"var(--l3)\" stroke-width=\"1\"/><path d=\"M150 50 C 181.5 50, 181.5 50, 213.0 50\" fill=\"none\" stroke=\"var(--l3)\" stroke-width=\"1\"/><path d=\"M150 57 C 181.5 57, 181.5 50, 213.0 50\" fill=\"none\" stroke=\"var(--l3)\" stroke-width=\"1\"/><line x1=\"213.0\" x2=\"300\" y1=\"50\" y2=\"50\" stroke=\"var(--l3)\" stroke-width=\"1.6\"/><line x1=\"150\" x2=\"300\" y1=\"78\" y2=\"78\" stroke=\"var(--l3)\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"312\" y=\"26\" font-size=\"11\" fill=\"var(--l1)\" font-weight=\"600\" font-family=\"Roboto,sans-serif\">Published</text><text x=\"312\" y=\"54\" font-size=\"11\" fill=\"var(--l3)\" font-family=\"Roboto,sans-serif\">Blended</text><text x=\"312\" y=\"82\" font-size=\"11\" fill=\"var(--l3)\" font-family=\"Roboto,sans-serif\">Custom</text></svg>", "p": "<svg viewBox=\"0 0 314 104\" aria-hidden=\"true\"><path d=\"M8.0 14.0 C 48.0 14.0, 70 40, 92 40\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"8.0\" cy=\"14.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M20.0 14.0 C 60.0 14.0, 70 72, 92 72\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"20.0\" cy=\"14.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M32.0 14.0 C 72.0 14.0, 70 20, 92 20\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"32.0\" cy=\"14.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M8.0 44.0 C 48.0 44.0, 70 46, 92 46\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"8.0\" cy=\"44.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M20.0 44.0 C 60.0 44.0, 70 72, 92 72\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"20.0\" cy=\"44.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M32.0 44.0 C 72.0 44.0, 70 20, 92 20\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"32.0\" cy=\"44.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M8.0 74.0 C 48.0 74.0, 70 52, 92 52\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"8.0\" cy=\"74.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M20.0 74.0 C 60.0 74.0, 70 72, 92 72\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"20.0\" cy=\"74.0\" r=\"2.8\" fill=\"var(--l1)\"/><path d=\"M32.0 74.0 C 72.0 74.0, 70 20, 92 20\" fill=\"none\" stroke=\"var(--l4)\" stroke-width=\".8\" stroke-opacity=\".55\"/><circle cx=\"32.0\" cy=\"74.0\" r=\"2.8\" fill=\"var(--l1)\"/><polyline points=\"92.0,20.0 104.5,20.6 117.0,18.5 129.4,19.7 144.0,16.7 156.5,17.6 171.0,15.2 183.5,16.4 196.0,14.0\" fill=\"none\" stroke=\"var(--l1)\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><path d=\"M92 40 C 113.8 40, 113.8 46, 135.7 46\" fill=\"none\" stroke=\"var(--l3)\" stroke-width=\"1\"/><path d=\"M92 46 C 113.8 46, 113.8 46, 135.7 46\" fill=\"none\" stroke=\"var(--l3)\" stroke-width=\"1\"/><path d=\"M92 52 C 113.8 52, 113.8 46, 135.7 46\" fill=\"none\" stroke=\"var(--l3)\" stroke-width=\"1\"/><line x1=\"135.7\" x2=\"196\" y1=\"46\" y2=\"46\" stroke=\"var(--l3)\" stroke-width=\"1.6\"/><line x1=\"92\" x2=\"196\" y1=\"72\" y2=\"72\" stroke=\"var(--l3)\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"206\" y=\"24\" font-size=\"13\" fill=\"var(--l1)\" font-weight=\"600\" font-family=\"Roboto,sans-serif\">Published</text><text x=\"206\" y=\"50\" font-size=\"13\" fill=\"var(--l3)\" font-family=\"Roboto,sans-serif\">Blended</text><text x=\"206\" y=\"76\" font-size=\"13\" fill=\"var(--l3)\" font-family=\"Roboto,sans-serif\">Custom</text></svg>"}, "s3": {"key": "", "d": "<svg viewBox=\"0 0 470 90\" aria-hidden=\"true\"><line x1=\"10\" x2=\"460\" y1=\"58\" y2=\"58\" stroke=\"var(--border)\"/><line x1=\"10\" x2=\"10\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"40\" x2=\"40\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"70\" x2=\"70\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"100\" x2=\"100\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"130\" x2=\"130\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"160\" x2=\"160\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"190\" x2=\"190\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"220\" x2=\"220\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"250\" x2=\"250\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"280\" x2=\"280\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"310\" x2=\"310\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"340\" x2=\"340\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"370\" x2=\"370\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"400\" x2=\"400\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"430\" x2=\"430\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"460\" x2=\"460\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"150\" x2=\"150\" y1=\"34\" y2=\"64\" stroke=\"var(--l3)\" stroke-width=\"1.4\"/><text x=\"150\" y=\"80\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--l4)\" font-family=\"Roboto,sans-serif\">Spot price</text><line x1=\"300\" x2=\"300\" y1=\"34\" y2=\"64\" stroke=\"var(--l1)\" stroke-width=\"1.8\"/><text x=\"300\" y=\"80\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--l1)\" font-family=\"Roboto,sans-serif\">Your price</text><path d=\"M152 28 H298 M152 24 V32 M298 24 V32\" stroke=\"var(--l4)\" fill=\"none\"/><text x=\"225\" y=\"19\" text-anchor=\"middle\" font-size=\"11\" fill=\"var(--l4)\" font-family=\"Roboto,sans-serif\">+ agreed amount</text></svg>", "p": "<svg viewBox=\"0 0 314 90\" aria-hidden=\"true\"><line x1=\"6\" x2=\"308\" y1=\"58\" y2=\"58\" stroke=\"var(--border)\"/><line x1=\"6\" x2=\"6\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"28\" x2=\"28\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"50\" x2=\"50\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"72\" x2=\"72\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"94\" x2=\"94\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"116\" x2=\"116\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"138\" x2=\"138\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"160\" x2=\"160\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"182\" x2=\"182\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"204\" x2=\"204\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"226\" x2=\"226\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"248\" x2=\"248\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"270\" x2=\"270\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"292\" x2=\"292\" y1=\"55\" y2=\"61\" stroke=\"var(--border)\"/><line x1=\"84\" x2=\"84\" y1=\"34\" y2=\"64\" stroke=\"var(--l3)\" stroke-width=\"1.4\"/><text x=\"84\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--l4)\" font-family=\"Roboto,sans-serif\">Spot price</text><line x1=\"228\" x2=\"228\" y1=\"34\" y2=\"64\" stroke=\"var(--l1)\" stroke-width=\"1.8\"/><text x=\"228\" y=\"80\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--l1)\" font-family=\"Roboto,sans-serif\">Your price</text><path d=\"M86 28 H226 M86 24 V32 M226 24 V32\" stroke=\"var(--l4)\" fill=\"none\"/><text x=\"156\" y=\"19\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--l4)\" font-family=\"Roboto,sans-serif\">+ agreed amount</text></svg>"}};
  var HOW_CSS = 'body #cla-h .cla-flow,body #cla-h .cla-fx,body #cla-h .cla-forms{display:none!important}'
    + 'body .cla-hw-w{max-width:880px}'
    + 'body .cla-hw-ph,body .cla-hw-row{position:relative;display:grid;grid-template-columns:28px minmax(0,1fr);column-gap:20px}'
    + 'body .cla-hw-ph{padding-bottom:20px}'
    + 'body .cla-hw-row{padding-bottom:var(--s7,48px)}'
    + 'body .cla-hw-ph:before,body .cla-hw-row:before{content:"";position:absolute;left:13.5px;top:0;bottom:0;border-left:1px solid var(--border)}'
    + 'body .cla-hw-ph.first:before{top:8px}body .cla-hw-row:before{top:28px}'
    + 'body .cla-hw-ph.g:before{border-left-color:rgba(212,175,55,.55)}'
    + 'body .cla-hw-row.last{padding-bottom:0}body .cla-hw-row.last:before{display:none}'
    + 'body .cla-hw-dot{position:relative;z-index:1;width:9px;height:9px;margin:4px 0 0 9.5px;transform:rotate(45deg);box-sizing:border-box;background:var(--bg);border:1px solid var(--l4)}'
    + 'body .cla-hw-ph.g .cla-hw-dot{background:var(--gold);border-color:var(--gold)}'
    + 'body .cla-hw-lb{display:block;font-size:11px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;line-height:1.6;color:var(--l5)}'
    + 'body .cla-hw-ph.g .cla-hw-lb{color:var(--gold)}'
    + 'body .cla-hw-n{position:relative;z-index:1;width:28px;height:28px;box-sizing:border-box;border-radius:50%;border:1px solid var(--l4);background:var(--bg);display:grid;place-items:center;font-size:13px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums;color:var(--l2)}'
    + 'body .cla-hw-row.g .cla-hw-n{border-color:var(--gold);color:var(--gold)}'
    + 'body .cla-hw-t b{display:block;font-size:var(--fs-lead,16px);font-weight:600;line-height:1.35;color:var(--l1);padding-top:3px}'
    + 'body .cla-hw-t p{margin:6px 0 0;font-size:var(--fs-ui,13px);line-height:1.55;color:var(--l3);text-wrap:balance}'
    + 'body .cla-hw-pic{grid-column:2;margin-top:var(--s4,16px);max-width:520px}'
    + 'body .cla-hw-pic svg{display:block;width:100%;height:auto;overflow:visible}'
    + 'body .cla-hw-pic .p{display:none}'
    + 'body .cla-hw-key{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 12px;font-size:13px;line-height:1.5;color:var(--l4)}'
    + 'body .cla-hw-key i{display:inline-block;width:14px;margin-right:6px;vertical-align:middle;border-top:2px solid var(--gold)}'
    + 'body .cla-hw-key i.k2{border-top:1px solid var(--l3)}body .cla-hw-key i.k3{border-top:1px dashed var(--series-history)}'
    + 'body .cla-hw-key i.d0,body .cla-hw-key i.d1{width:6px;height:6px;border:0;border-radius:50%;background:var(--l5);vertical-align:1px}'
    + 'body .cla-hw-key i.d1{width:7px;height:7px;background:var(--l1)}body .cla-hw-key i.ln{border-top:2px solid var(--l3)}'
    + 'body .cla-hw-exn{margin:10px 0 0;font-size:12px;line-height:1.5;color:var(--l4);text-wrap:balance}'
    + 'body .cla-hw-exn strong{color:var(--gold);font-weight:600}'
    + 'body .cla-hw-tm{margin-top:var(--s6,32px);font-size:var(--fs-ui,13px);line-height:1.55;color:var(--l3)}'
    + 'body .cla-hw-tm p{margin:0;text-wrap:balance}'
    + 'body .cla-hw-tm a{display:inline-block;margin-top:var(--s2,8px);color:var(--accent);text-decoration:none}'
    + '@media (max-width:767px){body .cla-hw-ph,body .cla-hw-row{column-gap:16px}body .cla-hw-pic{max-width:none}body .cla-hw-pic .d{display:none}body .cla-hw-pic .p{display:block}}';
  var MON3 = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  /* Step 4: the Enterprise simulated contract, contract price stepping with its index against the fixed price at signing. */
  function settleSvg(ct, W, H, fs){
    var st = ct.months.filter(function(m){ return m.st && m.ix != null; }); if(!st.length) return '';
    var pay = st.map(function(m){ return m.ix / m.fx * 100; }), wk = [], ser = {};
    (ct.legs || []).forEach(function(l){ (l.series || []).forEach(function(p){ ser[p[0]] = (ser[p[0]] || 0) + (+p[1]) * (+l.share); }); });
    Object.keys(ser).sort().forEach(function(d){ wk.push(ser[d]); });
    if(wk.length < 2) wk = st.map(function(m){ return (m.legs || []).reduce(function(a, l){ return a + (+l.idx) * (+l.share); }, 0); });
    var all = pay.concat(wk), lo = Math.min.apply(null, all) - 0.4, hi = 100.6, x0 = 8, x1 = W - 8, y0 = 10, y1 = H - 24;
    function y(v){ return y0 + (hi - v) / (hi - lo) * (y1 - y0); }
    var n = pay.length + 1, seg = (x1 - x0) / n, f = function(v){ return v.toFixed(1); };
    var o = '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + f(y(100)) + '" y2="' + f(y(100)) + '" stroke="var(--series-history)" stroke-dasharray="3 3"/>';
    o += '<polyline points="' + wk.map(function(v, i){ return f(x0 + i * (x1 - x0) / (wk.length - 1)) + ',' + f(y(v)); }).join(' ') + '" fill="none" stroke="var(--l3)" stroke-width="1" stroke-opacity=".8"/>';
    var pts = [[x0, y(100)], [x0 + seg, y(100)]]; pay.forEach(function(v, j){ pts.push([x0 + (j + 1) * seg, y(v)], [x0 + (j + 2) * seg, y(v)]); });
    o += '<polyline points="' + pts.map(function(p){ return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="none" stroke="var(--gold)" stroke-width="2" stroke-linejoin="round"/>';
    o += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + (y1 + 6) + '" y2="' + (y1 + 6) + '" stroke="var(--border)"/>';
    var first = +String(ct.months[0].ym).slice(5, 7), labs = [MON3[(first + 10) % 12]].concat(st.map(function(m){ return MON3[+String(m.ym).slice(5, 7) - 1]; }));
    labs.forEach(function(t, k){ o += '<text x="' + f(x0 + (k + 0.5) * seg) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="' + fs + '" fill="var(--l5)" font-family="Roboto,sans-serif">' + t + '</text>'; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true" focusable="false">' + o + '</svg>';
  }
  function how(h){
    if(!h || h.querySelector('.cla-hw-w')) return;
    var st = document.createElement('style'); st.id = 'asClauseHowCss'; st.textContent = HOW_CSS; document.head.appendChild(st);
    var lede = h.querySelector('.cla-lede'); if(lede) lede.textContent = 'Set up once before you sign. From then on your price moves with the index, down as well as up.';
    var S = [['Map what you buy', 'Name the vendor and the models in your contract. We match them to that vendor’s published prices.', PICS.s1],
      ['Choose the index', 'A published, blended or custom index, built around those models.', PICS.s2],
      ['Set the starting price', 'The index spot price plus an agreed amount, or the vendor’s list price less your discount.', PICS.s3],
      ['Settle each billing period', 'The price moves with the average index level over the period. Both sides follow each settlement in the Terminal.', null]];
    var o = '<div class="cla-hw-ph first"><span class="cla-hw-dot"></span><span class="cla-hw-lb">Before you sign</span></div>';
    S.forEach(function(s, i){
      if(i === 3) o += '<div class="cla-hw-ph g"><span class="cla-hw-dot"></span><span class="cla-hw-lb">Contract signed · over the term</span></div>';
      var pic = s[2] ? s[2].key + '<div class="d">' + s[2].d + '</div><div class="p">' + s[2].p + '</div>'
        : '<div class="cla-hw-key"><span><i></i>Contract price</span><span><i class="k2"></i>Index</span><span><i class="k3"></i>Fixed price at signing</span></div><div class="d cla-hw-s4d"></div><div class="p cla-hw-s4p"></div>'
          + '<p class="cla-hw-exn">Example: an index level of 94.0 against 100.0 at signing takes a $1.00 price at signing to <strong>$0.94</strong>.</p>';
      o += '<div class="cla-hw-row' + (i === 3 ? ' g last' : '') + '"><span class="cla-hw-n">' + (i + 1) + '</span><div class="cla-hw-t"><b>' + s[0] + '</b><p>' + s[1] + '</p></div><div class="cla-hw-pic">' + pic + '</div></div>';
    });
    var w = document.createElement('div'); w.className = 'cla-hw-w';
    w.innerHTML = o + '<div class="cla-hw-tm"><p>Fallback, methodology changes and model substitution are already written into the Clause, so nothing is reopened during the term.</p><a href="#cla-m">Read the model clause ↓</a></div>';
    var q = h.querySelector('.cla-cq'), at = q || lede;
    at.parentNode.insertBefore(w, at.nextSibling);
    DATA.then(function(p){
      var ct = (p.contracts || []).filter(function(c){ return c.id === 'ILLUS-FLG-2026-06'; })[0]; if(!ct) return;
      var d = w.querySelector('.cla-hw-s4d'), m = w.querySelector('.cla-hw-s4p');
      if(d) d.innerHTML = settleSvg(ct, 470, 120, 10); if(m) m.innerHTML = settleSvg(ct, 314, 110, 12);
    }).catch(function(){});
  }
  function words(){
    var x = $('cla-x'); if(x) x.remove();
    [].slice.call(document.querySelectorAll('a[href="#cla-x"]')).forEach(function(a){ a.remove(); });
    /* Section order (November 30, 2026): how it works, then the proof (simulated contracts), why it beats
       today's terms, what each side gets, then the reference sections next to the wording they explain
       (choosing the index, newer models), the model clause and pricing. Contents and chips follow. */
    /* Simulated contracts (November 30, 2026): the contract first (buyer, commitment, index), then its chart,
       then the result under it. The five-row summary table goes: it read the same whatever contract was
       picked; the tabs already lead to each contract. */
    var sim = $('cla-s') && $('cla-s').querySelector('.cla-sim');
    if(sim && !sim._ord){ sim._ord = true;
      var kt = $('clKt'), top = sim.querySelector('.cla-simtop'), lg = $('clLgd'), chartEl = $('clChart'), tbl = $('clTbl'), src = $('clSrcS');
      if(kt) sim.insertBefore(kt, sim.firstChild);
      if(top && chartEl) chartEl.parentNode.insertBefore(top, chartEl.nextSibling);
      if(tbl) tbl.style.display = 'none';
      var css = document.createElement('style'); css.id = 'asClauseSimCss';
      /* Type and spacing on the page scale (November 30, 2026): labels 11px, contract facts and
         captions 13px, the result figure 24px as on the homepage, the takeaway 16px as the page's lead text; the s-steps between blocks. */
      css.textContent = 'body #cla-s .cla-sim{gap:0}'
        + 'body #cla-s #clTabs{max-width:100%;overflow-x:auto;scrollbar-width:none}body #cla-s #clTabs::-webkit-scrollbar{display:none}body #cla-s #clTabs>*{flex:none}'
        + 'body #cla-s .cla-sim>#clKt{margin:0 0 var(--s6,32px);border-top:0;row-gap:var(--s2,8px)}'
        + 'body #cla-s .cla-kt>div{padding:0;border:0;font-size:13px;line-height:1.5;color:var(--l2)}'
        + 'body #cla-s .cla-kt>div:nth-child(odd){padding-top:2px;font-size:11px;color:var(--l5)}'
        + 'body #cla-s .cla-sim>.as-lgv{margin:0 0 12px}'
        + 'body #cla-s .cla-simtop{display:block;margin:var(--s5,24px) 0 0;max-width:760px}'
        + 'body #cla-s .cla-big{font-size:24px;line-height:1.15}'
        + 'body #cla-s .cla-bigt{margin:var(--s1,4px) 0 0;font-size:13px;line-height:1.5;color:var(--l3);text-wrap:pretty}'
        + 'body #cla-s .cla-what{margin:var(--s4,16px) 0 0;font-size:16px;line-height:1.55;color:var(--l2);text-wrap:pretty}'
        + 'body #cla-s #clSrcS{margin-top:var(--s5,24px)}'
        + '@media (max-width:560px){body #cla-s .cla-sim>#clKt{grid-template-columns:minmax(0,1fr);row-gap:0}body #cla-s .cla-kt>div:nth-child(odd){margin-top:var(--s3,12px)}body #cla-s .cla-kt>div:first-child{margin-top:0}body #cla-s .cla-big{font-size:24px}}';
      document.head.appendChild(css);
    }
    /* How it compares (November 30, 2026): no shading behind The Clause column (the gold heading and rule
       mark it, as gold marks the contract price above); two cells say only what every simulated contract
       bears out (quarterly pricing and floors; a differential as well as a discount); on phones each row is
       a short block with every way of buying named, The Clause last, in place of a two-column cut. */
    /* Pre-launch review (December 1, 2026): the contract selector scrolls within the column instead of running
       under the contents list, and the chosen contract is brought into view; How it compares switches to its
       stacked layout whenever its column is narrower than 760px (tablets), not only on phones; the opening
       sentence drops its line break below 1200px and balances its lines. */
    var tabs = $('clTabs');
    if(tabs && !tabs._sc){ tabs._sc = true; tabs.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('button'); if(b && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left:Math.max(0, tabs.scrollLeft + b.getBoundingClientRect().left - tabs.getBoundingClientRect().left - 24), behavior:'smooth' }); }); }
    var cmp = document.querySelector('#cla-c .cla-cmp');
    if(cmp && !cmp._done){ cmp._done = true; txt($('cla-c'), 'Committed spend', 'Commitment discount');
      var cells = [].slice.call(cmp.children), heads = cells.slice(0, 5).map(function(h){ return h.textContent.trim(); });
      cells.forEach(function(c, i){ if(i >= 5 && i % 5) c.setAttribute('data-k', heads[i % 5]); });
      var row = function(name){ for(var i = 5; i < cells.length; i += 5) if(cells[i].textContent.trim() === name) return cells.slice(i, i + 5); return null; };
      var r1 = row('Price set by'), r2 = row('Market falls');
      if(r1) r1[4].textContent = 'The index, plus or minus your agreed terms';
      if(r2) r2[4].textContent = 'From the next billing period, as far as the index moves';
      var cc = document.createElement('style'); cc.id = 'asClauseCmpCss';
      cc.textContent = 'body #cla-c .cla-cmp .cla-c{background:none}body #cla-c{container-type:inline-size}'
        + '@container (max-width:760px){body #cla-c .cla-cmp{display:block;border-top:0}'
        + 'body #cla-c .cla-cmp>.cla-h{display:none}'
        + 'body #cla-c .cla-cmp>.cla-rl{display:block;margin:var(--s5,24px) 0 0;padding:0 0 var(--s2,8px);border-bottom:1px solid var(--border);font-size:13px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--l1)}'
        + 'body #cla-c .cla-cmp>.cla-rl:nth-child(6){margin-top:var(--s2,8px)}'
        + 'body #cla-c .cla-cmp>div[data-k]{display:grid!important;grid-template-columns:132px minmax(0,1fr);column-gap:var(--s3,12px);padding:var(--s2,8px) 0;border-bottom:1px solid var(--border-soft);font-size:13px;line-height:1.45}'
        + 'body #cla-c .cla-cmp>div[data-k]::before{content:attr(data-k);padding-top:2px;font-size:11px;font-weight:600;letter-spacing:1.1px;text-transform:uppercase;line-height:1.3;color:var(--l5)}'
        + 'body #cla-c .cla-cmp>div.cla-c[data-k]{grid-template-columns:118px minmax(0,1fr);padding-left:12px;border-left:2px solid var(--gold)}'
        + 'body #cla-c .cla-cmp>div.cla-c[data-k]::before{color:var(--gold)}}';
      document.head.appendChild(cc);
    }
    /* Benefits (November 30, 2026, concept E, laid out as F3): eight benefits in the order of the contract's
       life, each with one drawing of the mechanism and worded for each side, buyer and vendor. The drawings carry no numbers (gold is the contract price), so no figure
       from the rest of the page is repeated. */
    var ben = $('cla-b');
    if(ben && !ben._done){ ben._done = true;
      var BEN = {"lede": "What each side gains when the price follows the index.", "rows": [["Negotiation", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><line x1=\"14\" x2=\"312\" y1=\"64\" y2=\"64\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"6\" y=\"56\" width=\"11\" height=\"11\" transform=\"rotate(45 11.5 61.5)\" fill=\"var(--gold)\"/><text x=\"8\" y=\"30\" font-size=\"12\" fill=\"var(--l3)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Terms agreed at signing</text><circle cx=\"110\" cy=\"64\" r=\"7\" fill=\"var(--bg,#16181d)\" stroke=\"var(--l5)\" stroke-dasharray=\"2 2\"/><circle cx=\"190\" cy=\"64\" r=\"7\" fill=\"var(--bg,#16181d)\" stroke=\"var(--l5)\" stroke-dasharray=\"2 2\"/><circle cx=\"270\" cy=\"64\" r=\"7\" fill=\"var(--bg,#16181d)\" stroke=\"var(--l5)\" stroke-dasharray=\"2 2\"/><line x1=\"8\" x2=\"312\" y1=\"100\" y2=\"100\" stroke=\"var(--border)\"/><text x=\"190\" y=\"122\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">No price reviews during the term</text></svg>", ["Pricing agreed once", "The pricing terms are set at signing and apply for the whole term."], ["No renegotiation cycles", "Price reviews are replaced by the index, so the account is not reopened for price during the term."]], ["Term", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><text x=\"8\" y=\"26\" font-size=\"12\" fill=\"var(--l3)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Fixed-price term</text><line x1=\"8\" x2=\"112\" y1=\"40\" y2=\"40\" stroke=\"var(--l4)\" stroke-width=\"2\"/><line x1=\"112\" x2=\"112\" y1=\"34\" y2=\"46\" stroke=\"var(--l4)\" stroke-width=\"1.5\"/><text x=\"8\" y=\"76\" font-size=\"12\" fill=\"var(--l3)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Index-linked term</text><line x1=\"8\" x2=\"312\" y1=\"90\" y2=\"90\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"8\" x2=\"312\" y1=\"116\" y2=\"116\" stroke=\"var(--border)\"/><line x1=\"8\" x2=\"8\" y1=\"112\" y2=\"120\" stroke=\"var(--border)\"/><line x1=\"112\" x2=\"112\" y1=\"112\" y2=\"120\" stroke=\"var(--border)\"/><line x1=\"216\" x2=\"216\" y1=\"112\" y2=\"120\" stroke=\"var(--border)\"/><line x1=\"312\" x2=\"312\" y1=\"112\" y2=\"120\" stroke=\"var(--border)\"/><text x=\"60\" y=\"134\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Year 1</text><text x=\"164\" y=\"134\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Year 2</text><text x=\"264\" y=\"134\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Year 3</text></svg>", ["Longer terms without a fixed price", "A longer commitment no longer means holding a price that the market may move away from."], ["Longer commitments", "Buyers can commit for longer when the price stays tied to the market."]], ["Price", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><polyline fill=\"none\" stroke=\"var(--l4)\" stroke-width=\"1.2\" stroke-linejoin=\"round\" points=\"8,40 40,44 70,58 100,72 130,86 160,92 190,84 220,70 250,52 280,40 312,34\"/><polyline fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\" points=\"8,40 60,40 60,56 110,56 110,80 160,80 160,90 210,90 210,76 260,76 260,50 312,50\"/><line x1=\"8\" x2=\"312\" y1=\"112\" y2=\"112\" stroke=\"var(--border)\"/><line x1=\"160\" x2=\"160\" y1=\"108\" y2=\"116\" stroke=\"var(--border)\"/><text x=\"8\" y=\"132\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Market falls</text><text x=\"312\" y=\"132\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"end\" font-family=\"Roboto,sans-serif\">Market rises</text></svg>", ["Market pricing throughout the term", "Price falls anywhere in the market reach the next billing period."], ["Price increases passed through", "When the market rises, the contract price rises with the index."]], ["Budgeting", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><line x1=\"8\" x2=\"312\" y1=\"100\" y2=\"100\" stroke=\"var(--border)\"/><line x1=\"8\" x2=\"84\" y1=\"52\" y2=\"52\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"8\" x2=\"8\" y1=\"96\" y2=\"104\" stroke=\"var(--border)\"/><rect x=\"20\" y=\"28\" width=\"7\" height=\"7\" transform=\"rotate(45 23 31.5)\" fill=\"var(--l3)\"/><text x=\"46\" y=\"122\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Q1</text><line x1=\"84\" x2=\"160\" y1=\"60\" y2=\"60\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"84\" x2=\"84\" y1=\"52\" y2=\"60\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"84\" x2=\"84\" y1=\"96\" y2=\"104\" stroke=\"var(--border)\"/><rect x=\"96\" y=\"28\" width=\"7\" height=\"7\" transform=\"rotate(45 99 31.5)\" fill=\"var(--l3)\"/><text x=\"122\" y=\"122\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Q2</text><line x1=\"160\" x2=\"236\" y1=\"72\" y2=\"72\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"160\" x2=\"160\" y1=\"60\" y2=\"72\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"160\" x2=\"160\" y1=\"96\" y2=\"104\" stroke=\"var(--border)\"/><rect x=\"172\" y=\"28\" width=\"7\" height=\"7\" transform=\"rotate(45 175 31.5)\" fill=\"var(--l3)\"/><text x=\"198\" y=\"122\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Q3</text><line x1=\"236\" x2=\"312\" y1=\"68\" y2=\"68\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"236\" x2=\"236\" y1=\"72\" y2=\"68\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><line x1=\"236\" x2=\"236\" y1=\"96\" y2=\"104\" stroke=\"var(--border)\"/><rect x=\"248\" y=\"28\" width=\"7\" height=\"7\" transform=\"rotate(45 251 31.5)\" fill=\"var(--l3)\"/><text x=\"274\" y=\"122\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Q4</text><text x=\"8\" y=\"14\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Each quarter&rsquo;s price set before it starts</text></svg>", ["Costs known in advance", "With quarterly pricing, each quarter&rsquo;s cost is set before the quarter begins."], ["Predictable revenue", "Committed volume, priced by a published rule, gives revenue that can be projected."]], ["Invoicing", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><rect x=\"8\" y=\"10\" width=\"184\" height=\"86\" rx=\"6\" fill=\"none\" stroke=\"var(--border)\"/><text x=\"22\" y=\"32\" font-size=\"12\" font-weight=\"600\" fill=\"var(--l1)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Invoice</text><text x=\"22\" y=\"56\" font-size=\"11\" fill=\"var(--l4)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Period</text><line x1=\"96\" x2=\"150\" y1=\"52\" y2=\"52\" stroke=\"var(--l4)\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"22\" y=\"80\" font-size=\"11\" fill=\"var(--l4)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Price</text><line x1=\"96\" x2=\"176\" y1=\"76\" y2=\"76\" stroke=\"var(--gold)\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M192 76 H236\" stroke=\"var(--l4)\" stroke-dasharray=\"3 3\"/><circle cx=\"254\" cy=\"76\" r=\"14\" fill=\"none\" stroke=\"var(--l3)\" stroke-width=\"1.5\"/><path d=\"M247 76 L252 81 L261 71\" fill=\"none\" stroke=\"var(--l1)\" stroke-width=\"1.8\"/><text x=\"254\" y=\"112\" font-size=\"12\" font-weight=\"600\" fill=\"var(--l1)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Published index</text><text x=\"254\" y=\"128\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">neither party controls</text></svg>", ["Invoices that can be verified", "Each invoice can be checked against the published index level for its period."], ["Pricing the client can verify", "Every price charged traces to a published figure that neither party controls."]], ["Disputes", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><circle cx=\"20\" cy=\"56\" r=\"7\" fill=\"var(--l1)\"/><circle cx=\"300\" cy=\"56\" r=\"7\" fill=\"var(--l1)\"/><text x=\"20\" y=\"82\" font-size=\"12\" fill=\"var(--l3)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Buyer</text><text x=\"300\" y=\"82\" font-size=\"12\" fill=\"var(--l3)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Vendor</text><path d=\"M30 56 H130 M124 50 L130 56 L124 62\" stroke=\"var(--l3)\" stroke-width=\"1.5\" fill=\"none\"/><path d=\"M290 56 H190 M196 50 L190 56 L196 62\" stroke=\"var(--l3)\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\"136\" y=\"38\" width=\"48\" height=\"36\" rx=\"6\" fill=\"none\" stroke=\"var(--l1)\" stroke-width=\"1.5\"/><line x1=\"148\" x2=\"172\" y1=\"52\" y2=\"52\" stroke=\"var(--l3)\" stroke-width=\"1.5\"/><line x1=\"148\" x2=\"166\" y1=\"60\" y2=\"60\" stroke=\"var(--l3)\" stroke-width=\"1.5\"/><text x=\"160\" y=\"100\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">One published figure for the period</text></svg>", ["Price questions settled by reference", "A question on price is answered by the published figure for the period, not by negotiation."], ["Fewer billing disputes", "Charges that trace to a published figure leave less to contest."]], ["Model changes", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><rect x=\"8\" y=\"12\" width=\"136\" height=\"48\" rx=\"6\" fill=\"none\" stroke=\"var(--border)\"/><text x=\"20\" y=\"33\" font-size=\"12\" font-weight=\"600\" fill=\"var(--l1)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Current model</text><text x=\"20\" y=\"50\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">retired</text><rect x=\"176\" y=\"12\" width=\"136\" height=\"48\" rx=\"6\" fill=\"none\" stroke=\"var(--border)\"/><text x=\"188\" y=\"33\" font-size=\"12\" font-weight=\"600\" fill=\"var(--l1)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Newer model</text><text x=\"188\" y=\"50\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">same vendor</text><path d=\"M148 36 H170 M164 30 L170 36 L164 42\" stroke=\"var(--l3)\" stroke-width=\"1.5\" fill=\"none\"/><line x1=\"8\" x2=\"312\" y1=\"88\" y2=\"88\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><text x=\"8\" y=\"112\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"start\" font-family=\"Roboto,sans-serif\">Volume and contract price carried across</text></svg>", ["Upgrades without repricing", "Volume moves to newer models without losing the price already earned."], ["Volume retained through model changes", "When a model is retired, its volume moves to the successor rather than to another vendor."]], ["Sourcing", "<svg viewBox=\"0 0 320 140\" class=\"dv\" aria-hidden=\"true\"><line x1=\"8\" x2=\"312\" y1=\"104\" y2=\"104\" stroke=\"var(--l4)\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"312\" y=\"124\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"end\" font-family=\"Roboto,sans-serif\">The index, the price check</text><circle cx=\"236\" cy=\"16\" r=\"3\" fill=\"none\" stroke=\"var(--l5)\"/><circle cx=\"264\" cy=\"26\" r=\"3\" fill=\"none\" stroke=\"var(--l5)\"/><circle cx=\"292\" cy=\"12\" r=\"3\" fill=\"none\" stroke=\"var(--l5)\"/><circle cx=\"250\" cy=\"74\" r=\"3\" fill=\"none\" stroke=\"var(--l5)\"/><circle cx=\"284\" cy=\"80\" r=\"3\" fill=\"none\" stroke=\"var(--l5)\"/><line x1=\"40\" x2=\"196\" y1=\"50\" y2=\"50\" fill=\"none\" stroke=\"var(--gold)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"50\" r=\"7\" fill=\"var(--l1)\"/><circle cx=\"202\" cy=\"50\" r=\"7\" fill=\"var(--l1)\"/><text x=\"34\" y=\"76\" font-size=\"12\" fill=\"var(--l3)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Buyer</text><text x=\"202\" y=\"76\" font-size=\"12\" fill=\"var(--l3)\" text-anchor=\"middle\" font-family=\"Roboto,sans-serif\">Vendor</text><text x=\"312\" y=\"54\" font-size=\"11\" fill=\"var(--l5)\" text-anchor=\"end\" font-family=\"Roboto,sans-serif\">Other vendors</text></svg>", ["Single-vendor sourcing", "The index serves as the price check, so no second vendor needs to be kept for leverage."], ["Full account retention", "With the price checked against the index, the buyer has no need to split volume for leverage."]]]};
      var old = ben.querySelector('.cla-ben'); if(old) old.style.display = 'none';
      var bh = ben.querySelector('h2');
      if(bh && !(bh.nextElementSibling && bh.nextElementSibling.classList.contains('cla-lede'))){ var bl = document.createElement('p'); bl.className = 'cla-lede'; bl.textContent = BEN.lede; bh.parentNode.insertBefore(bl, bh.nextSibling); }
      var side = function(who, t){ return '<div class="cla-bn-s"><i>' + who + '</i><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; };
      var bw = document.createElement('div'); bw.className = 'cla-bn';
      bw.innerHTML = '<div class="cla-bn-g">' + BEN.rows.map(function(r){
        return '<div class="cla-bn-b"><p>' + r[0] + '</p>' + r[1] + '<div class="cla-bn-two">' + side('For the buyer', r[2]) + side('For the vendor', r[3]) + '</div></div>'; }).join('') + '</div>';
      ben.appendChild(bw);
      /* Layout F3 (November 30, 2026): four rows of two blocks, left- and top-aligned like the rest of the
         site. Each block reads down: the label, the drawing (320px, so its type stays on the chart scale),
         then the buyer and the vendor side by side. One column under 720px of column; the two sides stack
         under 520px. */
      var bc = document.createElement('style'); bc.id = 'asClauseBenCss';
      bc.textContent = 'body #cla-b .cla-bn{container-type:inline-size;margin-top:var(--s6,32px)}'
        + 'body #cla-b .cla-bn-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s7,48px) 64px}'
        + 'body #cla-b .cla-bn-b{display:flex;flex-direction:column;gap:var(--s3,12px);min-width:0;padding-top:var(--s5,24px);border-top:1px solid var(--border-soft)}'
        + 'body #cla-b .cla-bn-b>p,body #cla-b .cla-bn-s i{margin:0;font-style:normal;font-size:11px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:var(--l5)}'
        + 'body #cla-b .cla-bn-b>svg{display:block;width:100%;max-width:320px;height:auto;margin:0 0 var(--s2,8px)}'
        + 'body #cla-b .cla-bn-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--s5,24px)}'
        + 'body #cla-b .cla-bn-s{display:flex;flex-direction:column;gap:6px;min-width:0}'
        + 'body #cla-b .cla-bn-s b{font-size:16px;font-weight:600;line-height:1.35;color:var(--l1);text-wrap:balance}'
        + 'body #cla-b .cla-bn-s span{font-size:13px;line-height:1.55;color:var(--l3);text-wrap:pretty}'
        + '@container (max-width:720px){body #cla-b .cla-bn-g{grid-template-columns:minmax(0,1fr);row-gap:var(--s6,32px)}}'
        + '@container (max-width:520px){body #cla-b .cla-bn-two{grid-template-columns:minmax(0,1fr);gap:var(--s4,16px)}}';
      document.head.appendChild(bc);
    }
    /* Choosing the index and Newer models leave the page (November 30, 2026): the three kinds of index are
       named in How it works step 2, whose picture runs the models straight into the three choices, and substitution is one of
       the Clause's provisions, carried by the Model changes benefit and the model clause. */
    /* Model clause and Pricing (November 30, 2026). The independence statement and the methodology link,
       which left with Choosing the index, close the Model clause, next to provision 4.4. In Pricing the setup
       fees read as three lines instead of a second table, no API is named (none is offered), and the
       Terminal note is one sentence. Type on the page scale: 13px for detail. */
    var mc = $('cla-m'), ind = document.querySelector('#cla-i .cla-ind');
    if(mc && ind && !mc.querySelector('.cla-ind')) mc.appendChild(ind);
    var pr = $('cla-p'), setT = pr && pr.querySelector('.cla-set');
    if(setT && !pr.querySelector('.cla-setl')){
      var c = [].map.call(setT.querySelectorAll('.cla-td'), function(e){ return e.textContent.trim(); }).slice(3), L = [];
      for(var k = 0; k + 2 < c.length; k += 3){
        var fee = c[k + 1], cov = c[k + 2]; if((cov.match(/, /g) || []).length > 1) cov = cov.replace(/, ([^,]*)$/, ' and $1');
        L.push('<p><b>' + esc(c[k]) + '</b>' + (/^none$/i.test(fee) ? 'No setup fee.' : esc(fee) + ', for ' + esc(cov.charAt(0).toLowerCase() + cov.slice(1)) + '.') + '</p>');
      }
      var sl = document.createElement('div'); sl.className = 'cla-setl'; sl.innerHTML = L.join('');
      setT.parentNode.insertBefore(sl, setT); setT.style.display = 'none';
      var nt = pr.querySelector('.cla-nt');
      if(nt) nt.textContent = 'Each subscription starts once the contract terms are agreed and includes the contract’s page in the Terminal and one Terminal seat for the buyer, while the vendor party reads its contract page and settlement figure at no charge.';
      var pc = document.createElement('style'); pc.id = 'asClausePriceCss';
      pc.textContent = 'body #cla-p .cla-setl{display:flex;flex-direction:column;gap:var(--s2,8px);margin:var(--s3,12px) 0 0}'
        + 'body #cla-p .cla-setl p{margin:0;font-size:13px;line-height:1.55;color:var(--l3)}'
        + 'body #cla-p .cla-setl b{display:inline-block;min-width:220px;margin-right:var(--s3,12px);font-weight:600;color:var(--l1)}'
        + 'body #cla-p .cla-nt,body #cla-m .cla-ind,body #cla-m .cla-ind p{font-size:13px;line-height:1.55;color:var(--l3)}'
        + 'body #cla-p .cla-nt{margin-top:var(--s5,24px)}body #cla-m .cla-ind{margin-top:var(--s6,32px);max-width:760px}body #cla-m .cla-ind b{color:var(--l1)}'
        + '@media (max-width:767px){body #cla-p .cla-setl b{display:block;min-width:0;margin:0 0 2px}}';
      document.head.appendChild(pc);
    }
    var ORD = ['cla-h', 'cla-s', 'cla-c', 'cla-b', 'cla-m', 'cla-p'], main = $('cla-h') && $('cla-h').parentNode;
    ['cla-i', 'cla-n'].forEach(function(id){ var el = $(id); if(el) el.style.display = 'none';
      [].slice.call(document.querySelectorAll('.cla-toc a[href="#' + id + '"], .cla-chips a[href="#' + id + '"]')).forEach(function(a){ a.style.display = 'none'; }); });
    if(main) ORD.forEach(function(id){ var el = $(id); if(el && el.parentNode === main) main.appendChild(el); });
    [].slice.call(document.querySelectorAll('.cla-toc, .cla-chips')).forEach(function(nav){
      ORD.forEach(function(id){ var a = nav.querySelector('a[href="#' + id + '"]'); if(a) nav.appendChild(a); }); });
    [].slice.call(document.querySelectorAll('.cla-toc a')).filter(function(a){ return a.style.display !== 'none'; }).forEach(function(a, i){ var b = a.querySelector('b'); if(b) b.textContent = String(i + 1); });
    if(!document.getElementById('asClauseCss')){
      var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&display=swap'; document.head.appendChild(f);
      var st = document.createElement('style'); st.id = 'asClauseCss';
      st.textContent = 'body .cla-cq{margin:var(--s5,32px) 0 var(--s5,32px);padding:4px 0 4px 20px;border-left:2px solid var(--gold);font-family:"Newsreader",Georgia,"Times New Roman",serif;font-size:calc((var(--fs-title,24px) + var(--fs-lead,16px)) / 2);line-height:1.6;color:var(--l1);max-width:960px}'
        + 'body .cla-cq em{font-style:normal;color:var(--gold);box-shadow:inset 0 -1px 0 rgba(212,175,55,.6)}'
        + 'body .cla-cq{text-wrap:balance}@media (max-width:1199px){body .cla-cq-br{display:none}}@media (max-width:767px){body .cla-cq{padding-left:14px}}';
      document.head.appendChild(st);
    }
    var h = $('cla-h'), lede = h && h.querySelector('.cla-lede');
    if(lede && !h.querySelector('.cla-cq')){ var q = document.createElement('blockquote'); q.className = 'cla-cq'; q.innerHTML = SENT; lede.parentNode.insertBefore(q, lede.nextSibling); }
    txt(h, 'A single, blended or custom index', 'A published, blended or custom index');
    txt($('cla-c'), 'Committed spend', 'Commitment discount');
    txt($('cla-c'), 'Move volume, keep the price', 'Move volume, price carried across');
    var ci = $('cla-i');
    txt(ci, 'Single index', 'Published index'); txt(ci, 'For spend in one segment', 'For buying in one segment'); txt(ci, 'For spend across segments', 'For buying across segments');
    txt($('cla-p'), 'Tailored index', 'Custom index');
    how(h);
  }

  /* ---------- page behaviour ---------- */
  function init(){
    words();
    var tabs = $('clTabs');
    if(tabs){
      tabs.addEventListener('click', function(e){ var b = e.target.closest('.cla-vt-b'); if(b && b.hasAttribute('data-i')) show(+b.getAttribute('data-i')); });
      tabs.addEventListener('keydown', function(e){ if(!LIST.length || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; e.preventDefault(); show((cur + (e.key === 'ArrowRight' ? 1 : LIST.length - 1)) % LIST.length); tabs.querySelectorAll('.cla-vt-b')[cur].focus(); });
    }
    var more = $('clMore'), mc = more && more.parentNode.querySelector('.cla-mc');
    if(more && mc) more.addEventListener('click', function(e){ e.preventDefault(); var open = mc.classList.toggle('cla-open'); $('clMoreT').textContent = open ? 'Hide the full wording' : 'Read the full wording'; });
    /* contents: mark the section in view */
    var links = [].slice.call(document.querySelectorAll('.cla-toc a, .cla-chips a')), chips = document.querySelector('.cla-chips');
    var ids = links.map(function(a){ return a.getAttribute('href').slice(1); }).filter(function(v, i, s){ return v && s.indexOf(v) === i; });
    var els = ids.map(function(id){ return document.getElementById(id); }).filter(Boolean);
    if(els.length && window.IntersectionObserver){
      /* Contents marker (December 2, 2026, the same on every page): the section marked is the last one whose title has reached the
       line a contents link lands it on, 48px under the header; a click marks its own link at once; at the foot of the page, the last section. */
    var vis = els.filter(function(el){ return el.offsetParent; }), cur = null, lock = 0, tick = false;
    function mark(id){ links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('cla-on', hit);
      if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left:a.offsetLeft - 16, behavior:'smooth' }); }); }
    function pick(){ if(Date.now() < lock || !vis.length) return; var hd = document.getElementById('atomHeader'), line = (hd ? hd.getBoundingClientRect().bottom : 102) + 49, id = vis[0].id;
      vis.forEach(function(el){ var h = el.querySelector('h2') || el; if(h.getBoundingClientRect().top <= line) id = el.id; });
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = vis[vis.length - 1].id;
      if(id !== cur){ cur = id; mark(id); } }
    window.addEventListener('scroll', function(){ if(tick) return; tick = true; requestAnimationFrame(function(){ tick = false; pick(); }); }, { passive:true });
    links.forEach(function(a){ a.addEventListener('click', function(){ lock = Date.now() + 1200; cur = a.getAttribute('href').slice(1); mark(cur); }); });
    pick();
    }
    /* The shared frame redraws the chart when its box changes width. */
    DATA.then(fill)
      .catch(function(e){ console.error('Attic Standard Clause data unavailable:', e); });
  }
  /* One request, shared with the Clause document (as-clause-pdf.js), which prints from #clPrint. */
  var DATA = window.ASClauseData = fetch(API, { method:'POST', headers:{ apikey:KEY, 'Content-Type':'application/json' }, body:'{}' })
    .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
