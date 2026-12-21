/* ═══ HOMEPAGE ON PHONES: ONE TAB AT A TIME (December 3, 2026) ═══
   Below 768px the five drivers and the Terminal section read the same way: one picture (the market
   field, or the Terminal screen), then a row of tabs that shows one tab at a time, full width and
   centred, with an arrow at each side and no fade over the figures. The tabs step every six seconds
   with a white line filling along the top of the current tab; an arrow, a swipe or a tap picks a tab
   and stops the steps there. Nothing moves for readers who ask for reduced motion or while the
   section is off screen. Wider screens keep their own layouts. */
(function(){
'use strict';
var MQ = window.matchMedia ? window.matchMedia('(max-width:767px)') : { matches:false };
var STILL = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
var CHEV = { prev:'M7 1 L2 6.5 L7 12', next:'M2 1 L7 6.5 L2 12' };

function arrow(dir){
  var b = document.createElement('button'); b.type = 'button'; b.className = 'as-rail-b as-mr-b';
  b.setAttribute('aria-label', dir === 'prev' ? 'Previous' : 'Next');
  b.innerHTML = '<svg width="9" height="13" viewBox="0 0 9 13" aria-hidden="true"><path d="' + CHEV[dir] + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return b;
}

/* A row of full-width tabs: after a swipe settles, or an arrow moves it, the tab in view is picked. */
function settle(row, tabs, current, pick){
  var t = null;
  row.addEventListener('scroll', function(){
    clearTimeout(t);
    t = setTimeout(function(){
      if(!MQ.matches || !row.clientWidth) return;
      var i = Math.max(0, Math.min(tabs().length - 1, Math.round(row.scrollLeft / row.clientWidth)));
      if(i !== current()) pick(i, true);
    }, 160);
  }, { passive:true });
}
function goTo(row, i, smooth){ if(row.clientWidth) row.scrollTo({ left:i * row.clientWidth, behavior:smooth ? 'smooth' : 'auto' }); }

/* ── The five drivers ── the drivers script draws, rotates and scrolls its own tabs; here the row
   becomes one tab wide, the fade goes, and the arrows and swipes pick the tab they bring into view. */
function drivers(){
  var sec = document.getElementById('hpDrivers'), row = document.getElementById('hpDsTabs');
  if(!sec || !row || !row.querySelector('.as-ds-t')) return false;
  if(row._mr) return true; row._mr = true;
  function tabs(){ return [].slice.call(row.querySelectorAll('.as-ds-t')); }
  function current(){ var t = tabs(); for(var i = 0; i < t.length; i++) if(t[i].getAttribute('aria-selected') === 'true') return i; return 0; }
  function pick(i){ var t = tabs()[i]; if(t) t.click(); }
  settle(row, tabs, current, pick);
  /* The shared arrows step one tab; on phones the tab they reach is picked as well. */
  var rail = row.closest('.as-rail');
  if(rail) [].slice.call(rail.querySelectorAll(':scope > .as-rail-b')).forEach(function(b, n){
    b.addEventListener('click', function(e){ if(!MQ.matches) return; e.stopImmediatePropagation(); var c = current(), k = n ? Math.min(tabs().length - 1, c + 1) : Math.max(0, c - 1); pick(k); goTo(row, k, true); }, true);
  });
  function mode(){ sec.classList.toggle('as-m', MQ.matches); if(MQ.matches) goTo(row, current(), false); }
  mode(); if(MQ.addEventListener) MQ.addEventListener('change', mode);
  return true;
}

/* ── The Terminal section ── on phones the screen sits under the title and the four views become the
   same row of tabs. Picking a view goes through the section's own tab, so its screen and label change
   as on wider screens. */
function terminal(){
  var sec = document.getElementById('hpTerm'), pts = sec && sec.querySelector('.as-tm-pts');
  if(!pts || !pts.querySelector('.as-tm-t')) return false;
  if(pts._mr) return true; pts._mr = true;
  var wrap = document.createElement('div'); wrap.className = 'as-tm-mr';
  pts.parentNode.insertBefore(wrap, pts);
  var prev = arrow('prev'), next = arrow('next');
  wrap.appendChild(prev); wrap.appendChild(pts); wrap.appendChild(next);
  function tabs(){ return [].slice.call(pts.querySelectorAll('.as-tm-t')); }
  tabs().forEach(function(b){ var m = document.createElement('span'); m.className = 'as-tm-mb'; m.innerHTML = '<i></i>'; b.insertBefore(m, b.firstChild); });
  function current(){ var t = tabs(); for(var i = 0; i < t.length; i++) if(t[i].getAttribute('aria-selected') === 'true') return i; return 0; }
  /* The screen's window bar names the view on show, at every width: the section script wrote the name
     into the first phone screen's bar instead of the shared screen's, which stayed blank. */
  /* December 4, 2026: the four views in the Terminal's own order, named as its tabs are. */
  var LAB = ['Terminal \u00b7 Indexes', 'Terminal \u00b7 Models', 'Terminal \u00b7 Vendors', 'Terminal \u00b7 Contracts'];
  var pmE = [].slice.call(sec.querySelectorAll('.as-tm-pm .as-tm-top em')), rE = sec.querySelector('.as-tm-r .as-tm-top em');
  function label(){ var c = current(); pmE.forEach(function(e, n){ if(LAB[n] && e.textContent !== LAB[n]) e.textContent = LAB[n]; }); if(rE && LAB[c] && rE.textContent !== LAB[c]) rE.textContent = LAB[c]; }
  label();
  if(window.MutationObserver) new MutationObserver(label).observe(pts, { attributes:true, subtree:true, attributeFilter:['aria-selected'] });
  var STEP = 6000, auto = !STILL, el0 = 0, last = null, seen = !window.IntersectionObserver, busy = false;
  function fills(){ tabs().forEach(function(b, n){ var f = b.querySelector('.as-tm-mb i'); if(f) f.style.width = n === current() ? (auto ? Math.min(100, el0 / STEP * 100).toFixed(2) : '100') + '%' : '0'; }); }
  function arrows(){ var c = current(), n = tabs().length; prev.classList.toggle('off', c === 0); next.classList.toggle('off', c === n - 1); }
  function show(i, byReader){
    var t = tabs()[i]; if(!t) return;
    if(byReader) auto = false;
    busy = true; t.click(); busy = false;
    goTo(pts, i, true); el0 = 0; fills(); arrows();
  }
  /* A tap on a view is the reader's pick: the steps stop. */
  pts.addEventListener('click', function(e){ if(busy || !MQ.matches) return; var b = e.target.closest('.as-tm-t'); if(!b) return; auto = false; setTimeout(function(){ goTo(pts, current(), true); fills(); arrows(); }, 0); });
  prev.addEventListener('click', function(){ show(Math.max(0, current() - 1), true); });
  next.addEventListener('click', function(){ show(Math.min(tabs().length - 1, current() + 1), true); });
  settle(pts, tabs, current, function(i){ show(i, true); });
  if(window.IntersectionObserver) new IntersectionObserver(function(es){ seen = es[0].isIntersecting; }, { threshold:0.35 }).observe(sec);
  function loop(ts){
    if(MQ.matches && auto){
      if(last != null && seen && !document.hidden) el0 += ts - last;
      if(el0 >= STEP){ el0 = 0; show((current() + 1) % tabs().length, false); }
      fills();
    }
    last = ts; requestAnimationFrame(loop);
  }
  function mode(){ sec.classList.toggle('as-m', MQ.matches); if(MQ.matches){ goTo(pts, current(), false); fills(); arrows(); } }
  mode(); if(MQ.addEventListener) MQ.addEventListener('change', mode);
  requestAnimationFrame(loop);
  return true;
}

/* Both sections are drawn by their own scripts, after the data arrives; wait for each. */
var n = 0;
(function wait(){ var a = drivers(), b = terminal(); if((!a || !b) && ++n < 120) setTimeout(wait, 250); })();
})();
