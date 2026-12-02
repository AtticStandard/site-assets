/* ATTIC STANDARD · PRIMER DOCUMENT (print to PDF), December 2, 2026
   US Letter pages in the style of the Clause document, built from the same wording as the Primer page
   (window.ASPrimer.copy, from as-primer.js), the figures of the latest publication (ASPrimer.ready) and
   the page's own screenshots, so the page and the document always read the same. Sections flow onto as
   many pages as they need. The Primer page link #prPrint prints them alone. */
(function(){
  'use strict';
  /* Document titles are set in Roboto Black (900), the weight the site itself does not load. */
  if(!document.getElementById('asDocFont')){ var fl = document.createElement('link'); fl.id = 'asDocFont'; fl.rel = 'stylesheet'; fl.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@900&display=swap'; document.head.appendChild(fl); }
  var CSS = ":host{all:initial;display:block}\n"
  + ".sheet{font-size:12px;line-height:1.6;width:816px;height:1056px;background:#fff;flex:none;position:relative;overflow:hidden;font-family:var(--font-sans,'Roboto',Arial,sans-serif);color:#1b1b1b;padding:40px 72px 0;box-sizing:border-box}\n"
  + ".sheet *{box-sizing:border-box}.sheet p,.sheet h1,.sheet h2,.sheet h3{margin:0}\n"
  + ".rh{display:flex;justify-content:space-between;align-items:flex-end;font-size:10px;padding-bottom:9px;border-bottom:1px solid #CFCFCF;color:#555}\n"
  + ".rh b{font-weight:700;letter-spacing:3.2px;color:#111}\n"
  + ".bd{position:relative;height:902px;overflow:hidden;padding-top:6px}\n"
  + ".blk{padding-top:18px}\n"
  + ".lb{font-size:9px;font-weight:700;letter-spacing:1.8px;color:#6b6b6b;text-transform:uppercase}\n"
  + "h1{font-size:31px;font-weight:900;color:#111;line-height:1.15;margin-top:28px;letter-spacing:-.2px}\n"
  + ".sub{font-size:13.5px;line-height:1.55;color:#444;margin-top:10px;max-width:640px}\n"
  + ".figs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px;margin-top:22px}\n"
  + ".figs div{border-top:1px solid #CFCFCF;padding-top:8px;display:flex;flex-direction:column;gap:2px}\n"
  + ".figs b{font-size:21px;font-weight:700;color:#111;line-height:1.1;font-variant-numeric:tabular-nums}\n"
  + ".figs span{font-size:10px;color:#555}\n"
  + ".fn{font-size:8.5px;line-height:1.45;color:#6b6b6b;margin-top:10px}\n"
  + ".pt{padding-top:6px}\n"
  + ".pt h2{font-size:19px;font-weight:900;color:#111;line-height:1.25;margin-top:6px}\n"
  + ".pt p:not(.lb){font-size:11px;line-height:1.5;color:#444;margin-top:6px;max-width:600px}\n"
  + ".sc{display:grid;grid-template-columns:34px minmax(0,1fr);gap:6px}\n"
  + ".sc .n{font-size:11px;font-weight:700;color:#6b6b6b;font-variant-numeric:tabular-nums;padding-top:3px}\n"
  + ".sc h3{font-size:15px;font-weight:700;color:#111;line-height:1.3;margin-bottom:4px}\n"
  + ".sc p{font-size:10.5px;line-height:1.6;color:#444;max-width:620px}\n"
  + ".sc p+p{margin-top:5px}\n"
  + ".st{display:flex;gap:3px;height:10px;margin-top:10px}.st i{display:block;height:100%;border-radius:2px;min-width:2px}\n"
  + ".key{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:7px;font-size:9.5px;color:#555}\n"
  + ".key span{display:inline-flex;align-items:center;gap:5px}.key s{display:inline-block;width:7px;height:7px;border-radius:2px}\n"
  + ".key b{color:#111;font-weight:700;font-variant-numeric:tabular-nums}\n"
  + ".sc .src{font-size:8.5px;color:#6b6b6b;margin-top:6px}\n"
  + "table{width:100%;max-width:620px;border-collapse:collapse;margin-top:8px}\n"
  + "th{font-size:8.5px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#6b6b6b;text-align:left;padding:0 0 5px;border-bottom:1px solid #CFCFCF}\n"
  + "td{font-size:10px;color:#333;padding:4px 12px 4px 0;border-bottom:1px solid #ECECEC;vertical-align:baseline}\n"
  + "td:first-child{color:#111;font-weight:600;white-space:nowrap}\n"
  + ".ar{display:inline-block;width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;margin-right:6px;vertical-align:middle}\n"
  + ".ar.d{border-top:6px solid #555}.ar.u{border-bottom:6px solid #555}.ar.f{width:8px;height:2px;border:0;background:#555}\n"
  + ".shot{margin-top:10px;background:#181A1F;border-radius:6px;padding:10px 14px;overflow:hidden}\n"
  + ".shot img{display:block;max-width:100%;height:auto}\n"
  + ".shot.fade{max-height:190px;-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}\n"
  + ".lbk{margin-top:28px}\n"
  + ".blk .cq{margin:10px 0 0;padding:2px 0 2px 16px;border-left:2px solid #B08A3E;font-family:Newsreader,Georgia,'Times New Roman',serif;font-size:17px;line-height:1.55;color:#111;max-width:640px}\n"
  + ".cq sub{font-size:.62em}\n"
  + ".blk .qn{font-size:8.5px;line-height:1.45;color:#6b6b6b;margin-top:8px;max-width:620px}\n"
  + ".blk .ind{font-size:8.5px;line-height:1.45;color:#6b6b6b;margin-top:18px;max-width:640px}.ind b{color:#111}.ind a{color:#1F5FE0;text-decoration:none;font-weight:600}\n"
  + ".cta{margin-top:28px;display:flex;justify-content:space-between;align-items:flex-end;gap:24px}\n"
  + ".cta h2{font-size:19px;font-weight:900;color:#111;line-height:1.25;margin:0}\n"
  + ".cta p{font-size:11px;line-height:1.5;color:#444;margin-top:6px;max-width:440px}\n"
  + ".cta a{text-decoration:none;font-size:11.5px;font-weight:700;color:#1F5FE0;border-bottom:1.5px solid #1F5FE0;padding-bottom:1px;white-space:nowrap}\n"
  + ".row{display:grid;grid-template-columns:34px minmax(0,1fr);column-gap:6px;padding-bottom:12px;border-bottom:1px solid #ECECEC}\n"
  + ".row .rl{display:contents}.row .rl .n{grid-column:1;grid-row:1 / span 2;padding-top:3px}.row .rl h3,.row .rl p,.row .rv{grid-column:2}\n"
  + ".rl .n{display:block;font-size:11px;font-weight:700;color:#6b6b6b;font-variant-numeric:tabular-nums}\n"
  + ".rl h3{font-size:15px;font-weight:700;color:#111;line-height:1.3;margin-bottom:4px}\n"
  + ".rl p{font-size:10.5px;line-height:1.6;color:#444;max-width:620px}\n"
  + ".rv{padding-top:10px;max-width:600px;--pv-ink:#111;--pv-mid:#555;--pv-dim:#8a8f96;--pv-line:#CFCFCF;--pv-soft:#ECECEC;--pv-bg:#fff;--pv-fs:10px}\n"
  + ".rv .pv-src{margin-top:18px}\n"
  + ".gl{display:grid;grid-template-columns:150px minmax(0,1fr);margin-top:4px;border-top:1px solid #CFCFCF}.gl b,.gl span{padding:8px 0;border-bottom:1px solid #ECECEC;font-size:10.5px;line-height:1.6}.gl b{color:#111}.gl span{color:#444}\n"
  + ".ft{position:absolute;left:72px;right:72px;bottom:20px;display:flex;justify-content:space-between;font-size:9.5px;color:#333;border-top:1px solid #CFCFCF;padding-top:7px}\n";

  var HOST = 'prPdfHost', CLS = 'prpdf-printing', TRIGGER = '#prPrint,[data-pr-pdf]', NAME = 'Attic Standard Primer';
  var TONE = ['#2F3338', '#5C626B', '#8F959D', '#C4C8CE', '#DDE0E4', '#EDEFF1'];
  var ARW = { d: 'Falls', u: 'Rises', f: 'Flat' };

  var ps = document.createElement('style');
  ps.textContent = '#' + HOST + '{display:none}'
    + '@media print{html.' + CLS + ' body>*:not(#' + HOST + '){display:none !important}'
    + 'html.' + CLS + ',html.' + CLS + ' body{background:#fff !important;margin:0 !important;padding:0 !important;height:auto !important;min-height:0 !important;overflow:visible !important}'
    + 'html.' + CLS + ' body::before,html.' + CLS + ' body::after{display:none !important;content:none !important}'
    + 'html.' + CLS + ' #' + HOST + '{display:block !important;position:static !important;width:816px !important;margin:0 !important;padding:0 !important;background:none !important}}';
  document.head.appendChild(ps);
  var host = document.createElement('div'); host.id = HOST; host.setAttribute('aria-hidden', 'true');
  var SR = host.attachShadow({ mode: 'open' });
  function mount(){ if(!host.parentNode) document.body.appendChild(host); }

  function P(){ return window.ASPrimer; }
  function fill(s){ var A = P(), D = A.data; return String(s).replace(/\{(\w+)\}/g, function(m, k){ return D[k] == null ? m : (k === 'gate' ? A.longDate(D.gate) : A.int(D[k])); }); }
  function paras(a){ return a.map(function(t){ return '<p>' + fill(t) + '</p>'; }).join(''); }
  function stack(segs, label){
    var tot = segs.reduce(function(a, x){ return a + x[1]; }, 0);
    return '<div class="st">' + segs.map(function(x, i){ return '<i style="width:calc(' + (100 * x[1] / tot).toFixed(2) + '% - 3px);background:' + TONE[i] + '"></i>'; }).join('') + '</div>'
      + '<div class="key">' + segs.map(function(x, i){ return '<span><s style="background:' + TONE[i] + '"></s>' + x[0] + ' <b>' + (100 * x[1] / tot).toFixed(1) + '%</b></span>'; }).join('') + '</div>'
      + '<p class="src">' + label + '. Source: Attic Standard, as of ' + fill('{gate}') + '.</p>';
  }
  function extra(s){
    var C = P().copy;
    var h = '';
    if(s.fam) h += '<table><tr><th>Family</th><th>What it divides by</th></tr>' + C.fam.map(function(r){ return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>';
    if(s.rt) h += '<table><tr>' + C.rt.h.map(function(x){ return '<th>' + x + '</th>'; }).join('') + '</tr>'
      + C.rt.rows.map(function(r){ return '<tr><td><span class="ar ' + r[0] + '"></span>' + ARW[r[0]] + '</td><td><span class="ar ' + r[1] + '"></span>' + ARW[r[1]] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table>';
    return h;
  }
  /* The screenshot that goes with a Part Two section, taken from the page itself. */
  function shot(id){
    var st = document.getElementById(id), box = st && st.querySelector('.pr-shot'), img = box && (box.querySelector('.pr-di') || box.querySelector('img'));
    if(!img) return '';
    var src = img.currentSrc || img.src, nw = img.naturalWidth || 0;
    var w = nw && nw < 900 ? ' style="width:' + Math.round(nw * 0.62) + 'px"' : ' style="width:100%"';
    return '<div class="shot' + (box.classList.contains('pr-fade') ? ' fade' : '') + '"><img src="' + src + '" alt=""' + w + '></div>';
  }
  function blocks(){
    var C = P().copy, D = P().data, b = [];
    b.push('<h1>How to Read the Inference Market</h1><p class="sub">' + C.sub + '</p>'
      + '<div class="figs">' + C.one.figs.concat([['indexes', 'Indexes']]).map(function(f){ return '<div><b>' + P().int(D[f[0]]) + '</b><span>' + f[1] + '</span></div>'; }).join('') + '</div>'
      + '<p class="fn">' + fill(C.one.figNote) + '</p>');
    [C.one, C.two].forEach(function(part, k){
      if(k) b.push('\f');
      b.push('<div class="pt"><p class="lb">' + part.part + '</p><h2>' + part.title + '</h2><p>' + part.lead + '</p></div>');
      part.secs.forEach(function(s){ if(!k){ b.push('<div class="row"><div class="rl"><span class="n">' + s.n + '</span><h3>' + s.h + '</h3>' + paras(s.p) + '</div><div class="rv">' + P().vis(s.vis, TONE) + '</div></div>'); return; }
        b.push('<div class="sc"><span class="n">' + s.n + '</span><div><h3>' + s.h + '</h3>' + paras(s.p) + extra(s) + (k ? shot(s.id) : '') + '</div></div>'); });
    });
    var c = C.close, a = C.about;
    /* A glossary at the back, for keeping the document as a reference, then the close every Attic Standard document ends on. */
    b.push('\f');
    b.push('<div class="pt"><p class="lb">Reference</p><h2>Glossary</h2><p>Terms used in this primer.</p></div><div class="gl">' + C.glossary.map(function(g){ return '<b>' + g[0] + '</b><span>' + g[1] + '</span>'; }).join('') + '</div>');
    b.push('<div class="lbk"><p class="lb">The Clause in one line</p><p class="cq">' + c.formula + '</p><p class="qn">' + c.formulaNote + '</p></div>'
      + '<p class="ind"><b>' + a.title + '.</b> ' + a.p + ' <a href="' + a.link[1] + '">' + a.link[0] + '</a></p>'
      + '<div class="cta"><div><h2>' + c.title + '</h2><p>' + c.p + '</p></div><a href="https://atticstandard.com/clause">atticstandard.com/clause</a></div>');
    return b;
  }
  function sheet(){ var d = document.createElement('div'); d.className = 'sheet';
    d.innerHTML = '<div class="rh"><b>ATTIC STANDARD</b><span>Primer &middot; Data as of ' + fill('{gate}') + '</span></div><div class="bd"></div>'; return d; }
  function load(srcs){ return Promise.all(srcs.map(function(s){ return new Promise(function(r){ var i = new Image(); i.onload = i.onerror = function(){ r(); }; i.src = s; }); })); }
  /* Lay the blocks out page by page: a block that would cross the foot of a page starts the next one. */
  function build(){
    mount();
    host.style.cssText = 'display:block;position:absolute;left:-20000px;top:0;width:816px';
    SR.innerHTML = '<style>' + CSS + P().visCSS + '</style><div class="pages"></div>';
    var root = SR.querySelector('.pages'), bs = blocks(), cur = sheet(), bd = cur.querySelector('.bd'); root.appendChild(cur);
    var srcs = []; bs.forEach(function(h){ (h.match(/src="([^"]+)"/g) || []).forEach(function(m){ srcs.push(m.slice(5, -1)); }); });
    return load(srcs).then(function(){
      bs.forEach(function(h){
        if(h === '\f'){ if(bd.children.length){ cur = sheet(); bd = cur.querySelector('.bd'); root.appendChild(cur); } return; }
        var el = document.createElement('div'); el.className = 'blk'; el.innerHTML = h; bd.appendChild(el);
        if(el.offsetTop + el.offsetHeight > bd.clientHeight && bd.children.length > 1){ bd.removeChild(el); cur = sheet(); bd = cur.querySelector('.bd'); root.appendChild(cur); bd.appendChild(el); }
      });
      var all = SR.querySelectorAll('.sheet'), n = all.length, yr = String(P().data.gate).slice(0, 4);
      [].forEach.call(all, function(s, i){ var f = document.createElement('div'); f.className = 'ft';
        f.innerHTML = '<span>atticstandard.com/primer</span><span>&copy; ' + yr + ' Attic Standard</span><span>Page ' + (i + 1) + ' of ' + n + '</span>'; s.appendChild(f); });
      host.style.cssText = '';
    });
  }

  var title = null;
  function out(){ document.documentElement.classList.remove(CLS); var z = document.getElementById(HOST + 'Page'); if(z) z.remove(); if(title != null){ document.title = title; title = null; } }
  function prepare(){
    var st = document.createElement('style'); st.id = HOST + 'Page'; st.textContent = '@page{size:letter;margin:0}'; document.head.appendChild(st);
    document.documentElement.classList.add(CLS);
    var g = String(P().data.gate), M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    title = document.title; document.title = NAME + ' ' + M[+g.slice(5, 7) - 1] + ' ' + g.slice(0, 4);
  }
  var busy = false;
  function go(){
    if(busy || !P()) return; busy = true;
    var wait = new Promise(function(r){ setTimeout(r, 3000); });
    Promise.race([P().ready, wait]).then(build).then(function(){ prepare(); setTimeout(function(){ busy = false; window.print(); setTimeout(out, 1000); }, 80); }, function(){ busy = false; });
  }
  window.addEventListener('afterprint', out);
  window.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest(TRIGGER) : null; if(!a) return;
    e.preventDefault(); e.stopImmediatePropagation(); go();
  }, true);
  /* For review: show the pages over the site, without printing. */
  window.ASPrimerPdf = { show: function(){ return build().then(function(){ host.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:20px;position:fixed;inset:0;z-index:99999;overflow:auto;background:#888;padding:20px'; SR.querySelector('.pages').style.cssText = 'display:flex;flex-direction:column;gap:20px'; }); },
    hide: function(){ host.style.cssText = ''; }, build: build };
})();
