/* ═══ THE CLAUSE SECTION, HOMEPAGE (#hpClause), idea A (November 29, 2026) ═══
   The Clause in one sentence, set as a marked passage in a contract (a serif face, Newsreader, used
   only here, between the section title and its subtitle in the type scale). Under it, what the Clause
   does about each of the five drivers shown in the section above, without repeating their names, on
   neutral dividers (colour means movement on this site). Then the five simulated contracts: each
   column a small chart of the contract price against its index and the fixed price at signing, all
   on one shared scale, and the result in dollars. Each column opens that contract on the Clause page
   (/clause?contract=<name>#cla-s); the one blue link under the section leads to the Clause.
   Data: the homepage payload (AS.hp), published index levels; nothing here is fixed in the page. */
(function(){
  var AS = window.AS = window.AS || {};
  var ORDER = ['ILLUS-FLG-2026-06','ILLUS-CMP-2026-06','ILLUS-COR-2026-06','ILLUS-BLD-2026-06','ILLUS-DEV-2026-06'];
  var COPY = {
    'ILLUS-FLG-2026-06':{ tab:'Enterprise', terms:'$10M a year, flagship models' },
    'ILLUS-CMP-2026-06':{ tab:'Product team', terms:'$3M a year, compact models' },
    'ILLUS-COR-2026-06':{ tab:'AI agent company', terms:'$6M a year, core models' },
    'ILLUS-BLD-2026-06':{ tab:'Enterprise, three years', terms:'$25M a year minimum commitment' },
    'ILLUS-DEV-2026-06':{ tab:'Software company', terms:'$5M a year, model developers' }};
  var MON3 = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  /* The sentence, marked by a gold rule like a passage in a contract (November 29, 2026: no faded lines around it). */
  var SENT = 'For each billing period, the agreed unit price shall rise or fall with the <em>Attic Standard index</em>, <br class="as-cq-br">measured from its level at signing.';
  /* What the Clause does, in the order of the five drivers (turnover, repricing, spread, drift, components). */
  var ANS = [
    ['Survives a model withdrawal', 'Volume moves to the successor model, or is released without penalty if the successor costs more.'],
    ['Follows the market, not one list', 'A rise at one vendor moves your bill only as far as it moves the market behind the index.'],
    ['Starts at the market price', 'The rate can open at the index spot price plus an agreed amount, instead of one vendor’s list.'],
    ['Passes on cheaper models', 'A move to a cheaper successor carries its lower list price into your bill.'],
    ['Prices each part on its own', 'Input, cached input and output each follow their own index, so a fall in one is not averaged away.']];

  var CSS = '@media (min-width:1200px){body #hpClause .as-k5{grid-template-rows:repeat(4,auto)!important}body #hpClause .as-k5-c{grid-row:span 4!important}}'
    + 'body #hpClause .as-cq{margin:var(--s6,40px) 0 0}'
    + 'body #hpClause .as-cq-s{position:relative;margin:10px 0;padding:4px 0 4px 20px;border-left:2px solid var(--gold);font-family:"Newsreader",Georgia,"Times New Roman",serif;font-size:calc((var(--fs-title,24px) + var(--fs-lead,16px)) / 2);line-height:1.6;color:var(--l1);max-width:960px}'
    + 'body #hpClause .as-cq-s em{font-style:normal;color:var(--gold);box-shadow:inset 0 -1px 0 rgba(212,175,55,.6)}'
    + 'body #hpClause .as-ca{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:28px;margin:var(--s6,40px) 0 0}'
    + 'body #hpClause .as-ca>div{display:flex;flex-direction:column;gap:6px;min-width:0;padding-top:14px;border-top:1px solid var(--border)}'
    + 'body #hpClause .as-ca b{display:flex;align-items:flex-start;gap:8px}body #hpClause .as-ca .as-gl{flex:none;margin-top:calc((1.35em - 16px) / 2);color:var(--l3)}'
    + 'body #hpClause .as-ca b{font-size:var(--fs-lead,16px);font-weight:600;line-height:1.35;color:var(--l1)}'
    + 'body #hpClause .as-ca span{font-size:var(--fs-ui,13px);line-height:1.55;color:var(--l3)}'
    + 'body #hpClause .as-k5w{margin-top:var(--s7,56px)}'
    + 'body #hpClause .as-k5w>.as-lbl{display:block;margin:0 0 12px}'
    + 'body #hpClause #hpClLg{margin:0 0 12px}'
    + 'body #hpClause .as-k5-v small{margin-left:6px;font-size:13px;font-weight:400;color:var(--l4)}'
    + 'body #hpClause .as-k5-ch{margin:12px 0 6px}'
    + '@media (max-width:1199px){body #hpClause .as-ca{grid-template-columns:repeat(2,minmax(0,1fr))}body #hpClause .as-k5-t{display:block!important}body #hpClause .as-k5-c .as-k5-ch{grid-row:1 / span 3}}'
    + '@media (max-width:767px){body #hpClause .as-cq-br{display:none}body #hpClause .as-cq-s{padding-left:14px}}'
    + '@media (max-width:599px){body #hpClause .as-ca{grid-template-columns:minmax(0,1fr);gap:20px}}';

  /* One small line glyph per driver, shown on its tab here and on the matching answer in the Clause
     section below (November 30, 2026): turnover, a step up, a range, a fall, three parts. */
  var GLY = ['<path d="M3 8a5 5 0 0 1 8.6-3.4M12 2.2v3h-3M13 8a5 5 0 0 1-8.6 3.4M4 13.8v-3h3"/>', '<path d="M2 13h4V9h4V5h4"/>',
    '<path d="M8 2v12M5 2h6M5 14h6"/><circle cx="8" cy="6" r="1.4"/>', '<path d="M2 4l4 4 3-2 5 6"/>', '<path d="M3 13V9M8 13V4M13 13V7"/>'];
  function glyph(i, s){ return '<svg class="as-gl" width="' + s + '" height="' + s + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + GLY[i] + '</svg>'; }
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  function money(n){ return '$' + Math.round(Number(n)).toLocaleString('en-US'); }
  function slug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  function styles(){
    if($('asClauseCss')) return;
    var f = document.createElement('link'); f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400&display=swap'; document.head.appendChild(f);
    var st = document.createElement('style'); st.id = 'asClauseCss'; st.textContent = CSS; document.head.appendChild(st);
  }

  /* The passage and the five answers go between the section title and the contracts. */
  function frame(){
    var sec = $('hpClause'), w = sec && sec.querySelector('.as-k5w');
    if(!w || sec.querySelector('.as-cq')) return;
    var q = document.createElement('div'); q.className = 'as-cq';
    q.innerHTML = '<blockquote class="as-cq-s" style="margin:0">' + SENT + '</blockquote>';
    var a = document.createElement('div'); a.className = 'as-ca';
    a.innerHTML = ANS.map(function(x, i){ return '<div><b>' + glyph(i, 16) + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('');
    w.parentNode.insertBefore(q, w); w.parentNode.insertBefore(a, w);
    var lg = $('hpClLg');
    if(lg && !w.querySelector(':scope > .as-lbl')){ var l = document.createElement('span'); l.className = 'as-lbl'; l.textContent = 'Simulated contracts'; w.insertBefore(l, lg); }
  }

  function model(ct){
    var st = ct.months.filter(function(m){ return m.st && m.ix != null; });
    var min = !!(ct.terms && ct.terms.commitment === 'minimum_spend');
    var saved = st.reduce(function(a, m){ return a + (m.fx - m.ix); }, 0);
    var use = st.reduce(function(a, m){ return a + (m.set ? m.fx * (100 / m.set - 1) : m.fx * (m.fx / m.ix - 1)); }, 0);
    var out = Math.round(min ? use : saved), c = COPY[ct.id] || { tab:ct.id, terms:ct.label || '' };
    return { tab:c.tab, terms:c.terms, min:min, out:out, kind:min ? 'in added usage' : out >= 0 ? 'saved' : 'paid above',
      pay:st.map(function(m){ return m.ix / m.fx * 100; }),
      idx:st.map(function(m){ return (m.legs || []).reduce(function(a, l){ return a + (+l.idx) * (+l.share); }, 0) || null; }),
      mons:st.map(function(m){ return MON3[+String(m.ym).slice(5, 7) - 1]; }) };
  }

  /* One small chart on the shared scale: the fixed price at signing (dashed, 100), the index (thin,
     at the middle of each settled period) and the contract price (gold, one step per period). */
  function spark(c, lo, hi){
    var W = 220, H = 62, n = c.pay.length, i, pts = [], ax = 56, ip = [];
    function x(k){ return W * k / n; }
    function y(v){ return 4 + (hi - v) / (hi - lo) * 46; }
    for(i = 0; i < n; i++){ pts.push([x(i), y(c.pay[i])], [x(i + 1), y(c.pay[i])]); if(c.idx[i] != null) ip.push([x(i + 0.5), y(c.idx[i])]); }
    var yF = y(100).toFixed(1), p2 = function(a){ return a.map(function(q){ return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }, tk = '';
    for(i = 0; i <= n; i++) tk += '<line x1="' + x(i).toFixed(1) + '" x2="' + x(i).toFixed(1) + '" y1="' + ax + '" y2="' + (ax + 4) + '" class="as-s-axis" vector-effect="non-scaling-stroke"></line>';
    return '<span class="as-k5-ch"><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false" style="overflow:visible">'
      + '<line x1="0" x2="' + W + '" y1="' + yF + '" y2="' + yF + '" class="as-s-hist" stroke-width="1" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"></line>'
      + (ip.length > 1 ? '<polyline points="' + p2(ip) + '" fill="none" style="stroke: var(--l3)" stroke-width="1" stroke-opacity=".8" vector-effect="non-scaling-stroke"></polyline>' : '')
      + '<polyline points="' + p2(pts) + '" fill="none" style="stroke: var(--gold)" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"></polyline>'
      + '<line x1="0" x2="' + W + '" y1="' + ax + '" y2="' + ax + '" class="as-s-axis" vector-effect="non-scaling-stroke"></line>' + tk + '</svg>'
      + '<span class="as-k5-m">' + c.mons.map(function(m){ return '<i>' + m + '</i>'; }).join('') + '</span></span>';
  }

  function draw(p){
    var grid = $('hpClK'); if(!grid) return;
    styles(); frame();
    var by = {}; (p.contracts || []).forEach(function(ct){ by[ct.id] = ct; });
    var ids = ORDER.filter(function(id){ return by[id]; }); (p.contracts || []).forEach(function(ct){ if(ids.indexOf(ct.id) < 0) ids.push(ct.id); });
    var L = ids.map(function(id){ return model(by[id]); });
    if(!L.length) return;
    var lo = 100, hi = 100.6;
    L.forEach(function(c){ c.pay.concat(c.idx).forEach(function(v){ if(v == null) return; lo = Math.min(lo, v); hi = Math.max(hi, v + 0.6); }); });
    lo = Math.floor(lo - 0.6);
    grid.innerHTML = L.map(function(c){
      return '<a class="as-k5-c" href="/clause?contract=' + slug(c.tab) + '#cla-s" aria-label="' + esc(c.tab + ': ' + money(c.out) + ' ' + c.kind + '. See the contract on the Clause page') + '">'
        + '<span class="as-lbl">' + esc(c.tab) + '</span><span class="as-k5-t">' + esc(c.terms) + '</span>'
        + spark(c, lo, hi)
        + '<span class="as-k5-v">' + money(Math.abs(c.out)) + '<small>' + esc(c.kind) + '</small></span></a>';
    }).join('');
    if(AS.chart && AS.chart.legend) AS.chart.legend($('hpClLg'), [{ k:'line', c:'var(--gold)', n:'Contract price' }, { k:'thin', c:'var(--l3)', n:'Index' }, { k:'dash', c:'var(--series-history)', n:'Fixed price at signing' }]);
  }

  function start(){
    if(!$('hpClK') || !AS.hp) return;
    AS.hp.then(draw).catch(function(e){ console.error('Attic Standard simulated contracts unavailable:', e); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
