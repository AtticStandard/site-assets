/* ABOUT PAGE: the published date, the live coverage figures, the contents highlight and the
   chips on phones. The rest of the page is static. */
(function(){
  'use strict';
  var MONTH = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var API = 'https://jonncmzxvxzwyaznokba.supabase.co/rest/v1/rpc/get_coverage_page', KEY = 'sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';
  function $(id){ return document.getElementById(id); }
  function fmt(v){ var p = String(v).slice(0, 10).split('-'); return MONTH[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]; }
  function n(v){ return (+v).toLocaleString('en-US'); }
  function pub(){
    var d = window.AS && window.AS.activeDate; if(!d || !d.then) return;
    d.then(function(v){
      var b = $('aboPub'); if(b) b.textContent = fmt(v);
      var s = $('aboSrc'); if(s) s.textContent = 'Source: Attic Standard, coverage as of ' + fmt(v) + '. Figures update with each index publication.';
    }).catch(function(){});
  }
  function counts(){
    if(!window.fetch || !$('aboCov')) return;
    fetch(API, { method:'POST', headers:{ apikey:KEY, 'Content-Type':'application/json' }, body:'{}' }).then(function(r){ return r.ok ? r.json() : null; }).then(function(p){
      var s = p && p.summary; if(!s) return;
      var ok = function(x){ return x != null && !isNaN(+x); };
      [['aboI', s.Indexes], ['aboV', s.Vendors], ['aboC', s.Countries], ['aboM', s.Models], ['aboS', s.SKUs]].forEach(function(x){ var e = $(x[0]); if(e && ok(x[1])) e.textContent = n(x[1]); });
      var c = $('aboCov'); if(c && ok(s.Vendors) && ok(s.Countries) && ok(s.Indexes)) c.textContent = n(s.Vendors) + ' vendors in ' + n(s.Countries) + ' countries, ' + n(s.Indexes) + ' indexes';
    }).catch(function(){});
  }
  /* How Attic Standard is paid (November 29, 2026): the Terminal is sold on its own again, per seat, for
     pricing intelligence, and comes first; a contract subscription includes one Terminal seat. The Clause
     line no longer names a settlement cadence. Folds into the page embed when the About page is next edited. */
  function words(){
    var bs = [].slice.call(document.querySelectorAll('b'));
    function item(t){ var b = bs.filter(function(x){ return x.textContent.trim() === t; })[0]; return b ? b.parentNode : null; }
    function span(el, txt){ var s = el && el.querySelector('span'); if(s) s.textContent = txt; }
    var c = item('Contracts on the benchmark'), t = item('The Terminal');
    span(t, 'A yearly subscription per seat for pricing intelligence: every vendor\u2019s price for every model, its history and your own price against the market.');
    span(c, 'A yearly subscription for each contract written on an index, set by the commitment it states and never by the level an index publishes. It includes the contract\u2019s page and one Terminal seat.');
    if(c && t && c.parentNode === t.parentNode && c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) c.parentNode.insertBefore(t, c);
    /* December 2, 2026: one-sentence subtitle, no "spend" in our voice, no settlement cadence, and no
       email address in the company facts (the contact form instead). */
    var why = [].slice.call(document.querySelectorAll('p.abo-lede')).filter(function(p){ return /^Energy, metals and freight/.test(p.textContent.trim()); })[0];
    if(why) why.textContent = 'Energy, metals and freight are bought against independent benchmarks that both sides of a contract accept, while AI inference, one of the fastest-growing infrastructure markets, had none.';
    var SWAP = [['and a settlement figure each month for contracts written on them.', 'and the settlement figure for every contract written on them.'],
                ['Benchmark a client\u2019s inference spend against', 'Benchmark what a client pays for inference against']];
    [].slice.call(document.querySelectorAll('span, p, div')).forEach(function(el){
      [].slice.call(el.childNodes).forEach(function(t){ if(t.nodeType !== 3) return; var v = t.nodeValue.replace(/\u00a0/g, ' '), hit = false;
        SWAP.forEach(function(x){ if(v.indexOf(x[0]) >= 0){ v = v.split(x[0]).join(x[1]); hit = true; } }); if(hit) t.nodeValue = v; });
    });
    var nm = [].slice.call(document.querySelectorAll('.abo-nm')).filter(function(x){ return x.textContent.trim() === 'Contact'; })[0], cv = nm && nm.nextElementSibling;
    var form = cv && cv.querySelector('a'); if(cv && form){ form.textContent = 'contact form'; var sp = cv.querySelector('span') || cv; sp.textContent = ''; sp.appendChild(document.createTextNode('The ')); sp.appendChild(form); }
    [].slice.call(document.querySelectorAll('span')).forEach(function(s){ if(/with the settlement written out month by month\./.test(s.textContent)) s.textContent = s.textContent.replace('with the settlement written out month by month.', 'with every settlement written out.'); });
  }
  /* What we do (December 2, 2026): the four steps read down one rail, as on the Methodology and Clause pages. */
  function rail(){
    var fl = document.querySelector('.abo-flow4'); if(!fl || fl._r) return; fl._r = true;
    var it = [].slice.call(fl.children);
    var o = it.map(function(e, i){ var b = e.querySelector('b'), s = e.querySelector('span');
      return '<div class="as-hw-row' + (i === it.length - 1 ? ' last' : '') + '"><span class="as-hw-n">' + (i + 1) + '</span><div class="as-hw-t"><b>' + (b ? b.innerHTML : '') + '</b><p>' + (s ? s.innerHTML : '') + '</p></div></div>'; }).join('');
    var w = document.createElement('div'); w.className = 'as-hw-w'; w.innerHTML = o;
    fl.parentNode.insertBefore(w, fl); fl.style.display = 'none';
  }
  function init(){
    words(); rail(); pub(); counts();
    var links = [].slice.call(document.querySelectorAll('.abo-toc a, .abo-chips a')), chips = document.querySelector('.abo-chips');
    var ids = links.map(function(a){ return a.getAttribute('href').slice(1); }).filter(function(v, i, s){ return v && s.indexOf(v) === i; });
    var els = ids.map(function(id){ return document.getElementById(id); }).filter(Boolean);
    if(!els.length || !window.IntersectionObserver) return;
    /* Contents marker (December 2, 2026, the same on every page): the section marked is the last one whose title has reached the
       line a contents link lands it on, 48px under the header; a click marks its own link at once; at the foot of the page, the last section. */
    var vis = els.filter(function(el){ return el.offsetParent; }), cur = null, lock = 0, tick = false;
    function mark(id){ links.forEach(function(a){ var hit = a.getAttribute('href') === '#' + id; a.classList.toggle('abo-on', hit);
      if(hit && chips && a.parentNode === chips && chips.scrollWidth > chips.clientWidth) chips.scrollTo({ left:a.offsetLeft - 16, behavior:'smooth' }); }); }
    function pick(){ if(Date.now() < lock || !vis.length) return; var hd = document.getElementById('atomHeader'), line = (hd ? hd.getBoundingClientRect().bottom : 102) + 49, id = vis[0].id;
      vis.forEach(function(el){ var h = el.querySelector('h2') || el; if(h.getBoundingClientRect().top <= line) id = el.id; });
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = vis[vis.length - 1].id;
      if(id !== cur){ cur = id; mark(id); } }
    window.addEventListener('scroll', function(){ if(tick) return; tick = true; requestAnimationFrame(function(){ tick = false; pick(); }); }, { passive:true });
    links.forEach(function(a){ a.addEventListener('click', function(){ lock = Date.now() + 1200; cur = a.getAttribute('href').slice(1); mark(cur); }); });
    pick();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
