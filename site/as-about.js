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
    span(t, 'An annual subscription per seat for pricing intelligence: each vendor\u2019s price for each model, its history and the subscriber\u2019s own price against the market.');
    span(c, 'An annual subscription for each contract written on an index, set by its commitment and never by the level an index publishes, with the contract\u2019s page and one Terminal seat.');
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
  /* The page as one story in six sections (December 2, 2026): why Attic Standard exists (the mission is its subtitle),
     what we do in one paragraph (the steps live on the Methodology page), independence with four governance
     commitments and the link to the full rules, who it serves without a link on each card, who we are (the founder,
     a larger portrait, and the name), then the company facts. Contents and chips follow. Folds into the page embed
     when the About page is next edited. */
  function restructure(){
    var m = $('abo-m'), w = $('abo-w'), d = $('abo-d'), ind = $('abo-i'), g = $('abo-g'), u = $('abo-u'), f = $('abo-f'), nm = $('abo-n');
    if(!w || w._r) return; w._r = true;
    function el(tag, cls, html){ var e = document.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; }
    /* 1. Why Attic Standard exists */
    var mis = m && m.querySelector('.abo-mis'), wh = w.querySelector('h2'), wl = w.querySelector('.abo-lede');
    if(wh) wh.textContent = 'Why Attic Standard exists';
    if(wl){ var ctx = el('p', 'abo-prose', wl.innerHTML); wl.textContent = mis ? mis.textContent.trim() : wl.textContent; wl.parentNode.insertBefore(ctx, wl.nextSibling); }
    if(m) m.remove();
    /* 2. What we do */
    if(d){ [].forEach.call(d.querySelectorAll('.as-hw-w, .abo-flow4'), function(x){ x.remove(); });
      var dl = d.querySelector('.abo-lede');
      if(dl) dl.parentNode.insertBefore(el('p', 'abo-prose', 'Prices are captured at source from every tracked vendor, converted to the unit each market trades in, verified before publication and indexed on the same models from one week to the next, under a method published in full.'), dl.nextSibling); }
    /* 3. Independence, with four governance commitments */
    if(ind && g){
      var keep = ['Benchmark principles', 'Queries and complaints', 'Separate functions', 'Oversight'], rows = '';
      [].forEach.call(g.querySelectorAll('.abo-nm'), function(n){ if(keep.indexOf(n.textContent.trim()) > -1) rows += '<div><b>' + n.innerHTML + '</b><span>' + n.nextElementSibling.innerHTML + '</span></div>'; });
      var lk = g.querySelector('.abo-lnk');
      ind.appendChild(el('p', 'abo-sub2', 'Governance'));
      ind.appendChild(el('div', 'abo-gvc', rows));
      if(lk) ind.appendChild(lk);
      g.remove();
    }
    /* 4. Who it serves: no link on each card */
    if(u) [].forEach.call(u.querySelectorAll('.abo-g3 > div > a'), function(a){ a.remove(); });
    /* 5. Leadership (Who we are until December 19, 2026): the founders */
    if(f){
      var fh = f.querySelector('h2'); if(fh) fh.textContent = 'Leadership';
      if(fh) fh.parentNode.insertBefore(el('p', 'abo-lede', 'The people who built the benchmark run it, and answer for every figure it publishes.'), fh.nextSibling);
      /* December 19, 2026: both founders side by side on the same rows, no portrait and no quote. */
      var fq = f.querySelector('.abo-fq');
      if(fq && !f.querySelector('.abo-team')){
        var q = fq.querySelector('blockquote'), li = fq.querySelector('.abo-li');
        var svg = li ? li.querySelector('svg') : null, icon = svg ? svg.outerHTML : '';
        function member(name, role, bio, url){
          var m = el('div', 'abo-fdr');
          m.appendChild(el('p', 'abo-pn', '<b>' + name + '</b><span>' + role + '</span>'));
          m.appendChild(el('p', 'abo-pb', bio));
          return { box:m, link:el('a', 'abo-li', icon + 'Connect on LinkedIn') , url:url };
        }
        var a = member('Stamos Kanellakis', 'Founder and CEO', 'An information economist with 25 years in technology markets, he worked in research at Analysys Mason and strategy at PwC before advising enterprise technology companies across North America, Europe and the Gulf on the pricing of AI products and services. He is responsible for the methodology and the indexing process.', 'https://www.linkedin.com/in/stamoskanellakis/');
        var b = member('Steriani Karamanlis', 'Co-founder and Chief Commercial Officer', 'Before co-founding Attic Standard, she spent two decades managing institutional relationships in New York, from the office of HBO’s chairman to the United World Colleges and an endowed chair at Tufts University. She is responsible for strategic and enterprise accounts, partnerships and the distribution of the indexes.', 'https://www.linkedin.com/in/sterianikaramanlis/');
        [a, b].forEach(function(x){ x.link.href = x.url; x.link.target = '_blank'; x.link.rel = 'noopener'; });
        a.box.appendChild(a.link); b.box.appendChild(b.link);
        var team = el('div', 'abo-team'); team.appendChild(a.box); team.appendChild(b.box);
        fq.parentNode.replaceChild(team, fq);
      }
    }
    /* 6. Company: one sentence in place of the facts table (no contact line), then the name and its origin */
    var co = $('abo-c');
    if(co){
      var tb = co.querySelector('.abo-sg'), ch = co.querySelector('h2');
      var sent = el('p', 'abo-lede', 'Attic Standard maintains its operational headquarters in Athens, Greece, and its research center in New York.');
      if(tb) tb.parentNode.replaceChild(sent, tb); else if(ch) ch.parentNode.insertBefore(sent, ch.nextSibling);
      if(nm){ co.appendChild(el('p', 'abo-sub2', 'The name'));
        [].forEach.call(nm.querySelectorAll('.abo-coin, .abo-prose'), function(x){ co.appendChild(x); });
        nm.remove(); }
    }
    /* Contents and chips */
    var NAMES = { 'abo-w':'Why we exist', 'abo-d':'What we do', 'abo-i':'Independence', 'abo-u':'Who it serves', 'abo-f':'Leadership', 'abo-c':'Company' };
    [].forEach.call(document.querySelectorAll('.abo-toc, .abo-chips'), function(nav){
      var n = 0;
      [].forEach.call(nav.querySelectorAll('a'), function(a){ var id = a.getAttribute('href').slice(1);
        if(!NAMES[id]){ a.remove(); return; } n++;
        var b = a.querySelector('b'), sp = a.querySelector('span');
        if(b){ b.textContent = n; if(sp) sp.textContent = NAMES[id]; } else a.textContent = NAMES[id]; });
    });
  }

  /* House voice (December 2, 2026): formal, third-person wording in the PRA voice; the three conditions read as the
     cause of the gap the opening sentence names, and the closing line states the consequence. */
  var FORMAL = [
    ['Any figure can be queried or challenged at info@atticstandard.com. Each is logged, acknowledged, and answered in writing.', 'Each query or challenge, sent to info@atticstandard.com, is logged and answered in writing.'],
    ['followed by an independent review of IOSCO alignment.', 'then an independent review of IOSCO alignment.'],
    ['Energy, metals and freight are bought against independent benchmarks that both sides of a contract accept, while AI inference, one of the fastest-growing infrastructure markets, had none.', 'Energy, metals and freight are bought against independent benchmarks that both sides of a contract accept, while AI inference, one of the fastest-growing infrastructure markets, had none. Three features of the market account for the gap.'],
    ['Units of each vendor’s choosing', 'Units set by each vendor', '='],
    ['Tokens, images, seconds of video and characters, with cached tiers, context bands and modes that differ from one vendor to the next.', 'Prices are quoted in tokens, images, seconds of video or characters, with tiers and modes set by each vendor.'],
    ['Prices that move after signing', 'Prices revised after signing', '='],
    ['Rates are cut, raised and repackaged, and each change is announced by the vendor it suits.', 'Rates are reduced, increased and repackaged, and each revision is announced by the vendor making it.'],
    ['Contracts that outlast the rate card', 'Terms that outlast the rate card', '='],
    ['Multi-year commitments are signed at a rate fixed on the day, with no neutral series to check it against.', 'Multi-year commitments are signed at the rate of the day, with no independent series against which to assess it.'],
    ['One job, the job of a price reporting agency: record the price of AI inference and publish it as a reference both sides can accept.', 'Attic Standard performs the function of a price reporting agency: it converts official list prices into indexes that buyers and vendors use to discover the market price and settle their contracts.'],
    ['A benchmark is only useful if no one can buy a figure in it, so our business is built around that constraint.', 'A benchmark is credible only if no party can influence its figures, and Attic Standard is structured accordingly.'],
    ['A one-time setup where a contract needs a blend or an index of its own, built under the same methodology.', 'A one-time setup fee where a contract requires a blend of indexes or an index of its own, constructed under the same methodology.'],
    ['What it never takes', 'What it never accepts', '='],
    ['Early sight of a figure', 'Advance sight of a figure', '='],
    ['No vendor, client or salesperson sees an assessment before it is published.', 'No vendor, client or member of the commercial team sees an assessment before it is published.'],
    ['One published figure, read by both sides of a contract and the people around it.', 'A single published figure, used by both parties to a contract and by those who advise them.'],
    ['Check a quote against the market before signing, and put the commitment on an index so its price follows the market.', 'Assess a quotation against the market before signing, and link the commitment to an index that follows it.'],
    ['Budget inference against a published series rather than a vendor’s rate card, and see where the market has moved.', 'Budget against a published series rather than a vendor’s rate card, and track how the market has moved.'],
    ['Model wording that ties a commitment to an index, with every settlement written out.', 'Model contract wording that links a commitment to an index, with each settlement set out in full.'],
    ['Inclusion is free and decided under published admission rules. A price can be queried and corrected at source.', 'Inclusion is free under published admission rules, and any price can be queried and corrected at source.'],
    ['Benchmark what a client pays for inference against an independent reference rather than a sample of quotes.', 'Benchmark a client’s inference prices against an independent reference rather than a sample of quotations.'],
    ['Index levels and market measures may be cited with attribution, each with its publication date.', 'Index levels and market measures may be cited with attribution and their publication date.'],
    ['Advisers', 'Advisors', '='],
    ['Quoting a figure', 'Citation', '='],
    ['Credit Attic Standard and the publication date with any index level you quote.', 'Any index level cited should credit Attic Standard and state its publication date.']
  ];
  function formal(){
    var root = document.querySelector('.abo-main') || document.body;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while((n = w.nextNode())) list.push(n);
    list.forEach(function(t){ var x = t.nodeValue.replace(/ /g, ' '), hit = false;
      FORMAL.forEach(function(p){ if(p[2] === '='){ if(x.trim() === p[0]){ x = x.replace(p[0], p[1]); hit = true; } } else if(x.indexOf(p[0]) > -1){ x = x.split(p[0]).join(p[1]); hit = true; } });
      if(hit) t.nodeValue = x; });
    /* the consequence, in one formal sentence */
    var nt = document.querySelector('#abo-w .abo-nt'); if(nt) nt.innerHTML = 'As a result, a buyer had no independent means of establishing what every other infrastructure market takes for granted: <b>whether a price is fair</b>.';
    /* the paragraph that drew a comparison with other services leaves; the principle stays */
    [].forEach.call(document.querySelectorAll('#abo-i .abo-nt'), function(p){ if(/price comparison services/.test(p.textContent)) p.textContent = 'A figure that can be influenced commercially cannot serve as a reference for either party to a contract.'; });
  }
  function init(){
    words(); restructure(); formal(); pub(); counts();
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
