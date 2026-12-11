/* Velomend prototype — a rules engine for routing repair jobs to workshops.
   Everything here is fictional: the operator, workshops, cities' data and numbers. */
(() => {
"use strict";
const P = {
  route:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H15a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6.5"/>',
  tool:'<path d="M14.5 5.5a4 4 0 0 0 4.9 5L12 18a2.1 2.1 0 0 1-3-3l7.5-7.4a4 4 0 0 0-2-2.1z"/>',
  list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12.5 9.5 17 19 7"/>', close:'<path d="M6 6l12 12M18 6 6 18"/>',
  alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>', arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  up:'<path d="m6 15 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>', chev:'<path d="m6 9 6 6 6-6"/>',
  upload:'<path d="M12 15V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>', file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>',
  bike:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8l2 8h6M9 5h3"/>',
  scooter:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 18h7M16 4h2l-2 12"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, "0");
const fmt = n => n.toLocaleString("en-US");

/* ---------- data ---------- */
const FIELDS = {
  vehicle:["e-bike","e-scooter"],
  city:["Barcelona","Lisboa","Lyon"],
  fault:["brakes","battery","motor","lights","tyre","vandalism","frame"]
};
const HOW = ["nearest with capacity","least busy","always","same city"];
const DESCR = {
  brakes:["Brakes rubbing, front","Brake lever snapped","Rear brake weak"], battery:["Battery won’t hold charge","Battery swelling","Charging port loose"],
  motor:["Motor cuts out uphill","Motor noise","Throttle unresponsive"], lights:["Rear light dead","Front light flickers"],
  tyre:["Puncture, rear","Tyre worn through"], vandalism:["Vandalised basket and light","Graffiti on frame, mirror broken"], frame:["Crank arm loose","Kickstand bent","Handlebar loose"]
};
let D = [
  {id:"safety", name:"Certified safety workshops", city:null, cap:140},
  {id:"alcantara", name:"Oficina Alcântara", city:"Lisboa", cap:60},
  {id:"battlx", name:"Battery partner · Lisboa", city:"Lisboa", cap:25},
  {id:"bcnpool", name:"Barcelona e-bike pool", city:"Barcelona", cap:150},
  {id:"crew", name:"In-house crew", city:null, cap:40}
];
const dest = id => D.find(d => d.id === id);

let uid = 10;
let RULES = [
  {id:1, conds:[{f:"fault",v:"brakes"}], dest:"safety", how:"nearest with capacity", on:true},
  {id:2, conds:[{f:"vehicle",v:"e-scooter"},{f:"city",v:"Lisboa"}], dest:"alcantara", how:"always", on:true},
  {id:3, conds:[{f:"vehicle",v:"e-scooter"},{f:"city",v:"Lisboa"},{f:"fault",v:"battery"}], dest:"battlx", how:"always", on:true},
  {id:4, conds:[{f:"vehicle",v:"e-bike"},{f:"city",v:"Barcelona"}], dest:"bcnpool", how:"least busy", on:true},
  {id:5, conds:[{f:"fault",v:"vandalism"}], dest:"crew", how:"same city", on:true}
];

/* deterministic jobs for "the last 7 days" */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (arr, w) => { if (!w) return arr[Math.floor(rnd()*arr.length)]; let r = rnd()*w.reduce((a,b)=>a+b,0); for (let i=0;i<arr.length;i++){ if ((r -= w[i]) < 0) return arr[i]; } return arr[0]; };
const JOBS = [];
for (let i = 0; i < 320; i++){
  const city = pick(FIELDS.city, [6,3,1.4]);
  const vehicle = pick(FIELDS.vehicle, city === "Lisboa" ? [1,6] : city === "Barcelona" ? [8,1] : [3,1]);
  const fault = pick(FIELDS.fault, [5,2,2,2,3,1,2]);
  JOBS.push({id:"J-" + (48261 - i), city, vehicle, fault, text: pick(DESCR[fault]), age: Math.floor(i * 0.52), open: i < 46, manual:null, wstatus: i % 5 === 0 ? "Waiting parts" : i % 3 === 0 ? "Received" : "In repair"});
}

const S = {view:"rules", draft:null, flash:null, jobTab:"open", jobCity:"all", jobView:"ops", wsPick:"bcnpool", importing:null, imported:false, showAll:false};

/* ---------- engine ---------- */
const matches = (r, j) => r.on && r.conds.every(c => j[c.f] === c.v);
const routeWith = (rules, j) => { if (j.manual) return {rule:null, dest:j.manual, manual:true}; const i = rules.findIndex(r => matches(r, j)); return i < 0 ? {rule:null, dest:null} : {rule:rules[i], idx:i, dest:rules[i].dest}; };
const subset = (a, b) => a.every(c => b.some(d => d.f === c.f && d.v === c.v));        // every condition of a appears in b → a is broader or equal
const shadowOf = (rules, i) => { const r = rules[i]; if (!r.on) return -1; for (let k = 0; k < i; k++) if (rules[k].on && subset(rules[k].conds, r.conds)) return k; return -1; };
const counts = rules => { const m = new Map(rules.map(r => [r.id, 0])); let fb = 0; for (const j of JOBS){ if (j.manual) continue; const x = routeWith(rules, j); if (x.rule) m.set(x.rule.id, m.get(x.rule.id) + 1); else fb++; } return {m, fb}; };
const autoPos = (rules, conds) => { const i = rules.findIndex(r => r.on && subset(r.conds, conds)); return i < 0 ? rules.length : i; };
const sentence = r => r.conds.map(c => `${c.f} is ${c.v}`).join(" and ") || "anything";

/* ---------- ui helpers ---------- */
const toast = t => { const el = document.createElement("div"); el.className = "toast"; el.innerHTML = ic("check") + `<span>${esc(t)}</span>`; $("#toasts").appendChild(el); setTimeout(() => el.remove(), 3400); };
const ruleTag = idx => `<span class="tag t-rule">Rule ${pad(idx+1)}</span>`;
const sentHTML = r => {
  const parts = r.conds.length ? r.conds.map((c,i) => `${i?'<span>and</span>':''}<span>${c.f} is</span><span class="tok tok-v">${esc(c.v)}</span>`).join("") : '<span class="tok tok-f">anything</span>';
  return `<span>When</span>${parts}<span>→ send to</span><span class="tok tok-d">${ic("route")}${esc(dest(r.dest)?.name ?? "—")}</span><span>· ${esc(r.how)}</span>`;
};

/* ---------- views ---------- */
function vRules(){
  const {m, fb} = counts(RULES);
  const shadows = RULES.map((_, i) => shadowOf(RULES, i));
  const firstShadow = shadows.findIndex(s => s >= 0);
  const routed = JOBS.length - fb - JOBS.filter(j=>j.manual).length;
  return `
  <div class="head"><div class="t"><h1>Routing rules</h1><p class="muted">Every new repair job runs through these rules from top to bottom. The first rule that matches decides where it goes.</p></div>
    <button type="button" class="btn btn-primary" data-act="new">${ic("plus")}New rule</button></div>
  <div class="stats">
    <div class="card stat"><span class="l">Jobs this week</span><span class="v">${fmt(JOBS.length)}</span><span class="h">Barcelona, Lisboa, Lyon</span></div>
    <div class="card stat"><span class="l">Routed by a rule</span><span class="v">${Math.round(routed/JOBS.length*100)}%</span><span class="h">${fmt(routed)} jobs</span></div>
    <div class="card stat ${fb?'warn':''}"><span class="l">Fell to the fallback</span><span class="v">${fb}</span><span class="h">${fb ? "Usually a missing rule" : "Every job has a home"}</span></div>
    <div class="card stat ${shadows.some(s=>s>=0)?'warn':''}"><span class="l">Rules that never fire</span><span class="v">${shadows.filter(s=>s>=0).length}</span><span class="h">${shadows.some(s=>s>=0)?"Hidden by a rule above":"All rules can fire"}</span></div>
  </div>
  ${firstShadow >= 0 ? `<div class="callout c-warn">${ic("alert")}<div class="t"><b>Rule ${pad(firstShadow+1)} can never fire</b><span>Every job it would match is already taken by rule ${pad(shadows[firstShadow]+1)}, which is broader and sits above it.</span></div><button type="button" class="btn btn-secondary" data-act="fixshadow" data-i="${firstShadow}">Move rule ${pad(firstShadow+1)} above ${pad(shadows[firstShadow]+1)}</button></div>` : ""}
  <div class="card rules" role="list">
    ${RULES.map((r, i) => `<div class="rule ${shadows[i]>=0?'shadow':''} ${r.on?'':'off'} ${S.flash===r.id?'flash':''}" role="listitem" id="rule-${r.id}">
      <span class="moves"><button type="button" class="icon-btn" data-act="up" data-i="${i}" aria-label="Move rule ${pad(i+1)} up" ${i===0?'disabled':''}>${ic("up")}</button><button type="button" class="icon-btn" data-act="down" data-i="${i}" aria-label="Move rule ${pad(i+1)} down" ${i===RULES.length-1?'disabled':''}>${ic("down")}</button></span>
      <span class="num">${pad(i+1)}</span>
      <button type="button" class="sent" data-act="edit" data-i="${i}" aria-label="Edit rule ${pad(i+1)}: ${esc(sentence(r))}" style="text-align:left">${sentHTML(r)}</button>
      <span class="meta"><b>${m.get(r.id)} jobs</b><span>last 7 days</span></span>
      ${shadows[i]>=0?'<span class="tag t-warn">Never fires</span>':''}
      <input type="checkbox" class="toggle" data-act="toggle" data-i="${i}" ${r.on?'checked':''} aria-label="Rule ${pad(i+1)} on">
    </div>`).join("")}
    <div class="fallback">${ic("alert")}<span class="t">Anything else → hold in the unrouted queue for a person to pick</span><b class="data">${fb} jobs</b>${fb?`<button type="button" class="btn btn-ghost btn-sm" data-act="go" data-v="jobs" data-tab="unrouted">See them</button>`:""}</div>
  </div>`;
}

function newDraft(conds = [{f:"vehicle",v:"e-bike"}], editIdx = null){
  if (editIdx !== null){ const r = RULES[editIdx]; return {conds:r.conds.map(c=>({...c})), dest:r.dest, how:r.how, editId:r.id}; }
  return {conds, dest:"", how:"nearest with capacity", editId:null};
}
function simulate(){
  const d = S.draft, base = RULES.filter(r => r.id !== d.editId);
  const pos = autoPos(base, d.conds);
  const me = {id:-1, conds:d.conds, dest:d.dest || "__none", how:d.how, on:true};
  const sim = [...base.slice(0,pos), me, ...base.slice(pos)];
  const hits = JOBS.filter(j => !j.manual && routeWith(sim, j).rule === me);
  const from = new Map();
  for (const j of hits){ const x = routeWith(RULES, j); const k = x.dest ? dest(x.dest).name : "Unrouted queue"; from.set(k, (from.get(k)||0) + 1); }
  const dup = base.some(r => subset(r.conds, d.conds) && subset(d.conds, r.conds));
  return {pos, sim, hits, from, dup, base};
}
function vBuilder(){
  const d = S.draft, s = simulate();
  const used = d.conds.map(c => c.f), free = Object.keys(FIELDS).filter(f => !used.includes(f));
  const dd = dest(d.dest), perWeek = s.hits.length;
  const cityConds = d.conds.find(c => c.f === "city");
  const destOpts = D.filter(x => !x.city || !cityConds || x.city === cityConds.v);
  const title = d.editId ? `ROUTING RULES / RULE ${pad(RULES.findIndex(r=>r.id===d.editId)+1)}` : "ROUTING RULES / NEW RULE";
  const can = d.dest && !s.dup && s.hits.length;
  return `
  <div class="head"><div class="t"><span class="mono muted">${title}</span><h1>${d.conds.length ? esc(sentence(d)[0].toUpperCase() + sentence(d).slice(1)) : "A rule for anything"}</h1></div>
    <button type="button" class="btn btn-ghost" data-act="go" data-v="rules">Cancel</button>
    <button type="button" class="btn btn-primary" data-act="save" ${can?'':'disabled'}>${ic("check")}Save as rule ${pad(s.pos+1)}</button></div>
  <div class="cols">
    <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
      <div class="card pad"><p class="muted" style="font-size:13px">Read it out loud. If it sounds right, it is right.</p>
        <div class="line"><span>When</span>
          ${d.conds.map((c,i) => `${i?'<span>and</span>':''}
            <span class="pick"><select data-act="cf" data-i="${i}" aria-label="Condition ${i+1} field">${[c.f, ...free].map(f=>`<option ${f===c.f?'selected':''}>${f}</option>`).join("")}</select><span class="tok tok-f">${c.f}${ic("chev")}</span></span>
            <span>is</span>
            <span class="pick"><select data-act="cv" data-i="${i}" aria-label="Condition ${i+1} value">${FIELDS[c.f].map(v=>`<option ${v===c.v?'selected':''}>${v}</option>`).join("")}</select><span class="tok tok-v">${esc(c.v)}${ic("chev")}</span></span>
            <button type="button" class="tok-x" data-act="rmc" data-i="${i}" aria-label="Remove condition ${c.f}">${ic("close")}</button>`).join("")}
          ${free.length ? `<button type="button" class="add" data-act="addc">+ condition</button>` : ""}
        </div>
        <div class="line"><span>→ send to</span>
          <span class="pick"><select data-act="dest" aria-label="Destination"><option value="" ${d.dest?'':'selected'}>Choose a workshop…</option>${destOpts.map(x=>`<option value="${x.id}" ${x.id===d.dest?'selected':''}>${esc(x.name)}</option>`).join("")}</select><span class="tok ${d.dest?'tok-d':'tok-f'}">${ic("route")}${esc(dd?.name ?? "choose a workshop")}${ic("chev")}</span></span>
          <span>choosing</span>
          <span class="pick"><select data-act="how" aria-label="How to choose">${HOW.map(h=>`<option ${h===d.how?'selected':''}>${h}</option>`).join("")}</select><span class="tok tok-f">${esc(d.how)}${ic("chev")}</span></span>
        </div>
        ${!d.conds.length ? `<div class="callout c-warn">${ic("alert")}<div class="t"><b>No conditions</b><span>This would catch every job that reaches it. Add at least one.</span></div></div>` : ""}
        ${s.dup ? `<div class="callout c-error">${ic("alert")}<div class="t"><b>Same as an existing rule</b><span>Another rule already has exactly these conditions. Edit that one instead.</span></div></div>` : ""}
      </div>
      <div class="card pad"><h2>Where it sits</h2><p class="muted" style="font-size:13px">A narrower rule has to sit above a broader one, or it never gets a job. Velomend places it for you.</p>
        ${s.sim.map((r,i) => `<div class="pos ${r.id===-1?'me':''}"><span class="data">${pad(i+1)}</span><span>${r.id===-1?'This rule':esc(sentence(r)) + ' → ' + esc(dest(r.dest)?.name ?? '')}</span></div>`).join("")}
      </div>
    </div>
    <div class="card pad" aria-live="polite">
      <div style="display:flex;gap:8px;align-items:center"><h2 style="flex:1">If this rule had been live</h2><span class="tag t-info">Last 7 days</span></div>
      <div class="big"><b>${s.hits.length}</b><span class="muted">of ${fmt(JOBS.length)} jobs would have matched</span></div>
      ${s.hits.length ? `<div class="box"><span class="muted" style="font-weight:500;font-size:12px">Where those jobs went, and where they would go</span>
        ${[...s.from].map(([k,n]) => `<div class="mv"><b class="data">${n}</b><span class="muted">${esc(k)}</span>${ic("arrow")}<span class="to">${esc(dd?.name ?? "the workshop you choose")}</span></div>`).join("")}</div>` :
        `<div class="callout c-info">${ic("info")}<div class="t"><b>Nothing would reach it</b><span>${d.conds.length ? "No job last week matched all of these conditions." : ""}</span></div></div>`}
      ${dd && s.hits.length ? (perWeek <= dd.cap ? `<div class="callout c-ok">${ic("check")}<div class="t"><b>Fits their capacity</b><span>About ${perWeek} jobs a week against a stated capacity of ${dd.cap}.</span></div></div>` : `<div class="callout c-warn">${ic("alert")}<div class="t"><b>More than they can take</b><span>About ${perWeek} jobs a week against a stated capacity of ${dd.cap}. Split the rule or add a workshop.</span></div></div>`) : ""}
      ${s.hits.length ? `<span class="mono muted">SAMPLE OF MATCHED JOBS</span>${s.hits.slice(0,4).map(j => `<div class="job-mini">${ic(j.vehicle==="e-bike"?"bike":"scooter")}<div class="t"><span>${esc(j.text)}</span><span class="mono muted">${j.id} · ${j.vehicle} · ${j.city}</span></div><span class="muted" style="font-size:13px">${j.age<24?'today':Math.floor(j.age/24)+'d ago'}</span></div>`).join("")}` : ""}
    </div>
  </div>`;
}

/* workshops + import */
const WS_BASE = [
  ["Taller Gràcia","Barcelona","08012","e-bike","brakes, motor",30],["BiciFix Poblenou","Barcelona","08005","e-bike, e-scooter","brakes",24],
  ["Oficina Alcântara","Lisboa","1300-012","e-scooter","all",60],["Battery partner · Lisboa","Lisboa","1950-133","e-scooter","battery",25],
  ["Certified safety · Belém","Lisboa","1400-038","e-bike, e-scooter","brakes",30],["Atelier Sécurité Lyon 7","Lyon","69007","e-bike","brakes",20]
];
function importRows(){
  const names = ["Cycles Guillotière","Atelier Vaise","Roue Libre Confluence","Garage Monplaisir","Vélo Brotteaux","Atelier Gerland","Cycles Jean Macé","Atelier Perrache","Vélo Saxe","Atelier Montchat","Roue Libre Villette","Atelier Bellecour","Garage Fourvière","Cycles Grange Blanche","Atelier Sans Souci","Vélo Charpennes","Atelier Masséna","Cycles Foch","Atelier Cordeliers","Vélo Hôtel de Ville","Atelier Terreaux","Garage Ampère","Cycles Debourg","Atelier Jaurès","Vélo Valmy","Atelier Gorge de Loup","Cycles Laënnec","Atelier Mermoz","Garage Bachut","Vélo Oullins","Atelier Écully","Cycles Bron","Atelier Caluire","Vélo Tassin","Atelier Saint-Fons","Garage Villeurbanne","Cycles Décines","Vélo Grand Clément"];
  const rows = names.map((n,i) => ({row:i+1, name:n, city:"Lyon", zip:String(69001 + (i % 9)), veh:i%3?"e-bike":"e-bike, e-scooter", cert:["brakes, motor","battery","motor","brakes"][i%4], cap:String(8 + (i*7)%17)}));
  rows.splice(6, 0, {row:7, name:"Atelier Croix-Rousse", city:"Lyon", zip:"", veh:"e-bike", cert:"brakes, motor", cap:"18"});
  rows.splice(18, 0, {row:19, name:"Vélo Garage Part-Dieu", city:"Lyon", zip:"69003", veh:"e-bike, e-scooter", cert:"battery", cap:"tweny"});
  rows.splice(32, 0, {row:33, name:"Atelier Croix-Rousse", city:"Lyon", zip:"69004", veh:"e-bike", cert:"brakes", cap:"12"});
  rows.forEach((r,i) => r.row = i+1);
  rows.forEach(r => r.bad = Object.keys(problems(r, rows)));
  return rows;
}
function problems(r, rows){
  const p = {};
  if (!/^\d{5}$/.test(r.zip.trim())) p.zip = r.zip.trim() ? "Postcode must be 5 digits" : "Missing postcode";
  if (!/^\d{1,3}$/.test(r.cap.trim()) || +r.cap < 1) p.cap = "Capacity must be a number";
  const first = rows.find(x => x.name.trim().toLowerCase() === r.name.trim().toLowerCase());
  if (first && first !== r) p.name = `Same workshop as row ${pad(first.row)}`;
  return p;
}
function vWorkshops(){
  const n = WS_BASE.length + (S.imported || 0);
  return `<div class="head"><div class="t"><h1>Workshops</h1><p class="muted">${n} workshops in 3 cities. Rules send jobs to these, or to groups of them.</p></div>
    <button type="button" class="btn btn-primary" data-act="import">${ic("upload")}Import from spreadsheet</button></div>
  ${S.imported ? `<div class="callout c-info">${ic("route")}<div class="t"><b>${S.imported} Lyon workshops are in — but no rule sends e-bikes there yet</b><span>Lyon e-bike jobs still fall to the unrouted queue.</span></div><button type="button" class="btn btn-secondary" data-act="lyonrule">Create the rule</button></div>` : ""}
  <div class="card tscroll"><table><thead><tr><th>Workshop</th><th>City</th><th>Postcode</th><th>Vehicles</th><th>Certified for</th><th>Weekly capacity</th></tr></thead><tbody>
  ${WS_BASE.map(w => `<tr><td><b style="font-weight:500">${esc(w[0])}</b></td><td>${w[1]}</td><td class="data">${w[2]}</td><td>${w[3]}</td><td>${w[4]}</td><td class="data">${w[5]}</td></tr>`).join("")}
  ${S.imported ? `<tr><td colspan="6" class="muted">+ ${S.imported} imported Lyon workshops · grouped as “Lyon partner workshops”</td></tr>` : ""}
  </tbody></table></div>`;
}
function vImport(){
  const rows = S.importing;
  rows.forEach(r => r.p = problems(r, rows));
  const bad = rows.filter(r => Object.keys(r.p).length), show = S.showAll ? rows : rows.filter(r => r.bad.length);
  const cell = (r, k, cls = "") => {
    const was = r.bad.includes(k), now = r.p[k];
    if (!was) return `<td class="${cls}">${esc(r[k])}</td>`;
    return `<td class="${now?'err':'fixed'}"><input class="inl ${cls}" data-act="fix" data-row="${r.row}" data-k="${k}" value="${esc(r[k])}" placeholder="${k==='zip'?'Add postcode':''}" aria-label="Row ${r.row} ${k}" aria-invalid="${!!now}"></td>`;
  };
  return `<div class="head"><div class="t"><span class="mono muted">WORKSHOPS / IMPORT</span><h1>Add workshops from a spreadsheet</h1></div></div>
  <div class="steps"><span class="step"><i>${ic("check")}</i>Upload</span>${ic("arrow")}<span class="step cur"><i>2</i>Check</span>${ic("arrow")}<span class="step todo"><i>3</i>Confirm</span></div>
  <div class="card filebar">${ic("file")}<div class="t"><b>workshops-lyon-dec.csv</b><span class="muted" style="font-size:13px">${rows.length} rows · 7 columns matched automatically</span></div>
    <span class="tag t-ok">${rows.length - bad.length} ready</span>${bad.length?`<span class="tag t-error">${bad.length} to fix</span>`:''}
    <div class="seg" role="group" aria-label="Rows"><button type="button" data-act="rows" data-v="0" aria-pressed="${!S.showAll}">Only problems</button><button type="button" data-act="rows" data-v="1" aria-pressed="${S.showAll}">All rows</button></div></div>
  <div class="card" style="overflow:hidden"><div class="tscroll"><table><thead><tr><th>Row</th><th>Workshop</th><th>City</th><th>Postcode</th><th>Vehicles</th><th>Certified for</th><th>Weekly capacity</th><th>Problem</th></tr></thead><tbody id="irows">
    ${show.map(r => `<tr><td class="data">${pad(r.row)}</td>${cell(r,"name")}<td>${r.city}</td>${cell(r,"zip","data")}<td>${r.veh}</td><td>${r.cert}</td>${cell(r,"cap","data")}
      <td>${Object.keys(r.p).length ? `<span class="prob">${ic("alert")}${esc(Object.values(r.p)[0])}</span>` : r.bad.length ? `<span class="prob ok">${ic("check")}Fixed</span>` : ""}</td></tr>`).join("")}
  </tbody></table></div>
  ${!S.showAll ? `<div class="tfoot">${ic("check")}<span>${rows.length - rows.filter(r=>r.bad.length).length} rows were fine from the start and are hidden.</span></div>` : ""}</div>
  <div class="actions"><button type="button" class="btn btn-ghost" data-act="go" data-v="workshops">Back</button><span class="grow"></span>
    ${bad.length ? `<button type="button" class="btn btn-secondary" data-act="doimport" data-skip="1">Skip ${bad.length} and import ${rows.length - bad.length}</button>` : ""}
    <button type="button" class="btn btn-primary" data-act="doimport" ${bad.length?'disabled':''}>${ic("upload")}Import ${rows.length} workshops</button></div>`;
}

/* jobs */
function jobRows(){
  let js = JOBS.filter(j => j.open);
  if (S.jobCity !== "all") js = js.filter(j => j.city === S.jobCity);
  const unrouted = js.filter(j => !routeWith(RULES, j).dest);
  const late = js.filter(j => routeWith(RULES, j).dest ? false : j.age >= 2);
  return {js, unrouted, late};
}
function vJobs(){
  const {js, unrouted, late} = jobRows();
  const list = S.jobTab === "unrouted" ? unrouted : S.jobTab === "late" ? late : js;
  const firstUn = unrouted[0];
  const head = `<div class="head"><div class="t"><h1>Repair jobs</h1><p class="muted">Each job shows which rule sent it where, so a wrong destination can be traced to a rule, not a person.</p></div>
    <div class="seg" role="group" aria-label="View as"><button type="button" data-act="jview" data-v="ops" aria-pressed="${S.jobView==='ops'}">Operations view</button><button type="button" data-act="jview" data-v="ws" aria-pressed="${S.jobView==='ws'}">Workshop view</button></div></div>`;
  if (S.jobView === "ws") return head + vWorkshopView();
  return head + `
  <div class="toolbar">
    ${[["open","All open",js.length,"neutral"],["unrouted","Unrouted",unrouted.length,"error"],["late","Late",late.length,"warn"]].map(([k,l,n,t]) => `<button type="button" class="tab" data-act="jtab" data-v="${k}" aria-pressed="${S.jobTab===k}">${l}<span class="tag t-${t}">${n}</span></button>`).join("")}
    <span class="grow"></span>
    <select class="select" data-act="jcity" aria-label="City"><option value="all">All cities</option>${FIELDS.city.map(c=>`<option ${S.jobCity===c?'selected':''}>${c}</option>`).join("")}</select>
  </div>
  <div class="card" style="overflow:hidden"><div class="tscroll"><table><thead><tr><th>Job</th><th>City</th><th>Workshop</th><th>Sent by</th><th>Status</th><th>Due</th><th><span class="sr">Action</span></th></tr></thead><tbody>
  ${list.length ? list.map(j => {
    const x = routeWith(RULES, j), un = !x.dest, d = x.dest ? dest(x.dest) : null;
    const opts = D.filter(o => !o.city || o.city === j.city);
    return `<tr class="job ${un?'hot':''}"><td><span class="t">${ic(j.vehicle==="e-bike"?"bike":"scooter")}<span><b>${esc(j.text)}</b><span class="mono muted">${j.id} · ${j.fault}</span></span></span></td>
      <td>${j.city}</td><td>${un?'<span class="muted">—</span>':esc(d.name)}</td>
      <td>${x.manual?'<span class="tag t-neutral">Manual · Iker</span>':un?'<span class="tag t-error">Fallback</span>':ruleTag(x.idx)}</td>
      <td>${un?'<span class="tag t-error">Needs a workshop</span>':`<span class="tag ${j.wstatus==='Waiting parts'?'t-warn':j.wstatus==='Received'?'t-info':'t-ok'}">${j.wstatus}</span>`}</td>
      <td><span class="due ${un&&j.age>=2?'late':''}">${ic("clock")}${un&&j.age>=2?`Overdue ${j.age}h`:j.age<10?'Today 18:00':'Fri 12'}</span></td>
      <td>${un?`<select class="select" data-act="assign" data-id="${j.id}" aria-label="Pick a workshop for ${j.id}"><option value="">Pick…</option>${opts.map(o=>`<option value="${o.id}">${esc(o.name)}</option>`).join("")}</select>`:''}</td></tr>`;
  }).join("") : `<tr><td colspan="7"><div class="empty">Nothing here. Every open job has a workshop.</div></td></tr>`}
  </tbody></table></div></div>
  ${firstUn ? `<div class="callout c-info">${ic("route")}<div class="t"><b>Why ${firstUn.id} has no workshop</b><span>No rule covers ${firstUn.vehicle}s with a ${firstUn.fault} fault in ${firstUn.city}, so it fell to the queue. Pick a workshop now, or turn this into a rule so the next one routes itself.</span></div><button type="button" class="btn btn-secondary" data-act="fromjob" data-id="${firstUn.id}">${ic("plus")}Make a rule from this job</button></div>` : ""}`;
}
function vWorkshopView(){
  const w = dest(S.wsPick) || D[0];
  const js = JOBS.filter(j => j.open && routeWith(RULES, j).dest === w.id);
  const next = {"Received":"In repair","In repair":"Done","Waiting parts":"In repair"};
  return `<div class="toolbar"><span class="muted">What a workshop sees:</span>
    <select class="select" data-act="wspick" aria-label="Workshop">${D.map(o=>`<option value="${o.id}" ${o.id===w.id?'selected':''}>${esc(o.name)}</option>`).join("")}</select>
    <span class="grow"></span><span class="tag t-info">${js.length} open · capacity ${w.cap}/week</span></div>
  <div class="card" style="overflow:hidden"><div class="tscroll"><table><thead><tr><th>Job</th><th>City</th><th>Fault</th><th>Status</th><th><span class="sr">Action</span></th></tr></thead><tbody>
  ${js.length ? js.map(j => `<tr class="job"><td><span class="t">${ic(j.vehicle==="e-bike"?"bike":"scooter")}<span><b>${esc(j.text)}</b><span class="mono muted">${j.id}</span></span></span></td><td>${j.city}</td><td>${j.fault}</td>
    <td><span class="tag ${j.wstatus==='Done'?'t-ok':j.wstatus==='Waiting parts'?'t-warn':'t-info'}">${j.wstatus}</span></td>
    <td>${j.wstatus!=='Done'?`<button type="button" class="btn btn-secondary btn-sm" data-act="advance" data-id="${j.id}">Mark ${next[j.wstatus].toLowerCase()}</button>`:''}</td></tr>`).join("")
    : `<tr><td colspan="5"><div class="empty">No open jobs for this workshop.</div></td></tr>`}
  </tbody></table></div></div>
  <p class="muted" style="font-size:13px">Workshops see only their jobs and the fault reported — not the rules, and not other workshops.</p>`;
}

/* ---------- render ---------- */
function renderNav(){
  const {unrouted} = jobRows();
  const items = [["rules","route","Routing rules"],["workshops","tool","Workshops"],["jobs","list","Repair jobs"]];
  const cur = S.view === "builder" ? "rules" : S.view === "import" ? "workshops" : S.view;
  $("#nav").innerHTML = items.map(([v,i,l]) => `<button type="button" class="nav" data-act="go" data-v="${v}" ${cur===v?'aria-current="page"':''}>${ic(i)}${l}${v==="jobs"&&unrouted.length?`<span class="n">${unrouted.length}</span>`:""}</button>`).join("");
}
function render(focus){
  renderNav();
  $("#main").innerHTML = ({rules:vRules, builder:vBuilder, workshops:vWorkshops, import:vImport, jobs:vJobs})[S.view]();
  if (focus) { $("#main").focus({preventScroll:true}); window.scrollTo({top:0}); }
  if (S.flash){ const el = document.getElementById("rule-" + S.flash); if (el) el.scrollIntoView({block:"center", behavior:"smooth"}); S.flash = null; }
}
const go = v => { S.view = v; render(true); };

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b || b.tagName === "SELECT" || b.tagName === "INPUT" && b.type !== "checkbox") return;
  const a = b.dataset.act, i = +b.dataset.i;
  switch (a){
    case "go": if (b.dataset.tab) S.jobTab = b.dataset.tab; go(b.dataset.v); break;
    case "new": S.draft = newDraft(); go("builder"); break;
    case "edit": S.draft = newDraft(null, i); go("builder"); break;
    case "up": case "down": { const j = a === "up" ? i-1 : i+1; [RULES[i], RULES[j]] = [RULES[j], RULES[i]]; S.flash = RULES[j].id; render(); break; }
    case "toggle": RULES[i].on = b.checked; render(); break;
    case "fixshadow": { const k = shadowOf(RULES, i); const [r] = RULES.splice(i,1); RULES.splice(k,0,r); S.flash = r.id; render(); toast(`Moved to rule ${pad(k+1)} — it gets its jobs now`); break; }
    case "addc": { const used = S.draft.conds.map(c=>c.f); const f = Object.keys(FIELDS).find(x=>!used.includes(x)); S.draft.conds.push({f, v:FIELDS[f][0]}); render(); break; }
    case "rmc": S.draft.conds.splice(i,1); render(); break;
    case "save": {
      const s = simulate(), d = S.draft;
      const r = {id: d.editId ?? ++uid, conds:d.conds, dest:d.dest, how:d.how, on:true};
      RULES = [...s.base.slice(0,s.pos), r, ...s.base.slice(s.pos)];
      S.flash = r.id; S.draft = null; S.view = "rules"; render(true);
      toast(`Saved as rule ${pad(s.pos+1)} · ${s.hits.length} jobs re-routed`); break;
    }
    case "import": S.importing = importRows(); S.showAll = false; go("import"); break;
    case "rows": S.showAll = b.dataset.v === "1"; render(); break;
    case "doimport": {
      const rows = S.importing; rows.forEach(r => r.p = problems(r, rows));
      const ok = rows.filter(r => !Object.keys(r.p).length);
      S.imported = ok.length;
      if (!dest("lyon")) D.push({id:"lyon", name:"Lyon partner workshops", city:"Lyon", cap: ok.reduce((a,r)=>a + (+r.cap||0), 0)});
      S.importing = null; go("workshops"); toast(`${ok.length} workshops imported`); break;
    }
    case "lyonrule": S.draft = newDraft([{f:"vehicle",v:"e-bike"},{f:"city",v:"Lyon"}]); S.draft.dest = "lyon"; go("builder"); break;
    case "jtab": S.jobTab = b.dataset.v; render(); break;
    case "jview": S.jobView = b.dataset.v; render(); break;
    case "fromjob": { const j = JOBS.find(x => x.id === b.dataset.id); S.draft = newDraft([{f:"vehicle",v:j.vehicle},{f:"city",v:j.city}]); if (j.city === "Lyon" && dest("lyon")) S.draft.dest = "lyon"; go("builder"); break; }
    case "advance": { const j = JOBS.find(x => x.id === b.dataset.id); j.wstatus = ({"Received":"In repair","In repair":"Done","Waiting parts":"In repair"})[j.wstatus]; render(); break; }
  }
});
document.addEventListener("change", e => {
  const t = e.target, a = t.dataset.act, i = +t.dataset.i; if (!a) return;
  if (a === "cf"){ S.draft.conds[i] = {f:t.value, v:FIELDS[t.value][0]}; render(); }
  else if (a === "cv"){ S.draft.conds[i].v = t.value; const c = S.draft.conds.find(c=>c.f==="city"); const dd = dest(S.draft.dest); if (c && dd && dd.city && dd.city !== c.v) S.draft.dest = ""; render(); }
  else if (a === "dest"){ S.draft.dest = t.value; render(); }
  else if (a === "how"){ S.draft.how = t.value; render(); }
  else if (a === "jcity"){ S.jobCity = t.value; render(); }
  else if (a === "wspick"){ S.wsPick = t.value; render(); }
  else if (a === "assign" && t.value){ const j = JOBS.find(x => x.id === t.dataset.id); j.manual = t.value; render(); toast(`${j.id} sent to ${dest(t.value).name}`); }
});
document.addEventListener("input", e => {
  const t = e.target; if (t.dataset.act !== "fix") return;
  const r = S.importing.find(x => x.row === +t.dataset.row); r[t.dataset.k] = t.value;
  // re-render keeping focus and caret
  const key = t.dataset.row + t.dataset.k, pos = t.selectionStart; render();
  const n = document.querySelector(`[data-act="fix"][data-row="${t.dataset.row}"][data-k="${t.dataset.k}"]`); if (n){ n.focus(); n.setSelectionRange(pos,pos); }
});

render();
})();
