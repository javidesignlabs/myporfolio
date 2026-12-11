/* Gluecharm — clickable rebuild of the 2022–23 designs.
   Everything is scripted and local: no network calls, no real AI. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    $("#toasts").appendChild(t); setTimeout(function () { t.remove(); }, 2600);
  }

  /* ---------- views ---------- */
  var generated = false;
  function show(view) {
    if (view === "story" && !generated) view = "start";
    ["start", "story", "usecase"].forEach(function (v) { $("#v-" + v).hidden = v !== view; });
    $("#rail").hidden = view !== "story";
    $$(".side a").forEach(function (a) { a.classList.remove("on"); });
    var on = $(".nav-" + view); if (on) on.classList.add("on");
    window.scrollTo(0, 0);
    if (view === "usecase") { drawWires(); fit(); }
  }
  document.addEventListener("click", function (e) {
    var v = e.target.closest("[data-view]");
    if (v) { e.preventDefault(); show(v.getAttribute("data-view")); return; }
    var s = e.target.closest("[data-soon]");
    if (s) { e.preventDefault(); toast("Not part of this prototype — the story and use case flows are."); }
  });
  $("#collapse").addEventListener("click", function () {
    var side = $("#side"), mini = side.classList.toggle("mini");
    this.setAttribute("aria-expanded", String(!mini));
    this.setAttribute("aria-label", mini ? "Expand menu" : "Collapse menu");
  });

  /* ---------- three questions ---------- */
  var qs = ["#q1", "#q2", "#q3"];
  function checkQs() {
    var ok = qs.every(function (q) { return $(q).value.trim().length > 2; });
    $("#generate").disabled = !ok; $("#qhint").hidden = ok;
  }
  qs.forEach(function (q) { $(q).addEventListener("input", checkQs); });
  $("#example").addEventListener("click", function () {
    $("#q1").value = "Customers abandon checkout when they have to type their card details every time they buy.";
    $("#q2").value = "Let them pay with a card in one step, validate it as they type and save it for next time.";
    $("#q3").value = "Returning customers, on desktop and mobile.";
    checkQs(); $("#generate").focus();
  });
  $("#generate").addEventListener("click", function () {
    var btn = this; btn.disabled = true;
    var steps = $("#steps"), li = $$("li", steps); steps.hidden = false;
    li.forEach(function (l) { l.className = ""; });
    var i = 0, gap = reduce ? 60 : 520;
    (function next() {
      if (i > 0) li[i - 1].className = "done";
      if (i === li.length) { generated = true; renderStory(); show("story"); revealStory(); steps.hidden = true; btn.disabled = false; return; }
      li[i].className = "on"; i++; setTimeout(next, gap);
    })();
  });

  /* ---------- story ---------- */
  var who = function () { var w = $("#q3").value.trim().toLowerCase(); return /returning/.test(w) || !w ? "a returning customer" : "a user"; };
  var S = [
    { key: "title", kind: "title", v: ["Pay by card at checkout", "One-step card payment", "Card payment with saved cards"] },
    { key: "story", head: true, v: [
        { h: function () { return "As " + who() + ", I want to pay with my credit card so I can finish checkout without leaving the page."; },
          p: "The user wants to complete a purchase quickly with a card, with clear feedback if anything is wrong and the option to save the card for next time." },
        { h: function () { return "As " + who() + ", I want my card remembered so my next purchase takes one tap."; },
          p: "Most checkout drop-off happens at the card form. Saving the card removes it from every purchase after the first." } ] },
    { key: "ac", label: "Acceptance Criteria", list: "ol", v: [
        [["Payment interface", "The payment form shows a clear field for card number, expiry date, CVV and cardholder name."],
         ["Card validation", "Card details are validated as the user types, before the form is submitted."],
         ["Clear error messages", "If data is wrong, the message says which field and how to fix it."],
         ["Payment confirmation", "When the payment succeeds, a confirmation shows the amount and the order number."],
         ["Data security", "Card data is handled according to the payment provider's security standard and never stored in plain text."]],
        [["Saved cards", "A returning user sees their saved card selected by default, showing only the last four digits."],
         ["Card validation", "Expired or declined cards are flagged before the user reaches the confirm step."],
         ["Payment confirmation", "Success shows the amount and order number, and sends a receipt by email."],
         ["Device compatibility", "The form works with autofill on desktop, tablet and mobile browsers."]] ] },
    { key: "flow", label: "Customer Flow", list: "ul", v: [
        [["Start", "The user reviews the basket and proceeds to checkout."],
         ["Payment details", "The user enters card number, expiry, CVV and name."],
         ["Validation", "The system validates the card in real time and highlights errors."],
         ["Processing", "The payment provider authorises the transaction."],
         ["Confirmation", "The user sees the order confirmation and receives a receipt."]],
        [["Start", "The user opens checkout with a saved card preselected."],
         ["Confirm", "The user confirms the CVV and taps Pay."],
         ["Processing", "The payment provider authorises the transaction."],
         ["Completion", "The user lands on the order confirmation."]] ] }
  ];
  var pick = {}; var extra = { ac: [], flow: [] };

  function item(lbl, txt, isNew) {
    return '<li' + (isNew ? ' class="new"' : "") + ' contenteditable="true">' + (lbl ? "<strong>" + esc(lbl) + ":</strong> " : "") + esc(txt) + "</li>";
  }
  var WAND = '<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M3 17 13 7" stroke="#111" stroke-width="1.8" stroke-linecap="round"/><path d="M14 2v3M12.5 3.5h3M17 7v2M16 8h2M9 2v2M8 3h2" stroke="#111" stroke-width="1.3" stroke-linecap="round"/></svg>';

  function secHTML(s, n) {
    var i = pick[s.key] || 0, v = s.v[i], body = "", head;
    if (s.kind === "title") head = esc(v);
    else if (s.head) { head = esc(v.h()); body = '<div class="box"><p contenteditable="true">' + esc(v.p) + "</p></div>"; }
    else {
      head = s.label;
      var items = v.map(function (x) { return item(x[0], x[1]); }).join("") +
        extra[s.key].map(function (x) { return item(x[0], x[1]); }).join("");
      body = '<div class="box"><' + s.list + ' data-list="' + s.key + '">' + items + "</" + s.list + "></div>";
    }
    var add = s.kind === "title" ? "" : '<button class="btn add" type="button" data-add="' + s.key + '">Add item</button>';
    return '<section class="sec ' + (s.kind || "") + '" data-key="' + s.key + '"><span class="num">' + n + '</span><div class="col">' +
      '<div class="sh"><button class="caret" type="button" aria-expanded="true" aria-label="Collapse section"><i></i></button>' +
      '<h2 class="st" contenteditable="true">' + head + '</h2><button class="wand" type="button" aria-label="Regenerate this section" title="Regenerate">' + WAND + "</button></div>" +
      '<div class="sb">' + body + add + "</div></div></section>";
  }
  function renderStory() {
    $("#story").innerHTML = S.map(function (s, i) { return secHTML(s, i + 1); }).join("");
    $$(".sec").forEach(function (el) { el.classList.add("in"); });
    renderCards();
  }
  function revealStory() {
    var secs = $$(".sec");
    secs.forEach(function (el) { el.classList.remove("in"); });
    secs.forEach(function (el, i) { setTimeout(function () { el.classList.add("in"); }, reduce ? 0 : 120 + i * 180); });
  }
  function rerender(key) {
    var i = S.findIndex(function (s) { return s.key === key; });
    var old = $('.sec[data-key="' + key + '"]');
    var wrap = document.createElement("div"); wrap.innerHTML = secHTML(S[i], i + 1);
    var el = wrap.firstChild; el.classList.add("in"); old.replaceWith(el); return el;
  }

  $("#story").addEventListener("click", function (e) {
    var c = e.target.closest(".caret");
    if (c) { var sec = c.closest(".sec"), closed = sec.classList.toggle("closed"); c.setAttribute("aria-expanded", String(!closed)); return; }
    var w = e.target.closest(".wand");
    if (w) {
      var key = w.closest(".sec").getAttribute("data-key"), s = S.find(function (x) { return x.key === key; });
      w.classList.add("spin");
      setTimeout(function () {
        pick[key] = ((pick[key] || 0) + 1) % s.v.length;
        var el = rerender(key); var nw = $(".wand", el); if (nw) nw.focus();
        toast("Regenerated — version " + (pick[key] + 1) + " of " + s.v.length);
      }, reduce ? 0 : 450);
      return;
    }
    var a = e.target.closest("[data-add]");
    if (a) {
      var list = $('[data-list="' + a.getAttribute("data-add") + '"]', a.closest(".sec"));
      var li = document.createElement("li"); li.contentEditable = "true"; li.className = "new"; li.textContent = "";
      list.appendChild(li); li.focus();
      setTimeout(function () { li.classList.add("fade"); }, 50);
    }
  });

  /* ---------- rail: copilot + comments ---------- */
  var cards = [
    { id: "c1", type: "cm", title: "Andy commented", who: "Andy · Product owner · 2h", text: "Do we need saved cards in the first release, or can that wait for v2?" },
    { id: "s1", type: "ai", title: "Copilot", open: true, text: "Acceptance criteria don't cover a declined card. Suggested criterion:", add: ["Declined card", "If the provider declines the payment, the user stays on checkout with their details kept and is told to try another card."] },
    { id: "s2", type: "ai", title: "Copilot", text: "Nothing says what happens if the user closes the tab during processing. Suggested criterion:", add: ["Interrupted payment", "If processing is interrupted, the order is not duplicated when the user retries."] },
    { id: "s3", type: "ai", title: "Copilot", text: "Add accessibility to the definition of done:", add: ["Accessibility", "Every field has a visible label, errors are announced to screen readers and the form works with the keyboard alone."] },
    { id: "c2", type: "cm ai", title: "AI comment", who: "Copilot · consistency check", text: "“Payment confirmation” appears in both the criteria and the customer flow with different wording. Consider keeping one definition." },
    { id: "c3", type: "cm", title: "Steve commented", who: "Steve · Developer · 1d", text: "Which payment provider are we assuming? It changes how validation errors come back." }
  ];
  function renderCards() {
    $("#cards").innerHTML = cards.map(function (c) {
      var isAI = c.type === "ai", body;
      if (isAI) body = "<p>" + esc(c.text) + "</p><p><strong>" + esc(c.add[0]) + ":</strong> " + esc(c.add[1]) + '</p><button class="apply" type="button" data-apply="' + c.id + '"' + (c.applied ? " disabled" : "") + ">" + (c.applied ? "Applied ✓" : "Apply suggestion") + "</button>";
      else body = '<span class="who">' + esc(c.who) + "</span><p>" + esc(c.text) + "</p>";
      var icon = isAI
        ? '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M10 4a4.5 4.5 0 0 0-2.6 8.2V14h5.2v-1.8A4.5 4.5 0 0 0 10 4ZM8 16.5h4M10 1v1.5M3 8H1.5M18.5 8H17M4.6 2.6l1 1M15.4 2.6l-1 1" fill="none" stroke="#3730a3" stroke-width="1.4" stroke-linecap="round"/></svg>'
        : '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 4h10v7H7l-3 2.5V11H3zM9 13v1h4l3 2.5V14h1V7h-3" fill="none" stroke="#3730a3" stroke-width="1.4" stroke-linejoin="round"/></svg>';
      return '<div class="cardx ' + (isAI ? "" : c.type) + '"><button type="button" aria-expanded="' + (c.open ? "true" : "false") + '" data-toggle="' + c.id + '"><span class="pm">' + (c.open ? "−" : "+") + '</span><span class="grow">' + esc(c.title) + "</span>" + icon + '</button><div class="cb"' + (c.open ? "" : " hidden") + ">" + body + "</div></div>";
    }).join("");
  }
  $("#cards").addEventListener("click", function (e) {
    var t = e.target.closest("[data-toggle]");
    if (t) { var c = cards.find(function (x) { return x.id === t.getAttribute("data-toggle"); }); c.open = !c.open; renderCards(); $('[data-toggle="' + c.id + '"]').focus(); return; }
    var ap = e.target.closest("[data-apply]");
    if (ap) {
      var s = cards.find(function (x) { return x.id === ap.getAttribute("data-apply"); });
      s.applied = true; extra.ac.push(s.add);
      var sec = $('.sec[data-key="ac"]'); if (sec) sec.classList.remove("closed");
      var list = $('[data-list="ac"]');
      list.insertAdjacentHTML("beforeend", item(s.add[0], s.add[1], true));
      var li = list.lastElementChild; li.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
      setTimeout(function () { li.classList.add("fade"); }, 900);
      renderCards(); toast("Added to Acceptance Criteria");
    }
  });
  $("#post").addEventListener("click", function () { $("#composer").hidden = false; $("#ctext").focus(); });
  $("#ccancel").addEventListener("click", function () { $("#composer").hidden = true; $("#ctext").value = ""; });
  $("#csend").addEventListener("click", function () {
    var v = $("#ctext").value.trim(); if (!v) { $("#ctext").focus(); return; }
    cards.unshift({ id: "u" + Date.now(), type: "cm", title: "You commented", who: "John Doe · just now", text: v, open: true });
    $("#ctext").value = ""; $("#composer").hidden = true; renderCards(); toast("Comment posted");
  });

  /* ---------- actions menu ---------- */
  var menuBtn = $("#actions"), menu = $("#actions-list");
  function closeMenu() { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function (e) { e.stopPropagation(); var open = menu.hidden; menu.hidden = !open; menuBtn.setAttribute("aria-expanded", String(open)); if (open) $("button", menu).focus(); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".menu")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeMenu(); closeDrawer(); } });
  function markdown() {
    var out = [];
    $$(".sec").forEach(function (sec, i) {
      var h = $(".st", sec).textContent.trim();
      out.push(i === 0 ? "# " + h : "## " + h);
      var p = $(".box p", sec); if (p) out.push("", p.textContent.trim());
      $$("li", sec).forEach(function (li, j) {
        var t = li.textContent.trim(); if (!t) return;
        out.push((sec.getAttribute("data-key") === "ac" ? (j + 1) + ". " : "- ") + t);
      });
      out.push("");
    });
    return out.join("\n");
  }
  menu.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return; closeMenu();
    var act = b.getAttribute("data-act");
    if (act === "md") {
      var url = URL.createObjectURL(new Blob([markdown()], { type: "text/markdown" }));
      var a = document.createElement("a"); a.href = url; a.download = "US23.md"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000); toast("US23.md downloaded");
    } else if (act === "copy") {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(markdown()).then(function () { toast("Copied as Markdown"); }, function () { toast("Your browser blocked the clipboard"); });
      else toast("Your browser blocked the clipboard");
    } else { show("usecase"); toast("Opened as use case UC0023"); }
  });

  /* ---------- use case flow ---------- */
  var nodes = [
    { id: "H001", t: "human", x: 130, y: 40, w: 180, ic: "🪪", name: "Message creation", d: "The shopper starts checkout from the basket.", tip: "Human interactions start a flow. Describe what the person does, not what the system does." },
    { id: "ST001", t: "svc", x: 360, y: 62, w: 170, ic: "🌐", name: "Front-end", d: "", fixed: true, tip: "Services receive and send messages. They don't need a description." },
    { id: "F002", t: "req", x: 580, y: 40, w: 180, ic: "💬", name: "Requested initiated checkout", d: "Sends basket ID and shopper ID to start a checkout session.", tip: "Every request should name the payload it carries." },
    { id: "ACK003", t: "ack", x: 580, y: 200, w: 180, ic: "💬", name: "ACK of message", d: "Confirms the checkout request was received.", tip: "Acknowledgements tell the sender a message arrived — not that it succeeded." },
    { id: "RF006", t: "appm", x: 860, y: 330, w: 180, ic: "💬", name: "Order initiated", d: "", tip: "Application messages are internal events. Say what changed and who listens." },
    { id: "RF005", t: "res", x: 520, y: 330, w: 180, ic: "💬", name: "Response message", d: "Returns the checkout session and payment options to the front-end.", tip: "A response closes a request. Name the request it answers." }
  ];
  var dias = [
    { x: 30, y: 62, ic: "🧑‍💼", lab: "Product manager" }, { x: 820, y: 62, ic: "⇄", lab: "Broker" },
    { x: 1080, y: 62, ic: "⚙", lab: "Checkout service" }, { x: 1080, y: 352, ic: "⚙", lab: "Order service" }, { x: 760, y: 352, ic: "⇄", lab: "Broker" }
  ];
  var canvas = $("#canvas");
  function drawNodes() {
    $$(".node,.dia,.dlab", canvas).forEach(function (n) { n.remove(); });
    dias.forEach(function (d) {
      canvas.insertAdjacentHTML("beforeend", '<div class="dia" style="left:' + d.x + "px;top:" + d.y + 'px"><span aria-hidden="true">' + d.ic + "</span></div>" +
        '<span class="dlab" style="left:' + (d.x - 23) + "px;top:" + (d.y + 80) + 'px">' + esc(d.lab) + "</span>");
    });
    nodes.forEach(function (n) {
      canvas.insertAdjacentHTML("beforeend", '<button type="button" class="node ' + n.t + (n.flag ? " flag" : "") + '" data-node="' + n.id + '" style="left:' + n.x + "px;top:" + n.y + "px;width:" + n.w + 'px">' +
        '<span class="ni" aria-hidden="true">' + n.ic + "</span><b>" + esc(n.name) + "</b><code>" + n.id + "</code>" +
        (n.fixed ? "" : '<span class="nd' + (n.d ? "" : " empty") + '">' + (n.d ? esc(n.d) : "No description yet") + "</span>") + "</button>");
    });
  }
  var wires = [
    [[310, 95], [338, 95]], [[530, 95], [578, 95]], [[760, 95], [818, 95]], [[886, 95], [1078, 95]],
    [[853, 128], [853, 235], [762, 235]], [[580, 235], [470, 235], [470, 132]],
    [[1112, 128], [1112, 350]], [[1078, 385], [1042, 385]], [[860, 385], [826, 385]], [[758, 385], [702, 385]], [[520, 385], [420, 385], [420, 132]],
    [[128, 95], [96, 95]]
  ];
  function drawWires() {
    var svg = $("#wires");
    svg.innerHTML = '<defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" fill="#111827"/></marker></defs>' +
      wires.map(function (p) { return '<polyline points="' + p.map(function (q) { return q.join(","); }).join(" ") + '" fill="none" stroke="#111827" stroke-width="1" marker-end="url(#ar)"/>'; }).join("");
  }
  var zoom = 1;
  function setZoom(z) { zoom = Math.max(.3, Math.min(1.2, z)); canvas.style.transform = "scale(" + zoom + ")"; canvas.parentNode.style.height = (520 * zoom + 40) + "px"; }
  function fit() { var w = $("#cwrap").clientWidth - 48; setZoom(Math.min(1, w / 1180)); }
  window.addEventListener("resize", function () { if (!$("#v-usecase").hidden) fit(); });
  $("#zin").addEventListener("click", function () { setZoom(zoom + .1); });
  $("#zout").addEventListener("click", function () { setZoom(zoom - .1); });

  var current = null, lastFocus = null;
  canvas.addEventListener("click", function (e) {
    var b = e.target.closest("[data-node]"); if (!b) return;
    current = nodes.find(function (n) { return n.id === b.getAttribute("data-node"); }); lastFocus = b;
    $("#dtitle").textContent = { human: "Human interaction", svc: "Service", req: "Request message", ack: "Acknowledgement", appm: "Application message", res: "Response message" }[current.t];
    $("#dcode").textContent = current.id; $("#dico").textContent = current.ic;
    $("#dname").value = current.name; $("#ddesc").value = current.d; $("#dtip").textContent = current.tip;
    $("#ddesc").disabled = !!current.fixed;
    $("#scrim").hidden = false; $("#drawer").hidden = false; (current.d || current.fixed ? $("#dname") : $("#ddesc")).focus();
  });
  function closeDrawer() { if ($("#drawer").hidden) return; $("#scrim").hidden = true; $("#drawer").hidden = true; if (lastFocus) { var el = $('[data-node="' + lastFocus.getAttribute("data-node") + '"]'); if (el) el.focus(); } }
  $("#dclose").addEventListener("click", closeDrawer); $("#dcancel").addEventListener("click", closeDrawer); $("#scrim").addEventListener("click", closeDrawer);
  $("#dsave").addEventListener("click", function () {
    current.name = $("#dname").value.trim() || current.name;
    if (!current.fixed) current.d = $("#ddesc").value.trim();
    if (current.d) current.flag = false;
    drawNodes(); closeDrawer(); toast(current.id + " saved");
  });
  $("#validate").addEventListener("click", function () {
    var missing = nodes.filter(function (n) { return !n.fixed && !n.d; });
    var box = $("#vres"); box.hidden = false;
    nodes.forEach(function (n) { n.flag = missing.indexOf(n) > -1; }); drawNodes();
    if (missing.length) {
      box.className = "vres bad";
      box.innerHTML = "1 issue: <strong>" + missing.map(function (n) { return n.id + " " + esc(n.name); }).join(", ") + "</strong> has no description, so developers won't know what it carries." +
        '<button class="link" type="button" id="fixit">Open ' + missing[0].id + "</button>";
      $("#fixit").addEventListener("click", function () { $('[data-node="' + missing[0].id + '"]').click(); });
    } else {
      box.className = "vres ok";
      box.textContent = "Flow is valid — 6 messages, every request has an acknowledgement and a response.";
    }
  });

  drawNodes(); drawWires(); setZoom(1); checkQs(); show("start");
})();
