/* ATTIC STANDARD · PRIMER (December 17, 2026: Part Two follows the redesigned Indexes page, on the
   December 14, 2026 publication; the four composition bars replace the country map and the vendor type
   bar, so Part Two has eleven sections)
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
    pdfLink: 'Download the primer (PDF)',
    sheet: [['Figures as of', '<b>{gate}</b>'],
            ['Contents', 'Part One, the market; Part Two, reading an index'],
            ['For', 'Buyers, vendors and advisors new to AI inference prices']],
    one: {
      id: 'pr-b', part: 'Part One', title: 'The market',
      lead: 'What is priced, who sells it, in which units, and how a price reference reads it.',
      /* Key figures: on the PDF cover only, where the document stands alone. */
      figs: [['vendors', 'Vendors'], ['models', 'Models'], ['skus', 'SKUs'], ['countries', 'Countries']],
      figNote: 'Source: Attic Standard, coverage as of {gate}.',
      secs: [
        { n: '1.1', id: 'pr-m1', h: 'An operating cost', vis: 'cost',
          p: ['Training a model is paid for once. Serving it is paid for on every request: as AI moves into production, inference becomes its operating cost, and the one that grows fastest when a product succeeds.'] },
        { n: '1.2', id: 'pr-m2', h: 'Four routes to market', vis: 'routes',
          p: ['Models reach buyers through four routes, and the same model is often sold through several of them at different prices.'] },
        { n: '1.3', id: 'pr-m3', h: 'Units of trade', vis: 'units',
          p: ['Each kind of model is priced in units that describe what the customer receives, and vendors selling the same kind of model often quote in different units: one image generator charges per image, another per megapixel or per step.'] },
        { n: '1.4', id: 'pr-m4', h: 'The legs of a price', vis: 'legs',
          p: ['A request is priced in legs, and output is commonly priced at a multiple of input, so the mix of legs in a workload decides its cost.'] },
        { n: '1.5', id: 'pr-m5', h: 'Spot price and index level', vis: 'refs',
          p: ['A price reference answers two questions: where the market stands, and which way it is moving.'] },
        { n: '1.6', id: 'pr-m6', h: 'Why prices move', vis: 'drivers',
          p: ['A rate agreed at signing rarely matches the market a few months later, because five drivers of price volatility, each acting in either direction, keep moving prices.'] }
      ]
    },
    routes: { 'Model developers': 'Sell the models they build', 'Cloud marketplaces': 'Resell models inside enterprise cloud platforms',
              'Inference platforms': 'Host many developers&rsquo; models, often open-weight', 'Neoclouds': 'Sell inference on their own GPU infrastructure' },
    drivers: [['Model turnover', 'Models launch and retire constantly, so the set of models on sale changes from month to month.'],
              ['Vendor repricing', 'Vendors change list prices at will, and a cut by one is often answered by others.'],
              ['Vendor spread', 'The same model sells at different prices across vendors, so the price paid depends on where it is bought.'],
              ['Price drift', 'A model&rsquo;s price moves after launch, most often down as more vendors take it up.'],
              ['Component shifts', 'Input, output and cached rates move independently, so the cost of a workload moves with its mix.']],
    glossary: [['Base', 'The period set to 100 against which an index level is measured: May 2026 for the global indexes.'],
               ['Basket', 'The vendors, models and SKUs behind an index.'],
               ['Cached input', 'Input sent again, such as a repeated prompt, charged at a reduced rate.'],
               ['Caching cohort', 'The models sold with a cached rate, read with their standard input on the same models.'],
               ['Index level', 'The price of the same models against the base, at 100; it moves only when vendors reprice.'],
               ['Leg', 'One side of a request with its own price: input, output or cached input.'],
               ['Route to market', 'Where a model is bought: from its developer, a cloud marketplace, an inference platform or a neocloud.'],
               ['SKU', 'One priced listing, such as a model&rsquo;s output rate at one vendor.'],
               ['Spot price', 'The typical price in a market at the latest publication: the median across models, each model counted once.'],
               ['Unit of trade', 'What a price is quoted per: 1,000 tokens, an image, a second of video, a minute of audio.']],
    legs: [['Input', 'What goes in'], ['Model', ''], ['Output', 'What comes out, commonly a multiple of the input rate'], ['Cached input', 'Input sent again, at a reduced rate']],
    refs: [['Spot price', 'Position', 'The typical price at the latest publication, each model counted once however many vendors sell it.'],
           ['Index level', 'Direction', 'The same models over time against May 2026 at 100, moving only when vendors reprice.']],
    two: {
      id: 'pr-t', part: 'Part Two', title: 'Reading an index',
      lead: 'Each section of an index, in order, shown on the Multimodal index of December 14, 2026.',
      secs: [
        { n: '2.1', id: 'pr-s1', h: 'The header',
          p: ['The ticker across the top runs through every published index, with the latest level of each leg against the base. Under the page title, a market board gives every index a row and every publication a cell, coloured by the direction of its move.'] },
        { n: '2.2', id: 'pr-s2', h: 'Choosing an index', fam: true,
          p: ['An index is selected by family, then by index, then by market. Global indexes are priced in US dollars, and the China and Europe indexes in yuan and euros.'] },
        { n: '2.3', id: 'pr-s3', h: 'What the index measures',
          p: ['The code identifies the index: AIPI for AI Price Index, followed by the segment (MML, multimodal) and the market (GLB, global). The question states what the index answers, Priced in gives its unit, and Base the period set to 100 against which every index level is measured.'] },
        { n: '2.4', id: 'pr-s4', h: 'The basket',
          p: ['The basket counts the vendors, models and SKUs behind the index, a SKU being one priced listing. 215 models (192 at base) means 215 models are priced in the current publication and 192 were priced in the base period.'] },
        { n: '2.5', id: 'pr-s5', h: 'Index level',
          p: ['The index level compares each model with its own earlier price, so it moves only when a vendor reprices. A level of 98.1 means prices are 1.9% below the May 2026 base, or $190,000 on a $10 million contract. Beside the level, the change is shown in turn against the base, over one month and over one week.',
              'Each leg has its own chart. History before the base is shown in grey, and a dotted line marks a week in which a single model produced at least half of the move.'] },
        { n: '2.6', id: 'pr-s6', h: 'Spot price', rt: true,
          p: ['The spot price is the typical price at the latest publication, in dollars per unit: the median across models, each model counted once however many vendors sell it.',
              'The band spans the middle half of the market. A quote below the median is keen, one inside the band is ordinary, and one above it is high. Read with the index level, the spot price shows why the market moved.'] },
        { n: '2.7', id: 'pr-s7', h: 'The caching cohort',
          p: ['Models sold with a cached rate form their own group, with standard input, cached input and output shown side by side, so every rate is read on the same models. In this example, cached input is 4.3% below May, against 5.0% for standard input.'] },
        { n: '2.8', id: 'pr-s8', h: 'Index composition',
          p: ['Four bars divide the index by share of SKUs: the country where each model was built, the country where each selling vendor is based, the type of vendor, and the number of vendors selling each model. Groups too small to label on a bar are combined in one figure beneath it.',
              'In this index, 57.2% of SKUs belong to models built in the United States, vendors based there carry 86.0%, inference platforms carry 41.7%, and 38.7% belong to models sold by a single vendor.'] },
        { n: '2.9', id: 'pr-s10', h: 'Index behavior',
          p: ['Four readings for each leg: dispersion, how far prices spread; concentration, how much of the index the largest vendor holds; repricing incidence, how often prices change; and volatility, how far the index level moves.',
              'Each reading places the index as a white dot among every other published index, with its rank beneath. Output price dispersion of 94.00% ranks this index 2nd of 27.'] },
        { n: '2.10', id: 'pr-s11', h: 'Coverage and method',
          p: ['Two notes close each index: what it covers and what changed in the latest publication, and how it is calculated. The source line beneath them gives the publication date.'] },
        { n: '2.11', id: 'pr-s12', h: 'Market measures',
          p: ['Nine measures of how the market prices, in three groups: price structure, price dynamics and competition. Each shows its latest value on a scale from 0% to 100%, and the three measures read as a median carry a band for the middle half of the market.'] }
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
    /* The units each kind of model is priced in across the market, most common first (SKUs tracked, November 30, 2026). */
    units: [['Text', ['Per 1,000 tokens', 'Per 1,000 pages', 'Per 1,000 records', 'Per 1,000 requests']],
            ['Multimodal', ['Per 1,000 tokens', 'Per 1,000 audio tokens', 'Per 1,000 image tokens', 'Per second', 'Per image', 'Per generation']],
            ['Image', ['Per image', 'Per megapixel', 'Per 1,000 tokens', 'Per generation', 'Per step', 'Per tile']],
            ['Video', ['Per second', 'Per video', 'Per megapixel', 'Per 1,000 tokens', 'Per frame', 'Per minute']],
            ['Audio', ['Per minute', 'Per 1,000 tokens', 'Per audio file', 'Per song', 'Per second']],
            ['Voice', ['Per 1,000 characters', 'Per 1,000 tokens', 'Per minute', 'Per second']]],
    close: {
      title: 'Protecting the budget from price volatility',
      p: 'The Attic Standard Clause ties the rate in an AI contract to a published index, so the price agreed at signing moves with the market rather than with one vendor&rsquo;s rate card.',
      quote: 'For each billing period, the agreed unit price shall rise or fall with the <em>Attic Standard index</em>, measured from its level at signing.',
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
  /* Part One visuals. The same markup is drawn on the page (dark) and in the PDF (light); colour comes from
     the --pv-* values each sets. */
  var VCSS = ".pv{font-size:var(--pv-fs,13px);line-height:1.45;color:var(--pv-mid)}\n"
  + ".pv b{color:var(--pv-ink);font-weight:600}\n"
  + ".pv-cost{display:grid;grid-template-columns:5.5em minmax(0,1fr) 9.5em;gap:.9em 1em;align-items:center}\n"
  + ".pv-l{color:var(--pv-ink);font-weight:600}.pv-d{color:var(--pv-mid)}\n"
  + ".pv-tr{position:relative;height:1.3em;border-bottom:1px solid var(--pv-line)}\n"
  + ".pv-tr i{position:absolute;bottom:0;display:block;background:var(--pv-ink)}\n"
  + ".pv-tr .pv-blk{left:0;width:14%;height:100%;border-radius:2px}\n"
  + ".pv-tr .pv-tk{width:2px;height:100%;opacity:.85}\n"
  + ".pv-ax{grid-column:2;display:flex;justify-content:space-between;color:var(--pv-dim);font-size:.85em;margin-top:-.4em}\n"
  + ".pv-st{display:flex;gap:3px;height:12px}.pv-st i{display:block;height:100%;border-radius:2px;min-width:2px}\n"
  + ".pv-rt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1em;margin-top:1em}\n"
  + ".pv-rt>div{display:flex;flex-direction:column;gap:.2em;min-width:0}\n"
  + ".pv-rt .pv-sw{display:flex;align-items:center;gap:.45em;color:var(--pv-ink);font-weight:600}\n"
  + ".pv-rt s{display:inline-block;width:8px;height:8px;border-radius:2px;flex:none}\n"
  + ".pv-rt .pv-big{font-size:1.75em;font-weight:600;color:var(--pv-ink);line-height:1.15;font-variant-numeric:tabular-nums}\n"
  + ".pv-rt .pv-t{font-size:.92em}\n"
  + ".pv-src{margin:1.4em 0 0;font-size:.85em;color:var(--pv-dim)}\n"
  + ".pv-tb{display:grid;grid-template-columns:minmax(0,1fr) 2em minmax(0,1fr);border-top:1px solid var(--pv-line)}\n"
  + ".pv-tb>div{padding:.55em 0;border-bottom:1px solid var(--pv-soft);font-variant-numeric:tabular-nums}\n"
  + ".pv-tb .pv-h{font-size:.8em;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--pv-dim)}\n"
  + ".pv-tb .pv-a{color:var(--pv-dim);text-align:center}\n"
  + ".pv-tb .pv-o{color:var(--pv-ink);font-weight:600}\n"
  + ".pv-tb.pv-2{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}\n"
  + ".pv-legs{display:grid;grid-template-columns:minmax(0,1fr) 2.6em minmax(0,.6fr) 2.4em minmax(0,1fr);align-items:center}\n"
  + ".pv-in{display:flex;flex-direction:column;gap:.7em}\n"
  + ".pv-fan{position:relative;align-self:stretch}.pv-fan svg{position:absolute;inset:0;width:100%;height:100%}\n"
  + ".pv-fan:after{content:'';position:absolute;right:8%;top:50%;margin-top:-4px;border-left:6px solid var(--pv-mid);border-top:4px solid transparent;border-bottom:4px solid transparent}\n"
  + ".pv-legs>.pv-lg{min-height:4.2em}\n"
  + ".pv-um{display:grid;grid-template-columns:7.5em minmax(0,1fr);border-top:1px solid var(--pv-line)}\n"
  + ".pv-um>div{padding:.6em 0;border-bottom:1px solid var(--pv-soft)}\n"
  + ".pv-um .pv-o{color:var(--pv-ink);font-weight:600}\n"
  + ".pv-dr{grid-template-columns:10em minmax(0,1fr)}\n"
  + ".pv-cs{display:flex;flex-wrap:wrap;gap:.4em}\n"
  + ".pv-cs span{display:inline-flex;align-items:center;height:1.75em;padding:0 .65em;border:1px solid var(--pv-line);border-radius:1em;white-space:nowrap;font-size:.92em}\n"
  + ".pv-lg{border:1px solid var(--pv-line);border-radius:6px;padding:.7em .85em;display:flex;flex-direction:column;gap:.2em}\n"
  + ".pv-lg.pv-m{align-items:center;justify-content:center;border-color:var(--pv-mid)}\n"
  + ".pv-lg.pv-c{border-style:dashed}\n"
  + ".pv-ar{position:relative}.pv-ar:before{content:'';position:absolute;left:15%;right:22%;top:50%;border-top:1px solid var(--pv-mid)}\n"
  + ".pv-ar:after{content:'';position:absolute;right:15%;top:50%;margin-top:-4px;border-left:6px solid var(--pv-mid);border-top:4px solid transparent;border-bottom:4px solid transparent}\n"
  + ".pv-refs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.2em}\n"
  + ".pv-refs>div{border-top:1px solid var(--pv-line);padding-top:.8em;display:flex;flex-direction:column;gap:.35em}\n"
  + ".pv-refs .pv-tg{font-size:.8em;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--pv-dim)}\n"
  + ".pv-refs svg{display:block;width:100%;height:3.4em;margin:.2em 0;color:var(--pv-mid);overflow:visible}\n"
  + ".pv-refs svg text{font-size:10px;fill:var(--pv-dim)}\n"
  + "@media screen and (max-width:767px){.pv-cost{grid-template-columns:5em minmax(0,1fr)}.pv-cost .pv-d{grid-column:2;margin-top:-.6em}.pv-rt{grid-template-columns:repeat(2,minmax(0,1fr))}.pv-legs{grid-template-columns:minmax(0,1fr);row-gap:0}.pv-fan svg{display:none}.pv-fan:after{right:auto;left:50%;top:auto;bottom:15%;margin:0 0 0 -4px;border-left:4px solid transparent;border-right:4px solid transparent;border-top:6px solid var(--pv-mid);border-bottom:0}.pv-ar,.pv-fan{position:relative;height:1.6em}.pv-fan:before{content:'';position:absolute;left:50%;top:15%;bottom:25%;border-left:1px solid var(--pv-mid)}.pv-ar:before{left:50%;right:auto;top:15%;bottom:25%;border-top:0;border-left:1px solid var(--pv-mid)}.pv-ar:after{right:auto;left:50%;top:auto;bottom:15%;margin:0 0 0 -4px;border-left:4px solid transparent;border-right:4px solid transparent;border-top:6px solid var(--pv-mid);border-bottom:0}.pv-refs{grid-template-columns:minmax(0,1fr)}.pv-dr{grid-template-columns:minmax(0,1fr)}.pv-dr>.pv-o{border-bottom:0;padding-bottom:0}}\n";
  function vis(kind, tones){
    var C = COPY, T = tones || RAMP;
    if(kind === 'cost'){
      var tk = '', N = 64; for(var i = 0; i <= N; i++) tk += '<i class="pv-tk" style="left:' + (Math.sqrt(i / N) * 99).toFixed(2) + '%"></i>';
      return '<div class="pv pv-cost"><span class="pv-l">Training</span><div class="pv-tr"><i class="pv-blk"></i></div><span class="pv-d">Paid for once</span>'
        + '<span class="pv-l">Inference</span><div class="pv-tr">' + tk + '</div><span class="pv-d">Paid for on every request</span>'
        + '<div class="pv-ax"><span>Pilot</span><span>Production</span><span>Scale</span></div></div>';
    }
    if(kind === 'routes'){
      var tot = DATA.channels.reduce(function(a, x){ return a + x[1]; }, 0);
      return '<div class="pv" data-pc="routes"><div class="pv-st">' + DATA.channels.map(function(x, i){ return '<i style="width:calc(' + (100 * x[1] / tot).toFixed(2) + '% - 3px);background:' + T[i] + '"></i>'; }).join('') + '</div>'
        + '<div class="pv-rt">' + DATA.channels.map(function(x, i){ return '<div><span class="pv-big">' + (100 * x[1] / tot).toFixed(1) + '%</span><span class="pv-sw"><s style="background:' + T[i] + '"></s>' + x[0] + '</span><span class="pv-t">' + (C.routes[x[0]] || '') + '</span></div>'; }).join('') + '</div>'
        + '<p class="pv-src">Share of SKUs by route to market, as of ' + longDate(DATA.gate) + '.</p></div>';
    }
    if(kind === 'units') return '<div class="pv pv-um">' + C.units.map(function(u){ return '<div class="pv-o">' + u[0] + '</div><div class="pv-cs">' + u[1].map(function(x){ return '<span>' + x + '</span>'; }).join('') + '</div>'; }).join('') + '</div>';
    if(kind === 'drivers') return '<div class="pv pv-um pv-dr">' + C.drivers.map(function(x){ return '<div class="pv-o">' + x[0] + '</div><div>' + x[1] + '</div>'; }).join('') + '</div>';
    if(kind === 'legs'){ var L = C.legs; function lg(x, c){ return '<div class="pv-lg' + (c || '') + '"><b>' + x[0] + '</b>' + (x[1] ? '<span>' + x[1] + '</span>' : '') + '</div>'; }
      var fan = '<i class="pv-fan"><svg viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2 25 C 22 25, 22 50, 34 50 M2 75 C 22 75, 22 50, 34 50" fill="none" stroke="var(--pv-mid)" vector-effect="non-scaling-stroke"/></svg></i>';
      return '<div class="pv"><div class="pv-legs"><div class="pv-in">' + lg(L[0]) + lg(L[3], ' pv-c') + '</div>' + fan + lg(L[1], ' pv-m') + '<i class="pv-ar"></i>' + lg(L[2]) + '</div></div>'; }
    if(kind === 'refs'){
      var xs = [6, 28, 44, 56, 67, 79, 92, 106, 122, 142, 168, 194], dots = xs.map(function(x){ return '<circle cx="' + x + '" cy="22" r="2.6" fill="var(--pv-bg)" stroke="currentColor" stroke-width="1.2"/>'; }).join('');
      var spot = '<svg viewBox="0 0 200 40" aria-hidden="true"><line x1="0" x2="200" y1="22" y2="22" stroke="var(--pv-line)"/>' + dots
        + '<path d="M56 30v4h66v-4" fill="none" stroke="var(--pv-dim)"/><line x1="86" x2="86" y1="9" y2="34" stroke="var(--pv-ink)" stroke-width="1.6"/><text x="86" y="6" text-anchor="middle">median</text></svg>';
      var lv = [100, 100.2, 99.6, 99.1, 99.3, 98.4, 97.9, 97.6, 96.8, 96.5, 95.9, 95.2], pts = lv.map(function(v, i){ return (i * 18).toFixed(0) + ',' + (12 + (100 - v) * 4.6).toFixed(1); }).join(' ');
      var lev = '<svg viewBox="0 0 200 40" aria-hidden="true"><line x1="0" x2="200" y1="12" y2="12" stroke="var(--pv-dim)" stroke-dasharray="3 3"/><text x="200" y="8" text-anchor="end">100</text>'
        + '<polyline points="' + pts + '" fill="none" stroke="var(--pv-ink)" stroke-width="1.6"/></svg>';
      return '<div class="pv pv-refs">' + C.refs.map(function(r, i){ return '<div><span class="pv-tg">' + r[1] + '</span><b>' + r[0] + '</b>' + (i ? lev : spot) + '<span>' + r[2] + '</span></div>'; }).join('') + '</div>';
    }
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
    var vs = document.createElement('style'); vs.textContent = VCSS; document.head.appendChild(vs);
    /* Hero */
    var h1 = $('.pr-h1', pg); if(h1) h1.textContent = COPY.title;
    var sub = $('.pr-hsub', pg); if(sub){ sub.textContent = COPY.sub;
 }
    var sh = $('.pr-sheet', pg); if(sh) sh.innerHTML = COPY.sheet.map(function(r){ return '<div class="pr-r"><dt class="pr-lbl">' + r[0] + '</dt><dd>' + fill(r[1]) + '</dd></div>'; }).join('');
    /* Part One, in place of the former introduction */
    var b = $('#pr-b', pg);
    if(b){ var o = COPY.one;
      b.innerHTML = '<h2>' + o.part + ': ' + o.title + '</h2><p class="pr-lead">' + o.lead + '</p>'
        + '<div class="pr-one">' + o.secs.map(function(r){ return '<div class="pr-row" id="' + r.id + '"><div class="pr-rl"><span class="pr-n">' + r.n + '</span><h3>' + r.h + '</h3>' + ps(r.p) + '</div><div class="pr-rv">' + vis(r.vis) + '</div></div>'; }).join('') + '</div>'; }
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
    if(cl){ var ct = $('.pr-cl-t', cl), cp = $('.pr-cl-p', cl); if(ct) ct.textContent = COPY.close.title; if(cp) cp.innerHTML = COPY.close.p;
      /* The site close: one button and at most one link beside it, here the PDF. */
      var ca = $('.as-cl-a', cl), il = ca && $('a[href="/indexes"]', ca);
      if(il && !$('[data-pr-pdf]', ca)){ il.setAttribute('href', '#'); il.setAttribute('data-pr-pdf', ''); il.childNodes[0].nodeValue = COPY.pdfLink; } }
    document.documentElement.classList.add('pr-ok');
    watch();
  }
  /* Mark the section in view, in the side list and the phone chips. */
  function watch(){
    var links = [].slice.call(document.querySelectorAll('.pr-toc a, .pr-chips a'));
    var ids = links.map(function(a){ return a.getAttribute('href').slice(1); }).filter(function(v, i, s){ return v && s.indexOf(v) === i; });
    var els = ids.map(function(id){ return document.getElementById(id); }).filter(Boolean);
    if(!els.length) return;
    var chips = $('.pr-chips');
    function on(id){
      links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('pr-on', hit);
        if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' }); });
    }
    /* December 2, 2026: the section marked is the last one whose top has reached the line a contents
       link scrolls it to (header height plus the 16px scroll margin), so a short section such as 1.1 is
       marked when it is jumped to, rather than the next one that happens to sit in a band of the screen.
       A click marks its own link at once; at the foot of the page the last section is marked. */
    var cur = null, lock = 0;
    function pick(){
      if(Date.now() < lock) return;
      var hd = document.getElementById('atomHeader'), line = (hd ? hd.getBoundingClientRect().bottom : 102) + 49, id = els[0].id;
      els.forEach(function(el){ var r = el, sec = el.closest('section'), sh = sec && sec.querySelector('h2'), p = el.previousElementSibling;
        if(sh && !(p && p.classList.contains(el.classList[0]))) r = sh;   /* the first entry of a part counts from the part's heading */
        if(r.getBoundingClientRect().top <= line) id = el.id; });
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = els[els.length - 1].id;
      if(id !== cur){ cur = id; on(id); }
    }
    var tick = false;
    window.addEventListener('scroll', function(){ if(tick) return; tick = true; requestAnimationFrame(function(){ tick = false; pick(); }); }, { passive: true });
    links.forEach(function(a){ a.addEventListener('click', function(){ var id = a.getAttribute('href').slice(1); lock = Date.now() + 1200; cur = id; on(id); }); });
    pick();
  }
  function refresh(){
    [].forEach.call(document.querySelectorAll('[data-pk]'), function(e){ e.textContent = val(e.getAttribute('data-pk')); });
    var c = $('[data-pc="routes"]'); if(c) c.outerHTML = vis('routes');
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
  window.ASPrimer = { copy: COPY, data: DATA, longDate: longDate, int: int, vis: vis, visCSS: VCSS,
    ready: fetch(API, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(j){ take(j); refresh(); return DATA; }, function(){ return DATA; }) };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
