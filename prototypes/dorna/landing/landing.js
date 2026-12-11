/* WorldSBK VideoPass landing — 2026 revisit. Original prices; schedule and dates illustrative. No payments. */
(() => {
"use strict";
const P = {
  live:'<circle cx="12" cy="12" r="3"/><path d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4"/>',
  hd:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9v6M11 9v6M7 12h4M14 9h2a3 3 0 0 1 0 6h-2z"/>',
  cam:'<path d="M3 7h12v10H3zM15 10l6-3v10l-6-3"/>', timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  archive:'<path d="M3 5h18v4H3zM5 9v10h14V9M10 13h4"/>', devices:'<rect x="2" y="4" width="14" height="10" rx="1"/><rect x="17" y="8" width="5" height="11" rx="1"/><path d="M6 18h6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', close:'<path d="M6 6l12 12M18 6 6 18"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const $ = s => document.querySelector(s);
const toast = t => { const el = document.createElement("div"); el.className = "toast"; el.textContent = t; $("#toasts").appendChild(el); setTimeout(() => el.remove(), 3200); };

const PLANS = {
  season:{name:"Full season", price:"€69.90", per:"for the whole 2026 season", note:"Works out at €5.83 a round", cta:"Get the full season", best:true,
    today:"€69.90", renew:"Renews for the 2027 season at the renewing-subscriber price. You’ll get an email two weeks before, and can turn it off any time."},
  monthly:{name:"Monthly", price:"€14.90", per:"per month, cancel any time", note:"€178.80 if you keep it all season", cta:"Go monthly",
    today:"€14.90", renew:"Renews every month on the same day. Cancel and it stops at the end of the month you’ve paid for."},
  tests:{name:"Pre-season tests", price:"€4.99", per:"one payment", note:"Both test events, live and on demand", cta:"Watch the tests",
    today:"€4.99", renew:"One payment. It doesn’t renew."}
};
$("#plans").innerHTML = Object.entries(PLANS).map(([k,p]) => `<article class="plan ${p.best?"best":""}">
  <div class="row"><b>${p.name}</b>${p.best?'<span class="tag">Best value</span>':""}</div>
  <span class="price">${p.price}</span><span class="muted">${p.per}</span><span class="note">${p.note}</span>
  <button type="button" class="btn ${p.best?"btn-primary":"btn-secondary"}" data-act="plan" data-v="${k}">${p.cta}</button></article>`).join("");

const FEAT = [["live","Every session live","Free practice, Superpole, Superpole Race and both races, every round."],["hd","1080p HD","Full HD with no geo-restrictions, wherever you are."],["cam","Onboard cameras","Switch between onboards and the world feed during the race."],["timer","Live timing","Sector times, gaps and lap charts beside the video."],["archive","Archive back to 1992","Season reviews since 1992 and every full race since 2006."],["devices","Any screen","Web, iOS, Android and TV apps on one subscription."]];
$("#features").innerHTML = FEAT.map(([i,t,d]) => `<div class="feat"><i>${ic(i)}</i><b>${t}</b><p>${d}</p></div>`).join("");

/* Next round: the coming Friday–Sunday, defined in track time (CET/CEST) and shown in the visitor's time zone. */
const TRACK_TZ = "Europe/Madrid";
const SESS = [[0,"10:30","FP1"],[0,"15:00","FP2"],[1,"09:30","FP3"],[1,"11:10","Superpole"],[1,"14:00","Race 1",true],[2,"11:00","Superpole Race"],[2,"14:00","Race 2",true]];
function trackOffsetMin(date){ // minutes the track zone is ahead of UTC on that date
  const f = new Intl.DateTimeFormat("en-GB",{timeZone:TRACK_TZ,hour12:false,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
  const p = Object.fromEntries(f.formatToParts(date).map(x=>[x.type,x.value]));
  const asUTC = Date.UTC(+p.year, +p.month-1, +p.day, +p.hour % 24, +p.minute);
  return Math.round((asUTC - date.getTime()) / 60000);
}
const now = new Date();
const friday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
const dow = now.getUTCDay();
friday.setUTCDate(friday.getUTCDate() + (dow === 6 ? -1 : dow === 0 ? -2 : (5 - dow + 7) % 7));
const events = SESS.map(([d,t,name,race]) => {
  const [h,m] = t.split(":").map(Number);
  const guess = new Date(Date.UTC(friday.getUTCFullYear(), friday.getUTCMonth(), friday.getUTCDate() + d, h, m));
  const utc = new Date(guess.getTime() - trackOffsetMin(guess) * 60000);
  return {d, name, race, utc};
});
let tz = "local";
const localTZ = Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone";
function renderSchedule(){
  const zone = tz === "local" ? undefined : TRACK_TZ;
  const fmtT = new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:zone});
  const fmtD = new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"numeric",month:"short",timeZone:zone});
  const days = new Map();
  for (const e of events){ const k = fmtD.format(e.utc); if (!days.has(k)) days.set(k, []); days.get(k).push(e); }
  $("#schedule").innerHTML = [...days].map(([day, es]) => `<div class="day"><h3>${day}</h3>${es.map(e => `<div class="ses ${e.race?"race":""}"><time datetime="${e.utc.toISOString()}">${fmtT.format(e.utc)}</time><b>${e.name}</b>${e.race?`<span class="live" title="Live">${ic("live")}</span>`:""}</div>`).join("")}</div>`).join("");
  $("#tzname").textContent = tz === "local" ? `Your time · ${localTZ.replace(/_/g," ")}` : "Track time · CET";
}
renderSchedule();
function tick(){
  const next = events.find(e => e.utc > new Date());
  if (!next){ $("#countdown").textContent = ""; return; }
  let s = Math.max(0, Math.floor((next.utc - new Date()) / 1000));
  const d = Math.floor(s/86400); s%=86400; const h = Math.floor(s/3600); s%=3600; const m = Math.floor(s/60);
  $("#countdown").innerHTML = `Next live session: <b>${next.name}</b> in <b>${d ? d+"d " : ""}${h}h ${String(m).padStart(2,"0")}m</b>`;
}
tick(); setInterval(tick, 30000);

const FAQ = [["Can I cancel?","Yes. Monthly plans stop at the end of the month you’ve paid for. Season plans run to the end of the season and simply don’t renew."],
  ["Which devices can I watch on?","A browser on any computer, the iOS and Android apps, and the TV apps. One subscription covers all of them."],
  ["Is it available in my country?","Where you are can change what’s live and what’s on demand. The page checks your country and tells you before you pay, not after."],
  ["Do I lose the archive if I stop?","You keep it until your plan ends. After that the archive is locked, and everything comes back if you subscribe again."]];
$("#faqlist").innerHTML = FAQ.map(([q,a],i) => `<details ${i===0?"open":""}><summary><span>${q}</span>${ic("plus")}</summary><p>${a}</p></details>`).join("");

/* Plan drawer — a summary of what you'd pay and what renews, before any payment. Demo only. */
let lastFocus = null;
function openPlan(k){
  const p = PLANS[k]; lastFocus = document.activeElement;
  $("#drawer").innerHTML = `<button type="button" class="x" data-act="close" aria-label="Close">${ic("close")}</button>
    <span class="demo">Step 1 of 2 · Review</span><h2 id="dr-h">${p.name}</h2>
    <div><div class="kv"><span class="muted">Plan</span><b>${p.name}</b></div><div class="kv"><span class="muted">Starts</span><b>Today</b></div><div class="kv total"><span>To pay today</span><b>${p.today}</b></div></div>
    <div class="box">${ic("info")}<span>${p.renew}</span></div>
    <button type="button" class="btn btn-primary" data-act="pay">Continue to payment</button>
    <button type="button" class="btn btn-secondary" data-act="close">Compare plans again</button>
    <p class="demo">Prototype — no payment is taken.</p>`;
  $("#scrim").hidden = false; $("#drawer").hidden = false; $("#drawer").querySelector(".btn-primary").focus();
}
function closePlan(){ $("#scrim").hidden = true; $("#drawer").hidden = true; if (lastFocus) lastFocus.focus(); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (!b){ if (e.target.id === "scrim") closePlan(); return; }
  const a = b.dataset.act;
  if (a === "plan") openPlan(b.dataset.v);
  else if (a === "close") closePlan();
  else if (a === "pay"){ closePlan(); toast("This is where payment would happen — not part of the prototype."); }
  else if (a === "tz"){ tz = b.dataset.v; document.querySelectorAll('[data-act="tz"]').forEach(x => x.setAttribute("aria-pressed", x === b)); renderSchedule(); }
  else if (a === "signin") toast("Sign-in isn’t part of this prototype.");
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#drawer").hidden) closePlan(); });
/* Mobile: hide the sticky bar while the plans are on screen. */
const io = new IntersectionObserver(es => { $("#sticky").classList.toggle("hide", es.some(x => x.isIntersecting)); }, {threshold:.15});
io.observe($("#plans")); io.observe(document.querySelector(".final"));
})();
