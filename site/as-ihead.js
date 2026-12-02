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
   Loaded site-wide as a registered script; it does nothing on pages not listed here. */
(function(){
  var BASE = 'https://cdn.jsdelivr.net/gh/AtticStandard/site-assets@a1892b38c0f56b361ca199cf6a13412c82df7797/site/ihead/';
  var MAP = { '/indexes':'indexes', '/coverage':'coverage', '/clause':'clause', '/terminal':'terminal', '/primer':'primer',
    '/methodology':'methodology', '/about':'about', '/contact':'contact', '/privacy-policy':'legal', '/terms-and-conditions':'legal' };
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
    bg.innerHTML = '<div class="as-ih-fld"><img src="' + BASE + key + '.svg" alt="" decoding="async"></div>';
    sec.insertBefore(bg, sec.firstChild);
    place(sec, bg);
    var t; window.addEventListener('resize', function(){ clearTimeout(t); t = setTimeout(function(){ place(sec, bg); }, 80); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
