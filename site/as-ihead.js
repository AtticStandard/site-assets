/* ═══ INNER PAGE HEADER (November 30, 2026) ═══
   Every inner page opens on a band: the title and its line on the left, the page's own picture filling
   the right side and fading in toward the title, like the homepage market field. The data sheet beside
   the title (Published, Covers, For) goes; a page link under the line (the Clause PDF) stays.
   Pictures are SVGs in site/ihead, one per page, drawn from the November 23, 2026 publication:
     indexes      a market board, every index a row, every publication a cell coloured by its weekly move
     coverage     the world in dots, countries where indexed vendors are headquartered lit
     clause       contract lines, one clause in gold, its price stepping with the index
     terminal     the market field, every SKU a point
     primer       the market, then one index read section by section
     methodology  many prices drawn into one point
     about        the ancient Attic standard: routes from Athens across the Mediterranean
     contact      Athens and New York, joined
     legal        ruled lines of a document (Privacy Policy, Terms and Conditions)
   December 19, 2026: the coverage, contact and about pictures are drawn from the site's one map (site/as-map.js).
   Loaded site-wide as a registered script; it does nothing on pages not listed here. */
(function(){
  var BASE = 'https://cdn.jsdelivr.net/gh/AtticStandard/site-assets@775cab892ba896b58d72f852921c34bb034c307d/site/ihead/';
  var MAP = { '/indexes':'indexes', '/coverage':'coverage', '/clause':'clause', '/access':'terminal', '/primer':'primer',
    '/methodology':'methodology', '/about':'about', '/contact':'contact', '/privacy-policy':'legal', '/terms-and-conditions':'legal' };

  /* House voice (December 2, 2026): formal, third-person wording in the PRA voice on every page; copy written in
     the page embeds is corrected here until each page is next edited. Pairs are exact text; a pair marked '=' must
     match a whole text node. */
  var VOICE = {
    '/': [
      ['We turn published vendor rates into indexes that AI contracts settle on, so the price you sign follows the market.', 'It converts official list prices into indexes that buyers and vendors use to discover the market price and settle their contracts.'],
      ['The price of AI inference keeps moving, before and after you buy.', 'The price of AI inference moves continuously, before and after purchase.'],
      ['Five drivers of price volatility, each moving in either direction, leave your contract exposed.', 'Five drivers of price volatility, each acting in either direction, leave buyers and vendors exposed.'],
      ['Your contract price', 'Contract price', '='],
      ['Follows the market, not one list', 'Follows the market, not a single rate card', '='],
      ['The Attic Standard Clause keeps your AI contract at the market price.', 'The Attic Standard Clause keeps an AI contract at the market price.'],
      ['Your bill follows an Attic Standard index, at a price neither side sets, for the whole term.', 'The contract price follows an Attic Standard index, which neither party sets, for the full term.'],
      ['A rise at one vendor moves your bill only as far as it moves the market behind the index.', 'An increase in the contracted vendor’s list price affects the bill only to the extent that it moves the index.'],
      ['The rate can open at the index spot price plus an agreed amount, instead of one vendor’s list.', 'The starting rate can be set at the index spot price plus an agreed amount, rather than at the contracted vendor’s list price.'],
      ['A move to a cheaper successor carries its lower list price into your bill.', 'A move to a lower-priced successor carries its lower list price into the bill.'],
      ['Your contract can settle on a published, blended or custom index, and start from its spot price.', 'A contract can settle on a published, blended or custom index, and start from its spot price.'],
      ['The international standard for financial benchmarks. Every published figure traces back to the published prices behind it.', 'The international standard for financial benchmarks, under which every figure traces to the prices behind it.'],
      ['The instrument, not a participant: no capacity resold, no requests routed, no margin earned on prices, and no vendor sees a figure before publication.', 'Attic Standard resells no capacity, routes no requests and earns no margin on prices, and no vendor sees a figure before publication.'],
      ['See your contract against the market it follows.', 'Contracts measured against the market.'],
      ['Nothing is estimated or modeled, so every level traces back to its prices.', 'Nothing is estimated or modeled, so every level traces to its prices.'],
      ['so contracts settle on rules both sides know.', 'so contracts settle on known rules.'],
      ['from government schedules to cloud and data platform terms, to find where the unit price is set and what fixes it for the term. Finds ten gaps for procurement, finance and legal to check before they sign.', 'from government schedules to platform terms, to find where the unit price is set and what fixes it. Finds ten gaps to check before signing.'],
      ['In the Attic Standard Terminal, both sides of a contract see the index it settles on, the prices behind it, and what each bill comes to under the Clause.', 'In the Terminal, both parties see the index a contract settles on, the prices behind it and each bill under the Clause.'],
      ['A 30-minute session compares the models you use with the benchmark, before you negotiate or renew.', 'A 30-minute session compares the models in use with the benchmark, ahead of negotiation or renewal.']
    ],
    '/clause': [
      ['Ties your AI contract to an Attic Standard index, so your bill follows the market price.', 'Links an AI contract to an Attic Standard index, so that the price paid follows the market.'],
      ['Set up once before you sign. From then on your price moves with the index, down as well as up.', 'Terms are set once before signing, after which the contract price moves with the index, down as well as up.'],
      ['Name the vendor and the models in your contract. We match them to that vendor’s published prices.', 'The contract names the vendor and its models, each matched to the published price list.'],
      ['or the vendor’s list price less your discount.', 'or the vendor’s list price less the agreed discount.'],
      ['The price moves with the average index level over the period. Both sides follow each settlement in the Terminal.', 'The price moves with the average index level over the period, and both parties follow each settlement in the Terminal.'],
      ['Each way of buying inference today ties the price to one vendor. The Clause ties it to the market.', 'Each current way of buying inference ties the price to one vendor, whereas the Clause ties it to the market.'],
      ['Only if this vendor cuts', 'Only if this vendor reduces its price', '='],
      ['In full, at once', 'In full, immediately', '='],
      ['Renegotiate', 'Renegotiated', '='],
      ['Move volume, price carried across', 'Volume moved, price carried across', '='],
      ['The index, plus or minus your agreed terms', 'The index, adjusted by the agreed terms', '='],
      ['Contract wording for counsel to adapt. A starting point, not legal advice.', 'Contract wording for counsel to adapt, provided as a starting point and not as legal advice.'],
      ['Eight provisions. The optional ones are switched on in Schedule A.', 'Eight provisions, of which the optional ones are activated in Schedule A.'],
      ['One subscription per contract, billed yearly and set by the commitment in Schedule A. No fee depends on the level an index publishes.', 'One subscription per contract, billed annually and set by the commitment in Schedule A, never by the level an index publishes.'],
      ['for blend weights from your own use, tested on the published history.', 'for blend weights derived from the buyer’s own usage, tested on the published history.'],
      ['We take your models, terms and volumes, and set out the index and wording your contract would use.', 'From the models, terms and volumes provided, Attic Standard sets out the index and wording the contract would use.'],
      ['Minimum spend', 'Minimum commitment', '='],
      ['states the commitment as a Minimum Spend, the Buyer commits', 'states the commitment as a value (the Minimum Commitment), the Buyer commits'],
      ['minimum spend', 'minimum commitment']
    ],
    '/coverage': [
      ['What a vendor needs for its prices to enter coverage.', 'The conditions a vendor must meet for its prices to enter coverage.'],
      ['If the vendors you buy from are covered here, the Terminal shows their prices model by model, and the Clause can tie your contract to their market.', 'For covered vendors, the Terminal shows prices model by model, and the Clause can link a contract to their market.']
    ],
    '/access': [
      ['One subscription per seat, billed yearly. No fee depends on the level an index publishes.', 'One subscription per seat, billed annually, with no fee dependent on the level an index publishes.'],
      ['$1,500 a month, billed yearly', '$1,500 a month, billed annually', '='],
      ['In a 30-minute session we run the models you use through the Terminal and show where your prices sit against the market.', 'A 30-minute session runs the models in use through the Terminal, model by model and vendor by vendor.']
    ],
    '/methodology': [
      ['Nine readings of how the market prices, and four of how each index behaves, built from the same admitted prices as the indexes.', 'Nine measures of how the market prices and four of how each index behaves, from the same admitted prices.'],
      ['Settle on a number both sides can trace.', 'Settle on a figure both parties can trace.'],
      ['In a 30-minute session we take a published index level back to its prices, and show how the Clause would settle on it.', 'A 30-minute session traces a published index level back to its prices and shows the settlement the Clause would produce.'],
      ['We describe this as alignment rather than compliance', 'Attic Standard describes this as alignment rather than compliance'],
      ['Prices are dated to the Monday of their capture week and published once verified.', 'Prices are dated to the start of their capture week and published once verified.']
    ],
    '/contact': [
      ['Market research and analyst coverage', 'Research and analyst coverage', '='],
      ['Questions about the indexes, the Clause or the Terminal go straight to the people who build them. We reply within one business day.', 'Questions about the indexes, the Clause or the Terminal are answered by the team that builds them, within one business day.']
    ]
  };
  (function(){
    var path = location.pathname.replace(/\/+$/, '') || '/', L = VOICE[path]; if(!L) return;
    function run(){
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
      while((n = w.nextNode())){ var pe = n.parentNode; if(pe && pe.closest && pe.closest('#atomHeader, footer, .atom-footer, script, style')) continue; list.push(n); }
      list.forEach(function(t){ var v = t.nodeValue, x = v.replace(/ /g, ' '), hit = false;
        L.forEach(function(p){ if(p[2] === '='){ if(x.trim() === p[0]){ x = x.replace(p[0], p[1]); hit = true; } }
          else if(x.indexOf(p[0]) > -1){ x = x.split(p[0]).join(p[1]); hit = true; } });
        if(hit) t.nodeValue = x; });
    }
    var tmr = null, until = Date.now() + 10000;
    function soon(){ clearTimeout(tmr); tmr = setTimeout(run, 120); }
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
    window.addEventListener('load', run);
    if(window.MutationObserver){ var mo = new MutationObserver(function(){ if(Date.now() > until){ mo.disconnect(); return; } soon(); });
      var start = function(){ mo.observe(document.body, { childList:true, subtree:true }); };
      if(document.body) start(); else document.addEventListener('DOMContentLoaded', start); }
  })();
  /* Sticky side rails (the contents list on inner pages) keep the space they open with under the header
     as the page scrolls, instead of rising to the header's edge (November 30, 2026). The gap is the one
     the rail has at the top of the page; the header's height is read live, since it shortens on scroll. */
  function rails(){
    var hdr = document.getElementById('atomHeader'); if(!hdr) return;
    var els = [].filter.call(document.querySelectorAll('[class*="toc"]'), function(e){ return getComputedStyle(e).position === 'sticky'; });
    if(!els.length) return;
    var GAP = 48;
    els.forEach(function(e){ var f = e.firstElementChild || e; e._in = f.getBoundingClientRect().top - e.getBoundingClientRect().top;
      if(window.scrollY < 2){ var g = f.getBoundingClientRect().top - hdr.getBoundingClientRect().bottom; if(g > 16 && g < 120) GAP = Math.round(g); } });
    var busy = false;
    function upd(){ busy = false; var hb = Math.max(0, hdr.getBoundingClientRect().bottom);
      els.forEach(function(e){ e.style.top = Math.round(hb + GAP - e._in) + 'px'; }); }
    function req(){ if(!busy){ busy = true; requestAnimationFrame(upd); } }
    window.addEventListener('scroll', req, { passive:true }); window.addEventListener('resize', req); upd();
  }
  if(document.readyState === 'complete') rails(); else window.addEventListener('load', rails);
  /* In-page links (contents lists, chips, "Read the model clause") land each section's title with the same 48px
     under the header that the page opens with, not against its edge (November 30, 2026). The header is
     measured as it will be once scrolled (the band alone), plus any sticky chips bar shown on phones. */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if(!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    var id = a.getAttribute('href').slice(1); if(!id) return;
    var t = document.getElementById(id); if(!t) return;
    var band = document.querySelector('#atomHeader .as-band'), hh = band && band.offsetHeight ? band.offsetHeight : 44;
    [].forEach.call(document.querySelectorAll('[class*="chips"]'), function(c){ if(c.offsetHeight && getComputedStyle(c).position === 'sticky') hh += c.offsetHeight; });
    e.preventDefault(); e.stopPropagation();
    /* December 2, 2026: where a section's number sits above its title (the Primer's 1.1, 2.4), the number is what lands 48px under the header. */
    var h = t.querySelector('.pr-n, .pr-sn, h1, h2, h3') || t;
    /* The first entry under a heading (the Primer's 1.1 under Part One, 2.1 under Part Two) lands that heading
       instead, so the reader sees where the part begins; any other entry lands its own number or title. */
    var sec = t.closest('section'), sh = sec && sec !== t ? sec.querySelector('h2') : null;
    if(sh && !t.contains(sh)){ var p = t.previousElementSibling, cls = t.classList[0];
      if(!(p && cls && p.classList.contains(cls))) h = sh; }
    window.scrollTo({ top:Math.max(0, h.getBoundingClientRect().top + window.scrollY - hh - 48), behavior:'smooth' });
    if(history.replaceState) history.replaceState(null, '', '#' + id);
  }, true);

  /* Layout fixes from the pre-launch review at phone, tablet and desktop widths (December 1, 2026), loaded on
     every page: the homepage Terminal section's column could not shrink below its content on phones; the
     index market selector ran past the screen on phones (it now scrolls within itself, like the driver tabs);
     the Terminal page's subscription table kept every cell on one line at tablet widths; on the Coverage page
     at tablet widths the vendor type selector ran under the contents list and the vendor directory squeezed
     the vendor name to nothing (the channel column now drops there, as on phones). */
  (function(){
    if(document.getElementById('asSiteFix')) return;
    var fx = document.createElement('style'); fx.id = 'asSiteFix';
    fx.textContent = '@media (max-width:991px){body #hpTerm .as-tm{grid-template-columns:minmax(0,1fr)}body #hpTerm .as-tm-l{min-width:0}}'
      + '@media (max-width:767px){body .isel-mk{max-width:100%;overflow-x:auto;scrollbar-width:none}body .isel-mk::-webkit-scrollbar{display:none}body .isel-mk>*{flex:none}}'
      + '@media (max-width:1199px){body .tml-tb2.tml-set>div{white-space:normal}}'
      + '@media (min-width:768px) and (max-width:991px){body .cov-vtw{overflow-x:auto;scrollbar-width:none;min-width:0;max-width:100%}body .cov-vtw::-webkit-scrollbar{display:none}'
      +   'body .cov-vd{grid-template-columns:38px minmax(0,1fr) 120px 64px 64px 72px 20px}body .cov-vd>:nth-child(8n+3){display:none}body .cov-vd>.cov-nm{min-width:0;white-space:normal;line-height:1.3}body .cov-vd>.cov-nm *{white-space:normal}}';
    (document.head || document.documentElement).appendChild(fx);
  })();

  var key = MAP[location.pathname.replace(/\/+$/, '')];
  if(!key) return;

  /* One line under the title, so every band is the same height (November 30, 2026). */
  var LEDE = {
    clause:'Ties your AI contract to an Attic Standard index, so your bill follows the market price.',
    terminal:'Where the market price of AI inference is monitored, down to every vendor, model and SKU.',
    primer:'A primer on pricing, benchmarks and market structure.',
    about:'The independent price reporting agency for AI inference.',
    '/privacy-policy':'How personal data is collected, used and protected. Effective September 1, 2025.',
    '/terms-and-conditions':'The terms for using Attic Standard, its indexes and the Terminal. Effective September 1, 2025.' };

  /* One height on every page: the title and one line, centred in the band. The title and its line
     read as one block (4px, the s1 step, on a 1.15 title line). No links in the band (the Clause PDF
     link is hidden here, November 30, 2026). */
  var CSS = ''
    + '.as-ih{position:relative!important;display:flex!important;flex-direction:column;justify-content:center;box-sizing:border-box;min-height:176px;padding:40px 0!important;border-bottom:0!important}'
    + '@media (min-width:1024px){.as-ih{height:176px}}'
    + '.as-ih>*{position:relative;z-index:1}'
    + '.as-ih>dl,.as-ih>[class*="-sheet"]{display:none!important}'
    + '.as-ih h1{margin:0!important;line-height:1.15!important}'
    + '.as-ih h1+p{margin:4px 0 0!important;max-width:none!important}'
    + '.as-ih h1~a{display:none!important}'
    + '.as-ih-bg{position:absolute!important;z-index:0!important;top:0;bottom:0;left:0;overflow:hidden;pointer-events:none;border-bottom:1px solid var(--border,#2A2D33)}'
    + '.as-ih-cx>*:not(.as-ih-bg){position:relative;z-index:1}.as-ih-cx .as-ih-bg{border-bottom:0}'
    + '.as-ih-fld{position:absolute;top:0;right:0;bottom:0;width:min(900px,70%);opacity:.7;'
    +   '-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}'
    + '.as-ih-cx .as-ih-fld{height:340px;bottom:auto}'
    + '.as-ih-fld img{display:block;width:100%;height:100%;object-fit:cover;object-position:right center}'
    + '.as-ih-cx .cx-bg{display:none!important}'
    + '.as-ih-fld-coverage img{object-position:right top}'
    /* December 19, 2026: where content stops at its maximum width, the picture stops with it, fading out at both ends. */
    + '@media (min-width:1760px){.as-ih-fld{right:max(0px,calc((100vw - var(--content-max,1600px)) / 2));-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%,#000 82%,transparent);mask-image:linear-gradient(90deg,transparent,#000 45%,#000 82%,transparent)}}'
    + '@media (max-width:767px){.as-ih{padding:36px 0!important;min-height:0}.as-ih-fld{width:100%;opacity:.3}}';

  function place(sec, bg){
    var r = sec.getBoundingClientRect();
    bg.style.left = (-r.left) + 'px';
    bg.style.width = document.documentElement.clientWidth + 'px';
  }

  function start(){
    var h1 = document.querySelector('h1'), sec = h1 && h1.closest('section');
    if(!sec || sec.querySelector('.as-ih-bg')) return;
    var st = document.createElement('style'); st.id = 'asIheadCss'; st.textContent = CSS; document.head.appendChild(st);
    sec.classList.add(key === 'contact' ? 'as-ih-cx' : 'as-ih');
    var line = LEDE[key] || LEDE[location.pathname.replace(/\/+$/, '')], p = h1.nextElementSibling;
    if(line && p && p.tagName === 'P') p.textContent = line;
    if(key === 'contact' && getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    var bg = document.createElement('div'); bg.className = 'as-ih-bg'; bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = '<div class="as-ih-fld as-ih-fld-' + key + '"><img src="' + BASE + key + '.svg" alt="" decoding="async"></div>';
    sec.insertBefore(bg, sec.firstChild);
    place(sec, bg);
    var t; window.addEventListener('resize', function(){ clearTimeout(t); t = setTimeout(function(){ place(sec, bg); }, 80); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
