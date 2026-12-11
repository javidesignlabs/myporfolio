/* VideoPass renewal — 2026 revisit. Illustrative prices and dates; not what shipped. */
(() => {
"use strict";
const P = {
  check:'<path d="M5 12.5 9.5 17 19 7"/>', back:'<path d="M15 6l-6 6 6 6"/>', close:'<path d="M6 6l12 12M18 6 6 18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>', play:'<path d="M8 5v14l11-7z"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>', refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const $ = s => document.querySelector(s);
const PLANS = {
  one:{name:"One payment", price:"€129.30", per:"per season", note:"Best value · includes off-season access", total:"€129.30 for the 2027 season", short:"One payment · €129.30 for the 2027 season", charge:"€129.30 on 18 Nov"},
  inst:{name:"Instalments", price:"4 × €32.95", per:"€131.80 per season", note:"Four payments: Nov, Feb, May, Aug", total:"€131.80 in four payments", short:"Instalments · 4 × €32.95 from 18 Nov", charge:"€32.95 on 18 Nov, then Feb, May and Aug"},
  monthly:{name:"Monthly", price:"€14.99", per:"per month · €179.88 a year", note:"Cancel any month", total:"€14.99 a month", short:"Monthly · €14.99 from 18 Nov", charge:"€14.99 on 18 Nov, then on the 18th of every month"}
};
const initial = () => ({screen:"account", plan:"one", pick:"one", prev:null, auto:true, pay:"ok", card:"4417", tries:0, cardNo:"", exp:""});
let S = initial();
const log = t => { const li = document.createElement("li"); const d = new Date(); li.innerHTML = `<b>${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}</b> ${t}`; $("#log").prepend(li); };
const toast = t => { const el = document.createElement("div"); el.className = "toast"; el.textContent = t; $("#toasts").appendChild(el); setTimeout(() => el.remove(), 3200); };
const top = (title, opts = {}) => `<div class="top">${opts.back ? `<button type="button" class="icon" data-act="go" data-v="${opts.back}" aria-label="Back">${ic("back")}</button>` : ""}<h2>${title}</h2>${opts.close ? `<button type="button" class="icon" data-act="go" data-v="account" aria-label="Close">${ic("close")}</button>` : ""}${opts.avatar ? '<span class="avatar" aria-hidden="true">JC</span>' : ""}</div>`;

function account(){
  const p = PLANS[S.plan];
  const failed = S.pay === "failed";
  const vp = failed ? `
    <div class="alert" role="alert">
      <div class="row">${ic("alert")}<b class="grow">We couldn’t renew your VideoPass</b></div>
      <p class="muted">Your card ending ${S.card} was declined on 18 Nov. Usually it has expired or hit its limit.</p>
      <div class="keep">${ic("check")}<span>You keep watching until 25 Nov while you fix it.</span></div>
      <button type="button" class="btn btn-primary" data-act="go" data-v="card">${ic("card")}Update card</button>
      <button type="button" class="btn btn-secondary" data-act="retry">Try the same card again</button>
    </div>
    <div class="card"><span class="mono dim">What happens next</span>
      <div class="steps">
        <div class="step"><span class="dot d-done"></span><div><span class="mono dim">18 Nov</span><div>Payment declined</div></div></div>
        <div class="step"><span class="dot d-next"></span><div><span class="mono dim">20 Nov</span><div>We try again automatically</div></div></div>
        <div class="step"><span class="dot"></span><div><span class="mono dim">25 Nov</span><div class="muted">Last try — access pauses if it fails</div></div></div>
      </div></div>` : `
    <div class="card">
      <div class="row" style="color:var(--dr-action-accent)">${ic("play")}<span class="mono muted grow">VideoPass · ${S.pay==="renewed" ? "2027" : "2026"} season</span><span class="chip c-ok">Active</span></div>
      <div class="h-title">${S.pay==="renewed" ? "Renewed for 2027" : "Watching until 17 Nov"}</div>
      ${S.pay==="renewed" ? `<p class="muted small">Paid with the card ending ${S.card}. Your 2027 season starts with the first test in February.</p>` : `<div style="display:flex;flex-direction:column;gap:6px"><div class="track"><i style="width:73%"></i></div><span class="muted small">Round 16 of 22 · 6 races left this season</span></div>`}
      <div class="hr"></div>
      <div style="display:flex;flex-direction:column;gap:4px">
        <span class="mono dim">Next season</span>
        ${S.auto ? `<b>Renews automatically on 18 Nov${S.pay==="renewed"?" 2027":""}</b><span class="muted">${S.pay==="renewed" ? p.short.replace("2027","2028").replace(" from 18 Nov","") : p.short}</span>` : `<b>Auto-renewal is off</b><span class="muted">Your access ends on 17 Nov. Nothing will be charged.</span>`}
      </div>
      ${S.auto ? `<button type="button" class="btn btn-secondary" data-act="go" data-v="manage">Manage renewal</button>` : `<button type="button" class="btn btn-primary" data-act="on">Turn auto-renewal back on</button>`}
    </div>
    ${S.pay !== "renewed" ? `<div class="note n-info">${ic("clock")}<span>You can change or cancel this until 17 Nov, 08:00 CET. Nothing is charged before 18 Nov.</span></div>` : ""}`;
  return top("My account", {avatar:true}) + `<div class="body">${vp}
    <div class="card"><div class="row muted">${ic("timer")}<span class="mono grow">TimingPass</span><span class="chip c-muted">Not active</span></div>
      <p class="muted">Live timing for every session, every rider, every lap.</p>
      <button type="button" class="btn btn-ghost btn-inline" data-act="timing">${ic("arrow")}Add for €8.99 / season</button></div>
  </div>`;
}
function manage(){
  const opts = Object.entries(PLANS).map(([k,p]) => `<button type="button" class="opt" role="radio" aria-checked="${S.pick===k}" data-act="pick" data-v="${k}">
      <span class="radio"></span><span class="t"><span class="row"><b class="grow">${p.name}</b>${S.plan===k ? '<span class="chip c-muted">Current</span>' : ""}</span>
      <span class="price">${p.price}</span><span class="muted small">${p.per}</span><span class="small" style="color:${k==="one"?"var(--dr-status-ok)":"var(--dr-text-tertiary)"}">${p.note}</span></span></button>`).join("");
  const same = S.pick === S.plan;
  return top("Manage renewal", {back:"account"}) + `<div class="body">
    <div class="h-title">How do you want to pay for 2027?</div>
    <p class="muted">Your 2026 season stays exactly as it is. Whatever you pick here starts on 18 Nov.</p>
    <div role="radiogroup" aria-label="Plan for 2027" style="display:flex;flex-direction:column;gap:12px">${opts}</div>
    <div class="note n-raised">${ic("info")}<span>${same ? "This is your current plan. Pick another one to see what would change." : `Switching to ${PLANS[S.pick].name}: nothing is charged today. You’ll pay ${PLANS[S.pick].charge}.`}</span></div>
  </div>
  <div class="actions">
    <button type="button" class="btn btn-primary" data-act="switch" ${same?"disabled":""}>${same ? "This is your current plan" : `Switch to ${PLANS[S.pick].name}`}</button>
    <button type="button" class="btn btn-ghost" data-act="go" data-v="off">Turn off auto-renewal</button>
  </div>`;
}
function confirm(){
  const p = PLANS[S.plan];
  return top("", {close:true}) + `<div class="body" style="gap:18px">
    <span class="badge">${ic("check")}</span>
    <div class="h-title">Done. From 18 Nov you’re on ${p.name}.</div>
    <p class="muted">Your 2026 season doesn’t change. We’ve emailed you a copy of this.</p>
    <div class="card" style="gap:0;padding:6px 18px">
      <div class="kv"><span class="muted">Plan</span><b>VideoPass ${p.name}</b></div>
      <div class="kv"><span class="muted">Price</span><b>${p.price}${S.plan==="monthly"?" / month":""}</b></div>
      <div class="kv"><span class="muted">First payment</span><b>18 Nov 2026</b></div>
      <div class="kv"><span class="muted">Card</span><b>•••• ${S.card}</b></div>
    </div>
    <div class="note n-raised">${ic("refresh")}<span>Changed your mind? You can switch back until 17 Nov, 08:00 CET.</span></div>
  </div>
  <div class="actions">
    <button type="button" class="btn btn-primary" data-act="go" data-v="account">Back to my account</button>
    <button type="button" class="btn btn-ghost" data-act="undo">${ic("undo")}Undo this change</button>
  </div>`;
}
function off(){
  return top("Turn off auto-renewal", {back:"manage"}) + `<div class="body">
    <div class="h-title">Your season stays. Only the renewal stops.</div>
    <div class="card"><span class="mono" style="color:var(--dr-status-ok)">You keep</span>
      <div class="list"><div class="li ok">${ic("check")}<span>Every race until 17 Nov 2026</span></div><div class="li ok">${ic("check")}<span>Your account, favourites and history</span></div></div></div>
    <div class="card"><span class="mono" style="color:var(--dr-status-warn)">You lose</span>
      <div class="list"><div class="li lose">${ic("close")}<span>The renewing-subscriber price: €129.30 instead of €149.99 next season</span></div><div class="li lose">${ic("close")}<span>Off-season access, included with One payment</span></div></div></div>
    <p class="muted small">You can turn it back on from your account at any time before 17 Nov.</p>
  </div>
  <div class="actions" style="gap:10px">
    <button type="button" class="btn btn-secondary" data-act="go" data-v="account">Keep auto-renewal on</button>
    <button type="button" class="btn btn-secondary" data-act="turnoff">Turn off auto-renewal</button>
  </div>`;
}
function card(){
  const ok = /^\d{16}$/.test(S.cardNo.replace(/\s/g,"")) && /^(0[1-9]|1[0-2])\/\d\d$/.test(S.exp);
  return top("Update card", {back:"account"}) + `<div class="body">
    <div class="h-title">Add a card to renew</div>
    <p class="muted small">Demo only — nothing is stored or sent. Any 16 digits and a date like 08/29 will do.</p>
    <div class="field"><label for="cn">Card number</label><input id="cn" data-act="cn" inputmode="numeric" autocomplete="off" placeholder="0000 0000 0000 0000" value="${S.cardNo}"></div>
    <div class="split"><div class="field"><label for="ex">Expiry</label><input id="ex" data-act="ex" inputmode="numeric" autocomplete="off" placeholder="MM/YY" value="${S.exp}"></div><div class="field"><label for="cv">CVC</label><input id="cv" inputmode="numeric" autocomplete="off" placeholder="123"></div></div>
    <div class="note n-raised">${ic("info")}<span>We’ll charge ${PLANS[S.plan].price.replace("4 × ","")} now and renew you for 2027.</span></div>
  </div>
  <div class="actions"><button type="button" class="btn btn-primary" data-act="paynew" id="paybtn" ${ok?"":"disabled"}>Save card and pay</button></div>`;
}
const VIEWS = {account, manage, confirm, off, card};
function render(focusTop){
  $("#screen").innerHTML = VIEWS[S.screen]();
  if (focusTop){ const f = $("#screen").querySelector("button, input"); if (f) f.focus({preventScroll:true}); }
}
const go = v => { S.screen = v; if (v === "manage") S.pick = S.plan; render(true); };

document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b || b.tagName === "INPUT") return;
  const a = b.dataset.act;
  if (a === "go") go(b.dataset.v);
  else if (a === "pick"){ S.pick = b.dataset.v; render(); }
  else if (a === "switch"){ S.prev = S.plan; S.plan = S.pick; log(`Switched to ${PLANS[S.plan].name} for 2027`); go("confirm"); }
  else if (a === "undo"){ if (S.prev){ log(`Undid the change — back to ${PLANS[S.prev].name}`); S.plan = S.prev; S.prev = null; toast(`Back to ${PLANS[S.plan].name}. Nothing changed.`); } go("account"); }
  else if (a === "turnoff"){ S.auto = false; log("Turned off auto-renewal"); toast("Auto-renewal is off. You keep watching until 17 Nov."); go("account"); }
  else if (a === "on"){ S.auto = true; log("Turned auto-renewal back on"); toast(`Auto-renewal is on · ${PLANS[S.plan].name}`); render(); }
  else if (a === "timing"){ toast("TimingPass isn’t part of this prototype."); }
  else if (a === "retry"){ S.tries++; log(`Retried the card ending ${S.card} — declined`); toast("Declined again. We’ll also try automatically on 20 Nov."); }
  else if (a === "paynew"){ S.card = S.cardNo.replace(/\s/g,"").slice(-4); S.pay = "renewed"; log(`New card ending ${S.card} — payment went through`); toast("Payment went through. You’re renewed for 2027."); S.cardNo = ""; S.exp = ""; go("account"); }
  else if (a === "fail"){ S = {...initial(), plan:S.plan, auto:true, pay:"failed"}; log("Simulated renewal day: card declined"); go("account"); }
  else if (a === "reset"){ S = initial(); $("#log").innerHTML = ""; go("account"); toast("Demo reset"); }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.act === "cn"){ const d = t.value.replace(/\D/g,"").slice(0,16); S.cardNo = d.replace(/(.{4})/g,"$1 ").trim(); t.value = S.cardNo; }
  else if (t.dataset.act === "ex"){ let d = t.value.replace(/\D/g,"").slice(0,4); if (d.length > 2) d = d.slice(0,2) + "/" + d.slice(2); S.exp = d; t.value = d; }
  else return;
  const ok = /^\d{16}$/.test(S.cardNo.replace(/\s/g,"")) && /^(0[1-9]|1[0-2])\/\d\d$/.test(S.exp);
  $("#paybtn").disabled = !ok;
});
render();
})();
