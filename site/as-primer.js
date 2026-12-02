/* ATTIC STANDARD · PRIMER (December 2, 2026)
   The Primer's wording lives here, in one place, and both the page and the downloadable PDF
   (as-primer-pdf.js) are built from it, so the two always read the same. Figures in {braces} fill
   from the latest publication (get_coverage_page); the page carries the November 30, 2026 figures
   until they load. Part Two describes the screenshots, so its figures change only when those are
   retaken. The page is built from native elements; this script rewrites the hero, Part One (in
   place of the former introduction), Part Two, the contents, the phone chips and the close. */
(function(){
  'use strict';
  var API = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1/rpc/get_coverage_page', KEY = 'sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';

  var COPY = {
    title: 'How to read the inference market',
    sub: 'A primer on pricing, benchmarks and market structure.',
    pdfLink: 'Download this page (PDF)',
    sheet: [['Figures as of', '<b>{gate}</b>'],
            ['Contents', 'Part One, the market; Part Two, reading an index'],
            ['For', 'Buyers, vendors and advisors new to AI inference prices']],
    one: {
      id: 'pr-b', part: 'Part One', title: 'The market',
      lead: 'What is priced, who sells it, in which units, and how a price reference reads it.',
      figs: [['vendors', 'Vendors'], ['models', 'Models'], ['skus', 'SKUs'], ['countries', 'Countries']],
      figNote: 'Tracked by Attic Standard as of {gate}.',
      secs: [
        { n: '1.1', id: 'pr-m1', h: 'An operating cost',
          p: ['Training a model is a one-time outlay. Serving it is a cost incurred each time the model is used, as every question answered, image rendered and minute of audio transcribed is a separate purchase of inference. As AI moves from pilots into production, those purchases multiply with every user, workflow and agent, which makes inference the operating cost of artificial intelligence and the line that grows fastest when a product succeeds.'] },
        { n: '1.2', id: 'pr-m2', h: 'Four routes to market', chart: 'channels',
          p: ['Model developers sell their own models directly, and cloud marketplaces distribute them inside the platforms enterprises already buy through. Inference platforms and neoclouds run models on their own infrastructure, often the same open-weight models, and compete for the same customers on price. The same model is frequently sold through several routes at different prices.'] },
        { n: '1.3', id: 'pr-m3', h: 'One comparable basis',
          p: ['Vendors publish their prices in different forms: tokens at different scales, audio by the hour or by the second, and one model under several names. Attic Standard converts every listing to the unit of its market and resolves it to one model, whatever name its vendor uses, so that prices from {vendors} vendors can be read on one basis.'] },
        { n: '1.4', id: 'pr-m4', h: 'Units of trade', chart: 'units',
          p: ['Each kind of model is priced in the unit that best describes what the customer receives. Where two units differ only in scale, conversion is arithmetic. Where they describe different things, such as a whole image against a megapixel, each unit is treated as a market of its own and indexed separately.'] },
        { n: '1.5', id: 'pr-m5', h: 'The legs of a price',
          p: ['A request has two sides, what goes in and what comes out, and vendors can price either or both. Token-priced models charge one rate for input and another for output, and often a third for cached input, a reduced rate for input sent again. Output is commonly priced at a multiple of input, so the mix of legs in a workload largely determines its cost. Each leg is indexed separately, so every reader can apply the mix of their own workload.'] },
        { n: '1.6', id: 'pr-m6', h: 'Spot price and index level',
          p: ['A price reference answers two questions. The spot price gives position: the typical price in a market at the latest publication, with each model counted once however many vendors sell it. The index level gives direction: it follows the same models from one publication to the next and moves only when vendors reprice, measured against May 2026 at 100. Read together, they place any quote against the market and show which way the market is moving.'] }
      ]
    },
    two: {
      id: 'pr-t', part: 'Part Two', title: 'Reading an index',
      lead: 'The twelve sections of an index on the Indexes page, in the order they appear, shown on the Multimodal index.',
      secs: [
        { n: '2.1', id: 'pr-s1', h: 'The header',
          p: ['The header gives the publication date, the number of indexes published and the base, the period set to 100 against which every index level is measured.'] },
        { n: '2.2', id: 'pr-s2', h: 'Choosing an index', fam: true,
          p: ['An index is selected by family, then by index, then by market. Global indexes are priced in US dollars, and the China and Europe indexes in yuan and euros.'] },
        { n: '2.3', id: 'pr-s3', h: 'What the index measures',
          p: ['The code identifies the index: AIPI for AI Price Index, followed by the segment (MML, multimodal) and the market (GLB, global). The question states what the index answers, and Priced in gives its unit.'] },
        { n: '2.4', id: 'pr-s4', h: 'The basket',
          p: ['The basket counts the vendors, models and SKUs behind the index, a SKU being one priced listing. 205 models (192 at base) means 205 models are priced in the current publication and 192 were priced in the base period.'] },
        { n: '2.5', id: 'pr-s5', h: 'Index level',
          p: ['The index level compares each model with its own earlier price, so it moves only when a vendor reprices. A level of 98.2 means prices are 1.8% below the May 2026 base.',
              'Each leg has its own chart. History before the base is shown in grey, and a dotted line marks a week in which a single model produced at least half of the move.'] },
        { n: '2.6', id: 'pr-s6', h: 'Spot price', rt: true,
          p: ['The spot price is the typical price at the latest publication, in dollars per unit: the median across models, each model counted once however many vendors sell it.',
              'The band spans the middle half of the market. A quote below the median is keen, one inside the band is ordinary, and one above it is high. Read with the index level, the spot price shows why the market moved.'] },
        { n: '2.7', id: 'pr-s7', h: 'The caching cohort',
          p: ['Models sold with a cached rate form their own group, with standard input shown beside cached input, so both rates are read on the same models. In this example, cached input is 5.1% below May, against 4.7% for standard input.'] },
        { n: '2.8', id: 'pr-s8', h: 'Origin and supply',
          p: ['Each country carries two shares: the models built there, and the supply from vendors based there. In this index, 56.5% of models were built in the United States, and vendors based there carry 85.8% of supply.'] },
        { n: '2.9', id: 'pr-s9', h: 'Supply by channel',
          p: ['The index divided by type of vendor. In this index, inference platforms carry 41.4% of the SKUs.'] },
        { n: '2.10', id: 'pr-s10', h: 'Market behavior',
          p: ['Four readings, each placed against the range across all indexes: dispersion, how far prices spread; concentration, how much of the supply the largest vendor holds; repricing frequency, how often prices change; and volatility, how far the index level moves.'] },
        { n: '2.11', id: 'pr-s11', h: 'Coverage and method',
          p: ['Two notes close each index: what it covers and what changed in the latest publication, and how it is calculated.'] },
        { n: '2.12', id: 'pr-s12', h: 'Market measures',
          p: ['Nine measures of how the market prices, in three groups: price structure, price dynamics and competition. Each shows its latest value, its change and its history since January 2026.'] }
      ]
    },
    fam: [['Modality', 'The kind of model: text, multimodal, image, video, audio, voice and embeddings'],
          ['Channel', 'Where it is bought: model developer, cloud marketplace, inference platform or neocloud'],
          ['Tier', 'Flagship, core or compact, as each developer positions its models'],
          ['License', 'Published or unpublished weights'],
          ['Origin', 'Where the model was built'],
          ['Use case', 'Models built for reasoning or for coding']],
    rt: { h: ['Index level', 'Spot price', 'What it means'],
          rows: [['d', 'd', 'Vendors are cutting prices'], ['f', 'u', 'More expensive models are entering'], ['f', 'd', 'Lower-priced models are arriving']] },
    units: [['Text, multimodal and embeddings', 'Per 1,000 tokens'], ['Image', 'Per image or per megapixel'], ['Video', 'Per second or per video'],
            ['Audio', 'Per minute'], ['Voice', 'Per 1,000 characters']],
    close: {
      title: 'Protecting the budget from price volatility',
      p: 'The indexes in this primer can also serve as a contract reference. The Attic Standard Clause ties the rate in an AI contract to a published index, so the price agreed at signing moves with the market for the models it covers rather than with one vendor&rsquo;s rate card.',
      formula: 'Rate<sub>t</sub> = Rate<sub>0</sub> &times; Index<sub>t</sub> / Index<sub>0</sub>',
      formulaNote: 'Rate<sub>0</sub> is the rate agreed at signing and Index<sub>0</sub> the index level at the start of the contract; each period&rsquo;s rate follows the published index level.',
      cta: [['Explore the Clause', '/clause'], ['See the indexes', '/indexes']]
    },
    about: {
      title: 'About Attic Standard',
      p: 'Attic Standard is the independent price reporting agency for AI inference. It sells no inference and holds no position in the prices it measures, and every index is calculated by one published method.',
      link: ['atticstandard.com/about', 'https://atticstandard.com/about']
    }
  };

  /* Figures from the latest publication; these are the November 30, 2026 values until the request lands. */
  var DATA = { gate: '2026-11-30', vendors: 70, models: 2218, skus: 8262, countries: 15, indexes: 29,
    channels: [['Model developers', 2302, 33], ['Cloud marketplaces', 1512, 12], ['Inference platforms', 3634, 12], ['Neoclouds', 814, 13]],
    modalities: [['Multimodal', 3313], ['Text', 2054], ['Image', 1284], ['Video', 997], ['Audio', 354], ['Voice', 260]] };

  var MONTH = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function longDate(iso){ var p = String(iso).split('-'); return MONTH[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }
  function int(n){ return Math.round(Number(n)).toLocaleString('en-US'); }
  function val(k){ return k === 'gate' ? longDate(DATA.gate) : int(DATA[k]); }
  /* Tokens become spans the figures can refresh in place. */
  function fill(s){ return String(s).replace(/\{(\w+)\}/g, function(m, k){ return DATA[k] == null ? m : '<span data-pk="' + k + '">' + val(k) + '</span>'; }); }
  function ps(a){ return a.map(function(t){ return '<p>' + fill(t) + '</p>'; }).join(''); }
  var RAMP = ['var(--bar-1,#E3E3E3)', 'var(--bar-2,#A8ADB5)', 'var(--bar-3,#71767E)', 'var(--bar-4,#454A52)', '#363A40', '#2C2F35'];
  function stack(segs, unit){
    var tot = segs.reduce(function(a, x){ return a + x[1]; }, 0);
    return '<div class="pr-st">' + segs.map(function(x, i){ return '<i style="width:calc(' + (100 * x[1] / tot).toFixed(2) + '% - 3px);background:' + RAMP[i] + '"></i>'; }).join('') + '</div>'
      + '<div class="pr-key">' + segs.map(function(x, i){ return '<span><s style="background:' + RAMP[i] + '"></s>' + x[0] + ' <b>' + (100 * x[1] / tot).toFixed(1) + '%</b></span>'; }).join('') + '</div>'
      + '<p class="pr-src">' + unit + ', as of <span data-pk="gate">' + val('gate') + '</span>.</p>';
  }
  function chart(kind){
    if(kind === 'channels') return '<div class="pr-fig" data-pc="channels">' + stack(DATA.channels, 'Share of SKUs by channel') + '</div>';
    if(kind === 'units') return '<div class="pr-units">' + COPY.units.map(function(u){ return '<span class="pr-u">' + u[0] + ': ' + u[1].toLowerCase() + '</span>'; }).join('') + '</div>';
    return '';
  }
  function famHTML(){ return '<div class="pr-fam">' + COPY.fam.map(function(r){ return '<div>' + r[0] + '</div><div>' + r[1] + '</div>'; }).join('') + '</div>'; }
  var AR = { d: 'pr-ad', u: 'pr-au', f: 'pr-af' }, ARW = { d: 'Falls', u: 'Rises', f: 'Flat' };
  function rtHTML(){
    return '<div class="pr-rt">' + COPY.rt.h.map(function(h){ return '<div class="pr-h">' + h + '</div>'; }).join('')
      + COPY.rt.rows.map(function(r){ return '<div><span class="pr-ar ' + AR[r[0]] + '"></span>' + ARW[r[0]] + '</div><div><span class="pr-ar ' + AR[r[1]] + '"></span>' + ARW[r[1]] + '</div><div>' + r[2] + '</div>'; }).join('') + '</div>';
  }

  function $(s, r){ return (r || document).querySelector(s); }
  function build(){
    var pg = $('.pr-pg'); if(!pg || pg.getAttribute('data-pr')) return; pg.setAttribute('data-pr', '1');
    /* Hero */
    var h1 = $('.pr-h1', pg); if(h1) h1.textContent = COPY.title;
    var sub = $('.pr-hsub', pg); if(sub){ sub.textContent = COPY.sub;
      if(!$('#prPrint')){ var a = document.createElement('a'); a.id = 'prPrint'; a.href = '#'; a.className = 'pr-pdfl'; a.innerHTML = COPY.pdfLink + ' &darr;'; sub.parentNode.insertBefore(a, sub.nextSibling); } }
    var sh = $('.pr-sheet', pg); if(sh) sh.innerHTML = COPY.sheet.map(function(r){ return '<div class="pr-r"><dt class="pr-lbl">' + r[0] + '</dt><dd>' + fill(r[1]) + '</dd></div>'; }).join('');
    /* Part One, in place of the former introduction */
    var b = $('#pr-b', pg);
    if(b){ var o = COPY.one;
      b.innerHTML = '<h2>' + o.part + ': ' + o.title + '</h2><p class="pr-lead">' + o.lead + '</p>'
        + '<div class="pr-figs">' + o.figs.map(function(f){ return '<div><b data-pk="' + f[0] + '">' + val(f[0]) + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>'
        + '<div class="pr-basics pr-one">' + o.secs.map(function(s){ return '<div id="' + s.id + '"><span class="pr-n">' + s.n + '</span><b>' + s.h + '</b>' + ps(s.p) + chart(s.chart) + '</div>'; }).join('') + '</div>'; }
    /* Part Two: headings, numbers and wording; the screenshots stay as they are */
    var t = $('#pr-t', pg);
    if(t){ var w = COPY.two, h2 = $('h2', t), ld = $('.pr-lead', t);
      if(h2) h2.textContent = w.part + ': ' + w.title;
      if(ld) ld.textContent = w.lead;
      w.secs.forEach(function(s){
        var st = document.getElementById(s.id); if(!st) return;
        var sn = $('.pr-sn', st); if(sn) sn.textContent = s.n;
        var sb = $('.pr-sb', st); if(!sb) return;
        [].slice.call(sb.children).forEach(function(c){ if(c.tagName === 'P' || c.tagName === 'H3' || c.classList.contains('pr-fam') || c.classList.contains('pr-rt')) c.remove(); });
        var shot = $('.pr-shot', sb), html = '<h3>' + s.h + '</h3>' + ps(s.p) + (s.fam ? famHTML() : '') + (s.rt ? rtHTML() : '');
        var tmp = document.createElement('div'); tmp.innerHTML = html;
        while(tmp.firstChild) sb.insertBefore(tmp.firstChild, shot || null);
      }); }
    /* Contents and phone chips */
    var toc = $('.pr-toc', pg), chips = $('.pr-chips', pg);
    function link(s){ return '<a href="#' + s.id + '"><b>' + s.n + '</b><span>' + s.h + '</span></a>'; }
    if(toc) toc.innerHTML = '<span class="pr-lbl">Contents</span>'
      + '<span class="pr-g">' + COPY.one.part + ': ' + COPY.one.title + '</span>' + COPY.one.secs.map(link).join('')
      + '<span class="pr-g">' + COPY.two.part + ': ' + COPY.two.title + '</span>' + COPY.two.secs.map(link).join('');
    if(chips) chips.innerHTML = COPY.one.secs.concat(COPY.two.secs).map(function(s){ return '<a href="#' + s.id + '">' + s.n + ' ' + s.h + '</a>'; }).join('');
    /* Close */
    var cl = $('.pr-cl', pg);
    if(cl){ var ct = $('.pr-cl-t', cl), cp = $('.pr-cl-p', cl); if(ct) ct.textContent = COPY.close.title; if(cp) cp.innerHTML = COPY.close.p; }
    document.documentElement.classList.add('pr-ok');
    watch();
  }
  /* Mark the section in view, in the side list and the phone chips. */
  function watch(){
    var links = [].slice.call(document.querySelectorAll('.pr-toc a, .pr-chips a'));
    var ids = links.map(function(a){ return a.getAttribute('href').slice(1); }).filter(function(v, i, s){ return v && s.indexOf(v) === i; });
    var els = ids.map(function(id){ return document.getElementById(id); }).filter(Boolean);
    if(!els.length || !window.IntersectionObserver) return;
    var chips = $('.pr-chips');
    function on(id){
      links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('pr-on', hit);
        if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' }); });
    }
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) on(e.target.id); }); }, { rootMargin: '-30% 0px -60% 0px' });
    els.forEach(function(el){ io.observe(el); });
  }
  function refresh(){
    [].forEach.call(document.querySelectorAll('[data-pk]'), function(e){ e.textContent = val(e.getAttribute('data-pk')); });
    var c = $('[data-pc="channels"]'); if(c) c.innerHTML = stack(DATA.channels, 'Share of SKUs by channel');
  }
  var CH = { 'Model Developer': 'Model developers', 'Cloud Marketplace': 'Cloud marketplaces', 'Inference Platform': 'Inference platforms', 'Neocloud': 'Neoclouds' };
  var ORD = ['Model Developer', 'Cloud Marketplace', 'Inference Platform', 'Neocloud'];
  function take(j){
    var s = j && j.summary; if(!s) return;
    DATA.gate = j.gate || s.Last_Verified_Date || DATA.gate;
    ['Vendors', 'Models', 'SKUs', 'Countries', 'Indexes'].forEach(function(k){ if(s[k] != null) DATA[k.toLowerCase()] = +s[k]; });
    if(j.channels && j.channels.length) DATA.channels = ORD.map(function(n){ var c = j.channels.filter(function(x){ return x.channel === n; })[0]; return c ? [CH[n], +c.skus, +c.vendors] : null; }).filter(Boolean);
    if(j.modalities && j.modalities.length) DATA.modalities = j.modalities.map(function(m){ return [m.modality, +m.skus]; });
  }
  window.ASPrimer = { copy: COPY, data: DATA, longDate: longDate, int: int,
    ready: fetch(API, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(j){ take(j); refresh(); return DATA; }, function(){ return DATA; }) };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
