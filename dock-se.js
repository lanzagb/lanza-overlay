/*! (c) 2026 LANZA (twitch.tv/lanza). All rights reserved. Not licensed for copying, reuse, modification or redistribution in any form. */(function(){if(window.__lccLoaded)return;window.__lccLoaded=!0;const I=document.createElement("link");I.rel="stylesheet",I.href="https://fonts.googleapis.com/css2?family=Teko:wght@400;500&display=swap",document.head.appendChild(I);const K=document.createElement("style");K.textContent=`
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
`,document.head.appendChild(K);let w=document.getElementById("lcc");w||(w=document.createElement("div"),w.id="lcc",document.body.appendChild(w)),w.innerHTML=`<div id="lccw"><div class="top"><h1>Claude <span>Control</span></h1><div class="st" id="st"><i></i><span>Connecting</span></div></div>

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
  <button class="sw" data-k="state2" role="switch" aria-checked="true"><span class="nm">State 2 (sub train)<small>Off = subs never switch the bar to State 2</small></span><span class="tg"></span></button>
  <button class="sw" data-k="xmas" role="switch" aria-checked="false"><span class="nm">Christmas theme<small>lights, snow + festive colours</small></span><span class="tg"></span></button>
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
  <button class="sw" data-k="camera" role="switch" aria-checked="true"><span class="nm">Camera Overlays</span><span class="tg"></span></button>
  <button class="sw" data-k="theme" role="switch" aria-checked="true"><span class="nm">Themes</span><span class="tg"></span></button>
  <button class="sw" data-k="surge" role="switch" aria-checked="true"><span class="nm">Token Surge<small>the wheel prize</small></span><span class="tg"></span></button>
  <button class="sw" data-k="cleanse" role="switch" aria-checked="true"><span class="nm">Cleanse<small>the wheel prize</small></span><span class="tg"></span></button>
</div>
<div class="msg" id="msg"></div><div class="cur" id="dbg"></div></div>`;const u={cmdKey:"lanzaCtlCmd",stateKey:"lanzaCtlState",answerWaitMs:12e3,staleMs:900*1e3},tt="se",o=t=>document.getElementById(t),F=[...document.querySelectorAll(".sw")],H=o("st"),G=o("msg");let O=0,b=!1,i=null,J=0;const c={};function x(t,e){H.className="st "+t,H.lastChild.textContent=e}function r(t,e){G.textContent=t||"",G.classList.toggle("bad",!!e)}function D(){F.forEach(t=>{const e=t.dataset.k,s=i?i[e]!==!1:!0;c[e]||t.setAttribute("aria-checked",String(s)),t.disabled=!i})}const S=o("topIn"),M=o("topSet"),q=o("topReset"),et=o("topCur");let v=null,P=null;function V(t){const e=t?t.top||t.topDef||"":null;et.textContent="On screen: "+(e==null?"\u2013":e||"(empty)")+(t&&!t.top?" \xB7 from the Fields":""),[S,M,q].forEach(s=>{s.disabled=!i}),t&&v!==null&&(t.top||"")===v&&(clearTimeout(P),v=null,r("Top line updated."))}function U(t){i&&(v=t,clearTimeout(P),P=setTimeout(()=>{v=null,r("The widget didn't confirm that \u2013 is OBS showing the overlay?",!0)},u.answerWaitMs),f({t:"text",k:"top",v:t,at:Date.now()}).catch(()=>r("Couldn't send that \u2013 refresh this dock.",!0)))}M.addEventListener("click",()=>{const t=S.value.trim().toUpperCase().slice(0,40);t&&U(t)}),S.addEventListener("keydown",t=>{t.key==="Enter"&&M.click()}),q.addEventListener("click",()=>{S.value="",U("")});const C=o("subsIn"),nt=o("subsCur"),st=["subsMinus","subsSet","subsPlus"].map(o);let p=null,d=null,A=null;function X(t){t&&typeof t.subs=="number"&&(p=t.subs),nt.textContent="On screen: "+(p??"\u2013"),[C].concat(st).forEach(e=>{e.disabled=!i||p==null}),t&&d!==null&&t.subs===d&&(clearTimeout(A),d=null,r("Today's subs set to "+t.subs+"."))}function B(t){!i||!isFinite(t)||(t=Math.max(0,Math.min(1e5,Math.round(t))),d=t,clearTimeout(A),A=setTimeout(()=>{d=null,r("The widget didn't confirm that \u2013 is OBS showing the overlay?",!0)},u.answerWaitMs),f({t:"num",k:"subs",v:t,at:Date.now()}).catch(()=>r("Couldn't send that \u2013 refresh this dock.",!0)))}o("subsSet").addEventListener("click",()=>{C.value!==""&&B(Number(C.value))}),C.addEventListener("keydown",t=>{t.key==="Enter"&&o("subsSet").click()}),o("subsMinus").addEventListener("click",()=>{p!=null&&B((d??p)-1)}),o("subsPlus").addEventListener("click",()=>{p!=null&&B((d??p)+1)});const W=()=>{let t=null;try{typeof SE_API<"u"&&SE_API&&(t=SE_API)}catch{}if(!t)try{t=window.SE_API||null}catch{}return t&&t.store?t.store:null};let k=null;try{k=new BroadcastChannel("lanza-ctl")}catch{}let h=0,N=[],E="",g="not tried yet",Y="";function y(t){t&&t.via&&(Y=t.via);const e=document.getElementById("dbg");if(!e)return;const s=E&&i&&$===E;e.textContent="Direct link: "+(_?"working":"not seen")+" \xB7 StreamElements: "+g+(E?" \xB7 Last click: "+(s?"reached the overlay ("+(Y||"?")+")":"not confirmed yet"):"")+(R?" \xB7 Overlay says StreamElements: "+R:"")}let $="",R="",_=0;function f(t){const e=Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8)},t);e.t!=="hello"&&(E=e.id);try{k&&k.postMessage({cmd:e})}catch{}try{localStorage.setItem("lanzaCtl.cmd",JSON.stringify(e))}catch{}N=N.filter(a=>Date.now()-a.at<4*6e4&&a.t!=="hello").concat([e]).slice(-8);const s=W();return!s||h&&e.t==="hello"?(y(),Promise.resolve()):Promise.resolve(s.set(u.cmdKey,{id:e.id,at:e.at,list:N})).then(()=>{h=0,g="ok",y()},a=>{h=Math.min(Math.max(h*2,15e3),12e4),g="refused ("+String(a&&(a.message||a.status)||a||"?").slice(0,40)+")",y()})}function at(t,e){!t.s||typeof t.s!="object"||t.editor&&Date.now()-O<3e4&&!J||(J=t.editor?Date.now():0,i=t.s,O=e?Date.now():t.at||0,t.got&&($=t.got),R=t.seErr||"",y(t),Object.keys(c).forEach(s=>{i[s]===c[s].v&&(clearTimeout(c[s].t),delete c[s],document.querySelector('.sw[data-k="'+s+'"]').classList.remove("busy"))}),D(),e?(b=!0,x("live",t.editor?"Live (editor)":"Live"),r("")):b||(x("wait","Last known"),r("Showing the last saved switches \u2013 waiting for the widget to answer.")),V(t),X(t))}F.forEach(t=>t.addEventListener("click",()=>{if(!i||t.disabled)return;const e=t.dataset.k,s=t.getAttribute("aria-checked")!=="true";t.setAttribute("aria-checked",String(s)),t.classList.add("busy"),clearTimeout(c[e]&&c[e].t),c[e]={v:s,t:setTimeout(()=>{delete c[e],t.classList.remove("busy"),D(),r("The widget didn't confirm that \u2013 is OBS showing the overlay?",!0)},u.answerWaitMs)},f({t:"set",k:e,v:s,at:Date.now()}).catch(()=>{r("Couldn't send that \u2013 refresh this dock.",!0)})})),document.querySelectorAll("button.play").forEach(t=>t.addEventListener("click",()=>{tt&&(f({t:"play",k:t.dataset.play,at:Date.now()}).then(()=>r("Showing the "+(t.dataset.play==="prime"?"Prime":"Discord")+" reminder\u2026")).catch(()=>r("Couldn't send that \u2013 refresh this dock.",!0)),t.disabled=!0,setTimeout(()=>{t.disabled=!1},5e3))}));function ot(){const t=n=>{!n||n.t!=="state"||at(n,Date.now()-(Number(n.at)||0)<2e4)};window.addEventListener("onEventReceived",n=>{const l=n.detail||{};if(l.listener!=="kvstore:update")return;(l.event&&l.event.data&&l.event.data.key)==="customWidget."+u.stateKey&&t(l.event.data.value)});const e=()=>{const n=W();if(!n)return setTimeout(e,500);Promise.resolve(n.get(u.stateKey)).then(t).catch(()=>{}),f({t:"hello",at:Date.now()}).catch(()=>{})};let s=0;const a=(n,l)=>{l&&(_=Date.now()),n&&n.at&&n.at!==s&&(s=n.at,t(n))};k&&(k.onmessage=n=>{n.data&&n.data.state&&a(n.data.state,!0)}),window.addEventListener("storage",n=>{if(n.key==="lanzaCtl.state"&&n.newValue)try{a(JSON.parse(n.newValue),!0)}catch{}});let z=null;try{z=localStorage.getItem("lanzaCtl.state");const n=JSON.parse(z||"null");n&&t(n)}catch{}setInterval(()=>{let n=null;try{n=localStorage.getItem("lanzaCtl.state")}catch{return}if(n&&n!==z){z=n;try{a(JSON.parse(n),!0)}catch{}}},1e3),e();const L=()=>{const n=!b||Object.keys(c).length>0,l=h||(n&&Date.now()-_>3e4?4e3:6e4);setTimeout(()=>{const j=W();if(!j)return L();Promise.resolve(j.get(u.stateKey)).then(m=>{h=0,g!=="ok"&&(g="reading ok"),a(m)},m=>{h=Math.min(Math.max(h*2,15e3),12e4),g="refused ("+String(m&&(m.message||m.status)||m||"?").slice(0,40)+")",y()}).then(L,L)},l)};L(),x("wait","Connecting"),D(),V(null),X(null),setInterval(()=>{b&&Date.now()-O>u.staleMs&&(b=!1,x("wait","Waiting"),f({t:"hello",at:Date.now()}).catch(()=>{}))},3e4),setInterval(()=>{b||f({t:"hello",at:Date.now()}).catch(()=>{})},2e4),setTimeout(()=>{b||(x("wait","Waiting"),r(i?"Showing the last saved switches \u2013 the overlay hasn't answered yet (is it open in OBS?).":"No answer yet \u2013 is the overlay open in OBS?",!i))},8e3)}function T(){const t=document.getElementById("lccw");if(!t)return;const e=window.innerWidth,s=window.innerHeight;if(!e||!s)return;let a=1;for(;a>.3&&(t.style.transform="scale("+a+")",t.style.width=e/a+"px",t.style.height=s/a+"px",!(t.scrollWidth<=t.clientWidth+1&&t.scrollHeight<=t.clientHeight+1));a-=.025);}let Q=0;const Z=()=>{clearTimeout(Q),Q=setTimeout(T,60)};window.addEventListener("resize",Z),document.fonts&&document.fonts.ready&&document.fonts.ready.then(Z),T(),setTimeout(T,500),setTimeout(T,2e3),ot()})();
