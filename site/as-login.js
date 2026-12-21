/* LOGIN: sign-in (unchanged logic: show password, caps lock, one failure message, reset by email)
   and the market this week on the right, read from the published levels. */
(function(){
'use strict';
var URL_SB='https://jonncmzxvxzwyaznokba.supabase.co';
var KEY='sb_publishable_SHTwtIYuHKMP3W5fhrwx2A_Byi9IVtF';
var sb=window.supabase.createClient(URL_SB,KEY);
function $(id){return document.getElementById(id)}

var form=$('lgnForm'),email=$('lgn-email'),pass=$('lgn-password');
var eg=$('lgnEmailGroup'),pg=$('lgnPassGroup');
var btn=$('lgn-btn'),alertBox=$('lgn-alert'),okBox=$('lgn-ok');
var forgot=$('lgn-forgot'),reveal=$('lgn-reveal'),caps=$('lgn-caps');

sb.auth.getSession().then(function(r){if(r&&r.data&&r.data.session)window.location.href='/terminal'}).catch(function(){});

function clearAll(){eg.classList.remove('err');pg.classList.remove('err');email.removeAttribute('aria-invalid');pass.removeAttribute('aria-invalid');alertBox.classList.remove('on');okBox.classList.remove('on')}
function fail(g,el){g.classList.add('err');el.setAttribute('aria-invalid','true')}
[email,pass].forEach(function(el){el.addEventListener('input',function(){el.closest('.lgn-group').classList.remove('err');el.removeAttribute('aria-invalid')})});
function say(html){alertBox.innerHTML=html;alertBox.classList.add('on')}

reveal.addEventListener('click',function(){var on=pass.type==='password';pass.type=on?'text':'password';reveal.textContent=on?'Hide':'Show';reveal.setAttribute('aria-pressed',on?'true':'false');pass.focus()});
function capsCheck(ev){if(!ev.getModifierState)return;caps.classList.toggle('on',ev.getModifierState('CapsLock'))}
pass.addEventListener('keyup',capsCheck);pass.addEventListener('keydown',capsCheck);pass.addEventListener('blur',function(){caps.classList.remove('on')});

var RX=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function login(){
  clearAll();
  var e=email.value.trim(),p=pass.value,bad=null;
  if(!e||!RX.test(e)){fail(eg,email);bad=email}
  if(!p){fail(pg,pass);if(!bad)bad=pass}
  if(bad){bad.focus();return}
  btn.textContent='Logging in...';btn.disabled=true;
  sb.auth.signInWithPassword({email:e,password:p}).then(function(res){
    if(res.error){btn.textContent='Log in';btn.disabled=false;
      /* One message for every failure: naming the cause would confirm which addresses hold accounts. */
      say('That email and password did not match an active Terminal account. If you have not confirmed your account yet, use the link in the email we sent. Otherwise check both and try again, or <a href="/contact">contact us</a> about access.');return}
    btn.textContent='Redirecting...';window.location.href='/terminal';
  }).catch(function(){btn.textContent='Log in';btn.disabled=false;say('Something went wrong on our side. Try again in a moment.')});
}
form.addEventListener('submit',function(ev){ev.preventDefault();login()});

forgot.addEventListener('click',function(){
  clearAll();var e=email.value.trim();
  if(!e||!RX.test(e)){fail(eg,email);email.focus();say('Enter your email address first, then use the reset link.');return}
  forgot.textContent='Sending...';
  sb.auth.resetPasswordForEmail(e,{redirectTo:window.location.origin+'/login'}).then(function(){
    forgot.textContent='Forgot your password?';okBox.textContent='If an account exists for '+e+', a reset link is on its way. Check your inbox.';okBox.classList.add('on');
  }).catch(function(){forgot.textContent='Forgot your password?';say('The reset could not be sent right now. Try again in a moment.')});
});

/* The coverage map behind the panel: the site's one map (site/as-map.js), as a backdrop, from the published
   coverage (get_coverage_page). December 19, 2026: drawn by the shared map, so it reads as on the homepage. */
var MONTH=['January','February','March','April','May','June','July','August','September','October','November','December'];
function dt(s){var p=String(s).slice(0,10).split('-');return MONTH[+p[1]-1]+' '+(+p[2])+', '+p[0]}
function n(v){return Number(v).toLocaleString('en-US')}
function get(path){return fetch(URL_SB+'/rest/v1'+path,{headers:{apikey:KEY}}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function coverage(ad){
  fetch(URL_SB+'/rest/v1/rpc/get_coverage_page',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:'{}'}).then(function(r){return r.ok?r.json():null}).then(function(c){
    if(!c)return;var vend={};(c.countries||[]).forEach(function(x){if(+x.vendors>0)vend[x.country]=+x.vendors});
    if(window.ASMap)window.ASMap.render($('lgnMap'),c,{mode:'backdrop'});var s=c.summary||{},el=$('lgnCov');
    if(el)el.innerHTML='Published <b>'+dt(ad||c.gate)+'</b> &middot; <b>'+n(s.Vendors)+'</b> vendors &middot; <b>'+Object.keys(vend).length+'</b> countries';
  }).catch(function(){});
}
var ad=window.AS&&window.AS.activeDate;
(ad&&ad.then?ad:get('/site_config?id=eq.1&select=active_date').then(function(r){return r[0].active_date})).then(function(v){coverage(String(v).slice(0,10))}).catch(function(){coverage(null)});
})();
