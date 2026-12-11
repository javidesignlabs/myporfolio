/* VideoPass for Roku — 2026 revisit. Five-button navigation; placeholder thumbnails; not what shipped. */
(() => {
"use strict";
const P = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', live:'<circle cx="12" cy="12" r="3"/><path d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4"/>',
  flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>', archive:'<path d="M3 5h18v4H3zM5 9v10h14V9M10 13h4"/>', search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', play:'<path d="M8 5v14l11-7z"/>', cam:'<path d="M3 7h12v10H3zM15 10l6-3v10l-6-3"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>', check:'<path d="M5 12.5 9.5 17 19 7"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const $ = s => document.querySelector(s);
const tv = $("#tv");

/* scale the 1920×1080 screen into its frame */
function fit(){ const w = $("#tvwrap").clientWidth; tv.style.transform = `scale(${w/1920})`; }
addEventListener("resize", fit);

const RAIL = [["home","Home"],["live","Live"],["flag","Races"],["archive","Archive"],["search","Search"],["user","Account"]];
const ROW1 = [{t:"Race 1 · Round 16",m:"Sat · 58 min left",p:.35,c:"#28366e"},{t:"Superpole · Round 16",m:"Sat · 6 min left",p:.9,c:"#4f2363"},{t:"Season review 2025",m:"Archive · 1h 12m left",p:.2,c:"#1d4b3c"},{t:"Race 2 · Round 15",m:"Last week",p:.6,c:"#6a3d16"},{t:"Race 1 · Round 15",m:"Last week",p:.15,c:"#2a2a40"}];
const ROW2 = [{t:"Moto3 · Warm up",m:"Sun 09:00"},{t:"Moto2 · Race",m:"Sun 12:15"},{t:"MotoGP · Race",m:"Sun 14:00",hot:true},{t:"Podium & interviews",m:"Sun 14:50"},{t:"Race replay",m:"Sun 16:00"},{t:"Season so far",m:"Mon 10:00"}];
const FEEDS = [["World feed","TV production"],["Onboard","Leader"],["Onboard","P2"],["Onboard","P3"],["Helicopter","Aerial"]];
const S = {screen:"signin", confirmed:false, zone:"hero", idx:0, feed:0, lap:14, remind:new Set([2]), from:null};

function qr(){
  let seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647; let c = "";
  for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++){ if ((x<7&&y<7)||(x>17&&y<7)||(x<7&&y>17)) continue; if (r() > .55) c += `<rect x="${20+x*12.8}" y="${20+y*12.8}" width="12.8" height="12.8"/>`; }
  const f = (ox,oy) => `<rect x="${ox}" y="${oy}" width="89.6" height="89.6" fill="none" stroke="#0B0B0D" stroke-width="12.8"/><rect x="${ox+25.6}" y="${oy+25.6}" width="38.4" height="38.4"/>`;
  return `<svg class="q" viewBox="0 0 360 360" aria-label="QR code (illustrative)"><rect width="360" height="360" rx="16" fill="#fff"/><g fill="#0B0B0D">${c}${f(26.4,26.4)}${f(244.8,26.4)}${f(26.4,244.8)}</g></svg>`;
}
function vSignin(){
  return `<div class="scr signin">
    <div class="si-l"><span class="mono">SIGN IN</span><h1>No typing with the remote.</h1>
      <div class="si-step"><i>1</i>On your phone, open the VideoPass app or website</div>
      <div class="si-step"><i>2</i>Enter this code</div>
      <div class="si-step"><i>3</i>That’s it — this screen updates by itself</div>
      <div class="code">${"K7Q4".split("").map(c=>`<span>${c}</span>`).join("")}<em>–</em>${"MX2P".split("").map(c=>`<span>${c}</span>`).join("")}</div>
      ${S.confirmed ? `<div class="ok-badge">${ic("check")}Signed in on your phone — opening VideoPass…</div>` : `<p class="si-hint">Prototype: press OK to pretend you confirmed it on your phone.</p>`}
    </div>
    <div class="qr">${qr()}<p>Or scan this with your phone</p></div></div>`;
}
function vHome(){
  const r1 = ROW1.map((t,i)=>`<div class="tile" data-z="row1" data-i="${i}" style="width:380px;height:214px;background:linear-gradient(135deg,${t.c},#0b0b0d 85%)"><div class="lab"><span class="m">${t.m}</span><b>${t.t}</b></div><div class="bar"><i style="width:${t.p*100}%"></i></div></div>`).join("");
  const r2 = ROW2.map((t,i)=>`<div class="tile" data-z="row2" data-i="${i}" style="width:300px;height:170px;background:linear-gradient(135deg,${t.hot?"#7a1218":"#2a2a32"},#0b0b0d 85%)">${S.remind.has(i)?`<span class="bell">${ic("bell")}Reminder</span>`:""}<div class="lab"><span class="m">${t.m}</span><b>${t.t}</b></div></div>`).join("");
  return `<div class="scr">
    <nav class="rail"><span class="vp">VP</span>${RAIL.map(([k,l],i)=>`<div class="it ${i===0?"cur":""}" data-z="rail" data-i="${i}" title="${l}">${ic(k)}</div>`).join("")}</nav>
    <div class="content" id="content">
      <section class="hero"><div class="hero-in">
        <span class="live">${ic("live")}LIVE · LAP ${S.lap} OF 21</span>
        <h1>Race 2 · Round 16</h1><p>Leader +1.204s · 7 riders within 3 seconds</p>
        <div class="btns"><div class="fb" data-z="hero" data-i="0">${ic("play")}Watch live</div><div class="fb" data-z="hero" data-i="1">${ic("cam")}Choose an onboard</div></div>
      </div></section>
      <h2 class="row-t" style="top:668px">Continue watching</h2>
      <div class="row" id="row1" style="top:720px">${r1}</div>
      <h2 class="row-t" style="top:960px">Later this weekend</h2>
      <div class="row" id="row2" style="top:1012px">${r2}</div>
    </div></div>`;
}
function vPlayer(){
  return `<div class="scr player"><div class="video"></div>
    <div class="vlabel"><span class="live">${ic("live")}LIVE · LAP ${S.lap} OF 21</span><h2>Race 2 · Round 16</h2><span class="feedname">${FEEDS[S.feed][0]} · ${FEEDS[S.feed][1]}</span></div>
    <div class="board"><div><b>P1</b><span>Rider 1</span><span>Leader</span></div><div><b>P2</b><span>Rider 65</span><span>+1.204</span></div><div><b>P3</b><span>Rider 11</span><span>+1.877</span></div><div><b>P4</b><span>Rider 55</span><span>+2.410</span></div></div>
    <div class="ov"><span class="t">Choose a camera</span>
      <div class="feeds">${FEEDS.map(([a,b],i)=>`<div class="feed ${S.feed===i?"on":""}" data-z="feeds" data-i="${i}"><span class="m">${a}</span><b>${b}</b></div>`).join("")}</div>
      <span class="help">◀ ▶ choose · OK switch · Back to home</span></div></div>`;
}
const VIEWS = {signin:vSignin, home:vHome, player:vPlayer};
function render(){ tv.innerHTML = VIEWS[S.screen](); applyFocus(); }
function applyFocus(){
  tv.querySelectorAll(".focus").forEach(e=>e.classList.remove("focus"));
  const el = tv.querySelector(`[data-z="${S.zone}"][data-i="${S.idx}"]`); if (!el) return;
  el.classList.add("focus");
  if (S.screen === "home"){
    $("#content").style.transform = S.zone === "row2" ? "translateY(-330px)" : "none";
    for (const id of ["row1","row2"]){ const row = $("#"+id); const w = id === "row1" ? 408 : 328;
      const i = S.zone === id ? S.idx : 0; const shift = Math.max(0, i - (id === "row1" ? 3 : 4)) * w; row.style.transform = `translateX(${-shift}px)`; }
  }
}
function tvToast(t){ const d = document.createElement("div"); d.className = "toast-tv"; d.textContent = t; tv.appendChild(d); setTimeout(()=>d.remove(), 2200); }
const LEN = {rail:RAIL.length, hero:2, row1:ROW1.length, row2:ROW2.length, feeds:FEEDS.length};

function key(k){
  if (S.screen === "signin"){
    if (k === "Enter" && !S.confirmed){ S.confirmed = true; render(); setTimeout(()=>{ S.screen = "home"; S.zone = "hero"; S.idx = 0; render(); tvToast("Signed in · welcome back"); }, 1400); }
    return;
  }
  if (S.screen === "player"){
    if (k === "ArrowLeft") S.idx = Math.max(0, S.idx-1);
    else if (k === "ArrowRight") S.idx = Math.min(FEEDS.length-1, S.idx+1);
    else if (k === "Enter"){ S.feed = S.idx; render(); tvToast(`${FEEDS[S.feed][0]} · ${FEEDS[S.feed][1]}`); return; }
    else if (k === "Backspace"){ S.screen = "home"; S.zone = S.from?.zone || "hero"; S.idx = S.from?.idx || 0; render(); return; }
    applyFocus(); return;
  }
  // home: spatial navigation
  const z = S.zone;
  if (k === "ArrowRight"){ if (z === "rail"){ S.zone = "hero"; S.idx = 0; } else S.idx = Math.min(LEN[z]-1, S.idx+1); }
  else if (k === "ArrowLeft"){ if (z === "rail") return; if (S.idx === 0){ S.zone = "rail"; S.idx = 0; } else S.idx--; }
  else if (k === "ArrowDown"){ if (z === "rail") S.idx = Math.min(LEN.rail-1, S.idx+1); else if (z === "hero"){ S.zone = "row1"; S.idx = 0; } else if (z === "row1"){ S.zone = "row2"; S.idx = Math.min(S.idx, LEN.row2-1); } }
  else if (k === "ArrowUp"){ if (z === "rail") S.idx = Math.max(0, S.idx-1); else if (z === "row2"){ S.zone = "row1"; S.idx = Math.min(S.idx, LEN.row1-1); } else if (z === "row1"){ S.zone = "hero"; S.idx = 0; } }
  else if (k === "Enter"){
    if (z === "hero"){ S.from = {zone:"hero", idx:S.idx}; S.screen = "player"; S.zone = "feeds"; S.feed = 0; S.idx = S.idx === 1 ? 1 : 0; render(); if (S.from.idx === 1) tvToast("Pick a camera with ◀ ▶ and OK"); return; }
    if (z === "row1"){ tvToast(`Resuming ${ROW1[S.idx].t}`); return; }
    if (z === "row2"){ if (S.remind.has(S.idx)){ S.remind.delete(S.idx); tvToast("Reminder removed"); } else { S.remind.add(S.idx); tvToast(`We’ll remind you at ${ROW2[S.idx].m.slice(4)}`); } render(); return; }
    if (z === "rail"){ if (S.idx === 0) tvToast("You’re on Home"); else if (S.idx === 5){ S.screen = "signin"; S.confirmed = false; render(); } else tvToast(`${RAIL[S.idx][1]} isn’t part of this prototype`); return; }
  }
  else if (k === "Backspace"){ if (z !== "rail"){ S.zone = "rail"; S.idx = 0; } }
  applyFocus();
}
addEventListener("keydown", e => {
  const map = {ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,Enter:1,Backspace:1,Escape:1};
  if (!map[e.key] || e.target.closest?.("a, .remote, .pbar")) return;
  e.preventDefault(); key(e.key === "Escape" ? "Backspace" : e.key);
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-key]"); if (b){ key(b.dataset.key); return; }
  const t = e.target.closest("[data-z]"); if (t && tv.contains(t)){ S.zone = t.dataset.z; S.idx = +t.dataset.i; applyFocus(); key("Enter"); }
});
setInterval(() => { if (S.lap < 21){ S.lap++; tv.querySelectorAll(".live").forEach(el => el.lastChild.textContent = `LIVE · LAP ${S.lap} OF 21`); } }, 9000);
fit(); render();
})();
