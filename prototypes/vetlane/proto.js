/* Vetlane prototype — portal + clinic app sharing one state.
   Fictional data. Market rules are illustrative only, not real regulation. */
(() => {
"use strict";

/* ---------- icons (same set as the Figma library) ---------- */
const P = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  package:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  truck:'<path d="M2 6h11v10H2zM13 10h4l4 3v3h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  chev:'<path d="m6 9 6 6 6-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  check:'<path d="M5 12.5 9.5 17 19 7"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
  snow:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>',
  shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
  scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  thermo:'<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>'
};
const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const eur = n => "€" + n.toFixed(2);
const $ = s => document.querySelector(s);

/* ---------- data ---------- */
const PRODUCTS = [
  {id:1, name:"Amoxicillin 250 mg tablets", sku:"VL-10442", unit:"100 count", cat:"Pharmacy", onHand:18, last:"2026-11-28", price:42.60, usual:2, reg:true},
  {id:2, name:"Nitrile exam gloves, size M", sku:"VL-20118", unit:"box of 100", cat:"Consumables", onHand:46, last:"2026-11-14", price:9.80, usual:4},
  {id:3, name:"Feline trivalent vaccine", sku:"VL-31007", unit:"10 doses", cat:"Vaccines", onHand:0, last:"2026-10-30", price:118.00, usual:3, reg:true, cold:true},
  {id:4, name:"Absorbable suture 3-0", sku:"VL-12085", unit:"12 pack", cat:"Surgical", onHand:30, last:"2026-11-02", price:27.40, usual:1},
  {id:5, name:"IV catheter 22G", sku:"VL-40311", unit:"50 pack", cat:"Surgical", onHand:6, last:"2026-11-21", price:31.90, usual:4},
  {id:6, name:"Chlorhexidine scrub 4%", sku:"VL-15520", unit:"500 ml", cat:"Consumables", onHand:22, last:"2026-11-09", price:7.25, usual:2},
  {id:7, name:"Canine DHPPi vaccine", sku:"VL-31012", unit:"10 doses", cat:"Vaccines", onHand:4, last:"2026-11-18", price:96.50, usual:2, reg:true, cold:true},
  {id:8, name:"Meloxicam oral suspension", sku:"VL-10871", unit:"32 ml", cat:"Pharmacy", onHand:11, last:"2026-11-25", price:14.90, usual:2, reg:true},
  {id:9, name:"Syringes 5 ml", sku:"VL-20240", unit:"box of 100", cat:"Consumables", onHand:3, last:"2026-11-12", price:11.60, usual:3},
  {id:10, name:"Surgical drape 75×90", sku:"VL-12310", unit:"25 pack", cat:"Surgical", onHand:14, last:"2026-10-28", price:22.00, usual:1}
];
const LOW = 10;
const stock = p => p.onHand === 0 ? "out" : p.onHand < LOW ? "low" : "in";

/* Illustrative only — not real regulation. Same screen, the rules are data. */
const MARKETS = {
  ES:{name:"Spain", licence:"ES-28-VET-04417", rx:false, slots:["Fri 12 Dec · 08:00–10:00","Fri 12 Dec · 15:00–17:00","Mon 15 Dec · 08:00–10:00"], slotRule:"Mon–Fri · 2 windows", lang:"Spanish", coldFee:12},
  PT:{name:"Portugal", licence:"", rx:true, slots:["Tue 16 Dec · 09:00–12:00","Thu 18 Dec · 09:00–12:00"], slotRule:"Tue, Thu · 1 window", lang:"Portuguese", coldFee:15},
  FR:{name:"France", licence:"FR-75-VET-11802", rx:true, slots:["Fri 12 Dec · 07:30–09:30","Sat 13 Dec · 08:00–10:00"], slotRule:"Mon–Sat · 1 window", lang:"French", coldFee:14}
};

const S = {
  view:"overview", market:"ES",
  sel:new Map([[1,2],[3,3],[5,4]]),          // id → qty (portal selection = cart)
  qty:Object.fromEntries(PRODUCTS.map(p => [p.id, p.usual])),
  q:"", cat:"all", sort:{key:"name", dir:1}, page:0, compact:false,
  licence:{ES:MARKETS.ES.licence, PT:"", FR:MARKETS.FR.licence}, rx:"", slot:0,
  orders:[
    {id:"VL-20918", when:"Arriving today 09:00–10:00", boxes:4, cold:1, status:"transit"},
    {id:"VL-20877", when:"Delivered 4 Dec", boxes:2, cold:0, status:"received", note:"Signed by R. Sanz"}
  ],
  claims:[{id:"VL-C-0412", what:"Damaged box · Order VL-20855", status:"photos", from:"portal"}],
  activity:[{t:"08:12", txt:"Order VL-20918 left the cold-chain hub", src:"system"}],
  nextOrder:20919, nextClaim:413,
  /* phone */
  tab:"today", pscreen:"today", scanId:1, scanQty:2,
  boxes:[true,true,true,false], probe:"4.2", indicator:"ok",
  rep:{photos:2, kind:"temp", lot:"24B-0917", order:"VL-20918", box:"Box 4"}
};

const now = () => { const d = new Date(); return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0"); };
const log = (txt, src) => S.activity.unshift({t:now(), txt, src});
const toast = (txt) => {
  const el = document.createElement("div");
  el.className = "toast"; el.innerHTML = ic("check") + `<span>${esc(txt)}</span>`;
  $("#toasts").appendChild(el); setTimeout(() => el.remove(), 3200);
};
const flash = sel => requestAnimationFrame(() => { const el = document.querySelector(sel); if (el){ el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); } });

/* ---------- small renderers ---------- */
const badgeStock = p => ({
  in:`<span class="badge b-success">${ic("check")}In stock</span>`,
  low:`<span class="badge b-warning">${ic("alert")}Low stock</span>`,
  out:`<span class="badge b-danger">${ic("close")}Out of stock</span>`
})[stock(p)];
const qtyCtl = (id, v, act = "qty") => `<span class="qty"><button type="button" data-act="${act}" data-id="${id}" data-d="-1" aria-label="Decrease" ${v<=1?"disabled":""}>${ic("minus")}</button><output aria-live="polite">${v}</output><button type="button" data-act="${act}" data-id="${id}" data-d="1" aria-label="Increase">${ic("plus")}</button></span>`;
const openClaims = () => S.claims.filter(c => c.status !== "closed").length;
const inTransit = () => S.orders.filter(o => o.status === "transit" || o.status === "confirmed").length;

/* ---------- portal ---------- */
function renderNav(){
  const items = [["overview","home","Overview"],["reorder","package","Reorder"],["orders","truck","Orders"],["claims","clipboard","Claims"],["documents","file","Documents"]];
  $("#nav").innerHTML = items.map(([v,i,l]) => {
    const cur = S.view === v || (v === "reorder" && S.view === "checkout");
    let count = "";
    if (v === "reorder" && S.sel.size) count = `<span class="count">${S.sel.size}</span>`;
    if (v === "claims" && S.claims.some(c => c.status === "new")) count = `<span class="count hot">${S.claims.filter(c=>c.status==="new").length}</span>`;
    return `<button type="button" class="nav" data-act="go" data-v="${v}" ${cur?'aria-current="page"':""}>${ic(i)}${l}${count}</button>`;
  }).join("");
  $("#market").innerHTML = Object.entries(MARKETS).map(([k,m]) => `<button type="button" data-act="market" data-v="${k}" aria-pressed="${S.market===k}">${m.name}</button>`).join("");
  $("#crumb").textContent = S.view === "checkout" ? "REORDER  /  CHECKOUT" : S.view.toUpperCase();
}

function vOverview(){
  const low = PRODUCTS.filter(p => stock(p) !== "in").sort((a,b) => a.onHand - b.onHand);
  const cold = S.orders.filter(o => o.cold && (o.status === "transit" || o.status === "confirmed")).length;
  return `
  <div><h2>Good morning, Marta</h2><p class="sub">Clínica Albor · ${MARKETS[S.market].name}</p></div>
  <div class="kpis">
    <div class="kpi warn"><span class="l">${ic("alert")}Running low</span><span class="v">${low.length}</span><span class="h">${low.filter(p=>stock(p)==="out").length} out of stock</span></div>
    <div class="kpi"><span class="l">${ic("truck")}On the way</span><span class="v">${inTransit()}</span><span class="h">${cold ? `${cold} with refrigerated boxes` : "Nothing refrigerated pending"}</span></div>
    <div class="kpi ${S.claims.some(c=>c.status!=="closed")?"dang":""}"><span class="l">${ic("clipboard")}Open claims</span><span class="v">${openClaims()}</span><span class="h">${S.claims.some(c=>c.status==="photos")?"1 waiting on photos":"All being reviewed"}</span></div>
    <div class="kpi"><span class="l">${ic("package")}In your cart</span><span class="v">${S.sel.size}</span><span class="h">${[...S.sel.values()].reduce((a,b)=>a+b,0)} units ready to review</span></div>
  </div>
  <div class="cols">
    <div class="panel">
      <div class="panel-h"><h3>Running low</h3><button type="button" class="btn btn-ghost btn-sm" data-act="go" data-v="reorder">Open reorder ${ic("arrow")}</button></div>
      ${low.map(p => `<div class="list-row"><div class="t"><b>${esc(p.name)}</b><span class="mono">${p.sku} · ${p.onHand} on hand · usual order ${p.usual}</span></div>${badgeStock(p)}</div>`).join("")}
    </div>
    <div class="panel">
      <div class="panel-h"><h3>Activity</h3><span class="badge b-neutral">${ic("phone")}App + portal</span></div>
      <div id="activity">${S.activity.slice(0,7).map(a => `<div class="list-row"><span class="mono">${a.t}</span><div class="t">${esc(a.txt)}</div>${a.src==="app"?`<span class="badge b-cold">${ic("phone")}App</span>`:a.src==="portal"?`<span class="badge b-neutral">Portal</span>`:""}</div>`).join("")}</div>
    </div>
  </div>`;
}

function rows(){
  const q = S.q.trim().toLowerCase();
  let r = PRODUCTS.filter(p => (S.cat === "all" || p.cat === S.cat) && (!q || (p.name + " " + p.sku + " " + p.cat).toLowerCase().includes(q)));
  const k = S.sort.key, d = S.sort.dir;
  r.sort((a,b) => (k === "name" ? a.name.localeCompare(b.name) : a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * d);
  return r;
}
const PER = 6;
function tableHTML(){
  const r = rows(), pages = Math.max(1, Math.ceil(r.length / PER));
  if (S.page >= pages) S.page = pages - 1;
  const vis = r.slice(S.page * PER, S.page * PER + PER);
  const allSel = vis.length && vis.every(p => S.sel.has(p.id)), some = vis.some(p => S.sel.has(p.id));
  const th = (key, label, cls = "") => `<th class="${cls}" ${S.sort.key===key?`aria-sort="${S.sort.dir>0?"ascending":"descending"}"`:""}><button type="button" data-act="sort" data-k="${key}">${label}${ic("chev")}</button></th>`;
  const units = [...S.sel.values()].reduce((a,b)=>a+b,0);
  return `
  ${S.sel.size ? `<div class="bulk"><b>${S.sel.size} product${S.sel.size>1?"s":""} selected · ${units} units</b><button type="button" class="btn btn-ghost btn-sm link" data-act="clear">Clear</button><button type="button" class="btn btn-primary btn-sm" data-act="go" data-v="checkout">Review order ${ic("arrow")}</button></div>` : ""}
  <div class="tscroll"><table>
    <thead><tr><th style="width:52px"><input type="checkbox" class="check" data-act="all" aria-label="Select all on this page" ${allSel?"checked":""} data-ind="${!allSel && some}"></th>
      ${th("name","Product")}<th>Stock</th>${th("onHand","On hand","r")}${th("last","Last ordered","r c-last")}${th("price","Unit price","r")}<th>Quantity</th><th style="width:48px"><span class="sr">Actions</span></th></tr></thead>
    <tbody>${vis.length ? vis.map(p => `
      <tr class="${S.sel.has(p.id)?"sel":""}" id="row-${p.id}">
        <td><input type="checkbox" class="check" data-act="pick" data-id="${p.id}" aria-label="Select ${esc(p.name)}" ${S.sel.has(p.id)?"checked":""}></td>
        <td><span class="pn">${esc(p.name)}</span><span class="ps mono">SKU ${p.sku} · ${p.unit}</span></td>
        <td>${badgeStock(p)}</td>
        <td class="data r">${p.onHand}</td><td class="data r c-last">${p.last}</td><td class="data r">${eur(p.price)}</td>
        <td>${qtyCtl(p.id, S.sel.get(p.id) ?? S.qty[p.id])}</td>
        <td><button type="button" class="btn btn-ghost btn-sm" aria-label="More for ${esc(p.name)}">${ic("more")}</button></td>
      </tr>`).join("") : `<tr><td colspan="8"><div class="empty">No products match “${esc(S.q)}”. Try a SKU or clear the category.</div></td></tr>`}
    </tbody></table></div>
  <div class="tfoot"><span>Showing ${r.length ? S.page*PER+1 : 0}–${S.page*PER+vis.length} of ${r.length} products · prices exclude VAT</span>
    <button type="button" class="btn btn-ghost btn-sm" data-act="page" data-d="-1" ${S.page===0?"disabled":""}>Previous</button>
    <button type="button" class="btn btn-ghost btn-sm" data-act="page" data-d="1" ${S.page>=pages-1?"disabled":""}>Next</button></div>`;
}
function vReorder(){
  const cats = ["all", ...new Set(PRODUCTS.map(p => p.cat))];
  return `
  <div><h2>Reorder supplies</h2><p class="sub">Suggested quantities come from what you used in the last 8 weeks. Adjust anything before adding it.</p></div>
  <div class="panel ${S.compact?"density-compact":""}" id="tpanel">
    <div class="tbar">
      <div class="field" style="flex:1 1 260px"><label for="q">Search</label><div class="control">${ic("search")}<input id="q" data-act="search" value="${esc(S.q)}" placeholder="Name, SKU or category" autocomplete="off"></div></div>
      <div class="field" style="flex:0 1 220px"><label for="cat">Category</label><div class="control"><select id="cat" data-act="cat">${cats.map(c => `<option value="${c}" ${S.cat===c?"selected":""}>${c==="all"?"All categories":c}</option>`).join("")}</select></div></div>
      <span class="grow"></span>
      <div class="field"><span class="help">Density</span><div class="seg" role="group" aria-label="Table density"><button type="button" data-act="density" data-v="0" aria-pressed="${!S.compact}">Comfortable</button><button type="button" data-act="density" data-v="1" aria-pressed="${S.compact}">Compact</button></div></div>
    </div>
    <div id="tbl">${tableHTML()}</div>
  </div>`;
}

function checkoutState(){
  const m = MARKETS[S.market];
  const items = [...S.sel].map(([id,q]) => ({p:PRODUCTS.find(x=>x.id===id), q}));
  const sub = items.reduce((a,i) => a + i.p.price * i.q, 0);
  const hasCold = items.some(i => i.p.cold), hasReg = items.some(i => i.p.reg);
  const lic = S.licence[S.market].trim();
  const licOk = !hasReg || /^[A-Z]{2}-\d{2}-VET-\d{5}$/.test(lic) && lic.startsWith(S.market);
  const rxNeeded = m.rx && hasReg, rxOk = !rxNeeded || S.rx.trim().length >= 4;
  const fee = hasCold ? m.coldFee : 0;
  return {m, items, sub, hasCold, hasReg, lic, licOk, rxNeeded, rxOk, fee, total:sub+fee, ok:items.length && licOk && rxOk};
}
function vCheckout(){
  const c = checkoutState(), m = c.m;
  if (!c.items.length) return `<div><h2>Review order</h2></div><div class="panel"><div class="empty">Your cart is empty. Pick products in Reorder or scan them with the clinic app.<br><br><button type="button" class="btn btn-primary" data-act="go" data-v="reorder">Go to reorder</button></div></div>`;
  return `
  <div><h2>Review order · ${m.name}</h2><p class="sub">${c.items.length} products · delivery to Clínica Albor</p></div>
  <div class="cols">
    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="panel"><div class="panel-h"><h3>Items</h3><button type="button" class="btn btn-ghost btn-sm" data-act="go" data-v="reorder">Edit</button></div>
        ${c.items.map(({p,q}) => `<div class="list-row"><div class="t"><b>${esc(p.name)}</b><span class="mono">SKU ${p.sku} · qty ${q}</span></div>${p.reg?`<span class="badge b-regulated">${ic("shield")}Regulated</span>`:""}${p.cold?`<span class="badge b-cold">${ic("snow")}Cold chain</span>`:""}<span class="mono" style="font-size:13px">${eur(p.price*q)}</span></div>`).join("")}
      </div>
      <div class="panel"><div class="panel-h"><h3>Requirements in ${m.name}</h3></div><div class="panel-b" id="reqs">${reqsHTML(c)}</div></div>
      <div class="panel"><div class="panel-h"><h3>Delivery</h3></div><div class="panel-b">
        <label class="radio"><input type="radio" checked name="dl">Standard · next working day for ambient items</label>
        ${c.hasCold ? `<div class="field" style="max-width:360px"><label for="slot">Refrigerated slot for cold-chain items</label><div class="control"><select id="slot" data-act="slot">${m.slots.map((s,i)=>`<option value="${i}" ${S.slot===i?"selected":""}>${s}</option>`).join("")}</select></div><span class="help">Someone must be on site to sign and log the probe reading.</span></div>` : ""}
      </div></div>
    </div>
    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="panel"><div class="panel-h"><h3>Summary</h3></div><div class="panel-b" id="summary">${summaryHTML(c)}</div></div>
      <div class="panel rules"><div class="panel-h"><h3>Market rules</h3><span class="badge b-neutral">${m.name}</span></div>
        <div class="list-row"><span class="t">Clinic licence</span><span class="mono">Required</span></div>
        <div class="list-row"><span class="t">Prescription reference</span><span class="mono ${m.rx?"req-warn":"req-off"}">${m.rx?"Regulated items":"Not required"}</span></div>
        <div class="list-row"><span class="t">Refrigerated slots</span><span class="mono">${m.slotRule}</span></div>
        <div class="list-row"><span class="t">Invoice language</span><span class="mono">${m.lang}</span></div>
        <div class="list-row"><span class="help">Same screen, same components: the rules are data.<br>Illustrative only — not real regulation.</span></div>
      </div>
    </div>
  </div>`;
}
function reqsHTML(c){
  const m = c.m;
  if (!c.hasReg) return `<div class="alert a-success">${ic("check")}<div><b>Nothing extra needed</b><span>No regulated items in this order.</span></div></div>`;
  const licErr = c.lic && !c.licOk;
  return `
    ${m.licence ? `<div class="alert a-info">${ic("info")}<div><b>Licence on file</b><span>Regulated items in ${m.name} are checked against your clinic licence.</span></div></div>`
                : `<div class="alert a-warning">${ic("alert")}<div><b>No licence on file for ${m.name}</b><span>Add it once; we keep it for the next orders.</span></div></div>`}
    <div class="fields">
      <div class="field ${licErr?"error":""}" id="f-lic"><label for="lic">Clinic licence number</label><div class="control"><input id="lic" data-act="lic" value="${esc(S.licence[S.market])}" placeholder="${S.market}-00-VET-00000" autocomplete="off"></div>
        <span class="help" id="h-lic">${licErr ? `Format is ${S.market}-00-VET-00000` : c.licOk ? (m.licence ? "Verified · valid until 24 Dec 2026" : "Looks right") : "Needed for regulated items"}</span></div>
      ${c.rxNeeded ? `<div class="field" id="f-rx"><label for="rx">Prescription reference</label><div class="control"><input id="rx" data-act="rx" value="${esc(S.rx)}" placeholder="e.g. RX-2026-1183" autocomplete="off"></div><span class="help">Required in ${m.name} for regulated items</span></div>` : ""}
    </div>`;
}
function summaryHTML(c){
  return `
    <div class="sum-row"><span class="k">Subtotal</span><span class="mono" style="font-size:13px">${eur(c.sub)}</span></div>
    ${c.fee ? `<div class="sum-row"><span class="k">Refrigerated delivery</span><span class="mono" style="font-size:13px">${eur(c.fee)}</span></div>` : ""}
    <div class="sum-row"><span class="k">Taxes</span><span class="k">Calculated on the invoice</span></div>
    <div class="sum-row sum-total"><span>Total before taxes</span><span class="v">${eur(c.total)}</span></div>
    <button type="button" class="btn btn-primary btn-block" data-act="place" ${c.ok?"":"disabled"}>Place order</button>
    ${c.ok ? "" : `<span class="help">${!c.licOk ? "Add a valid clinic licence to continue." : "Add the prescription reference to continue."}</span>`}`;
}
function refreshCheckout(){
  const c = checkoutState();
  $("#summary").innerHTML = summaryHTML(c);
  const f = $("#f-lic"), h = $("#h-lic"), m = c.m;
  if (f){ const err = c.lic && !c.licOk; f.classList.toggle("error", !!err);
    h.textContent = err ? `Format is ${S.market}-00-VET-00000` : c.licOk ? (m.licence ? "Verified · valid until 24 Dec 2026" : "Looks right") : "Needed for regulated items"; }
}

function vOrders(){
  const st = o => ({transit:`<span class="badge b-cold">${ic("truck")}In transit</span>`, confirmed:`<span class="badge b-neutral">Confirmed</span>`, received:`<span class="badge b-success">${ic("check")}Received</span>`, issue:`<span class="badge b-danger">${ic("alert")}Received with issue</span>`})[o.status];
  return `<div><h2>Orders</h2><p class="sub">Deliveries are received in the clinic app; the reading and signature land here.</p></div>
  <div class="panel">${S.orders.map(o => `<div class="list-row" id="ord-${o.id}"><div class="t"><b>${o.id}</b><span class="mono">${o.boxes} boxes${o.cold?` · ${o.cold} refrigerated`:""} · ${esc(o.when)}${o.note?` · ${esc(o.note)}`:""}</span></div>${st(o)}</div>`).join("")}</div>`;
}
function vClaims(){
  const st = c => ({photos:`<span class="badge b-warning">${ic("camera")}Needs photos</span>`, review:`<span class="badge b-neutral">In review</span>`, new:`<span class="badge b-danger">New</span>`})[c.status];
  return `<div><h2>Claims</h2><p class="sub">Problems reported at the delivery door arrive here with photos, lot and probe reading attached.</p></div>
  <div class="panel">${S.claims.map(c => `<div class="list-row" id="clm-${c.id}"><div class="t"><b>${c.id}</b><span class="mono">${esc(c.what)}</span></div>${c.from==="app"?`<span class="badge b-cold">${ic("phone")}From app</span>`:""}${st(c)}</div>`).join("")}</div>`;
}
function vDocs(){
  return `<div><h2>Documents</h2><p class="sub">Invoices, delivery notes and cold-chain logs.</p></div>
  <div class="panel"><div class="empty">Not part of this prototype. The case study explains what is and isn't built.</div></div>`;
}

function renderPortal(focusView){
  renderNav();
  const v = {overview:vOverview, reorder:vReorder, checkout:vCheckout, orders:vOrders, claims:vClaims, documents:vDocs}[S.view];
  $("#view").innerHTML = v();
  syncIndeterminate();
  if (focusView) $("#view").focus({preventScroll:true});
}
function renderTable(){ $("#tbl").innerHTML = tableHTML(); syncIndeterminate(); renderNav(); }
function syncIndeterminate(){ document.querySelectorAll('[data-ind]').forEach(el => el.indeterminate = el.dataset.ind === "true"); }

/* ---------- phone ---------- */
function renderTabs(){
  const t = [["today","home","Today"],["scan","scan","Scan"],["deliveries","truck","Deliveries"],["claims","clipboard","Claims"]];
  $("#ptabs").innerHTML = t.map(([v,i,l]) => `<button type="button" class="p-tab" data-act="tab" data-v="${v}" ${S.tab===v?'aria-current="page"':""}>${ic(i)}${l}${v==="claims"&&S.claims.some(c=>c.status==="photos")?'<span class="dot" aria-label="needs attention"></span>':""}</button>`).join("");
}
function pToday(){
  const o = S.orders.find(x => x.status === "transit");
  const conf = S.orders.filter(x => x.status === "confirmed");
  const low = PRODUCTS.filter(p => stock(p) !== "in").sort((a,b)=>a.onHand-b.onHand).slice(0,4);
  const pend = S.claims.find(c => c.status === "photos");
  return `
  <div class="p-head"><div class="t"><span class="mono" style="color:var(--vl-text-secondary)">THU 11 DEC · CLÍNICA ALBOR</span><h4>Today</h4></div>${ic("bell")}</div>
  ${o ? `<div class="dcard"><div class="row">${ic("truck")}<span class="mono" style="flex:1">ARRIVING 09:00–10:00</span><span class="badge b-cold">${ic("snow")}${o.cold} cold box</span></div><h5>Order ${o.id} · ${o.boxes} boxes</h5><button type="button" class="btn btn-primary btn-block" data-act="tab" data-v="deliveries">Start receiving</button></div>`
      : `<div class="dcard done"><div class="row">${ic("check")}<b>Nothing left to receive today</b></div></div>`}
  ${conf.map(x => `<div class="alert a-info">${ic("truck")}<div><b>Order ${x.id} confirmed</b><span>${esc(x.when)} · placed in the portal</span></div></div>`).join("")}
  ${pend ? `<button type="button" class="alert a-warning" style="text-align:left" data-act="tab" data-v="claims">${ic("alert")}<div><b>Claim ${pend.id} needs photos</b><span>Add them here, it updates in the portal.</span></div></button>` : ""}
  <div class="p-head"><h5 class="t" style="font-size:16px;line-height:24px">Running low</h5><button type="button" class="btn btn-ghost btn-sm" data-act="tab" data-v="scan">Scan</button></div>
  <div class="plist">${low.map(p => `<div class="list-row"><div class="t"><b>${esc(p.name)}</b><span class="help">${p.onHand} left · usual order ${p.usual}</span></div>${stock(p)==="out"?'<span class="badge b-danger">Out</span>':'<span class="badge b-warning">Low</span>'}<button type="button" class="round ${S.sel.has(p.id)?"on":""}" data-act="padd" data-id="${p.id}" aria-label="${S.sel.has(p.id)?"In cart":"Add"} ${esc(p.name)}">${ic(S.sel.has(p.id)?"check":"plus")}</button></div>`).join("")}</div>`;
}
function pScan(){
  const p = PRODUCTS.find(x => x.id === S.scanId);
  return `
  <div class="cam"><div class="frame"><div class="beam"></div></div><span>Point at the barcode on the shelf box</span>
    <button type="button" class="btn btn-secondary btn-sm" data-act="rescan">Simulate another scan</button></div>
  <div class="sheet"><div class="grab"></div>
    <div style="display:flex;gap:12px;align-items:center"><div class="thumb">${ic("package")}</div><div><b style="font-size:16px">${esc(p.name)}</b><div class="mono" style="color:var(--vl-text-secondary)">SKU ${p.sku} · ${p.unit}</div></div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${stock(p)==="in"?`<span class="badge b-success">${p.onHand} on hand</span>`:`<span class="badge ${stock(p)==="out"?"b-danger":"b-warning"}">${ic("alert")}${p.onHand} left</span>`}${p.reg?`<span class="badge b-regulated">${ic("shield")}Regulated</span>`:""}${p.cold?`<span class="badge b-cold">${ic("snow")}Cold</span>`:""}<span class="mono">${eur(p.price)} / unit</span></div>
    <div style="display:flex;align-items:center;gap:12px"><span class="help" style="flex:1;font-size:13px">Suggested from the last 8 weeks</span>${qtyCtl(p.id, S.scanQty, "sqty")}</div>
    <button type="button" class="btn btn-primary btn-block" data-act="scanadd">${ic("plus")}${S.sel.has(p.id)?`Update to ${S.scanQty} in order`:`Add ${S.scanQty} to order`}</button>
  </div>`;
}
function probeState(){ const v = parseFloat(String(S.probe).replace(",", ".")); return {v, ok: !isNaN(v) && v >= 2 && v <= 8, empty: String(S.probe).trim()===""}; }
function pReceive(){
  const o = S.orders.find(x => x.status === "transit");
  if (!o){
    const last = S.orders.find(x => x.id === "VL-20918");
    return `<div class="p-head"><div class="t"><h4>Deliveries</h4></div></div>
    <div class="dcard done"><div class="row">${ic("check")}<b>${last.id} ${last.status==="issue"?"received with an issue":"received"}</b></div><span>${esc(last.note||"")}</span></div>
    <p class="help" style="font-size:13px">The portal already shows it under Orders.</p>`;
  }
  const names = ["Box 1 · Gloves, syringes","Box 2 · Sutures, catheters","Box 3 · Chlorhexidine","Box 4 · Vaccines"];
  const meta = ["12 items · ambient","9 items · ambient","6 items · ambient","3 items · refrigerated"];
  const pr = probeState();
  return `
  <div class="p-head"><div class="t"><span class="mono" style="color:var(--vl-text-secondary)">RECEIVING · ${o.id}</span><h5>${S.boxes.filter(Boolean).length} of 4 boxes checked</h5></div></div>
  <div class="plist">${names.map((n,i) => `<label class="list-row" style="cursor:pointer"><input type="checkbox" class="check" data-act="box" data-i="${i}" ${S.boxes[i]?"checked":""}><div class="t"><b>${n}</b><span class="help">${meta[i]}</span></div>${i===3?`<span class="badge b-cold">${ic("snow")}Check</span>`:""}</label>`).join("")}</div>
  <div class="p-card"><b>Before you sign for box 4</b>
    <div class="field ${!pr.empty && !pr.ok?"error":""}" id="f-probe"><label for="probe">Probe reading</label><div class="control">${ic("thermo")}<input id="probe" data-act="probe" inputmode="decimal" value="${esc(S.probe)}" style="font-family:var(--vl-mono)"><span class="mono">°C</span></div><span class="help" id="h-probe">${probeHelp(pr)}</span></div>
    <label class="radio"><input type="radio" name="ind" data-act="ind" value="ok" ${S.indicator==="ok"?"checked":""}>Indicator intact</label>
    <label class="radio"><input type="radio" name="ind" data-act="ind" value="bad" ${S.indicator==="bad"?"checked":""}>Indicator triggered or missing</label>
  </div>
  <div id="recv-actions">${recvActions()}</div>`;
}
const probeHelp = pr => pr.empty ? "Accepted range for this box: 2–8 °C" : pr.ok ? "Within 2–8 °C · logged with your signature" : "Outside 2–8 °C. Don't put it on the shelf — report it.";
function recvActions(){
  const pr = probeState(), all = S.boxes.every(Boolean), coldOk = pr.ok && S.indicator === "ok";
  return `<div style="display:flex;flex-direction:column;gap:10px">
    <button type="button" class="btn btn-primary btn-block" data-act="confirm" ${all && coldOk ? "" : "disabled"}>Confirm receipt</button>
    <button type="button" class="btn ${all && coldOk ? "btn-secondary" : "btn-primary"} btn-block" data-act="report" ${all && coldOk ? 'style="background:var(--vl-bg-surface);color:var(--vl-text-primary)"' : ""}>Report a problem</button>
    ${!all ? '<span class="help" style="text-align:center">Tick every box you have in hand.</span>' : !coldOk ? '<span class="help" style="text-align:center;color:var(--vl-status-danger-fg)">The cold box can\'t be accepted as it is.</span>' : ""}</div>`;
}
function pReport(){
  const r = S.rep, kinds = [["temp","Temperature out of range"],["damage","Damaged box"],["wrong","Wrong item or quantity"]];
  return `
  <div class="p-head"><div class="t"><span class="mono" style="color:var(--vl-text-secondary)">${esc(r.box).toUpperCase()} · ${r.order}</span><h5>Report a problem</h5></div><button type="button" data-act="tab" data-v="deliveries" aria-label="Close">${ic("close")}</button></div>
  <div class="photos">${Array.from({length:Math.min(r.photos,5)},(_,i)=>`<div class="ph">${ic("camera")}<span class="mono">IMG_${412+i}</span></div>`).join("")}${r.photos<5?`<button type="button" class="ph add" data-act="photo">${ic("plus")}Add</button>`:""}</div>
  <div class="p-card"><b>What happened?</b>${kinds.map(([k,l]) => `<label class="radio"><input type="radio" name="kind" data-act="kind" value="${k}" ${r.kind===k?"checked":""}>${l}</label>`).join("")}</div>
  <div class="field"><label for="lot">Lot number</label><div class="control"><input id="lot" data-act="lot" value="${esc(r.lot)}" style="font-family:var(--vl-mono)"></div></div>
  <div class="alert a-info">${ic("info")}<div><b>Becomes a claim in the portal</b><span>Marta sees it under Claims with your photos${r.kind==="temp"?" and the probe reading":""} already attached.</span></div></div>
  <button type="button" class="btn btn-primary btn-block" data-act="send" ${r.photos?"":"disabled"}>Send to claims</button>`;
}
function pClaims(){
  return `<div class="p-head"><div class="t"><h4>Claims</h4></div></div>
  <div class="plist">${S.claims.map(c => `<div class="list-row"><div class="t"><b>${c.id}</b><span class="help">${esc(c.what)}</span></div>${c.status==="photos"?`<button type="button" class="btn btn-primary btn-sm" data-act="addphotos" data-id="${c.id}">${ic("camera")}Add photos</button>`:c.status==="new"?'<span class="badge b-danger">Sent</span>':'<span class="badge b-neutral">In review</span>'}</div>`).join("")}</div>
  <button type="button" class="btn btn-secondary btn-block" data-act="report">${ic("plus")}Report a new problem</button>`;
}
function renderPhone(){
  renderTabs();
  const s = S.pscreen;
  $("#pbody").innerHTML = ({today:pToday, scan:pScan, deliveries:pReceive, report:pReport, claims:pClaims})[s]();
  $("#pbody").scrollTop = 0;
}

/* ---------- actions ---------- */
const all = () => { renderPortal(); renderPhone(); };
function go(v){ S.view = v; renderPortal(true); }
function setMarket(k){ S.market = k; S.slot = 0; S.rx = ""; renderPortal(); }

document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act, id = +b.dataset.id, d = +b.dataset.d;
  switch (a){
    case "show": document.querySelectorAll('[data-act="show"]').forEach(x => x.setAttribute("aria-pressed", x === b)); $("#stage").dataset.show = b.dataset.v; break;
    case "go": go(b.dataset.v); break;
    case "market": setMarket(b.dataset.v); break;
    case "sort": { const k = b.dataset.k; S.sort = {key:k, dir: S.sort.key === k ? -S.sort.dir : 1}; renderTable(); break; }
    case "page": S.page += d; renderTable(); break;
    case "density": S.compact = b.dataset.v === "1"; $("#tpanel").classList.toggle("density-compact", S.compact); document.querySelectorAll('[data-act="density"]').forEach(x => x.setAttribute("aria-pressed", x === b)); break;
    case "clear": S.sel.clear(); renderTable(); renderPhone(); break;
    case "qty": { const v = Math.max(1, (S.sel.get(id) ?? S.qty[id]) + d); S.qty[id] = v; if (S.sel.has(id)) S.sel.set(id, v); renderTable(); break; }
    case "pick": if (b.checked) S.sel.set(id, S.qty[id]); else S.sel.delete(id); renderTable(); renderPhone(); break;
    case "all": { const vis = rows().slice(S.page*PER, S.page*PER+PER); const on = b.checked; vis.forEach(p => on ? S.sel.set(p.id, S.qty[p.id]) : S.sel.delete(p.id)); renderTable(); renderPhone(); break; }
    case "place": {
      const c = checkoutState(); if (!c.ok) break;
      const oid = "VL-" + S.nextOrder++;
      const when = c.hasCold ? c.m.slots[S.slot] : "Next working day";
      S.orders.unshift({id:oid, when, boxes:Math.max(1, Math.ceil(c.items.length/2)), cold:c.hasCold?1:0, status:"confirmed"});
      c.items.forEach(({p}) => p.last = "2026-12-11");
      log(`Order ${oid} placed for ${c.m.name} · ${eur(c.total)}`, "portal");
      S.sel.clear(); S.view = "orders"; all(); flash(`#ord-${oid}`); toast(`Order ${oid} placed · the clinic app shows it now`); break;
    }
    /* phone */
    case "tab": S.tab = b.dataset.v; S.pscreen = b.dataset.v; renderPhone(); break;
    case "padd": { const p = PRODUCTS.find(x => x.id === id); if (S.sel.has(id)) { S.sel.delete(id); } else { S.sel.set(id, p.usual); log(`${p.name} ×${p.usual} added from the app`, "app"); toast(`${p.name} added to the portal cart`); } all(); flash(`#row-${id}`); break; }
    case "rescan": { const order = [1,7,9,5,3,8]; S.scanId = order[(order.indexOf(S.scanId)+1) % order.length]; S.scanQty = PRODUCTS.find(x=>x.id===S.scanId).usual; renderPhone(); break; }
    case "sqty": S.scanQty = Math.max(1, S.scanQty + d); renderPhone(); break;
    case "scanadd": { const p = PRODUCTS.find(x => x.id === S.scanId); S.sel.set(p.id, S.scanQty); S.qty[p.id] = S.scanQty; log(`Scanned ${p.name} · ×${S.scanQty} to cart`, "app"); toast(`${p.name} ×${S.scanQty} is in Marta's cart`); all(); flash(`#row-${p.id}`); break; }
    case "box": S.boxes[+b.dataset.i] = b.checked; $("#recv-actions").innerHTML = recvActions(); b.closest(".p-body").querySelector("h5").textContent = `${S.boxes.filter(Boolean).length} of 4 boxes checked`; break;
    case "ind": S.indicator = b.value; $("#recv-actions").innerHTML = recvActions(); break;
    case "confirm": {
      const o = S.orders.find(x => x.status === "transit"); o.status = "received"; o.when = "Received today " + now(); o.note = `Signed by R. Sanz · ${probeState().v.toFixed(1)} °C logged`;
      log(`${o.id} received · cold box at ${probeState().v.toFixed(1)} °C`, "app"); all(); toast(`${o.id} received · the portal has the reading`); break;
    }
    case "report": S.rep = {photos:0, kind: probeState().ok && S.indicator==="ok" ? "damage" : "temp", lot:"24B-0917", order:"VL-20918", box:"Box 4"}; S.pscreen = "report"; S.tab = "deliveries"; renderPhone(); break;
    case "kind": S.rep.kind = b.value; renderPhone(); break;
    case "photo": S.rep.photos++; renderPhone(); break;
    case "send": {
      const cid = "VL-C-0" + S.nextClaim++, kinds = {temp:"Temperature out of range", damage:"Damaged box", wrong:"Wrong item or quantity"};
      S.claims.unshift({id:cid, what:`${kinds[S.rep.kind]} · ${S.rep.box} · lot ${S.rep.lot}`, status:"new", from:"app"});
      const o = S.orders.find(x => x.id === S.rep.order); if (o && o.status === "transit"){ o.status = "issue"; o.when = "Received today " + now(); o.note = `Claim ${cid} opened`; }
      log(`Claim ${cid} sent from the delivery door · ${S.rep.photos} photos`, "app");
      S.tab = "claims"; S.pscreen = "claims"; all(); flash(`#clm-${cid}`); toast(`Claim ${cid} is in the portal`); break;
    }
    case "addphotos": { const c = S.claims.find(x => x.id === b.dataset.id); c.status = "review"; log(`3 photos added to ${c.id}`, "app"); all(); toast(`${c.id} moved to review`); break; }
  }
});

document.addEventListener("input", e => {
  const t = e.target, a = t.dataset.act; if (!a) return;
  if (a === "search"){ S.q = t.value; S.page = 0; renderTable(); }
  else if (a === "cat"){ S.cat = t.value; S.page = 0; renderTable(); }
  else if (a === "slot"){ S.slot = +t.value; }
  else if (a === "lic"){ S.licence[S.market] = t.value.toUpperCase(); if (t.value !== t.value.toUpperCase()){ const p = t.selectionStart; t.value = t.value.toUpperCase(); t.setSelectionRange(p,p); } refreshCheckout(); }
  else if (a === "rx"){ S.rx = t.value; refreshCheckout(); }
  else if (a === "probe"){ S.probe = t.value; const pr = probeState(); $("#f-probe").classList.toggle("error", !pr.empty && !pr.ok); $("#h-probe").textContent = probeHelp(pr); $("#recv-actions").innerHTML = recvActions(); }
  else if (a === "lot"){ S.rep.lot = t.value; }
});

all();
})();
