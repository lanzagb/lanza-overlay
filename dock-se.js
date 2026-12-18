/*! (c) 2026 LANZA (twitch.tv/lanza). All rights reserved. Not licensed for copying, reuse, modification or redistribution in any form. */(function(){if(window.__lccLoaded)return;window.__lccLoaded=!0;const v=document.createElement("link");v.rel="stylesheet",v.href="https://fonts.googleapis.com/css2?family=Teko:wght@400;500&display=swap",document.head.appendChild(v);const z=document.createElement("style");z.textContent=`
:root{
  --bg:#0a090d; --bar-top:#19171f; --bar-bot:#0c0b0f; --line:rgba(129,60,255,.55); --hair:rgba(255,255,255,.07);
  --edge:#6d26dd; --label:#9255f3; --text:#ecebf1; --muted:#8e8b98; --off:#3a3742; --ok:#2fd3c6; --warn:#ffb347;
  --font:"Teko","Arial Narrow","Roboto Condensed",Impact,sans-serif;
  color-scheme:dark;
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--text);font-family:var(--font);-webkit-user-select:none;user-select:none;height:100%;overflow:hidden}
#lcc{position:fixed;inset:0;overflow:hidden;background:var(--bg)}#lccw{position:absolute;left:0;top:0;padding:10px;transform-origin:0 0;column-width:300px;column-gap:10px;column-fill:auto}#lccw>*{break-inside:avoid;margin-bottom:10px}#lccw>.top{column-span:all}
#lcc::-webkit-scrollbar{width:8px}#lcc::-webkit-scrollbar-thumb{background:#2a2732;border-radius:4px}
.top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px 5px;border:1px solid var(--line);border-radius:6px;
  background:linear-gradient(var(--bar-top),var(--bar-bot));box-shadow:0 0 14px rgba(109,38,221,.18)}
.top h1{margin:0;font-weight:500;font-size:26px;line-height:24px;letter-spacing:.5px;text-transform:uppercase}
.top h1 span{color:var(--label)}
.st{display:flex;align-items:center;gap:7px;font-size:16px;line-height:16px;letter-spacing:.6px;color:var(--muted);text-transform:uppercase;white-space:nowrap}
.st i{width:8px;height:8px;border-radius:50%;background:var(--off);flex:none}
.st.live i{background:var(--ok);box-shadow:0 0 6px var(--ok)}
.st.wait i{background:var(--warn);animation:blink 1.2s ease-in-out infinite}
@keyframes blink{50%{opacity:.25}}
.grp{border:1px solid var(--hair);border-radius:6px;background:rgba(16,16,16,.8);padding:4px 12px 2px}
.grp h2{margin:4px 0 2px;font-weight:400;font-size:16px;letter-spacing:1.2px;color:var(--label);text-transform:uppercase}
button.sw{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:7px 0 5px;border-top:1px solid var(--hair);cursor:pointer}
.grp h2+button.sw{border-top:0}
button.sw:focus-visible{outline:2px solid var(--label);outline-offset:2px}
.sw .nm{font-size:24px;line-height:22px;text-transform:uppercase;transition:color .2s}
.sw .nm small{display:block;font-size:15px;line-height:15px;color:var(--muted);letter-spacing:.4px;margin-top:1px}
.tg{position:relative;flex:none;width:46px;height:24px;border-radius:12px;background:#1d1b23;border:1px solid var(--off);transition:background .2s,border-color .2s}
.tg::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#5c5866;transition:transform .2s cubic-bezier(.3,.7,.3,1),background .2s}
.sw[aria-checked="true"] .tg{background:rgba(109,38,221,.35);border-color:var(--edge);box-shadow:0 0 8px rgba(109,38,221,.45)}
.sw[aria-checked="true"] .tg::after{transform:translateX(22px);background:#fff}
.sw[aria-checked="false"] .nm{color:var(--muted)}
.sw.busy .tg{animation:blink .8s ease-in-out infinite}
.sw[disabled]{cursor:default;opacity:.45}
.rm{display:flex;align-items:center;gap:10px;border-top:1px solid var(--hair)}
.grp h2+.rm{border-top:0}
.rm button.sw{border-top:0;flex:1 1 0;width:auto;min-width:0}
.sw .nm{min-width:0}
button.play{all:unset;box-sizing:border-box;flex:none;font-family:var(--font);font-size:17px;line-height:16px;letter-spacing:.6px;text-transform:uppercase;color:var(--text);
  border:1px solid var(--edge);border-radius:4px;padding:6px 9px 3px;cursor:pointer;background:rgba(109,38,221,.18)}
button.play:hover{background:rgba(109,38,221,.35)}
button.play:focus-visible{outline:2px solid var(--label);outline-offset:2px}
button.play[disabled]{opacity:.4;cursor:default}
.tx{display:flex;gap:6px;align-items:center;padding:6px 0 8px}
.tx input{flex:1 1 auto;min-width:0;box-sizing:border-box;font-family:var(--font);font-size:22px;line-height:22px;letter-spacing:.5px;text-transform:uppercase;color:var(--text);
  background:#141218;border:1px solid var(--off);border-radius:4px;padding:5px 8px 2px;-webkit-user-select:text;user-select:text;outline:none}
.tx input:focus{border-color:var(--edge);box-shadow:0 0 8px rgba(109,38,221,.35)}
.tx input[type=number]{text-align:center;-moz-appearance:textfield}
.tx input::-webkit-outer-spin-button,.tx input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.tx input::placeholder{color:var(--muted)}
.tx input[disabled]{opacity:.45}
.cur{font-size:15px;line-height:15px;color:var(--muted);letter-spacing:.4px;padding:0 0 6px}
.msg{font-size:16px;line-height:17px;color:var(--muted);letter-spacing:.3px;padding:0 2px;min-height:17px}
.msg.bad{color:var(--warn)}
`,document.head.appendChild(z);let h=document.getElementById("lcc");h||(h=document.createElement("div"),h.id="lcc",document.body.appendChild(h)),h.innerHTML=`<div id="lccw"><div class="top"><h1>Claude <span>Control</span></h1><div class="st" id="st"><i></i><span>Connecting</span></div></div>

<div class="grp">
  <h2>Spin the wheel</h2>
  <button class="sw" data-k="spin" role="switch" aria-checked="true"><span class="nm">Spins<small>!spin</small></span><span class="tg"></span></button>
  <button class="sw" data-k="buy" role="switch" aria-checked="true"><span class="nm">Buying<small>!buy</small></span><span class="tg"></span></button>
  <button class="sw" data-k="slots" role="switch" aria-checked="true"><span class="nm">Slot machine<small>!slots</small></span><span class="tg"></span></button>
  <button class="sw" data-k="tokens" role="switch" aria-checked="true"><span class="nm">Earn tokens<small>subs, gifts, draws, games</small></span><span class="tg"></span></button>
</div>
<div class="grp">
  <h2>Overlay</h2>
  <button class="sw" data-k="chat" role="switch" aria-checked="true"><span class="nm">Twitch chat box<small>!chaton / !chatoff</small></span><span class="tg"></span></button>
  <button class="sw" data-k="camborder" role="switch" aria-checked="true"><span class="nm">Camera border corners</span><span class="tg"></span></button>
  <button class="sw" data-k="chatcorners" role="switch" aria-checked="true"><span class="nm">Chat box corners</span><span class="tg"></span></button>
  <button class="sw" data-k="state2" role="switch" aria-checked="true"><span class="nm">State 2 (sub train)<small>off = subs never switch the bar to State 2</small></span><span class="tg"></span></button>
</div>
<div class="grp">
  <h2>Today's subs \xB7 session count</h2>
  <div class="tx"><button class="play" type="button" id="subsMinus" title="Take one off">\u22121</button><input id="subsIn" type="number" min="0" max="100000" step="1" inputmode="numeric" aria-label="Today's subs" placeholder="e.g. 23"><button class="play" type="button" id="subsSet">Set</button><button class="play" type="button" id="subsPlus" title="Add one">+1</button></div>
  <div class="cur" id="subsCur">On screen: \u2013</div>
</div>
<div class="grp">
  <h2>Bar \xB7 top line (state 1)</h2>
  <div class="tx"><input id="topIn" type="text" maxlength="40" spellcheck="false" autocomplete="off" aria-label="Top line text" placeholder="e.g. DAY #56 OF !50"><button class="play" type="button" id="topSet">Set</button><button class="play" type="button" id="topReset" title="Go back to the text in the StreamElements Fields">Reset</button></div>
  <div class="cur" id="topCur">On screen: \u2013</div>
</div>
<div class="grp">
  <h2>Reminders</h2>
  <div class="rm"><button class="sw" data-k="prime" role="switch" aria-checked="true"><span class="nm">Prime reminder<small>every few minutes</small></span><span class="tg"></span></button><button class="play" type="button" data-play="prime" title="Show the Prime reminder now">Play</button></div>
  <div class="rm"><button class="sw" data-k="discord" role="switch" aria-checked="true"><span class="nm">Discord reminder<small>every few minutes</small></span><span class="tg"></span></button><button class="play" type="button" data-play="discord" title="Show the Discord reminder now">Play</button></div>
</div>
<div class="grp">
  <h2>Prize groups \xB7 wheel &amp; store</h2>
  <button class="sw" data-k="irl" role="switch" aria-checked="true"><span class="nm">IRL</span><span class="tg"></span></button>
  <button class="sw" data-k="ingame" role="switch" aria-checked="true"><span class="nm">In-Game</span><span class="tg"></span></button>
  <button class="sw" data-k="reticle" role="switch" aria-checked="true"><span class="nm">Reticles</span><span class="tg"></span></button>
  <button class="sw" data-k="theme" role="switch" aria-checked="true"><span class="nm">Themes</span><span class="tg"></span></button>
  <button class="sw" data-k="surge" role="switch" aria-checked="true"><span class="nm">Token Surge<small>the wheel prize</small></span><span class="tg"></span></button>
  <button class="sw" data-k="cleanse" role="switch" aria-checked="true"><span class="nm">Cleanse<small>the wheel prize</small></span><span class="tg"></span></button>
</div>
<div class="msg" id="msg"></div></div>`;const d={cmdKey:"lanzaCtlCmd",stateKey:"lanzaCtlState",answerWaitMs:12e3,staleMs:900*1e3},N="se",a=t=>document.getElementById(t),I=[...document.querySelectorAll(".sw")],D=a("st"),P=a("msg");let k=0,b=!1,i=null,A=0;const l={};function f(t,e){D.className="st "+t,D.lastChild.textContent=e}function o(t,e){P.textContent=t||"",P.classList.toggle("bad",!!e)}function y(){I.forEach(t=>{const e=t.dataset.k,n=i?i[e]!==!1:!0;l[e]||t.setAttribute("aria-checked",String(n)),t.disabled=!i})}const m=a("topIn"),S=a("topSet"),O=a("topReset"),j=a("topCur");let g=null,T=null;function M(t){const e=t?t.top||t.topDef||"":null;j.textContent="On screen: "+(e==null?"\u2013":e||"(empty)")+(t&&!t.top?" \xB7 from the Fields":""),[m,S,O].forEach(n=>{n.disabled=!i}),t&&g!==null&&(t.top||"")===g&&(clearTimeout(T),g=null,o("Top line updated."))}function W(t){i&&(g=t,clearTimeout(T),T=setTimeout(()=>{g=null,o("The widget didn't confirm that \u2013 is OBS showing the overlay?",!0)},d.answerWaitMs),p({t:"text",k:"top",v:t,at:Date.now()}).catch(()=>o("Couldn't send that \u2013 refresh this dock.",!0)))}S.addEventListener("click",()=>{const t=m.value.trim().toUpperCase().slice(0,40);t&&W(t)}),m.addEventListener("keydown",t=>{t.key==="Enter"&&S.click()}),O.addEventListener("click",()=>{m.value="",W("")});const w=a("subsIn"),K=a("subsCur"),F=["subsMinus","subsSet","subsPlus"].map(a);let u=null,c=null,E=null;function B(t){t&&typeof t.subs=="number"&&(u=t.subs),K.textContent="On screen: "+(u??"\u2013"),[w].concat(F).forEach(e=>{e.disabled=!i||u==null}),t&&c!==null&&t.subs===c&&(clearTimeout(E),c=null,o("Today's subs set to "+t.subs+"."))}function C(t){!i||!isFinite(t)||(t=Math.max(0,Math.min(1e5,Math.round(t))),c=t,clearTimeout(E),E=setTimeout(()=>{c=null,o("The widget didn't confirm that \u2013 is OBS showing the overlay?",!0)},d.answerWaitMs),p({t:"num",k:"subs",v:t,at:Date.now()}).catch(()=>o("Couldn't send that \u2013 refresh this dock.",!0)))}a("subsSet").addEventListener("click",()=>{w.value!==""&&C(Number(w.value))}),w.addEventListener("keydown",t=>{t.key==="Enter"&&a("subsSet").click()}),a("subsMinus").addEventListener("click",()=>{u!=null&&C((c??u)-1)}),a("subsPlus").addEventListener("click",()=>{u!=null&&C((c??u)+1)});const L=()=>window.SE_API&&SE_API.store?SE_API.store:null;function p(t){const e=L();return e?Promise.resolve(e.set(d.cmdKey,Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8)},t))):Promise.reject(new Error("no SE_API"))}function H(t,e){!t.s||typeof t.s!="object"||t.editor&&Date.now()-k<3e4&&!A||(A=t.editor?Date.now():0,i=t.s,k=e?Date.now():t.at||0,Object.keys(l).forEach(n=>{i[n]===l[n].v&&(clearTimeout(l[n].t),delete l[n],document.querySelector('.sw[data-k="'+n+'"]').classList.remove("busy"))}),y(),e?(b=!0,f("live",t.editor?"Live (editor)":"Live"),o("")):b||(f("wait","Last known"),o("Showing the last saved switches \u2013 waiting for the widget to answer.")),M(t),B(t))}I.forEach(t=>t.addEventListener("click",()=>{if(!i||t.disabled)return;const e=t.dataset.k,n=t.getAttribute("aria-checked")!=="true";t.setAttribute("aria-checked",String(n)),t.classList.add("busy"),clearTimeout(l[e]&&l[e].t),l[e]={v:n,t:setTimeout(()=>{delete l[e],t.classList.remove("busy"),y(),o("The widget didn't confirm that \u2013 is OBS showing the overlay?",!0)},d.answerWaitMs)},p({t:"set",k:e,v:n,at:Date.now()}).catch(()=>{o("Couldn't send that \u2013 refresh this dock.",!0)})})),document.querySelectorAll("button.play").forEach(t=>t.addEventListener("click",()=>{N&&(p({t:"play",k:t.dataset.play,at:Date.now()}).then(()=>o("Showing the "+(t.dataset.play==="prime"?"Prime":"Discord")+" reminder\u2026")).catch(()=>o("Couldn't send that \u2013 refresh this dock.",!0)),t.disabled=!0,setTimeout(()=>{t.disabled=!1},5e3))}));function q(){const t=s=>{!s||s.t!=="state"||H(s,Date.now()-(Number(s.at)||0)<2e4)};window.addEventListener("onEventReceived",s=>{const r=s.detail||{};if(r.listener!=="kvstore:update")return;(r.event&&r.event.data&&r.event.data.key)==="customWidget."+d.stateKey&&t(r.event.data.value)});const e=()=>{const s=L();if(!s)return setTimeout(e,500);Promise.resolve(s.get(d.stateKey)).then(t).catch(()=>{}),p({t:"hello",at:Date.now()}).catch(()=>{})};e();let n=0;setInterval(()=>{const s=L();s&&Promise.resolve(s.get(d.stateKey)).then(r=>{r&&r.at&&r.at!==n&&(n=r.at,t(r))}).catch(()=>{})},3e3),f("wait","Connecting"),y(),M(null),B(null),setInterval(()=>{b&&Date.now()-k>d.staleMs&&(b=!1,f("wait","Waiting"),p({t:"hello",at:Date.now()}).catch(()=>{}))},3e4),setInterval(()=>{b||p({t:"hello",at:Date.now()}).catch(()=>{})},1e4),setTimeout(()=>{b||(f("wait","Waiting"),o(i?"Showing the last saved switches \u2013 the overlay hasn't answered yet (is it open in OBS?).":"No answer yet \u2013 is the overlay open in OBS?",!i))},8e3)}function x(){const t=document.getElementById("lccw");if(!t)return;const e=window.innerWidth,n=window.innerHeight;if(!e||!n)return;let s=1;for(;s>.3&&(t.style.transform="scale("+s+")",t.style.width=e/s+"px",t.style.height=n/s+"px",!(t.scrollWidth<=t.clientWidth+1&&t.scrollHeight<=t.clientHeight+1));s-=.025);}let R=0;const _=()=>{clearTimeout(R),R=setTimeout(x,60)};window.addEventListener("resize",_),document.fonts&&document.fonts.ready&&document.fonts.ready.then(_),x(),setTimeout(x,500),setTimeout(x,2e3),q()})();
