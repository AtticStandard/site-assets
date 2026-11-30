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
    'ILLUS-BLD-2026-06':{ tab:'Enterprise, three years', buyer:'An enterprise with a minimum spend and a substitution right', terms:'$25M a year minimum spend, blend of three indexes' },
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
    return { id:ct.id, c:c, fx:fx, st:st, min:min, saved:saved, use:use, unl:unl, lim:lim >= 0 ? [lim, st[lim].lim] : null,
      end:mname(endYm) + ' ' + endYm.slice(0, 4), fixedTd:+ct.fixed_td, indTd:+ct.indexed_td, reset:+ct.reset || 1,
      commit:(min ? mil(ct.commit) + ' a year minimum spend' : mil(ct.commit) + ' a year') + ' for ' + ct.term + ' months, from ' + longDate(start), idx:idx };
  }

  /* The chart is the shared simulated contract chart (AS.chart.contract in as-fluid.js), the same
     drawing as on the homepage, with the legend with values above it (site rule C). */
  function chart(C){
    var box = $('clChart'), AC = window.AS && window.AS.chart; if(!box || !AC || !AC.contract) return;
    var lim = C.lim ? C.lim[1] : null, last = C.st[C.st.length - 1], lg = $('clLgd');
    if(lg){ lg.className = 'as-lgv'; }
    var S = { fx:C.fx, months:C.st.map(function(m){ return m.ym; }), pay:C.st.map(function(m){ return +m.ix; }),
      unl:C.unl ? C.unl.map(function(u){ return u == null ? null : u / C.fx * 100; }) : null, lim:lim,
      ann:C.lim ? [C.lim[0], (lim === 'floor' ? 'Floor' : 'Cap') + ' applied from ' + mname(C.st[C.lim[0]].ym)] : null,
      end:C.end, note:C.reset > 1 ? 'Set for the quarter' : mname(last.ym) + ' to date', gate:GATE, from:mname(C.st[0].ym), min:C.min };
    var draw = function(){ var r = AC.contract(S); AC.legend(lg, r.legend); return r.svg; };
    if(AC.mount) AC.mount(box, draw); else box.innerHTML = draw();
  }

  function show(i){
    cur = i; var C = LIST[i]; if(!C) return;
    [].slice.call(document.querySelectorAll('#clTabs .cla-vt-b')).forEach(function(b, n){ var on = n === i; b.classList.toggle('cla-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    var from = C.st.length ? mname(C.st[0].ym) : 'June', last = C.st[C.st.length - 1], date = longDate(GATE);
    if(C.min){
      set('clBig', money(C.use));
      set('clBigT', 'more usage since ' + from + ' for the same minimum spend (valued at the price at signing)');
    } else {
      var pc = last ? (1 - last.ix / C.fx) * 100 : 0, mo = C.reset > 1 ? 'This quarter&rsquo;s price' : 'This month&rsquo;s price';
      set('clBig', money(Math.abs(C.saved)));
      /* One line under the figure, as on the homepage: what it is, then the detail in brackets. */
      mo = C.reset > 1 ? 'this quarter' : 'this month';
      set('clBigT', (C.saved >= 0 ? 'saved' : 'paid above') + ' since ' + from + ' against the fixed price at signing (' +
        (Math.abs(pc) < 0.005 ? mo + ' level with it' : mo + ' ' + Math.abs(pc).toFixed(2) + '% ' + (pc > 0 ? 'below' : 'above')) + ')');
    }
    /* The term end and any floor or cap sit in the key table, not inside the chart (November 17, 2026). */
    set('clKt', '<div>Buyer</div><div>' + esc(C.c.buyer) + '</div><div>Commitment</div><div>' + esc(C.commit) + ', to ' + esc(C.end) + '</div><div>Index</div><div>' + C.idx + '</div>' +
      (C.lim ? '<div>' + (C.lim[1] === 'floor' ? 'Floor' : 'Cap') + '</div><div>Applied from ' + mname(C.st[C.lim[0]].ym) + '</div>' : ''));
    chart(C);
  }

  function table(){
    var h = '<div class="cla-h">Contract</div><div class="cla-h cla-x">Terms</div><div class="cla-h cla-r cla-x">At signing</div><div class="cla-h cla-r cla-x">Under the Clause</div><div class="cla-h cla-r">Difference</div>';
    LIST.forEach(function(C){
      h += '<div class="cla-nm">' + esc(C.c.tab) + '</div><div class="cla-x">' + esc(C.c.terms) + '</div><div class="cla-r cla-x">' + money(C.fixedTd) + '</div><div class="cla-r cla-x">' + money(C.min ? C.fixedTd : C.indTd) + '</div>' +
        '<div class="cla-r cla-sv">' + (C.min ? money(C.use) + ' more usage' : C.saved >= 0 ? money(C.saved) + ' saved' : money(-C.saved) + ' above') + '</div>';
    });
    set('clTbl', h);
  }

  /* ---------- the exposure ---------- */
  function drivers(p){
    var ser = p.series || {}, last = function(k){ var s = ser['AIPI TXT GLB|' + k]; return s && s.length ? +s[s.length - 1][1] - 100 : 0; };
    var tl = last('output'), dc = last('cached'), r = p.reprice || {}, L = p.listings || {};
    var pr = ((p.spread || {}).prices || []).map(Number).sort(function(a, b){ return a - b; }), ratio = pr.length ? pr[pr.length - 1] / pr[0] : 0;
    /* Since November 17, 2026 the five drivers read exactly as on the homepage: the same order, the
       same headline figures and the same breakdown in brackets. Drift shows the input or output index
       leg that has moved most since May; cached input belongs to Component shifts. */
    var pct = function(v, d){ return (v > 0 ? '+' : v < 0 ? '\u2212' : '') + Math.abs(v).toFixed(d) + '%'; };
    var hl = null; Object.keys(ser).forEach(function(k){ if(k.split('|')[1] === 'cached') return; var s = ser[k]; if(!s || !s.length) return; var v = +s[s.length - 1][1] - 100; if(hl === null || Math.abs(v) > Math.abs(hl[1])) hl = [k, v]; });
    if(!hl) hl = ['AIPI TXT GLB|output', tl];
    var hk = hl[0].split('|'), hn = (NAMES[hk[0].split(' ')[1]] || hk[0]) + ' ' + (LEG[hk[1]] || hk[1]);
    var di = -last('input'), dcf = -dc;
    var D = [['Vendor spread', ratio.toFixed(1) + '&times;', '(highest price over lowest for one model, ' + pr.length + ' vendors)'],
             ['Vendor repricing', int(r.n), '(price changes in 13 weeks: ' + int(r.down) + ' cuts, ' + int(r.up) + ' rises)'],
             ['Price drift', pct(hl[1], 2), '(' + hn.toLowerCase() + ' index since May)'],
             ['Component shifts', (di > 0.05 && dcf > 0) ? (dcf / di).toFixed(1) + '&times;' : pct(dc, 2), '(cached input ' + pct(dc, 2) + ' vs input ' + pct(-di, 2) + ' since May)'],
             ['Model turnover', int(+L.added_13w + +L.gone_13w), '(model listings in 13 weeks: ' + int(L.added_13w) + ' added, ' + int(L.gone_13w) + ' withdrawn)']];
    D.forEach(function(d, i){ var e = $('clD' + i); if(!e) return; e.querySelector('.cla-k').textContent = d[0]; e.querySelector('.cla-n').innerHTML = d[1]; e.querySelector('.cla-t').textContent = d[2]; });
    var gap = Math.round(Math.abs(tl) / 100 * 1e7 / 1000) * 1000;
    set('clScaleN', money(gap) + ' a year');
    set('clScaleT', 'What a $10 million contract held at May prices now pays ' + (tl <= 0 ? 'above' : 'below') + ' the market.');
    set('clFact', 'In the last 13 weeks, vendors added <b>' + int(L.added_13w) + '</b> model listings and withdrew&nbsp;<b>' + int(L.gone_13w) + '</b>.');
  }

  function fill(p){
    GATE = p.gate; var date = longDate(GATE);
    set('clPub', date);
    drivers(p);
    set('clSrcX', 'Source: Attic Standard, published index levels and listings to ' + date + '. Figures update with each index publication.');
    set('clSrcS', 'Source: Attic Standard, simulated contracts settled on published index levels to ' + date + '. Figures update with each index publication. Minimum spend: the contract pays the same and receives more usage, valued at the price at signing.');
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

  /* How it works, layout B (November 30, 2026): four steps in two phases. Before you sign, the setup
     stacked on the left (map what you buy, choose the index, set the starting price, the two ways to
     set it inside step 3); over the term, the settlement in a raised panel on the right, with the worked
     example as its figure. The terms already written close the section in one line with the one link,
     to the model clause. Gold marks only the settlement, as the contract price on the homepage. Stacks
     to one column at 991px and narrower. */
  var HOW_CSS = 'body #cla-h .cla-flow,body #cla-h .cla-fx,body #cla-h .cla-forms{display:none!important}'
    + 'body .cla-hw{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:var(--s7,48px);align-items:start}'
    + 'body .cla-hw-lb{display:block;font-size:11px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:var(--l5)}'
    + 'body .cla-hw-lb.g{color:var(--gold)}'
    + 'body .cla-hw-vt{position:relative;display:flex;flex-direction:column;gap:28px;margin-top:var(--s4,16px)}'
    + 'body .cla-hw-vt:before{content:"";position:absolute;left:9px;top:10px;bottom:10px;border-left:1px solid var(--border)}'
    + 'body .cla-hw-s{position:relative;padding-left:40px}'
    + 'body .cla-hw-n{position:absolute;left:0;top:0;width:20px;height:20px;box-sizing:border-box;border-radius:50%;border:1px solid var(--l4);background:var(--bg);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:var(--l2)}'
    + 'body .cla-hw-s>b{display:block;font-size:var(--fs-lead,16px);font-weight:600;line-height:1.35;color:var(--l1)}'
    + 'body .cla-hw-s>p{margin:6px 0 0;font-size:var(--fs-ui,13px);line-height:1.55;color:var(--l3)}'
    + 'body .cla-hw-fm{display:flex;flex-direction:column;gap:12px;margin-top:12px}'
    + 'body .cla-hw-fm>div{padding-left:12px;border-left:1px solid var(--border)}'
    + 'body .cla-hw-fm i{display:block;font-style:normal;font-size:var(--fs-ui,13px);font-weight:600;color:var(--l2)}'
    + 'body .cla-hw-fm span{display:block;margin-top:2px;font-size:var(--fs-ui,13px);line-height:1.5;color:var(--l3)}'
    + 'body .cla-hw-fm em{display:block;margin-top:4px;font-style:normal;font-size:12px;color:var(--l4)}'
    + 'body .cla-hw-fm em a{color:var(--accent);text-decoration:none}'
    + 'body .cla-hw-card{margin-top:var(--s4,16px);padding:var(--s5,24px);border:1px solid var(--border);border-radius:8px;background:var(--surface-raised)}'
    + 'body .cla-hw-card .cla-hw-n{border-color:var(--gold);color:var(--gold)}'
    + 'body .cla-hw-exw{margin-top:var(--s5,24px);padding-top:20px;border-top:1px solid var(--border-soft)}'
    + 'body .cla-hw-exw .cla-hw-lb{margin-bottom:12px}'
    + 'body .cla-hw-ex{display:flex;align-items:center;gap:14px;flex-wrap:wrap}'
    + 'body .cla-hw-t{display:flex;flex-direction:column;gap:2px;text-align:center}'
    + 'body .cla-hw-t b{font-size:22px;font-weight:600;line-height:1.1;color:var(--l1);font-variant-numeric:tabular-nums}'
    + 'body .cla-hw-t.g b{color:var(--gold)}'
    + 'body .cla-hw-t span{font-size:11px;line-height:1.3;color:var(--l4);max-width:120px}'
    + 'body .cla-hw-op{font-size:18px;color:var(--l5)}'
    + 'body .cla-hw-fr{display:flex;flex-direction:column;gap:6px}'
    + 'body .cla-hw-fr .cla-hw-t:first-child{padding-bottom:6px;border-bottom:1px solid var(--l4)}'
    + 'body .cla-hw-tm{display:flex;justify-content:space-between;align-items:baseline;gap:32px;margin-top:var(--s6,32px);padding-top:var(--s4,16px);border-top:1px solid var(--border)}'
    + 'body .cla-hw-tm p{margin:0;font-size:var(--fs-ui,13px);line-height:1.55;color:var(--l3);max-width:720px}'
    + 'body .cla-hw-tm a{font-size:var(--fs-ui,13px);color:var(--accent);white-space:nowrap;text-decoration:none}'
    + '@media (max-width:991px){body .cla-hw{grid-template-columns:minmax(0,1fr);gap:var(--s6,32px)}}'
    + '@media (max-width:767px){body .cla-hw-card{padding:18px}body .cla-hw-s{padding-left:36px}body .cla-hw-ex{gap:8px}body .cla-hw-t b{font-size:18px}body .cla-hw-t span{max-width:84px;font-size:10.5px}body .cla-hw-tm{display:block}body .cla-hw-tm a{display:inline-block;margin-top:8px}}';
  function sim(names){ return names.map(function(n){ return '<a href="#cla-s" data-c="' + n + '">' + n + '</a>'; }).join(', '); }
  function how(h){
    if(!h || h.querySelector('.cla-hw')) return;
    var st = document.createElement('style'); st.id = 'asClauseHowCss'; st.textContent = HOW_CSS; document.head.appendChild(st);
    var lede = h.querySelector('.cla-lede'); if(lede) lede.textContent = 'Set up once before you sign. From then on your price moves with the index, down as well as up.';
    function step(n, t, p, extra){ return '<div class="cla-hw-s"><span class="cla-hw-n">' + n + '</span><b>' + t + '</b><p>' + p + '</p>' + (extra || '') + '</div>'; }
    var forms = '<div class="cla-hw-fm">'
      + '<div><i>Spot price plus a differential</i><span>The index spot price plus or minus an agreed amount per unit.</span><em>Simulated: ' + sim(['Product team']) + '</em></div>'
      + '<div><i>List price less a discount</i><span>The vendor’s list price less your discount, kept as a percentage as the index moves.</span><em>Simulated: ' + sim(['Enterprise', 'Software company']) + '</em></div></div>';
    var ex = '<div class="cla-hw-ex"><div class="cla-hw-t g"><b>$0.94</b><span>Your price this period</span></div><span class="cla-hw-op" aria-hidden="true">=</span>'
      + '<div class="cla-hw-t"><b>$1.00</b><span>Your price at signing</span></div><span class="cla-hw-op" aria-hidden="true">×</span>'
      + '<div class="cla-hw-fr"><div class="cla-hw-t"><b>94.0</b><span>Index level this period</span></div><div class="cla-hw-t"><b>100.0</b><span>Index level at signing</span></div></div></div>';
    var w = document.createElement('div'); w.className = 'cla-hw-w';
    w.innerHTML = '<div class="cla-hw">'
      + '<div><span class="cla-hw-lb">Before you sign</span><div class="cla-hw-vt">'
      +   step(1, 'Map what you buy', 'Name the vendor and the models in your contract. We match them to that vendor’s published prices in our coverage.')
      +   step(2, 'Choose the index', 'A published, blended or custom index, built around those models.')
      +   step(3, 'Set the starting price', 'Two ways, agreed at signing:', forms)
      + '</div></div>'
      + '<div><span class="cla-hw-lb g">Over the term</span><div class="cla-hw-card">'
      +   step(4, 'Settle each billing period', 'The price moves with the average index level over the period, and both sides follow each settlement in the Terminal.')
      +   '<div class="cla-hw-exw"><span class="cla-hw-lb">Example</span>' + ex + '</div>'
      + '</div></div></div>'
      + '<div class="cla-hw-tm"><p>Fallback, methodology changes and model substitution are already written into the Clause, so nothing is reopened during the term.</p><a href="#cla-m">Read the model clause ↓</a></div>';
    var q = h.querySelector('.cla-cq'), at = q || lede;
    at.parentNode.insertBefore(w, at.nextSibling);
    /* A simulated contract named in step 3 opens that contract in the selector below. */
    w.addEventListener('click', function(e){ var a = e.target.closest('a[data-c]'); if(!a) return; var name = a.getAttribute('data-c');
      [].slice.call(document.querySelectorAll('#clTabs .cla-vt-b')).some(function(b){ if(b.textContent.trim().indexOf(name) === 0){ b.click(); return true; } }); });
  }
  function words(){
    var x = $('cla-x'); if(x) x.remove();
    [].slice.call(document.querySelectorAll('a[href="#cla-x"]')).forEach(function(a){ a.remove(); });
    [].slice.call(document.querySelectorAll('.cla-toc a b')).forEach(function(b, i){ b.textContent = String(i + 1); });
    if(!document.getElementById('asClauseCss')){
      var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&display=swap'; document.head.appendChild(f);
      var st = document.createElement('style'); st.id = 'asClauseCss';
      st.textContent = 'body .cla-cq{margin:var(--s5,32px) 0 var(--s5,32px);padding:4px 0 4px 20px;border-left:2px solid var(--gold);font-family:"Newsreader",Georgia,"Times New Roman",serif;font-size:calc((var(--fs-title,24px) + var(--fs-lead,16px)) / 2);line-height:1.6;color:var(--l1);max-width:960px}'
        + 'body .cla-cq em{font-style:normal;color:var(--gold);box-shadow:inset 0 -1px 0 rgba(212,175,55,.6)}'
        + '@media (max-width:767px){body .cla-cq{padding-left:14px}body .cla-cq-br{display:none}}';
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
      var io = new IntersectionObserver(function(es){ es.forEach(function(en){ if(!en.isIntersecting) return; var id = en.target.id;
        links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('cla-on', hit);
          if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left:a.offsetLeft - 16, behavior:'smooth' }); }); }); }, { rootMargin:'-30% 0px -60% 0px' });
      els.forEach(function(el){ io.observe(el); });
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
