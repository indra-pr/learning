/* Copilot, secured: page logic. Topic renderers register with SITE_CORE.render(); shared helpers come from core.js.
   The simulation lives in sim.js. Content lives in data.js (window.SITE). */
(function () {
  "use strict";
  const C = window.SITE_CORE, S = C.S;
  const { $, $$, el, T, TF, N, IC, tile, badge, cites, chevrons, stageColor, reduce, hooks, store } = C;
  const LAYER = id => (S.LAYERS || []).find(l => l.id === id) || { n: id };
  const isLearnUrl = u => /^https:\/\/learn\.microsoft\.com\//.test(u);

  /* ---------- overview ---------- */
  C.render(function renderCards() {
    const box = $("[data-r=cards]"); if (!box || !S.CARDS) return;
    S.CARDS.forEach((t, i) => box.appendChild(el("div", { class: "card take" }, [
      el("div", { class: "n grad-text" }, String(i + 1).padStart(2, "0")), tile(t.ic, ["vio", "atk", "def"][i % 3]),
      el("h3", null, t.h), el("p", null, [t.p + " ", cites(t.s)])
    ])));
  });

  C.render(function renderNumbers() {
    const box = $("[data-r=numbers]"); if (!box || !S.NUMBERS) return;
    const fmt = n => v => (n.pre || "") + (n.dec ? v.toFixed(n.dec) : Math.round(v).toLocaleString("en-US")) + (n.unit || "") + (n.suf || "");
    S.NUMBERS.forEach(n => {
      const v = el("div", { class: "v" });
      box.appendChild(el("div", { class: "card num" }, [tile(n.ic, "sm"), v, el("p", null, n.l), cites(n.s)]));
      C.countUp(v, n.v, fmt(n));
    });
  });

  C.render(function renderJourney() {
    const box = $("[data-r=journey]"); if (!box || !S.JOURNEY) return;
    S.JOURNEY.forEach((j, i) => box.appendChild(el("a", { href: "#" + j.go }, [
      el("span", { class: "jr-h" }, [tile(j.ic, ["vio", "def", "atk"][i % 3] + " sm"), el("span", { class: "jr-n", "aria-hidden": "true" }, String(i + 1).padStart(2, "0"))]),
      el("h3", null, j.h), el("p", null, j.p), el("span", { class: "jr-go" }, j.cta)
    ])));
  });

  /* ---------- how Copilot works: the path of one prompt ---------- */
  C.render(function renderPipe() {
    const box = $("[data-r=pipe]"), P = S.PIPE; if (!box || !P) return;
    const n = P.steps.length;
    const track = el("div", { class: "pl-track" });
    track.style.setProperty("--n", n);
    const wi = P.steps.findIndex(s => s.web);
    let web = null;
    if (wi >= 0) {
      web = el("div", { class: "pl-web" }, [el("span", { class: "chip" }, [IC("globe"), P.web]), el("i", { "aria-hidden": "true" })]);
      web.style.gridColumn = String(wi + 1);
      track.appendChild(web);
    }
    const bound = el("div", { class: "pl-bound", "aria-hidden": "true" }, el("span", null, P.boundary));
    bound.style.gridColumn = P.bound[0] + " / " + (P.bound[1] + 1);
    track.appendChild(bound);
    const fill = el("span", { class: "pl-fill" }), dot = el("span", { class: "pl-dot" });
    const line = el("div", { class: "pl-line", "aria-hidden": "true" }, [fill, dot]);
    track.appendChild(line);
    const btns = P.steps.map((s, i) => {
      const b = el("button", { type: "button", class: "pl-st", "aria-pressed": "false" }, [
        tile(s.ic, s.tc || "def"), el("span", { class: "pl-k" }, TF("~Step {0}", i + 1)), el("b", null, s.n), el("small", null, s.sub)
      ]);
      b.style.gridColumn = String(i + 1);
      b.addEventListener("click", () => { stop(); set(i); });
      track.appendChild(b);
      return b;
    });
    const c1 = el("div"), c2 = el("div"), c3 = el("div");
    const prev = el("button", { type: "button", class: "btn sm" }, "← Previous");
    const play = el("button", { type: "button", class: "btn primary sm" }, "▶ Play");
    const next = el("button", { type: "button", class: "btn sm" }, "Next →");
    const pips = el("span", { class: "pips", "aria-hidden": "true" }, P.steps.map(() => el("span")));
    const cap = el("div", { class: "pl-cap", "data-swap": "", "aria-live": "polite" }, [c1, c2, c3, el("div", { class: "pl-ctl", "data-swap-ignore": "" }, [prev, play, next, pips])]);
    box.append(track, cap);
    let cur = 0, timer = null, touched = false;
    function place() {
      const tr = track.getBoundingClientRect();
      if (!tr.width || getComputedStyle(line).display === "none") return;
      const mid = b => { const r = b.querySelector(".tile").getBoundingClientRect(); return { x: r.left - tr.left + r.width / 2, y: r.top - tr.top + r.height / 2 }; };
      const a = mid(btns[0]), z = mid(btns[n - 1]), k = mid(btns[cur]);
      line.style.left = a.x + "px"; line.style.width = Math.max(0, z.x - a.x) + "px"; line.style.top = (a.y - 2) + "px";
      fill.style.width = Math.max(0, k.x - a.x) + "px"; dot.style.left = Math.max(0, k.x - a.x) + "px";
    }
    function set(i) {
      cur = (i + n) % n;
      const s = P.steps[cur];
      btns.forEach((b, j) => { b.setAttribute("aria-pressed", String(j === cur)); b.classList.toggle("done", j < cur); });
      if (web) web.classList.toggle("on", !!s.web);
      $$("span", pips).forEach((p, j) => p.classList.toggle("on", j === cur));
      c1.textContent = ""; c2.textContent = ""; c3.textContent = "";
      c1.append(el("div", { class: "pl-step" }, [tile(s.ic, "xs " + (s.tc || "def")), el("span", null, TF("~Step {0} of {1} · {2}", cur + 1, n, T(s.n)))]), el("h3", null, s.h), el("p", null, [s.p + " ", cites(s.s)]));
      c2.append(C.h4i("shield_checkmark", "Built in"), el("ul", null, s.built.map(t => el("li", null, [IC("checkmark_circle"), el("span", null, t)]))));
      c3.append(C.h4i("wrench", "Your controls"), el("ul", null, s.ctl.map(([id, t]) => el("li", null, [IC("chevron_right"), el("span", null, [el("a", { href: "#protect-" + id }, LAYER(id).n), " ", el("small", { class: "muted" }, t)])]))));
      place();
    }
    function stop() { touched = true; if (timer) clearInterval(timer); timer = null; play.textContent = T("▶ Play"); }
    function start() { if (timer) return; play.textContent = T("❚❚ Pause"); timer = setInterval(() => set(cur + 1), 6500); }
    prev.addEventListener("click", () => { stop(); set(cur - 1); });
    next.addEventListener("click", () => { stop(); set(cur + 1); });
    play.addEventListener("click", () => { if (timer) stop(); else { touched = true; start(); } });
    set(0);
    if (window.ResizeObserver) new ResizeObserver(place).observe(track);
    const pe = hooks.enter.get("how"), pl = hooks.leave.get("how");
    hooks.enter.set("how", () => { if (pe) pe(); requestAnimationFrame(place); });
    hooks.leave.set("how", () => { if (pl) pl(); if (timer) { clearInterval(timer); timer = null; play.textContent = T("▶ Play"); } });
    if (!reduce && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && !touched) { io.disconnect(); start(); } }, { threshold: .5 });
      io.observe(track);
    }
    window.SITE_QA = window.SITE_QA || {};
    const pq = window.SITE_QA.how;
    window.SITE_QA.how = async () => { if (pq) await pq(); for (let i = 0; i < n; i++) { stop(); set(i); await new Promise(r => setTimeout(r, 30)); } set(0); };
  });

  C.render(function renderCanCant() {
    const box = $("[data-r=cancant]"), D = S.CANCANT; if (!box || !D) return;
    const col = (cls, ic, h, list) => el("div", { class: "card " + cls }, [el("div", { class: "card-head" }, [tile(ic, cls === "no" ? "sm atk" : "sm def"), el("h3", null, h)]),
      el("ul", null, list.map(([t, s]) => el("li", null, [IC(cls === "no" ? "dismiss_circle" : "checkmark_circle"), el("span", null, [t + " ", cites(s)])])))]);
    box.append(col("yes", "checkmark_circle", D.canH, D.can), col("no", "prohibited", D.cantH, D.cant));
  });

  C.render(function renderFaq() {
    const box = $("[data-r=faq]"); if (!box || !S.FAQ) return;
    S.FAQ.forEach(f => box.appendChild(el("details", { id: f.id ? "how-" + f.id : null }, [
      el("summary", null, [tile(f.ic || "question_circle", "xs vio"), el("span", null, f.q)]),
      el("div", { class: "fa" }, f.a.map((p, i) => el("p", null, i === f.a.length - 1 ? [p + " ", cites(f.s)] : p)))
    ])));
  });

  /* ---------- risks: chevrons along the path of a prompt ---------- */
  C.render(function renderRisks() {
    const box = $("[data-r=risks]"), det = $("[data-r=risks-d]"); if (!box || !S.RISKS) return;
    const strip = chevrons(box, S.RISKS.map((r, i) => ({ i, ic: r.ic, label: r.n, sub: r.sub, c: stageColor(i, S.RISKS.length) })), it => set(it.i));
    function set(i) {
      const r = S.RISKS[i];
      strip.press(strip.btns[i]);
      det.textContent = "";
      det.appendChild(el("div", null, [C.h4i(r.ic, r.n), el("p", null, [r.x + " ", cites(r.s)]),
        el("div", { class: "rk-go" }, [r.sim ? el("a", { class: "btn sm primary", href: "#simulate-" + r.sim }, "▶ Try it in the simulation") : null,
          el("a", { class: "btn sm", href: "#protect-risk-" + r.id }, "Layers that help →")])]));
      det.appendChild(el("div", null, [C.h4i("eye", "What you can see"), el("ul", null, r.see.map(x => el("li", null, x)))]));
      det.appendChild(el("div", null, [C.h4i("shield_checkmark", "What helps"), el("ul", null, r.help.map(x => el("li", null, x)))]));
    }
    set(0);
    window.SITE_QA = window.SITE_QA || {};
    const pq = window.SITE_QA.risks;
    window.SITE_QA.risks = async () => { if (pq) await pq(); for (let i = 0; i < S.RISKS.length; i++) { set(i); await new Promise(r => setTimeout(r, 30)); } set(0); };
  });

  C.render(function renderExamples() {
    const box = $("[data-r=examples]"); if (!box || !S.EXAMPLES) return;
    S.EXAMPLES.forEach(x => box.appendChild(el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile(x.ic, "sm " + (x.tc || "vio")), el("div", null, [el("div", { class: "when" }, x.when), el("h3", null, x.h)])]), el("p", null, [x.p + " ", cites(x.s)])])));
  });

  /* ---------- protect: layers, filtered by risk ---------- */
  C.render(function renderLayers() {
    const box = $("[data-r=layers]"), filt = $("[data-r=risk-filter]"), status = $("[data-r=risk-status]"); if (!box || !S.LAYERS) return;
    const cards = S.LAYERS.map(l => {
      const items = l.p.map(([n, t, u, ic, pv]) => el("li", null, [badge(ic || "shield_checkmark"), el("div", null, [
        el("b", null, [n, pv ? el("span", { class: "pv" }, "Preview") : null]), t + " ",
        el("a", { class: "lgo", href: u, target: "_blank", rel: "noopener" }, isLearnUrl(u) ? "Microsoft Learn ↗" : "Source ↗")])]));
      const c = el("article", { class: "card layer flashable", id: "protect-" + l.id, "data-rk": l.rk.join(" ") }, [
        el("div", { class: "card-head" }, [tile(l.ic, "def"), el("h3", null, l.n)]), el("p", { class: "why" }, l.why), el("ul", null, items),
        l.note ? el("p", { class: "lnote" }, [IC("info"), el("span", null, l.note)]) : null, el("div", { class: "lfoot" }, cites(l.s))]);
      box.appendChild(c);
      return c;
    });
    const count = id => S.LAYERS.filter(l => l.rk.indexOf(id) >= 0).length;
    const items = [{ id: "all", ic: "shield_checkmark", label: "All risks", sub: N("{0} layer", "{0} layers", S.LAYERS.length), c: "#4a4560" }]
      .concat(S.RISKS.map((r, i) => ({ id: r.id, ic: r.ic, label: r.n, sub: N("{0} layer", "{0} layers", count(r.id)), c: stageColor(i, S.RISKS.length) })));
    const strip = chevrons(filt, items, (it, b) => pick(it, b));
    function pick(it, b) {
      strip.press(b);
      cards.forEach(c => c.classList.toggle("dim", it.id !== "all" && c.dataset.rk.split(" ").indexOf(it.id) < 0));
      const k = count(it.id);
      status.textContent = it.id === "all"
        ? TF("~Showing all {0} layers. Select a risk to highlight the layers that help with it.", S.LAYERS.length)
        : TF(k === 1 ? "~{0} of {1} layers helps with “{2}”. The others are dimmed." : "~{0} of {1} layers help with “{2}”. The others are dimmed.", k, S.LAYERS.length, T(it.label));
    }
    pick(items[0], strip.btns[0]);
    const prevSub = hooks.sub;
    hooks.sub = (tab, sub) => {
      if (prevSub) prevSub(tab, sub);
      if (tab !== "protect" || sub.indexOf("risk-") !== 0) return;
      const i = items.findIndex(x => x.id === sub.slice(5));
      if (i < 0) return;
      pick(items[i], strip.btns[i]);
      setTimeout(() => filt.closest(".chain-wrap").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 80);
    };
    window.SITE_QA = window.SITE_QA || {};
    const pq = window.SITE_QA.protect;
    window.SITE_QA.protect = async () => { if (pq) await pq(); for (let i = 0; i < items.length; i++) { pick(items[i], strip.btns[i]); await new Promise(r => setTimeout(r, 30)); } pick(items[0], strip.btns[0]); };
  });

  /* ---------- Microsoft's blueprint: three pillars of three steps ---------- */
  C.render(function renderBlueprint() {
    const box = $("[data-r=blueprint]"), B = S.BLUEPRINT; if (!box || !B) return;
    let k = 0;
    B.pillars.forEach((p, pi) => box.appendChild(el("div", { class: "card bp-p " + p.tc }, [
      el("div", { class: "bp-h" }, [tile(p.ic, p.tc), el("div", null, [el("span", { class: "bp-k" }, TF("~Pillar {0}", pi + 1)), el("h3", null, p.n)])]),
      el("ol", null, p.steps.map(([h, t]) => { k++; return el("li", null, [el("span", { class: "bp-n", "aria-hidden": "true" }, String(k)), el("div", null, [el("b", null, h), el("span", null, t)])]); }))
    ])));
    box.appendChild(el("p", { class: "bp-src small muted" }, [T("Source: Microsoft’s foundational deployment guidance, updated November 2026.") + " ", cites(B.s)]));
  });

  /* ---------- licensing at a glance ---------- */
  C.render(function renderLicensing() {
    const box = $("[data-r=licensing]"); if (!box || !S.LICENSING) return;
    box.appendChild(el("div", { class: "lic-h", "aria-hidden": "true" }, [el("span", null, "Capability"), el("span", null, "What you need, as Microsoft Learn states it")]));
    S.LICENSING.forEach(([c, n, s]) => box.appendChild(el("div", { class: "lic-r" }, [el("b", null, c), el("span", null, [n + " ", cites(s)])])));
  });

  /* ---------- Microsoft Purview: capability explorer ---------- */
  C.render(function renderPvCaps() {
    const box = $("[data-r=pvcaps]"); if (!box || !S.PV_CAPS) return;
    const list = el("div", { class: "pvx-list", role: "group", "aria-label": "Microsoft Purview capabilities" });
    const det = el("div", { class: "card pvx-d", "data-swap": "h", "aria-live": "polite", id: "purview-detail" });
    const btns = {};
    let ph = null;
    S.PV_CAPS.forEach(c => {
      if (c.ph !== ph) { ph = c.ph; list.appendChild(el("span", { class: "pvx-ph" }, ph)); }
      const b = el("button", { type: "button", "aria-pressed": "false", "aria-controls": "purview-detail" }, [IC(c.ic), el("span", null, c.n)]);
      b.addEventListener("click", () => pick(c.id, true));
      btns[c.id] = b;
      list.appendChild(b);
    });
    box.append(list, det);
    function pick(id, user) {
      const c = S.PV_CAPS.find(x => x.id === id) || S.PV_CAPS[0];
      Object.keys(btns).forEach(k => btns[k].setAttribute("aria-pressed", String(k === c.id)));
      det.textContent = "";
      det.append(
        el("div", { class: "pvx-top" }, [tile(c.ic, "def"), el("div", null, [el("span", { class: "pvx-ph2" }, c.ph), el("h3", null, c.n)]),
          el("a", { class: "pvx-go", href: c.u, target: "_blank", rel: "noopener" }, "Microsoft Learn ↗")]),
        el("p", null, c.what),
        el("div", { class: "pvx-cols" }, [
          el("div", null, [C.h4i("chat_sparkle", "For Microsoft 365 Copilot"), el("ul", null, c.does.map(d => el("li", null, d)))]),
          el("div", null, [C.h4i("eye", "What you see"), el("p", { class: "small" }, c.see)])]),
        el("p", { class: "pvx-lic" }, [el("b", null, "Licensing: "), c.lic + " ", cites(c.s)]));
      if (user && window.innerWidth <= 900) det.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }
    pick(S.PV_CAPS[0].id, false);
    const prevSub = hooks.sub;
    hooks.sub = (tab, sub) => { if (prevSub) prevSub(tab, sub); if (tab === "purview" && btns[sub]) pick(sub, false); };
    window.SITE_QA = window.SITE_QA || {};
    const pq = window.SITE_QA.purview;
    window.SITE_QA.purview = async () => { if (pq) await pq(); for (const c of S.PV_CAPS) { pick(c.id, false); await new Promise(r => setTimeout(r, 30)); } pick(S.PV_CAPS[0].id, false); };
  });

  /* ---------- Microsoft Purview: an illustrated Activity explorer (AI activities) ---------- */
  C.render(function renderPvAE() {
    const box = $("[data-r=pvae]"), D = S.PV_AE; if (!box || !D) return;
    const KIC = { "AI interaction": "chat_sparkle", "Sensitive info types": "document_lock", "DLP rule match": "shield_task", "AI website visit": "globe" };
    const ALSO = { "AI interaction": ["Audit: CopilotInteraction", "eDiscovery: Copilot activity"], "Sensitive info types": ["Insider Risk Management: Risky AI usage", "Communication Compliance"],
      "DLP rule match": ["DLP alerts in the Purview and Defender portals"], "AI website visit": ["Insider Risk Management: Risky AI usage"] };
    const flt = el("div", { class: "ae-flt", role: "group", "aria-label": "Filter by activity" });
    const kinds = ["All"].concat(D.kinds);
    const fBtns = kinds.map(k => {
      const b = el("button", { type: "button", "aria-pressed": String(k === "All"), translate: k === "All" ? null : "no" }, k);
      b.addEventListener("click", () => filter(k));
      flt.appendChild(b);
      return b;
    });
    const head = el("div", { class: "ae-h", "aria-hidden": "true" }, [el("span", null, "Activity"), el("span", null, "User"), el("span", null, "App"), el("span", null, "Sensitive info or label"), el("span", null, "Time")]);
    const rows = el("div", { class: "ae-rows", "data-filter-rows": ".ae-r" });
    const det = el("div", { class: "ae-d", "aria-live": "polite", "data-swap": "" });
    const rBtns = D.rows.map((r, i) => {
      const b = el("button", { type: "button", class: "ae-r", "aria-pressed": "false", "data-k": r.k }, [
        el("span", { class: "k", translate: "no" }, [IC(KIC[r.k] || "info"), r.k]), el("span", { translate: "no" }, r.who), el("span", { translate: "no" }, r.app),
        el("span", { class: "s", translate: "no" }, r.sit ? el("span", { class: "ae-tag" }, r.sit) : r.lbl ? el("span", { class: "ae-tag lb" }, r.lbl) : "—"), el("span", { class: "s", translate: "no" }, r.t)]);
      b.addEventListener("click", () => show(i));
      rows.appendChild(b);
      return b;
    });
    box.append(
      el("div", { class: "ftop" }, [el("b", { translate: "no" }, "Microsoft Purview"), el("span", { class: "pa-ill" }, "Illustration")]),
      el("div", { class: "ae-body" }, [
        el("div", { class: "fcrumb", translate: "no" }, ["Data Security Posture Management", IC("chevron_right"), "Activity explorer", IC("chevron_right"), el("b", null, "AI activities")]),
        flt, el("div", { class: "ae-grid" }, [el("div", { class: "ae-tbl" }, [head, rows]), det])]));
    function show(i) {
      const r = D.rows[i];
      rBtns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
      det.textContent = "";
      const dl = el("dl");
      [["User", r.who, 1], ["App", r.app, 1], ["Time", r.t, 1], ["Sensitive info types", r.sit, 1], ["Sensitivity label", r.lbl, 1], ["Policy", r.pol, 1]].forEach(([k, v]) => {
        if (!v) return;
        dl.append(el("dt", null, k), el("dd", { translate: "no" }, v));
      });
      det.append(el("h4", { translate: "no" }, [IC(KIC[r.k] || "info"), r.k]), dl);
      if (r.prompt) det.appendChild(el("div", { class: "ae-q" }, [el("small", null, "Prompt"), r.prompt]));
      if (r.resp) det.appendChild(el("div", { class: "ae-q r" }, [el("small", null, "Response"), r.resp]));
      det.appendChild(el("p", { class: "ae-x" }, r.x));
      det.appendChild(el("div", { class: "ae-also" }, [el("small", null, "Also shows up in")].concat((ALSO[r.k] || []).map(t => el("span", null, t)))));
      if (r.sim) det.appendChild(el("a", { class: "ae-sim", href: "#simulate-" + r.sim }, "▶ Replay it in the simulation"));
    }
    function filter(k) {
      fBtns.forEach((b, j) => b.setAttribute("aria-pressed", String(kinds[j] === k)));
      rBtns.forEach(b => b.classList.toggle("dim", k !== "All" && b.dataset.k !== k));
      const first = rBtns.findIndex(b => !b.classList.contains("dim"));
      if (first >= 0) show(first);
    }
    show(0);
    window.SITE_QA = window.SITE_QA || {};
    const pq = window.SITE_QA.purview;
    window.SITE_QA.purview = async () => { if (pq) await pq(); for (const k of kinds) { filter(k); await new Promise(r => setTimeout(r, 30)); } for (let i = 0; i < D.rows.length; i++) { show(i); await new Promise(r => setTimeout(r, 30)); } filter("All"); };
  });

  /* Deep links to a question (#how-<id>) open that answer. */
  C.render(function faqLinks() {
    const prevSub = hooks.sub;
    hooks.sub = (tab, sub) => {
      if (prevSub) prevSub(tab, sub);
      const d = tab === "how" && document.getElementById("how-" + sub);
      if (d && d.tagName === "DETAILS") d.open = true;
    };
  });

  /* ---------- flow: numbered process cards joined by arrows ---------- */
  C.render(function renderFlow() {
    const box = $("[data-r=flow]"); if (!box || !S.FLOW) return;
    box.classList.add("lifecycle", "three");
    box.style.setProperty("--n", Math.min(3, S.FLOW.length));
    S.FLOW.forEach((f, i) => box.appendChild(el("div", { class: "lc" }, [
      el("div", { class: "lch" }, [tile(f.ic, C.isProd(f.ic) ? "sm" : "sm def"), el("span", { class: "lcs", "aria-hidden": "true" }, String(i + 1).padStart(2, "0"))]),
      el("div", { class: "lcn" }, [el("span", { class: "sr-only" }, TF("~Step {0}:", i + 1) + " "), f.n]),
      el("h3", null, f.h), el("p", null, [f.p + " ", f.s ? cites(f.s) : null]), el("p", { class: "sig" }, f.sig || "")
    ])));
  });

  /* ---------- your action ---------- */
  C.render(function renderWeek() {
    const box = $("[data-r=week]"); if (!box || !S.THIS_WEEK) return;
    S.THIS_WEEK.forEach((w, i) => box.appendChild(el("div", { class: "card week" }, [el("div", { class: "card-head" }, [tile(w.ic, ["atk", "vio", "def"][i % 3]), el("div", { class: "n" }, String(i + 1))]),
      el("h3", null, w.h), el("p", null, [w.p + " ", w.s ? cites(w.s) : null]), w.go ? el("a", { class: "pc-link", href: w.go[0] }, w.go[1]) : null])));
  });

  /* The readiness check builds the 30/60/90-day plan: each plan action carries the number of the question it closes (0 = everyone). */
  const STATE = ["no", "part", "yes"];
  const TAGTXT = { no: "Not yet", part: "Partly", unk: "Unanswered" };
  const ARIA = { no: "~From question {0}, answered Not yet. Go to the question.", part: "~From question {0}, answered Partly. Go to the question.", unk: "~From question {0}, not answered yet. Go to the question.", full: "~From question {0}. Go to the question." };
  const KEY = "m365-copilot-ready";
  const stOf = v => (v == null ? "unk" : STATE[v]);
  let planUpdate = null;
  function goQ(n) {
    const li = document.getElementById("rq-" + n); if (!li) return;
    li.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    li.classList.remove("flash"); void li.offsetWidth; li.classList.add("flash");
    setTimeout(() => li.classList.remove("flash"), 1700);
    const b = $(".seg button", li); if (b) b.focus({ preventScroll: true });
  }
  function goPlan() { const h = $("#your-plan"); if (h) h.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }

  C.render(function renderPlan() {
    const box = $("[data-r=plan]"), status = $("[data-r=plan-status]"), keep = $("[data-r=inplace]"); if (!box || !S.PLAN) return;
    const order = { no: 0, part: 1, full: 1, all: 2, unk: 3 };
    let seen = null;
    const cards = S.PLAN.map(p => {
      const count = el("span", { class: "pcount" }), list = el("ul", { class: "acts" });
      box.appendChild(el("div", { class: "card phase " + p.c }, [el("div", { class: "ph-top" }, [tile(p.ic, p.c), count]), el("div", { class: "h" }, p.h), el("h3", null, p.t), list]));
      return { count, list };
    });
    planUpdate = ans => {
      const answered = ans.filter(v => v != null).length, full = answered === 0, now = new Set();
      let total = 0;
      S.PLAN.forEach((p, pi) => {
        const items = p.i.map(([t, s, q], j) => ({ t, s, q, j, st: !q ? "all" : ans[q - 1] == null ? (full ? "full" : "unk") : STATE[ans[q - 1]] }))
          .filter(x => x.st !== "yes")
          .sort((a, b) => order[a.st] - order[b.st] || a.j - b.j);
        const { count, list } = cards[pi];
        const live = items.filter(x => x.st !== "unk").length, unk = items.length - live;
        total += live;
        count.textContent = unk ? TF("~{0} + {1} to confirm", N("{0} action", "{0} actions", live), unk) : N("{0} action", "{0} actions", live);
        list.textContent = "";
        if (!items.length) list.appendChild(el("li", { class: "ph-empty" }, [IC("shield_checkmark"), el("span", null, "Nothing from your answers lands here.")]));
        items.forEach(x => {
          const key = pi + ":" + x.j + ":" + x.st;
          now.add(key);
          let tag;
          if (!x.q) tag = el("span", { class: "qtag s-all", title: "Applies whatever you answered" }, [IC("people"), "Everyone"]);
          else {
            tag = el("button", { type: "button", class: "qtag s-" + x.st, title: TF("~Question {0}: {1}", x.q, T(S.READINESS[x.q - 1].q)), "aria-label": TF(ARIA[x.st], x.q) }, TAGTXT[x.st] ? TF("~Q{0} · {1}", x.q, T(TAGTXT[x.st])) : TF("~Q{0}", x.q));
            tag.addEventListener("click", () => goQ(x.q));
          }
          list.appendChild(el("li", { class: "act s-" + x.st + (seen && !seen.has(key) ? " new" : "") }, [tag, el("p", null, [x.t + " ", cites(x.s)])]));
        });
      });
      seen = now;
      status.textContent = "";
      status.classList.toggle("empty", full);
      const firstUnk = ans.findIndex(v => v == null);
      if (full) {
        status.appendChild(tile("clipboard_task", "sm vio"));
        status.appendChild(el("div", { class: "pst" }, [el("b", null, "No answers yet, so this is the full plan."), el("span", null, "Answer the readiness check above and the plan tailors itself to you.")]));
      } else {
        const tal = el("span", { class: "tally" });
        [[0, "no", "Not yet"], [1, "part", "Partly"], [2, "yes", "Yes"]].forEach(([v, k, l]) => { const c = ans.filter(a => a === v).length; if (c) tal.appendChild(el("span", { class: "s-" + k }, TF("~{0} " + l, c))); });
        if (firstUnk >= 0) tal.appendChild(el("span", { class: "s-unk" }, TF("~{0} to confirm", ans.length - answered)));
        status.appendChild(tile("calendar", "sm"));
        status.appendChild(el("div", { class: "pst" }, [el("b", null, TF(total === 1 ? "~Built from {0} of {1} answers: {2} action." : "~Built from {0} of {1} answers: {2} actions.", answered, ans.length, total)), tal]));
      }
      const back = el("button", { type: "button", class: "btn sm" + (full ? " primary" : "") }, full ? "Start the check ↑" : firstUnk >= 0 ? "Answer the rest ↑" : "Change answers ↑");
      back.addEventListener("click", () => goQ(firstUnk >= 0 ? firstUnk + 1 : 1));
      status.appendChild(back);
      keep.textContent = "";
      const yes = ans.map((v, i) => (v === 2 ? i : -1)).filter(i => i >= 0);
      if (yes.length) keep.appendChild(el("div", { class: "card inplace" }, [tile("shield_checkmark", "def"), el("div", null, [
        el("h3", null, "Already in place, so left out of your plan"),
        el("div", { class: "chips" }, yes.map(i => { const b = el("button", { type: "button", class: "chip yes", title: S.READINESS[i].q }, [IC("shield_checkmark"), TF("~Q{0} · {1}", i + 1, T(S.READINESS[i].k))]); b.addEventListener("click", () => goQ(i + 1)); return b; })),
        el("p", { class: "small muted" }, "Keep them working: re-run the oversharing reports every quarter, and review what DSPM for AI and your audit logs show.")
      ])]));
      return total;
    };
  });

  C.render(function renderReady() {
    const list = $("[data-r=ready]"), score = $("[data-r=score]"); if (!list || !S.READINESS) return;
    const phasesFor = q => S.PLAN.map((p, pi) => (p.i.some(it => it[2] === q) ? pi : -1)).filter(pi => pi >= 0);
    let ans = store.get(KEY, []);
    if (!Array.isArray(ans) || ans.length !== S.READINESS.length) ans = S.READINESS.map(() => null);
    const rows = S.READINESS.map((r, i) => {
      const seg = el("div", { class: "seg", role: "group", "aria-label": TF("~Answer for question {0}", i + 1) });
      [[2, "Yes"], [1, "Partly"], [0, "Not yet"]].forEach(([v, l]) => {
        const b = el("button", { type: "button", "data-v": String(v), "aria-pressed": ans[i] === v ? "true" : "false" }, l);
        b.addEventListener("click", () => { ans[i] = ans[i] === v ? null : v; store.set(KEY, ans); sync(); });
        seg.appendChild(b);
      });
      const qp = el("div", { class: "qp" }), li = el("li", { id: "rq-" + (i + 1) }, [el("div", { class: "q" }, [el("span", null, r.q), " ", el("a", { href: "#protect-" + r.l }, "How →"), qp]), seg]);
      list.appendChild(li);
      return { li, seg, qp, ph: phasesFor(i + 1) };
    });
    score.innerHTML = '<svg viewBox="0 0 170 170" role="img" aria-labelledby="sct"><title id="sct">Readiness score</title><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f6cbd"/><stop offset="1" stop-color="#0b7f6b"/></linearGradient></defs><circle class="bgc" cx="85" cy="85" r="70"/><circle class="fgc" cx="85" cy="85" r="70"/><text class="pct" x="85" y="92">0%</text><text class="lbl" x="85" y="114">ready</text></svg>';
    $$("title, text.lbl", score).forEach(t => { t.textContent = T(t.textContent); });
    const msg = el("p", { class: "msg" }), tally = el("div", { class: "tally" }), cnt = el("p", { class: "small muted" });
    const toPlan = el("button", { type: "button", class: "btn primary sm toplan" });
    toPlan.addEventListener("click", goPlan);
    const reset = el("button", { type: "button", class: "btn sm" }, "Clear answers");
    reset.addEventListener("click", () => { ans = S.READINESS.map(() => null); store.set(KEY, ans); sync(); });
    [msg, tally, cnt, toPlan, reset].forEach(x => score.appendChild(x));
    const fg = $(".fgc", score), pctT = $(".pct", score), CIRC = 2 * Math.PI * 70;
    fg.setAttribute("stroke-dasharray", CIRC.toFixed(1));
    function sync() {
      rows.forEach(({ li, seg, qp, ph }, i) => {
        $$("button", seg).forEach(b => b.setAttribute("aria-pressed", ans[i] === Number(b.dataset.v) ? "true" : "false"));
        const st = stOf(ans[i]);
        li.className = "s-" + st;
        qp.textContent = "";
        if (st === "yes") { qp.appendChild(IC("shield_checkmark")); qp.appendChild(el("span", null, "In place, so nothing is added to your plan")); return; }
        qp.appendChild(IC("calendar"));
        qp.appendChild(el("span", null, st === "no" ? "Adds to your plan:" : st === "part" ? "Adds to your plan, to finish:" : "Feeds your plan:"));
        ph.forEach(pi => qp.appendChild(el("span", { class: "pp p" + pi }, S.PLAN[pi].h)));
      });
      const n = ans.filter(v => v != null).length, sum = ans.reduce((a, v) => a + (v || 0), 0);
      const p = Math.round(sum / (S.READINESS.length * 2) * 100);
      fg.setAttribute("stroke-dashoffset", (CIRC * (1 - p / 100)).toFixed(1));
      pctT.textContent = p + "%";
      cnt.textContent = TF("~{0} of {1} answered", n, S.READINESS.length);
      msg.textContent = T(n === 0 ? "Answer the questions to see where you stand. Each answer shapes your plan below."
        : n < S.READINESS.length ? "Keep going. Unanswered questions still show in your plan, marked “to confirm”."
        : p < 40 ? "Your plan below starts with the biggest gaps in the first 30 days."
        : p < 75 ? "A solid base. Your plan below closes the “Not yet” gaps first."
        : "Strong. Your plan below is mostly about checking and rehearsing what you have.");
      tally.textContent = "";
      [[0, "no", "Not yet"], [1, "part", "Partly"], [2, "yes", "Yes"]].forEach(([v, k, l]) => { const c = ans.filter(a => a === v).length; if (c) tally.appendChild(el("span", { class: "s-" + k }, TF("~{0} " + l, c))); });
      const acts = planUpdate ? planUpdate(ans) : 0;
      toPlan.textContent = n ? TF(acts === 1 ? "~See your plan: {0} action ↓" : "~See your plan: {0} actions ↓", acts) : TF(acts === 1 ? "~See the full plan: {0} action ↓" : "~See the full plan: {0} actions ↓", acts);
    }
    sync();
    window.SITE_QA = window.SITE_QA || {};
    const pq = window.SITE_QA.action;
    window.SITE_QA.action = async () => {
      if (pq) await pq();
      const keep = ans.slice();
      for (const fillv of [0, 1, 2]) { ans = S.READINESS.map((_, i) => (i % 3 === 0 ? null : (fillv + i) % 3)); sync(); await new Promise(r => setTimeout(r, 30)); }
      ans = S.READINESS.map(() => 2); sync(); await new Promise(r => setTimeout(r, 30));
      ans = keep; store.set(KEY, ans); sync();
    };
  });

  C.render(function renderLeaders() {
    const box = $("[data-r=leaders]"); if (!box || !S.LEADERSHIP) return;
    S.LEADERSHIP.forEach(l => box.appendChild(el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile(l.ic, "sm vio"), el("h3", null, l.h)]), el("p", null, [l.p + " ", cites(l.s)])])));
  });

  C.boot();
})();
