/* ═══ THE FIVE DRIVERS (homepage #hpDrivers) ═══
   Moved here from the homepage embed on November 17, 2026. Every chart is drawn on the shared chart
   frame (AS.chart) from the published Clause page payload, so the figures move with each publication.
   Site rule C: each chart has a legend with values above it (AS.chart.legend) and no names or values
   at line ends; scale labels sit inside the plot; a top-left label names what the chart measures. */
(function(){
var AS = window.AS || {}, H = AS.home;
var DRV = [
{ k:'turnover', name:'Model turnover' },
{ k:'reprice', name:'Vendor repricing' },
{ k:'spread', name:'Vendor spread' },
{ k:'drift', name:'Price drift' },
{ k:'components', name:'Component shifts' }];
/* Option B (November 17, 2026): each tab carries its driver's headline figure and, in brackets,
   what it is made of; the chart's legend names the marks only; what the chart measures is the
   last line of the footnote, after the standard source line, as "Label: note." */
var FN = { spread:'Unit: price per 1,000 tokens.', reprice:'Scale: size of each sustained list price change, capped at \u00b1100%.',
  drift:'Base: May 2026 = 100.', components:'Base: May 2026 = 100, text indexes.', turnover:'Listing: one model sold by one vendor. Renamed models count once, withdrawals count after two publications, and bulk changes in capture are left out.' };
var FIG = {}, SRC = '';
var NAMES = { FLG:'Flagship', CMP:'Compact', COR:'Core', TXT:'Text', DEV:'Model developers', EMB:'Embeddings', MML:'Multimodal', CLD:'Cloud marketplaces', PLT:'Inference platforms', NCL:'Neoclouds' };
var LEGS = { input:'input', output:'output', cached:'cached input' };
var P = null, AX = null, WEEKS = null, CH = {}, TXT = {}, LGD = {}, FUSE = {}, sel = 0;


/* ═══ THE MARKET FIELD (November 29, 2026) ═══
   One picture for all five drivers: every SKU on sale as a point, grouped into one block per vendor
   (sized by its SKUs), and each tab lights its own footprint: listings added and withdrawn, sustained
   price changes, the vendors selling the most widely sold text model, the SKUs in the index that moved
   most, and the SKUs with a cached input price. Counts per vendor come from the same window and
   rules as the figures. December 19, 2026: every window runs from the May base, as the indexes do
   (turnover was 13 weeks, repricing since December 2025), and cached input covers the whole market. Vendors are never named. The figures below are the November 23, 2026 snapshot,
   kept as the fallback; live(f) takes them from the publication. */
var FV = [['fal_ai',976],['alibaba_cloud_model_studio',703],['venice',631],['microsoft',479],['replicate',478],['gmi_cloud',440],['deepinfra',381],['google',337],['featherless',329],['amazon_bedrock',303],['openai',275],['siliconflow',272],['novita_ai',209],['runway',180],['tencent_cn',168],['zhipu_ai',148],['perplexity_ai',135],['cloudflare',130],['together_ai',129],['writer_ai',128],['bytedance',121],['parasail',121],['minimax',90],['nebius_token_factory',70],['baidu_qianfan',61],['baseten',58],['xai',57],['anthropic',48],['ionos',44],['stepfun',43],['fireworks_ai',42],['ovhcloud',39],['moonshot_ai',36],['crusoe',36],['mistral_ai',35],['voyageai',34],['scaleway',31],['recraft',30],['sakura_ai_engine',27],['ibm_watsonx',27],['oracle_oci',26],['stability_ai',25],['near_ai',25],['regolo',24],['relace',24],['morph',22],['black_forest_labs',22],['elevenlabs',20],['prime_intellect',19],['groq',19],['reka_ai',19],['yandex',17],['stackit',16],['naver_clova',16],['inception',16],['twelve_labs',15],['sarvam',15],['infercom',13],['deepseek',12],['upstage',12],['friendliai',11],['speechmatics',10],['sambanova',10],['cohere',9],['deepgram',8],['assemblyai',6],['preferred_networks',4],['ai21_labs',4],['cerebras',4],['luma_ai',3]];
var FL = {
  turnover:{ alibaba_cloud_model_studio:[32,87], amazon_bedrock:[13,3], anthropic:[6,1], baseten:[13,6], black_forest_labs:[6,0], bytedance:[6,7], cerebras:[1,1], cloudflare:[5,0], crusoe:[7,11], deepinfra:[102,13], deepseek:[1,2], fal_ai:[42,218], featherless:[15,14], fireworks_ai:[10,13], friendliai:[2,4], gmi_cloud:[52,32], google:[49,21], groq:[1,1], ionos:[2,3], microsoft:[28,2], minimax:[6,7], mistral_ai:[4,6], moonshot_ai:[2,7], morph:[5,9], nebius_token_factory:[12,18], novita_ai:[40,79], openai:[31,17], parasail:[5,0], perplexity_ai:[30,44], prime_intellect:[3,13], recraft:[4,2], reka_ai:[11,7], relace:[8,3], replicate:[39,57], runway:[133,23], sambanova:[2,5], siliconflow:[8,4], stepfun:[1,0], together_ai:[30,41], twelve_labs:[1,0], venice:[108,17], writer_ai:[43,0], xai:[18,1], yandex:[0,4], zhipu_ai:[2,8] },
  reprice:{ alibaba_cloud_model_studio:[2,6], amazon_bedrock:[0,21], anthropic:[0,3], baseten:[0,9], black_forest_labs:[0,4], cohere:[0,2], crusoe:[3,0], deepinfra:[21,23], elevenlabs:[0,1], fal_ai:[3,4], featherless:[2,0], gmi_cloud:[7,12], google:[3,15], luma_ai:[2,0], microsoft:[2,11], minimax:[0,4], mistral_ai:[0,3], morph:[6,3], novita_ai:[6,18], openai:[6,9], perplexity_ai:[6,3], regolo:[8,10], relace:[0,6], replicate:[6,1], runway:[4,3], siliconflow:[15,12], tencent_cn:[0,1], together_ai:[7,5], venice:[1,96], xai:[1,0] },
  spread:{ alibaba_cloud_model_studio:[10,7], amazon_bedrock:[20,15], baseten:[12,3], bytedance:[3,3], cerebras:[0,3], cloudflare:[11,22], crusoe:[8,7], deepinfra:[17,4], deepseek:[2,1], featherless:[15,17], fireworks_ai:[6,3], friendliai:[1,3], gmi_cloud:[20,12], google:[31,7], groq:[1,1], ibm_watsonx:[1,4], ionos:[1,4], microsoft:[9,18], minimax:[3,0], mistral_ai:[4,1], morph:[5,1], near_ai:[3,0], nebius_token_factory:[13,10], novita_ai:[16,10], oracle_oci:[2,2], parasail:[13,9], perplexity_ai:[5,2], reka_ai:[5,2], relace:[2,0], replicate:[2,5], sambanova:[3,6], siliconflow:[17,12], together_ai:[11,7], venice:[22,16], writer_ai:[1,1], yandex:[1,5], zhipu_ai:[2,3] },
  drift:{ ai21_labs:[0,2], alibaba_cloud_model_studio:[5,10], amazon_bedrock:[3,49], baseten:[6,1], bytedance:[2,1], cerebras:[0,1], cloudflare:[4,16], cohere:[0,2], crusoe:[2,2], deepinfra:[11,21], featherless:[45,72], fireworks_ai:[4,0], friendliai:[2,0], gmi_cloud:[12,22], google:[1,16], ibm_watsonx:[0,4], inception:[3,0], ionos:[0,3], microsoft:[3,27], mistral_ai:[1,1], morph:[4,0], nebius_token_factory:[6,6], novita_ai:[12,19], openai:[3,0], oracle_oci:[0,2], parasail:[5,10], perplexity_ai:[2,1], reka_ai:[1,0], relace:[2,2], replicate:[2,18], sambanova:[1,1], siliconflow:[8,26], stepfun:[0,2], together_ai:[6,1], upstage:[2,0], venice:[15,16], writer_ai:[1,9], yandex:[4,0], zhipu_ai:[2,10] },
  components:{ venice:23, novita_ai:21, deepinfra:20, gmi_cloud:15, parasail:15, siliconflow:14, nebius_token_factory:12, zhipu_ai:11, google:9, together_ai:6, baseten:6, microsoft:5, cloudflare:4, relace:4, fireworks_ai:4, crusoe:4, inception:3, bytedance:3, perplexity_ai:3, openai:3, friendliai:2, amazon_bedrock:2, mistral_ai:2, stepfun:2, upstage:2, sambanova:1, yandex:1, morph:1 } };
/* Palette tokens (December 19, 2026): green and red only where a price moved (repricing); every other
   driver lights its SKUs in the highlight blue, the map's family, light for the stronger case and deep
   for the milder one; the field is the fifth grey (--bar-5). Colours come from the site tokens in as-fluid.css. */
var COL = { base:'var(--bar-5)', hi:'var(--mark-1)', lo:'var(--mark-2)', ru:'var(--up)', rd:'var(--down)' };
var FMAP = { turnover:['hi', 'lo'], reprice:['ru', 'rd'], spread:['lo', 'hi'], drift:['hi', 'lo'], components:['hi', 'lo'] };
var FLG = {
  turnover:[{ k:'dot', c:COL.hi, n:'Model addition' }, { k:'dot', c:COL.lo, n:'Model delist' }],
  reprice:[{ k:'dot', c:COL.ru, n:'Price increase' }, { k:'dot', c:COL.rd, n:'Price reduction' }],
  spread:[{ k:'dot', c:COL.lo, n:'Price 2-3\u00d7 the cheapest vendor' }, { k:'dot', c:COL.hi, n:'Price more than 3\u00d7 the cheapest vendor' }],
  drift:[{ k:'dot', c:COL.hi, n:'Text models launched since Base' }, { k:'dot', c:COL.lo, n:'Text models on sale at Base' }],
  components:[{ k:'dot', c:COL.hi, n:'Cached input price' }, { k:'dot', c:COL.lo, n:'Input price compared' }] };
/* Twelve months and the whole token market for three of the forces (November 29, 2026): every sustained
   list price change since tracking began; every listing of a model sold by three or more vendors; the
   median text output price against the index of models already on sale in May. */
var FFIG = {
  reprice:{ v:'242', d:'(sustained price changes in 12 months)' },
  spread:{ v:'1 in 5', d:'(listings at double the cheapest price)' },
  drift:{ v:'\u221214.5%', d:'(text output price change since Base)' } };
var FTXT = {
  reprice:'Vendors made <strong>242</strong> sustained changes to their list prices in 12 months, at 38 vendors and in 37 of 51 weeks. The median rise was <strong>+42.9%</strong>, 25 rises at least doubled the price, and the median cut was 20%.',
  spread:'Of 2,394 listings for 158 models sold by three or more vendors, <strong>522</strong> cost at least twice what the cheapest vendor charges for the same model, at 41 of 48 vendors.',
  drift:'Since Base the median text output price has fallen <strong>14.5%</strong>, while the index of models already on sale at Base is down 0.8%. The fall came from models launched since, which a contract tied to the models it signed for at Base does not get.' };
var FFNK = { turnover:'Listing: one model sold by one vendor. Renamed models count once, withdrawals count after two publications, and bulk changes in capture are left out.',
  spread:'Each model is compared in its own unit and currency; a price below a third of the model\u2019s median is not taken as the cheapest.' };
var FFN = 'Each block is a vendor and each point one of its SKUs; lit points follow the selected figure. Base: May 2026, the starting point of every Attic Standard index.';
/* The legend opens on what a block is, the same on all five tabs (December 1, 2026): a small block of
   points in the field's own grey, named Vendor (pricing SKUs). */
var VBLK = { k:'block', c:COL.base, n:'Vendor (pricing SKUs)' };
var FTOT = 0; FV.forEach(function(v){ FTOT += v[1]; });
function sq(items, x, y, w, h){
  var out = [], it = items.slice();
  while(it.length){
    var sh = Math.min(w, h), row = [], best = null, i;
    for(i = 0; i < it.length; i++){
      var tr = row.concat([it[i]]), a = 0; tr.forEach(function(t){ a += t[1]; });
      var sd = a / sh, worst = 0; tr.forEach(function(t){ worst = Math.max(worst, sd * sd / t[1], t[1] / (sd * sd)); });
      if(best !== null && worst > best) break; row = tr; best = worst;
    }
    var ar = 0; row.forEach(function(t){ ar += t[1]; }); var side = ar / sh, off = 0;
    row.forEach(function(t){ var l = t[1] / side; out.push(w >= h ? [t[0], x, y + off, side, l] : [t[0], x + off, y, l, side]); off += l; });
    if(w >= h){ x += side; w -= side; } else { y += side; h -= side; }
    it = it.slice(row.length);
  }
  return out;
}
function rnd(seed){ return function(){ seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; }
var FC = {};
function field(k){
  var el = document.getElementById('hpDsChart'), W = Math.max(300, Math.round(el && el.clientWidth || 1200)), H = Math.round(Math.max(230, Math.min(440, W * 0.3)));
  var key = k + W; if(FC[key]) return FC[key];
  var cells = sq(FV.map(function(v){ return [v[0], v[1] * W * H / FTOT]; }), 0, 0, W, H), n = {}, L = FL[k], groups = { base:[] };
  FMAP[k].forEach(function(c){ groups[c] = []; });
  FV.forEach(function(v){ n[v[0]] = v[1]; });
  cells.forEach(function(c, ci){
    var id = c[0], m = n[id], g = W < 600 ? 1.5 : 3, x = c[1] + g, y = c[2] + g, w = Math.max(1, c[3] - 2 * g), h = Math.max(1, c[4] - 2 * g);
    var cols = Math.max(1, Math.round(w / Math.sqrt(w * h / m))), rows = Math.ceil(m / cols), dx = w / cols, dy = h / rows, r = Math.min(2, 0.36 * Math.min(dx, dy));
    var lit = {}, l = L[id], order = [], i, R = rnd(ci * 7919 + k.length * 104729 + 1);
    for(i = 0; i < m; i++) order.push(i);
    for(i = m - 1; i > 0; i--){ var j = Math.floor(R() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
    var put = function(cnt, cls){ for(var q = 0; q < cnt && order.length; q++) lit[order.pop()] = cls; };
    if(l != null){
      var cc = FMAP[k];
      if(typeof l === 'number') put(l, cc[0]); else { put(l[0], cc[0]); if(cc[1]) put(l[1], cc[1]); }
    }
    for(i = 0; i < m; i++){
      var cls = lit[i] || 'base', cx = (x + (i % cols + .5) * dx).toFixed(1), cy = (y + (Math.floor(i / cols) + .5) * dy).toFixed(1);
      groups[cls].push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (cls === 'base' ? r : Math.min(r * 1.3, r + 0.8)).toFixed(2) + '"></circle>');
    }
  });
  var lab = { turnover:'listings added and withdrawn since Base', reprice:'the SKUs whose list price changed since Base', spread:'the listings priced at twice the cheapest vendor or more', drift:'text models launched since Base against those on sale at Base', components:'the SKUs with a cached input price and the input prices they are compared with' }[k];
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + FTOT.toLocaleString('en-US') + ' SKUs in blocks by vendor, lit to show ' + lab + '">'
    + Object.keys(groups).map(function(c){ return '<g style="fill:' + COL[c] + '">' + groups[c].join('') + '</g>'; }).join('') + '</svg>';
  FC = {}; FC[key] = out; return out;
}

function C(){ return AS.chart; }
function T(x, y, s, cls, anchor, size, w){ return C().text(x, y, s, { cls:cls || 'as-f-l4', anchor:anchor, size:size || 11, weight:w }); }
function svg(inner, label){ return C().svg(inner, label); }
function pct(v, dp){ var a = Math.abs(v).toFixed(dp); return (Number(a) === 0 ? '' : (v > 0 ? '+' : '−')) + a + '%'; }

/* Index levels since Base for the legs the Clause page follows. Legend with values above the chart
(site rule C); each line names itself on hover. */
function drift(){
var c = C(), ser = P.series, keys = Object.keys(ser), hl = keys[0];
/* The line drawn in white is the index leg that has moved most since Base (November 17, 2026). */
/* Cached input is left to Component shifts, so drift shows the most-moved input or output leg. */
var cand = keys.filter(function(k){ return k.split('|')[1] !== 'cached'; }); if(!cand.length) cand = keys; hl = cand[0];
cand.forEach(function(k){ var a = ser[k], b = ser[hl]; if(Math.abs(+a[a.length - 1][1] - 100) > Math.abs(+b[b.length - 1][1] - 100)) hl = k; });
var all = []; keys.forEach(function(k){ ser[k].forEach(function(p){ all.push(+p[1]); }); });
var lo = Math.min(85, Math.floor(Math.min.apply(null, all) - 1)), hi = Math.max(103, Math.ceil(Math.max.apply(null, all) + 1));
var Y = function(v){ return c.PB - (v - lo) / (hi - lo) * (c.PB - c.PT); };
var g = [c.rule(Y(100), { dash:'3 4' })];
function nm(k){ var code = k.split('|')[0].split(' ')[1], leg = k.split('|')[1]; return (NAMES[code] || code) + ' ' + (LEGS[leg] || leg); }
function chg(k){ var s = ser[k]; return +s[s.length - 1][1] - 100; }
function pts(k){ return ser[k].map(function(p){ return AX.x(p[0]).toFixed(1) + ',' + Y(+p[1]).toFixed(1); }).join(' '); }
var oth = keys.filter(function(k){ return k !== hl; }), mn = 0, mxo = 0;
oth.forEach(function(k, n){ var v = chg(k); if(n === 0 || v < mn) mn = v; if(n === 0 || v > mxo) mxo = v;
g.push('<polyline fill="none" class="as-s-bar3" stroke-width="1" points="' + pts(k) + '"><title>' + H.esc(nm(k) + ', ' + pct(v, 1)) + '</title></polyline>'); });
var tl = chg(hl), s = ser[hl];
g.push('<polyline fill="none" class="as-s-series" stroke-width="2.2" points="' + pts(hl) + '"><title>' + H.esc(nm(hl) + ', ' + pct(tl, 2)) + '</title></polyline>');
g.push('<circle cx="' + AX.x(s[s.length - 1][0]).toFixed(1) + '" cy="' + Y(+s[s.length - 1][1]).toFixed(1) + '" r="4" class="as-f-series"></circle>');
g.push(AX.svg());
var mx = 0; keys.forEach(function(k){ mx = Math.max(mx, Math.abs(chg(k))); });
var nmh = nm(hl); nmh = nmh.charAt(0).toUpperCase() + nmh.slice(1);
LGD.drift = [{ k:'line', c:'var(--series)', n:nmh + ' index' }, { k:'thin', c:'var(--bar-3)', n:'Other indexes' }];
FIG.drift = { v:pct(tl, 2), d:'(' + nm(hl).toLowerCase() + ' index since Base)' };
TXT.drift = 'The text output index is <strong>' + Math.abs(tl).toFixed(2) + '%</strong> ' + (tl <= 0 ? 'below' : 'above') + ' its Base level, and other indexes have moved by as much as ' + mx.toFixed(1) + '%.';
return svg(g.join(''), 'Index legs since Base: text output is ' + Math.abs(tl).toFixed(2) + '% ' + (tl <= 0 ? 'below' : 'above') + ' its Base level; others have moved by as much as ' + mx.toFixed(1) + '%');
}

/* Every sustained price change since Base, by week and size. The scale sits inside the plot at its
left edge; the medians are named in the legend. */
function reprice(){
var c = C(), r = P.reprice, ev = P.reprice_events;
TXT.reprice = 'Vendors made <strong>' + H.int(r.n) + '</strong> sustained changes to their list prices in 13 weeks: ' + H.int(r.down) + ' cuts and ' + H.int(r.up) + ' rises.';
if(!ev || !ev.length) return '';
var top = 44, bot = c.PB - 6, zero = (top + bot) / 2, from = H.addDays(WEEKS[WEEKS.length - 1], -84);
var Y = function(v){ return zero - Math.max(-100, Math.min(100, v)) / 100 * (zero - top); };
var g = [];
[100, 50, -50, -100].forEach(function(v){ g.push(c.rule(Y(v), { cls:'as-s-grid' })); if(Math.abs(v) === 100) g.push(T(c.X0, Y(v) - 4, H.minus((v > 0 ? '+' : '') + v + '%'), 'as-f-l4', 'start', 10)); });
/* One colour for every change; the band marks the last 13 weeks and earlier changes are dimmed. */
g.push(c.rule(zero)); g.push(T(c.X0, zero - 4, '0%', 'as-f-l4', 'start', 10));
g.push(c.band(AX, from, 'Last 13 weeks'));
var byw = {}, labs = [c.X0 + 20, c.X1 + 8]; ev.forEach(function(e){ (byw[e[0]] = byw[e[0]] || []).push(+e[1]); });
Object.keys(byw).forEach(function(d){
var cx = AX.x(d), recent = d >= from, vals = byw[d].sort(function(a, b){ return a - b; }), seen = {}, tot = {};
vals.forEach(function(v){ var k = Math.round(Y(v) / 6); tot[k] = (tot[k] || 0) + 1; });
vals.forEach(function(v){
var key = Math.round(Y(v) / 6), k = seen[key] || 0; seen[key] = k + 1;
var per = Math.min(tot[key], 6), col = k % 6, row = Math.floor(k / 6), x = cx + (col - (per - 1) / 2) * 5.2, cls = 'as-f-series', op = recent ? 0.9 : 0.35;
if(v > 100){
/* Rises above +100% are marked by a small triangle at the top edge (the footnote says the scale is capped). */
g.push('<path d="M' + (x - 4).toFixed(1) + ',' + (top + 4) + ' L' + x.toFixed(1) + ',' + (top - 3) + ' L' + (x + 4).toFixed(1) + ',' + (top + 4) + ' Z" class="' + cls + '" fill-opacity="' + op + '"></path>');
} else g.push('<circle cx="' + x.toFixed(1) + '" cy="' + (Y(v) + row * 5).toFixed(1) + '" r="2.6" class="' + cls + '" fill-opacity="' + op + '"></circle>');
});
});
g.push(AX.svg());
LGD.reprice = [{ k:'dot', c:'var(--series)', n:'List price change' }];
FIG.reprice = { v:H.int(r.n), d:'(price changes in 13 weeks: ' + H.int(r.down) + ' cuts, ' + H.int(r.up) + ' rises)' };
return svg(g.join(''), 'Every sustained price change since Base, by week and size; in the last 13 weeks ' + r.n + ' changes, ' + r.down + ' cuts with a median of ' + r.med_down + ' percent and ' + r.up + ' rises with a median of ' + r.med_up + ' percent');
}

/* Listings added and withdrawn each week since Base. */
function turnover(){
var c = C(), L = P.listings, w = L.weeks, n = w.length, mx = 1, i;
w.forEach(function(r){ mx = Math.max(mx, r[1], r[2]); });
var sp = (c.X1 - c.X0) / (n - 1), bar = sp * 0.6, mid = 150, up = 104, from = H.addDays(WEEKS[WEEKS.length - 1], -84);
var g = [c.band(AX, from, 'Last 13 weeks'), c.rule(mid)];
w.forEach(function(r, i){
var x = AX.x(r[0]) - bar / 2, recent = i >= n - 13, ha = r[1] / mx * up, hb = r[2] / mx * up;
g.push('<rect x="' + x.toFixed(1) + '" y="' + (mid - ha).toFixed(1) + '" width="' + bar.toFixed(1) + '" height="' + ha.toFixed(1) + '" rx="1.5" class="as-f-series" fill-opacity="' + (recent ? 0.95 : 0.35) + '"></rect>');
g.push('<rect x="' + x.toFixed(1) + '" y="' + (mid + 1).toFixed(1) + '" width="' + bar.toFixed(1) + '" height="' + hb.toFixed(1) + '" rx="1.5" class="as-f-bar3" fill-opacity="' + (recent ? 1 : 0.4) + '"></rect>');
});
g.push(AX.svg());
LGD.turnover = [{ k:'bar', c:'var(--series)', n:'Model listings added' }, { k:'bar', c:'var(--bar-3)', n:'Model listings withdrawn' }];
/* Since the May base when the publication carries it (December 19, 2026), as the other drivers. */
var LA = L.added_may != null ? L.added_may : L.added_13w, LG = L.gone_may != null ? L.gone_may : L.gone_13w, LW = L.added_may != null ? 'since Base' : 'in 13 weeks';
FIG.turnover = { v:H.int(+LA + +LG), d:'(model listings ' + LW + ': ' + H.int(LA) + ' added, ' + H.int(LG) + ' withdrawn)' };
TXT.turnover = 'Vendors added <strong>' + H.int(LA) + '</strong> listings and withdrew <strong>' + H.int(LG) + '</strong> ' + LW + ', with ' + H.int(L.live) + ' on sale today.';
return svg(g.join(''), 'Model listings added and withdrawn each week since Base; in the last 13 weeks ' + L.added_13w + ' were added and ' + L.gone_13w + ' withdrawn');
}

/* The text index's three components since Base. */
function components(){
var c = C(), ser = P.series, k = function(l){ return ser['AIPI TXT GLB|' + l]; };
if(!k('input') || !k('cached') || !k('output')) return '';
var last = function(l){ var s = k(l); return +s[s.length - 1][1]; };
var all = []; ['input', 'output', 'cached'].forEach(function(l){ k(l).forEach(function(p){ all.push(+p[1]); }); });
var lo = Math.min(93, Math.floor(Math.min.apply(null, all) - 1)), hi = Math.max(101, Math.ceil(Math.max.apply(null, all) + 1));
var Y = function(v){ return c.PB - (v - lo) / (hi - lo) * (c.PB - c.PT); };
var g = [c.rule(Y(100), { dash:'3 4' })];
[['input', 'as-s-hist', 1.5], ['output', 'as-s-hist', 1.5], ['cached', 'as-s-series', 2.2]].forEach(function(l){
g.push('<polyline fill="none" class="' + l[1] + '" stroke-width="' + l[2] + '" points="' + k(l[0]).map(function(p){ return AX.x(p[0]).toFixed(1) + ',' + Y(+p[1]).toFixed(1); }).join(' ') + '"></polyline>');
});
var sc = k('cached');
g.push('<circle cx="' + AX.x(sc[sc.length - 1][0]).toFixed(1) + '" cy="' + Y(last('cached')).toFixed(1) + '" r="4" class="as-f-series"></circle>');
g.push(AX.svg());
LGD.components = [{ k:'line', c:'var(--series)', n:'Cached input' }, { k:'line', c:'var(--series-history)', n:'Input and output' }];
var di = 100 - last('input'), dc = 100 - last('cached');
FIG.components = (di > 0.05 && dc > 0) ? { v:(dc / di).toFixed(1) + '\u00d7', d:'(cached input ' + pct(-dc, 2) + ' vs input ' + pct(-di, 2) + ' since Base)' }
  : { v:pct(-dc, 2), d:'(cached input; input ' + pct(-di, 2) + ')' };
TXT.components = (di > 0.05 && dc > 0)
? 'Since Base, cached input prices have fallen <strong>' + (dc / di).toFixed(1) + ' times</strong> as fast as standard input prices.'
: 'Since Base, cached input prices have moved <strong>' + pct(-dc, 1) + '</strong> and standard input prices ' + pct(-di, 1) + '.';
return svg(g.join(''), 'Text index since Base: cached input ' + pct(-dc, 2) + ' against its Base level, input ' + pct(-di, 2));
}

/* One model, every vendor's price for it. */
function spread(){
var c = C(), sp = P.spread, p = sp.prices.map(Number).sort(function(a, b){ return a - b; }), med = +sp.median;
var lo = Math.floor(p[0] * 1000) / 1000, hi = Math.ceil(p[p.length - 1] * 1000) / 1000;
if(hi - lo < 0.004){ hi = lo + 0.004; }
var stepMaj = (hi - lo) > 0.012 ? 0.002 : 0.001;
var X = function(v){ return c.X0 + (v - lo) / (hi - lo) * (c.X1 - c.X0); };
var g = [c.rule(c.TA)];
for(var t = lo; t <= hi + 1e-9; t += stepMaj / 4){
var major = Math.abs(Math.round(t / stepMaj) * stepMaj - t) < 1e-9;
g.push('<line x1="' + X(t).toFixed(1) + '" y1="' + c.TA + '" x2="' + X(t).toFixed(1) + '" y2="' + (c.TA + (major ? 8 : 4)) + '" class="as-s-axis"></line>');
/* The end labels sit inside the frame: the first starts at its tick, the last ends at its tick. */
if(major) g.push(T(X(t), c.TA + 22, '$' + t.toFixed(3), 'as-f-l4', t - lo < 1e-9 ? 'start' : hi - t < 1e-9 ? 'end' : 'middle', 10));
}
/* Prices within a twentieth of a cent of each other share a column. */
var cols = []; p.forEach(function(v){ var q = cols.filter(function(cc){ return Math.abs(cc.v - v) < 0.00005; })[0]; if(q) q.n++; else cols.push({ v:v, n:1 }); });
var base = c.TA - 12, st = 14, medCol = cols.filter(function(cc){ return Math.abs(cc.v - med) < 0.00005; })[0];
cols.forEach(function(cc){ for(var j = 0; j < cc.n; j++) g.push('<circle cx="' + X(cc.v).toFixed(1) + '" cy="' + (base - j * st).toFixed(1) + '" r="6" class="' + ((cc === cols[0] || cc === cols[cols.length - 1]) ? 'as-f-series' : 'as-f-bar3') + '"></circle>'); });
var ratio = p[p.length - 1] / p[0];
LGD.spread = [{ k:'dot', c:'var(--series)', n:'Lowest and highest price' }, { k:'dot', c:'var(--bar-3)', n:'Other vendors' }];
FIG.spread = { v:ratio.toFixed(1) + '\u00d7', d:'(highest price over lowest for one model, ' + p.length + ' vendors)' };
TXT.spread = 'Across the ' + p.length + ' vendors that sell the same model, the highest price is <strong>' + ratio.toFixed(1) + ' times</strong> the lowest.';
return svg(g.join(''), 'One model priced by ' + p.length + ' vendors: the highest price is ' + ratio.toFixed(1) + ' times the lowest');
}

/* Story tabs: the first driver is selected, its bar full; the reader
picks the others. Nothing advances on its own. */
/* One small line glyph per driver, shown on its tab here and on the matching answer in the Clause
   section below (November 30, 2026): turnover, a step up, a range, a fall, three parts. */
var GLY = ['<path d="M3 8a5 5 0 0 1 8.6-3.4M12 2.2v3h-3M13 8a5 5 0 0 1-8.6 3.4M4 13.8v-3h3"/>', '<path d="M2 13h4V9h4V5h4"/>',
  '<path d="M8 2v12M5 2h6M5 14h6"/><circle cx="8" cy="6" r="1.4"/>', '<path d="M2 4l4 4 3-2 5 6"/>', '<path d="M3 13V9M8 13V4M13 13V7"/>'];
function glyph(i, s){ return '<svg class="as-gl" width="' + s + '" height="' + s + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + GLY[i] + '</svg>'; }
function tabs(){
var el = document.getElementById('hpDsTabs');
el.innerHTML = DRV.map(function(d, i){
return '<button class="as-ds-t" role="tab" type="button" aria-selected="false" data-i="' + i + '"><span class="as-ds-bar"><span class="as-ds-fill"></span></span><span class="as-ds-n">' + glyph(i, 14) + d.name + '</span><span class="as-ds-v">&nbsp;</span><span class="as-ds-s">&nbsp;</span></button>';
}).join('');
el.addEventListener('click', function(e){ var b = e.target.closest('.as-ds-t'); if(!b) return; stop(); show(+b.getAttribute('data-i')); });
el.addEventListener('keydown', function(e){
if(e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); stop();
show((sel + (e.key === 'ArrowRight' ? 1 : DRV.length - 1)) % DRV.length); el.querySelectorAll('.as-ds-t')[sel].focus();
});
/* Hovering the tabs or the chart pauses the rotation, as on the index table. */
var w = el.closest('.as-dsw') || el;
w.addEventListener('mouseenter', function(){ paused = true; }); w.addEventListener('mouseleave', function(){ paused = false; });
if(window.IntersectionObserver) new IntersectionObserver(function(es){ seen = es[0].isIntersecting; }, { threshold:0.35 }).observe(document.getElementById('hpDrivers'));
}
/* The tabs step on their own every six seconds, like the index table; the line on top of the
   selected tab fills as its time runs. Picking a tab stops the rotation there for good
   (November 17, 2026). It runs only while the section is on screen, and never for readers
   who ask for reduced motion. */
var STEP = 6000, auto = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), paused = false, seen = !window.IntersectionObserver, el0 = 0, last = null;
function loop(ts){
if(!auto) return;
if(last != null && !paused && seen && !document.hidden) el0 += ts - last;
last = ts;
var f = document.querySelector('#hpDsTabs .as-ds-t[aria-selected="true"] .as-ds-fill');
if(f) f.style.width = Math.min(100, el0 / STEP * 100).toFixed(2) + '%';
if(el0 >= STEP){ el0 = 0; show((sel + 1) % DRV.length); }
requestAnimationFrame(loop);
}
function stop(){ auto = false; }
function show(i){
sel = i;
var bs = document.querySelectorAll('#hpDsTabs .as-ds-t');
bs.forEach(function(b, n){
var on = n === i, f = b.querySelector('.as-ds-fill'), nm = b.querySelector('.as-ds-n');
b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1;
nm.style.color = on ? 'var(--l1)' : '';
f.style.animation = 'none'; f.style.width = on && !auto ? '100%' : '0';
});
/* When the tab row runs past the screen (phones), bring the selected tab into view as the chart
   changes, so the figure under the chart is always the one it shows (November 30, 2026). Only the
   row scrolls sideways; the page does not move. */
var row = document.getElementById('hpDsTabs'), tb = bs[i];
if(row && tb && row.scrollWidth > row.clientWidth + 2){
  var rr = row.getBoundingClientRect(), br = tb.getBoundingClientRect();
  if(br.left < rr.left + 1 || br.right > rr.right - 1) row.scrollTo({ left:Math.max(0, row.scrollLeft + br.left - rr.left), behavior:'smooth' });
}
var k = DRV[i].k;
var tx = document.getElementById('hpDsText'); if(tx){ tx.hidden = !(FUSE[k] && TXT[k]); if(!tx.hidden) tx.innerHTML = TXT[k]; }
note(k);
var el = document.getElementById('hpDsChart');
/* Charts are redrawn at the panel's real width when the shared frame can do it. */
if(AS.chart.mount) AS.chart.mount(el, CH[k] || null);
else el.innerHTML = CH[k] ? CH[k]() : '';
if(AS.chart.legend) AS.chart.legend(AS.chart.legendFor(el), CH[k] ? LGD[k] : []);
}

/* The figure and its breakdown in each tab, once the data has arrived. */
function figs(){
document.querySelectorAll('#hpDsTabs .as-ds-t').forEach(function(b, n){
var f = FIG[DRV[n].k]; if(!f) return;
b.querySelector('.as-ds-v').textContent = H.minus ? H.minus(f.v) : f.v; b.querySelector('.as-ds-s').textContent = f.d;
b.setAttribute('aria-label', DRV[n].name + ': ' + f.v + ' ' + f.d);
});
}
/* The footnote: the standard source line, then what the chart measures. */
function note(k){
var n = document.querySelector('#hpDrivers .as-note'); if(!n || !AS.footnote) return;
n.removeAttribute('data-fn');
AS.footnote('published index levels and listings to').then(function(t){ n.textContent = t + (FUSE[k] ? ' ' + FFN + (FFNK[k] ? ' ' + FFNK[k] : '') : (FN[k] ? ' ' + FN[k] : '')); }).catch(function(){});
}

/* The field from the publication itself (November 29, 2026): build_clause_page() returns the vendor
   blocks, the lit SKUs of every tab and the repricing, spread and drift figures, so they move with each
   publication. The figures above stay as the fallback if the payload has no field. */
function live(f){
if(!f || !f.vendors || !f.vendors.length || !f.lit) return;
var I = function(n){ return Number(n).toLocaleString('en-US'); }, P1 = function(n){ var v = Math.abs(+n); return (v % 1 ? v.toFixed(1) : String(v)); };
FV = f.vendors; FTOT = 0; FV.forEach(function(v){ FTOT += v[1]; }); FL = f.lit; FC = {};
var r = f.reprice, sp = f.spread, dr = f.drift;
if(r && +r.n){
  var span = r.since ? 'since Base' : (+r.of > 52 ? 'since December 2025' : 'in 12 months');
  FFIG.reprice = { v:I(r.n), d:'(sustained price changes ' + span + ')' };
  FTXT.reprice = 'Vendors made <strong>' + I(r.n) + '</strong> sustained changes to their list prices ' + span + ', at ' + r.vendors + ' vendors and in ' + r.weeks + ' of ' + r.of + ' weeks. The median rise was <strong>+' + P1(r.med_up) + '%</strong>, ' + r.doubled + ' rises at least doubled the price, and the median cut was ' + P1(r.med_down) + '%.';
}
if(sp && +sp.ge2 && +sp.listings){
  FFIG.spread = { v:'1 in ' + Math.round(sp.listings / sp.ge2), d:'(listings at double the cheapest price)' };
  FTXT.spread = 'Of ' + I(sp.listings) + ' listings for ' + sp.models + ' models sold by three or more vendors, <strong>' + I(sp.ge2) + '</strong> cost at least twice what the cheapest vendor charges for the same model, at ' + sp.vendors_2x + ' of ' + sp.vendors + ' vendors.';
}
if(dr && dr.spot_vs_base != null && dr.index_level != null){
  var sv = +dr.spot_vs_base, iv = +dr.index_level - 100;
  FFIG.drift = { v:(sv < 0 ? '−' : '+') + Math.abs(sv).toFixed(1) + '%', d:'(text output price change since Base)' };
  FTXT.drift = 'Since Base the median text output price has ' + (sv < 0 ? 'fallen' : 'risen') + ' <strong>' + Math.abs(sv).toFixed(1) + '%</strong>, while the index of models already on sale at Base is ' + (iv < 0 ? 'down' : 'up') + ' ' + Math.abs(iv).toFixed(1) + '%.'
    + (sv < iv ? ' The fall came from models launched since, which a contract tied to the models it signed for at Base does not get.' : '');
}
}

function start(){
if(!document.getElementById('hpDrivers') || !AS.hp || !AS.chart) return;
tabs(); show(0);
AS.hp.then(function(d){
P = d; live(d.field); WEEKS = (d.listings && d.listings.weeks || []).map(function(w){ return w[0]; });
if(WEEKS.length < 2){ var s0 = d.series[Object.keys(d.series)[0]]; WEEKS = s0.map(function(p){ return p[0]; }); }
AX = AS.chart.axis(WEEKS[0], WEEKS[WEEKS.length - 1]);
[['spread', spread], ['reprice', reprice], ['drift', drift], ['components', components], ['turnover', turnover]].forEach(function(f){
try { if(f[1]()) CH[f[0]] = f[1]; } catch(e){ console.error('Attic Standard driver chart ' + f[0] + ':', e); }
});
/* The field takes over every tab it has data for; drift only while its white line is the index the
   field lights (November 29, 2026). */
DRV.forEach(function(dv){ var k = dv.k; if(!FL[k]) return; CH[k] = (function(kk){ return function(){ return field(kk); }; })(k); LGD[k] = [VBLK].concat(FLG[k]); FUSE[k] = true;
  if(FFIG[k]) FIG[k] = FFIG[k]; if(FTXT[k]) TXT[k] = FTXT[k]; });
/* Short brackets (November 29, 2026). */
if(FIG.turnover) FIG.turnover.d = '(model listings added or withdrawn ' + (P && P.listings && P.listings.added_may != null ? 'since Base' : 'in 13 weeks') + ')';
if(FIG.components && /\u00d7$/.test(FIG.components.v)) FIG.components.d = '(cached input fall against input)';
var st = document.getElementById('asFieldCss'); if(!st){ st = document.createElement('style'); st.id = 'asFieldCss';
  st.textContent = '#hpDrivers .as-lg-k.k-block{width:13px;height:13px;border-radius:0;background:radial-gradient(circle,#4a505a 1.15px,transparent 1.6px) 0 0/4.33px 4.33px}#hpDrivers .as-dsw .as-rail{order:2}#hpDrivers #hpDsChart svg{display:block;width:100%;height:auto}#hpDrivers #hpDsText{margin:0}#hpDrivers .as-ds-s{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@media (max-width:1199px){#hpDrivers .as-ds-s{white-space:normal;overflow:visible;text-overflow:clip}}#hpDrivers .as-ds-n{display:inline-flex;align-items:center;gap:8px}#hpDrivers .as-ds-n .as-gl{flex:none;color:var(--l3)}';
  document.head.appendChild(st); }
figs(); show(sel);
if(auto) requestAnimationFrame(loop);
}).catch(function(){});
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
