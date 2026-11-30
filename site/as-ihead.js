/* ═══ INNER PAGE HEADER (November 30, 2026) ═══
   Every inner page opens on a band: the title and its line on the left, the page's own picture filling
   the right side and fading in toward the title, like the homepage market field. The data sheet beside
   the title (Published, Covers, For) goes; a page link under the line (the Clause PDF) stays.
   Pictures are SVGs in site/ihead, one per page, drawn from the November 23, 2026 publication:
     indexes      a market board, every index a row, every publication a cell coloured by its weekly move
     coverage     the world in dots, countries where indexed vendors are headquartered lit
     clause       contract lines, one clause in gold, its price stepping with the index
     terminal     the market field, every SKU a point
     primer       one index read as a guided tour, four numbered stops
     methodology  many prices drawn into one point
     about        the ancient Attic standard: routes from Athens across the Mediterranean
     contact      Athens and New York, joined
     legal        ruled lines of a document (Privacy Policy, Terms and Conditions)
   Loaded site-wide as a registered script; it does nothing on pages not listed here. */
(function(){
  var BASE = 'https://cdn.jsdelivr.net/gh/AtticStandard/site-assets@a1892b38c0f56b361ca199cf6a13412c82df7797/site/ihead/';
  var MAP = { '/indexes':'indexes', '/coverage':'coverage', '/clause':'clause', '/terminal':'terminal', '/primer':'primer',
    '/methodology':'methodology', '/about':'about', '/contact':'contact', '/privacy-policy':'legal', '/terms-and-conditions':'legal' };
  var key = MAP[location.pathname.replace(/\/+$/, '')];
  if(!key) return;

  var CSS = ''
    + '.as-ih{position:relative!important;display:block!important;box-sizing:border-box;min-height:250px;padding:72px 0 64px!important;border-bottom:0!important}'
    + '.as-ih>*{position:relative;z-index:1}'
    + '.as-ih>dl,.as-ih>[class*="-sheet"]{display:none!important}'
    + '.as-ih h1{margin:0!important}'
    + '.as-ih-bg{position:absolute!important;z-index:0!important;top:0;bottom:0;left:0;overflow:hidden;pointer-events:none;border-bottom:1px solid var(--border,#2A2D33)}'
    + '.as-ih-cx>*:not(.as-ih-bg){position:relative;z-index:1}.as-ih-cx .as-ih-bg{border-bottom:0}'
    + '.as-ih-fld{position:absolute;top:0;right:0;bottom:0;width:min(900px,70%);opacity:.7;'
    +   '-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}'
    + '.as-ih-cx .as-ih-fld{height:340px;bottom:auto;-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}'
    + '.as-ih-fld img{display:block;width:100%;height:100%;object-fit:cover;object-position:right center}'
    + '.as-ih-cx .cx-bg{display:none!important}'
    + '@media (max-width:767px){.as-ih{padding:48px 0 44px!important;min-height:0}.as-ih-fld{width:100%;opacity:.3}}';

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
    if(key === 'contact' && getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
    var bg = document.createElement('div'); bg.className = 'as-ih-bg'; bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = '<div class="as-ih-fld"><img src="' + BASE + key + '.svg" alt="" decoding="async"></div>';
    sec.insertBefore(bg, sec.firstChild);
    place(sec, bg);
    var t; window.addEventListener('resize', function(){ clearTimeout(t); t = setTimeout(function(){ place(sec, bg); }, 80); });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
