/* ARTEX, decoded: page logic. Vanilla JS, no external dependencies. */
(function () {
  "use strict";
  const A = window.ARTEX;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  // Translation hook (assets/js/i18n.js): text and the attributes people read are translated as elements are created.
  const T = s => (window.ARTEX_T ? window.ARTEX_T(s) : s), tx = T;
  // Formats ("~" keys in assets/i18n) for text built from numbers or lists; the values passed in are already translated.
  const TF = (k, ...a) => (window.ARTEX_TF ? window.ARTEX_TF(k, ...a) : k.replace(/^~/, "").replace(/\{(\d)\}/g, (_, n) => a[n]));
  const N = (one, many, n) => TF("~" + (n === 1 ? one : many), n);
  const READ_ATTR = { title: 1, "aria-label": 1, placeholder: 1, alt: 1 };
  const el = (tag, attrs, kids) => {
    const e = document.createElement(tag);
    // translate: "no" keeps an element's own text and labels in English (product UI chrome, names).
    const tr = attrs && attrs.translate === "no" ? (s => s) : T;
    if (attrs) for (const k in attrs) { if (attrs[k] != null) e.setAttribute(k, READ_ATTR[k] ? tr(String(attrs[k])) : attrs[k]); }
    if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(c => { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(tr(c)) : c); });
    return e;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------- icons: "p:slug" = official product icon file, anything else = Fluent UI System Icon ---------- */
  const PROD = slug => "assets/img/products/" + slug + ".svg";
  function IC(spec, cls) {
    if (!spec) return null;
    if (spec.indexOf("p:") === 0) return el("img", { class: "pi" + (cls ? " " + cls : ""), src: PROD(spec.slice(2)), alt: "", width: "24", height: "24", decoding: "async" });
    return window.FI ? window.FI.icon(spec.replace(/^f:/, ""), cls) : null;
  }
  const isProd = spec => !!spec && spec.indexOf("p:") === 0;
  const tile = (spec, variant) => el("span", { class: "tile" + (isProd(spec) ? " prod" : "") + (variant ? " " + variant : ""), "aria-hidden": "true" }, IC(spec));
  const badge = spec => el("span", { class: "pbadge" + (isProd(spec) ? "" : " f"), "aria-hidden": "true" }, IC(spec));
  // Flags from flag-icons (MIT). Decorative: the country name always sits next to the flag.
  const FLAG_SRC = cc => "assets/img/flags/" + cc.toLowerCase() + ".svg";
  const FLAG = cc => el("img", { class: "flag", src: FLAG_SRC(cc), alt: "", width: "20", height: "15", decoding: "async" });

  /* ---------- citations ---------- */
  const SHORT = { ms1125: "Microsoft, 25 Nov", ms1129: "Microsoft, 29 Nov", ms1021: "Microsoft, 21 Oct", ms1029: "Microsoft, 29 Oct", ms1105: "Microsoft, 5 Nov", ms1106: "Microsoft, 6 Nov", ms1117: "Microsoft, 17 Nov", mddr: "MDDR 2026", naming: "Microsoft Learn", retention: "Learn: Entra retention", graphlogs: "Learn: Graph logs", disrupt: "Learn: configure disruption", percLearn: "Learn: Perception", percCats: "Learn: agent categories", percPlay: "Learn: playbooks", percGet: "Microsoft", isoc: "Learn: ISOC", recon: "Learn: Recon Agent", idrr: "Learn: Identity Risk Reduction", triageAg: "Learn: Triage Agent", easm: "Learn: Defender EASM", sentinel: "Learn: Sentinel", mdeResp: "Learn: MDE response", audit: "Learn: Purview Audit", msemNew: "Learn: what’s new", fbi: "FBI FLASH", cisa: "CISA", ncsc: "NCSC", csa: "CSA paper", csapr: "CSA", infrawatch: "Infrawatch", rl: "ReversingLabs", spectrum: "Spectrum", gitguardian: "GitGuardian", starlog: "Starlog", artexsh: "ARTEX.sh", divd: "DIVD", u42: "Unit 42", appel: "Jeffrey Appel", csaWorkos: "CSA research note", ahLearn: "Learn: advanced hunting", aad: "Learn: attack disruption", predShield: "Learn: predictive shielding", mdeNew: "Learn: MDE what’s new", humor: "Learn: ransomware", humorXdr: "Learn: ransomware playbook", ref: "Cybersecurity Compass", isocBlog: "Microsoft, 23 Sep", opModel: "Learn: operating model", ms1211: "Microsoft, 11 Dec", mti1211: "Microsoft: ASP.NET and IIS", msrcOob: "MSRC: IIS update", cve142748: "CVE-2026-142748", cve105519: "CVE-2026-105519", wafNemes: "Azure WAF: CVE-2026-142748", waf105519: "Azure WAF: CVE-2026-105519", mkeys: "Microsoft, Feb 2025", fbiPsa: "FBI PSA", bsm: "Learn: baseline security mode" };
  const USED = new Set();
  function cites(keys) {
    const span = el("span", { class: "cites" });
    (keys || []).forEach(k => {
      const s = A.SOURCES[k]; if (!s) return;
      USED.add(k);
      span.appendChild(el("a", { class: "cite", href: s.u, target: "_blank", rel: "noopener", title: s.pub + ": " + s.t + " (" + s.d + ")" }, SHORT[k] || s.pub));
    });
    return span;
  }

  /* ---------- tabs and routing ---------- */
  const TABS = ["overview", "agent", "simulate", "detect", "defend", "agentic-soc", "action", "sources"];
  let current = null;
  const hooks = { enter: {}, leave: {} };

  function show(tab) {
    if (tab === current) return false;
    if (current && hooks.leave[current]) hooks.leave[current]();
    TABS.forEach(t => {
      const on = t === tab;
      const b = $("#t-" + t), p = $("#p-" + t);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      p.hidden = !on;
    });
    current = tab;
    if (hooks.enter[tab]) hooks.enter[tab]();
    return true;
  }

  function route() {
    let h = decodeURIComponent((location.hash || "#overview").slice(1));
    // Renamed tabs: "Playbook" is now "Your action" and "Perception" is now "Agentic SOC". Keep old links working.
    if (h === "playbook" || h.indexOf("playbook-") === 0) h = "action" + h.slice(8);
    if (h === "perception" || h.indexOf("perception-") === 0) h = "agentic-soc" + h.slice(10);
    let tab = h, sub = null;
    if (h === "about") { tab = "sources"; sub = "about"; }
    else { const t = TABS.find(x => h.indexOf(x + "-") === 0); if (t) { tab = t; sub = h.slice(t.length + 1); } }
    if (!TABS.includes(tab)) { tab = "overview"; sub = null; }
    // The Agentic SOC page keeps one address, #agentic-soc, whatever link brought you there.
    if (tab === "agentic-soc" && location.hash !== "#agentic-soc") history.replaceState(null, "", "#agentic-soc");
    const changed = show(tab);
    if (tab === "simulate" && sub && window.ARTEX_SIM) window.ARTEX_SIM.select(sub, false);
    const target = sub && (document.getElementById(tab + "-" + sub) || document.getElementById(sub));
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        if (target.classList.contains("layer") || target.classList.contains("lx-cat")) { target.classList.add("flash"); setTimeout(() => target.classList.remove("flash"), 1800); }
      }, 60);
    } else if (changed) {
      const top = $("#main").getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    }
  }

  function initTabs() {
    $$(".tabs [role=tab]").forEach((b, i, all) => {
      b.addEventListener("click", () => { location.hash = b.dataset.tab; });
      b.addEventListener("keydown", e => {
        let j = null;
        if (e.key === "ArrowRight") j = (i + 1) % all.length;
        if (e.key === "ArrowLeft") j = (i - 1 + all.length) % all.length;
        if (e.key === "Home") j = 0;
        if (e.key === "End") j = all.length - 1;
        if (j != null) { e.preventDefault(); all[j].focus(); location.hash = all[j].dataset.tab; }
      });
    });
    window.addEventListener("hashchange", route);
    // In-page jumps (data-jump) scroll to a section without changing the address.
    document.addEventListener("click", e => {
      const a = e.target.closest("a[data-jump]"), t = a && document.getElementById(a.dataset.jump);
      if (!t || a.getAttribute("href") !== location.hash) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  }

  function initTheme() {
    const b = $("[data-r=theme]");
    const sync = () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      b.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
    };
    b.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("artex-theme", next); } catch (e) { /* storage unavailable */ }
      sync();
    });
    sync();
  }

  /* ---------- overview ---------- */
  function renderTakeaways() {
    const box = $("[data-r=takeaways]");
    A.TAKEAWAYS.forEach((t, i) => box.appendChild(el("div", { class: "card take" }, [
      el("div", { class: "n grad-text" }, "0" + (i + 1)), tile(t.ic, ["vio", "atk", "def"][i % 3]), el("h3", null, t.h), el("p", null, [t.p + " ", cites(t.s)])
    ])));
  }

  /* ---------- before and now: an animated clock on a log scale (1 minute to 2 weeks) ---------- */
  function renderThenNow() {
    const box = $("[data-r=thennow]"); if (!box || !A.THEN_NOW) return;
    const LO = 1, HI = 20160, span = Math.log10(HI / LO);
    const pos = m => Math.max(0, Math.min(100, Math.log10(Math.max(m, LO) / LO) / span * 100));
    const geo = v => (v.at != null ? { l: pos(v.at) - 1.2, w: 2.4 } : { l: pos(v.lo), w: pos(v.hi) - pos(v.lo) });
    const bBefore = el("button", { type: "button", "aria-pressed": "true" }, "Before");
    const bNow = el("button", { type: "button", "aria-pressed": "false" }, "Now (2026)");
    const replay = el("button", { type: "button", class: "btn sm" }, "▶ Replay");
    box.appendChild(el("div", { class: "tn-head" }, [
      el("div", null, [el("h3", null, "Before and now: the same steps, a faster clock"),
        el("p", { class: "small muted" }, ["Microsoft’s Digital Defense Report 2026, covering July 2025 to June 2026, finds AI compressing attack timelines. ARTEX, released in July 2026, is one public example. The time axis is logarithmic. ", cites(["mddr"])])]),
      el("div", { class: "tn-ctl" }, [el("div", { class: "seg", role: "group", "aria-label": "Show the timeline" }, [bBefore, bNow]), replay])
    ]));
    const rows = el("div", { class: "tn-rows" });
    const ticks = [[1, "1 min"], [60, "1 hour"], [1440, "1 day"], [10080, "1 week"]];
    const parts = A.THEN_NOW.map((t, i) => {
      const g0 = geo(t.before), g1 = geo(t.now);
      const track = el("div", { class: "tn-track", "aria-hidden": "true" }, el("div", { class: "tn-axis" }));
      ticks.forEach(([m, l], k) => { const tk = el("div", { class: "tn-tick" + (k ? "" : " first") }, el("span", null, l)); tk.style.left = pos(m) + "%"; track.appendChild(tk); });
      const ghost = el("div", { class: "tn-ghost" }), trail = el("div", { class: "tn-trail" }), bar = el("div", { class: "tn-bar" });
      ghost.style.left = g0.l + "%"; ghost.style.width = g0.w + "%";
      trail.style.left = (g1.l + g1.w) + "%"; trail.style.width = Math.max(0, g0.l - g1.l - g1.w) + "%";
      [ghost, trail, bar].forEach(x => track.appendChild(x));
      if (t.pin) { const pin = el("div", { class: "tn-pin" }); pin.style.left = pos(t.pin.at) + "%"; track.appendChild(pin); }
      const val = el("div", { class: "tn-val" });
      const row = el("div", { class: "tn-row " + t.side }, [
        el("div", { class: "tn-what" }, [tile(t.ic, "sm " + t.side), el("div", null, [el("b", null, t.n), el("span", null, t.d), el("span", { class: "tn-src" }, [t.pg + " ", cites(t.s)])])]),
        track, val,
        el("span", { class: "sr-only" }, TF("~{0}. Before: {1}, {2}. Now: {3}, {4}.", T(t.n), T(t.before.v), T(t.before.sub), T(t.now.v), T(t.now.sub)))
      ]);
      row.style.setProperty("--d", (i * 0.25) + "s");
      rows.appendChild(row);
      return { t, bar, val, g0, g1 };
    });
    box.appendChild(rows);
    box.appendChild(el("div", { class: "tn-gap" }, [tile("timer", "xs amb"), el("p", null, ["Meanwhile, median enterprise remediation for critical external vulnerabilities can take 30 to 60 days. The report recommends fixing newly identified vulnerabilities in internet-facing or identity systems within 72 hours (p. 48). ", cites(["mddr"])])]));
    let now = null, touched = false;
    function set(isNow, snap) {
      if (now === isNow && !snap) return;
      now = isNow;
      if (snap) box.classList.add("snap");
      box.classList.toggle("is-now", isNow);
      bBefore.setAttribute("aria-pressed", String(!isNow)); bNow.setAttribute("aria-pressed", String(isNow));
      parts.forEach(({ t, bar, val, g0, g1 }) => {
        const g = isNow ? g1 : g0;
        bar.style.left = g.l + "%"; bar.style.width = g.w + "%";
        bar.classList.toggle("open", isNow && !!t.now.open);
        val.textContent = "";
        if (isNow) val.appendChild(el("s", null, t.before.v));
        val.appendChild(el("b", null, isNow ? t.now.v : t.before.v));
        val.appendChild(el("small", null, isNow ? t.now.sub : t.before.sub));
        if (isNow && t.pin) val.appendChild(el("span", { class: "tn-ex" }, [t.pin.t + " ", cites(t.pin.s)]));
        val.classList.remove("roll");
        if (!snap) { void val.offsetWidth; val.classList.add("roll"); }
      });
      if (snap) { void box.offsetWidth; box.classList.remove("snap"); }
    }
    bBefore.addEventListener("click", () => { touched = true; set(false); });
    bNow.addEventListener("click", () => { touched = true; set(true); });
    replay.addEventListener("click", () => { touched = true; set(false, true); setTimeout(() => set(true), reduce ? 0 : 450); });
    set(false, true);
    if (reduce || !("IntersectionObserver" in window)) { set(true, true); return; }
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(() => { if (!touched) set(true); }, 700);
    }, { threshold: .45 });
    io.observe(box);
  }

  function renderNumbers() {
    const box = $("[data-r=numbers]");
    const cells = A.NUMBERS.map(n => {
      const v = el("div", { class: "v", "data-v": n.v }, (n.pre || "") + (reduce ? n.v.toLocaleString("en-US") : "0") + (n.unit || "") + (n.suf || ""));
      const c = el("div", { class: "card num" }, [tile(n.ic, "sm"), v, el("p", null, n.l), cites(n.s)]);
      box.appendChild(c);
      return { v, n };
    });
    if (reduce || !("IntersectionObserver" in window)) { cells.forEach(({ v, n }) => { v.textContent = (n.pre || "") + n.v.toLocaleString("en-US") + (n.unit || "") + (n.suf || ""); }); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const cell = cells.find(c => c.v === en.target); if (!cell) return;
        const { v, n } = cell, t0 = performance.now(), dur = 1100;
        const stepf = t => {
          const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          v.textContent = (n.pre || "") + Math.round(n.v * e).toLocaleString("en-US") + (n.unit || "") + (n.suf || "");
          if (k < 1) requestAnimationFrame(stepf);
        };
        requestAnimationFrame(stepf);
      });
    }, { threshold: .4 });
    cells.forEach(c => io.observe(c.v));
  }

  const KIND = { tool: "The framework", atk: "Attack activity", intel: "Research and threat intelligence", gov: "Government advisory", def: "Defenders" };
  const KIND_IC = { tool: "code", atk: "bug", intel: "lightbulb", gov: "building_government", def: "shield_checkmark" };
  function renderTimeline() {
    const box = $("[data-r=timeline]"), T = A.TIMELINE;
    const start = Date.parse("2026-07-01"), end = Date.parse("2026-12-16");
    const pct = d => ((Date.parse(d) - start) / (end - start) * 100);
    let idx = 0, timer = null;
    const play = el("button", { type: "button", class: "btn primary sm" }, "▶ Play");
    const prev = el("button", { type: "button", class: "btn sm", "aria-label": "Previous event" }, "←");
    const next = el("button", { type: "button", class: "btn sm", "aria-label": "Next event" }, "→");
    const legend = el("div", { class: "tl-legend" }, Object.keys(KIND).map(k => el("span", { class: "k-" + k }, [IC(KIND_IC[k]), KIND[k]])));
    box.appendChild(el("div", { class: "tl-ctl" }, [play, prev, next, legend]));
    const track = el("div", { class: "tl-track" });
    track.appendChild(el("div", { class: "tl-axis" }));
    const fill = el("div", { class: "tl-fill" }); track.appendChild(fill);
    [["2026-07-01", "Jul"], ["2026-08-01", "Aug"], ["2026-09-01", "Sep"], ["2026-10-01", "Oct"], ["2026-11-01", "Nov"], ["2026-12-01", "Dec"]].forEach(([m, name]) => {
      const lab = el("div", { class: "tl-month" }, name);
      lab.style.left = pct(m) + "%"; track.appendChild(lab);
    });
    const head = el("div", { class: "tl-head" }); track.appendChild(head);
    const dots = T.map((e, i) => {
      const d = el("button", { type: "button", class: "tl-dot k-" + e.k + " l" + (i % 4), "aria-label": TF("~{0}: {1}", tx(e.when), tx(e.t)) }, IC(KIND_IC[e.k]));
      d.style.left = pct(e.d) + "%";
      d.addEventListener("click", () => { stop(); set(i); });
      track.appendChild(d); return d;
    });
    box.appendChild(track);
    const card = el("div", { class: "tl-card", "data-swap": "h", "aria-live": "polite" });
    box.appendChild(card);
    const list = el("details", { class: "tl-list" }, [el("summary", null, "All events as a list"), el("ol", null, T.map(e => el("li", null, [el("b", null, e.when + ": " + e.t + ". "), e.x + " ", cites(e.s)])))]);
    box.appendChild(list);
    function set(i) {
      idx = i; const e = T[i];
      dots.forEach((d, j) => { d.classList.toggle("cur", j === i); d.classList.toggle("past", j < i); });
      fill.style.width = pct(e.d) + "%"; head.style.left = pct(e.d) + "%";
      card.textContent = "";
      card.appendChild(el("div", null, [el("div", { class: "when" }, e.when), el("div", { class: "kindrow" }, [tile(KIND_IC[e.k], "xs kt-" + e.k), el("div", { class: "kind k-" + e.k }, KIND[e.k])]), el("div", { class: "small muted" }, TF("~{0} of {1}", i + 1, T.length))]));
      card.appendChild(el("div", null, [el("h3", null, e.t), el("p", null, e.x), cites(e.s)]));
      prev.disabled = i === 0; next.disabled = i === T.length - 1;
    }
    function stop() { if (timer) clearInterval(timer); timer = null; play.textContent = "▶ Play"; }
    play.addEventListener("click", () => {
      if (timer) { stop(); return; }
      if (idx >= T.length - 1) set(0);
      play.textContent = "❚❚ Pause";
      timer = setInterval(() => { if (idx >= T.length - 1) { stop(); return; } set(idx + 1); }, 3200);
    });
    prev.addEventListener("click", () => { stop(); if (idx > 0) set(idx - 1); });
    next.addEventListener("click", () => { stop(); if (idx < T.length - 1) set(idx + 1); });
    set(0);
    hooks.leave.overview = stop;
  }

  let actorBar = null;
  function renderActors() {
    const box = $("[data-r=actors]");
    actorBar = el("div", { class: "actor-bar", "aria-live": "polite", "data-reveal": "", hidden: "" });
    box.parentNode.insertBefore(actorBar, box);
    A.ACTORS.forEach(a => {
      const loc = el("button", { type: "button", class: "locate", "aria-label": "Show " + a.n + " on the map" }, [IC("map"), "Show on map"]);
      loc.addEventListener("click", () => { if (mapSelect) mapSelect(a.cc, true); });
      box.appendChild(el("div", { class: "card actor", "data-cc": a.cc }, [
        el("div", { class: "card-head" }, [tile(a.ic, "sm atk"), el("div", { class: "ah" }, [
          el("h3", null, a.n),
          el("div", { class: "meta" }, [a.cc ? FLAG(a.cc) : null, el("b", null, a.o)]),
          a.m ? el("div", { class: "mo" }, a.m) : null
        ])]),
        el("p", null, a.x), el("p", { class: "tg" }, "Targets: " + a.tg),
        el("div", { class: "afoot" }, [cites(a.s), loc])
      ]));
    });
  }

  /* ---------- who is using it: a dotted world map (no borders) with animated, selectable pins ---------- */
  let mapSelect = null;
  function renderActorMap() {
    const box = $("[data-r=actor-map]"), W = window.WORLD_DOTS, C = A.COUNTRIES;
    if (!box || !W || !C) return;
    const NS = "http://www.w3.org/2000/svg";
    const sv = (tag, attrs, kids) => { const n = document.createElementNS(NS, tag); if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]); (kids || []).forEach(k => n.appendChild(k)); return n; };
    const X = lon => (lon + 180) / 360 * 1000, Y = lat => (84 - lat) / 144 * 400;
    const VIEW = { world: [0, 0, 1000, 400], asia: [500, 50, 500, 200] };
    const order = Object.keys(C), groups = cc => A.ACTORS.filter(a => a.cc === cc);
    const plural = n => N("{0} group", "{0} groups", n);

    const bin = atob(W.bits);
    let d = "";
    for (let i = 0, n = W.cols * W.rows; i < n; i++) if (bin.charCodeAt(i >> 3) & (0x80 >> (i & 7))) d += "M" + ((i % W.cols) * 5 + 2.5) + " " + (Math.floor(i / W.cols) * 5 + 2.5) + "h0";
    const svg = sv("svg", { class: "amap-svg", viewBox: VIEW.world.join(" "), role: "img", "aria-labelledby": "amapt" });
    const ttl = sv("title", { id: "amapt" });
    ttl.textContent = TF("~Dotted world map with pins on {0}. No borders are drawn.", order.map(cc => TF("~{0} ({1})", T(C[cc].n), plural(groups(cc).length))).reduce((a, b) => TF("~{0}, {1}", a, b)));
    const stop = (o, cls) => sv("stop", { offset: o, class: cls });
    [ttl,
      sv("defs", null, [
        sv("linearGradient", { id: "amPin", x1: "0", y1: "0", x2: "1", y2: "1" }, [stop("0", "g-a"), stop("1", "g-b")]),
        sv("radialGradient", { id: "amGlow" }, [stop("0", "g-glow0"), stop("1", "g-glow1")]),
        sv("radialGradient", { id: "amSea" }, [stop("0", "g-sea0"), stop("1", "g-sea1")])
      ]),
      sv("path", { class: "amap-dots", d })
    ].forEach(x => svg.appendChild(x));

    const overlays = [];
    A.ACTORS.forEach(a => {
      if (!a.reach || !C[a.cc]) return;
      let g;
      if (a.reach.k === "world") g = sv("g", { class: "am-reach" }, [1, 2, 3].map(k => sv("circle", { class: "am-ring r" + k, cx: X(C[a.cc].lon), cy: Y(C[a.cc].lat), r: 30 })));
      else g = sv("g", { class: "am-reach" }, [sv("ellipse", { class: "am-sea", cx: X(115), cy: Y(7), rx: 67, ry: 47 })]);
      svg.appendChild(g);
      overlays.push({ cc: a.cc, g, a });
    });
    order.forEach(cc => svg.appendChild(sv("circle", { class: "am-glow", cx: X(C[cc].lon), cy: Y(C[cc].lat), r: 42 })));

    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = "650 12px " + getComputedStyle(document.body).fontFamily;
    let sel = null, touched = false, vb = VIEW.world.slice(), anim = null;
    const pins = order.map((cc, i) => {
      const c = C[cc], label = TF("~{0} · {1}", T(c.n), plural(groups(cc).length));
      const tw = Math.ceil(ctx.measureText(label).width) + 42;
      const txt = sv("text"); txt.textContent = label;
      const rect = sv("rect", { class: "am-bg", width: tw, height: 24, rx: 12 });
      const fimg = sv("image", { href: FLAG_SRC(cc), width: 16, height: 12, preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true" });
      const fbox = sv("rect", { class: "am-fl", width: 16, height: 12, rx: 2 });
      const num = sv("text", { class: "am-num", y: 4 }); num.textContent = String(groups(cc).length);
      const g = sv("g", { class: "am-pin", "data-cc": cc }, [
        sv("g", { class: "am-body" }, [sv("circle", { class: "am-halo", r: 14 }), sv("circle", { class: "am-halo h2", r: 14 }), sv("circle", { class: "am-dot", r: 10 }), num]),
        sv("g", { class: "am-lab" }, [rect, fimg, fbox, txt])
      ]);
      g.style.setProperty("--i", i);
      g.addEventListener("click", () => { touched = true; select(sel === cc ? null : cc); });
      svg.appendChild(g);
      return { cc, g, x: X(c.lon), y: Y(c.lat), tw, side: c.side, rect, txt, fimg, fbox };
    });

    const cap = el("div", { class: "amap-cap", "aria-hidden": "true" });
    const stage = el("div", { class: "amap-stage" }, [svg, cap]);
    const panel = el("div", { class: "amap-info", "data-swap": "h", "aria-live": "polite" });
    const viewBtns = ["world", "asia"].map(v => { const b = el("button", { type: "button", "data-v": v, "aria-pressed": "false" }, v === "world" ? "World" : "Asia"); b.addEventListener("click", () => { touched = true; go(v); }); return b; });
    const all = el("button", { type: "button", class: "chip toggle", "aria-pressed": "true" }, "All groups");
    all.addEventListener("click", () => { touched = true; select(null); });
    const chips = order.map(cc => { const b = el("button", { type: "button", class: "chip toggle", "aria-pressed": "false" }, [FLAG(cc), C[cc].n, el("span", { class: "cnt" }, String(groups(cc).length))]); b.addEventListener("click", () => { touched = true; select(sel === cc ? null : cc); }); return { cc, b }; });
    box.appendChild(el("div", { class: "amap-top" }, [
      el("div", { class: "chips", role: "group", "aria-label": "Show groups by country" }, [all].concat(chips.map(c => c.b))),
      el("div", { class: "seg", role: "group", "aria-label": "Map view" }, viewBtns)
    ]));
    box.appendChild(el("div", { class: "amap-body" }, [stage, panel]));
    box.appendChild(el("p", { class: "amap-foot" }, ["Pins and flags mark the country Microsoft associates with each group, not where the attacks land. The groups linked to China and North Korea are state actors or state-aligned; Storm-3358 is a financially motivated group based in Cambodia. Land shapes: Natural Earth (public domain); no borders are drawn. ", cites(["ms1125", "ms1106", "naming"])]));

    function applyVB() {
      svg.setAttribute("viewBox", vb.map(v => v.toFixed(2)).join(" "));
      const r = svg.getBoundingClientRect(), w = r.width, h = r.height;
      if (!w) return;
      const upp = vb[2] / w;
      pins.forEach(p => {
        p.g.setAttribute("transform", "translate(" + p.x + " " + p.y + ") scale(" + upp.toFixed(4) + ")");
        // Labels are laid out in screen pixels; flip or nudge them so they stay inside the map.
        const px = (p.x - vb[0]) / vb[2] * w, py = (p.y - vb[1]) / vb[3] * h;
        let lx, ly = -12;
        if (p.side === "t") { lx = -p.tw / 2; ly = py - 40 < 4 ? 16 : -40; }
        else if (p.side === "l") lx = px - 17 - p.tw < 4 ? 17 : -17 - p.tw;
        else lx = px + 17 + p.tw > w - 4 ? -17 - p.tw : 17;
        lx = Math.max(4 - px, Math.min(w - 4 - px - p.tw, lx));
        p.rect.setAttribute("x", lx.toFixed(1)); p.rect.setAttribute("y", ly);
        [p.fimg, p.fbox].forEach(n => { n.setAttribute("x", (lx + 9).toFixed(1)); n.setAttribute("y", ly + 6); });
        p.txt.setAttribute("x", (lx + 32).toFixed(1)); p.txt.setAttribute("y", ly + 16);
      });
      box.classList.toggle("narrow", w < 560);
    }
    function go(name, instant) {
      viewBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === name)));
      box.classList.toggle("view-world", name === "world");
      const from = vb.slice(), to = VIEW[name];
      if (anim) cancelAnimationFrame(anim);
      anim = null;
      if (instant || reduce) { vb = to.slice(); applyVB(); return; }
      const t0 = performance.now(), dur = 1300;
      const step = t => {
        const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        vb = from.map((v, i) => v + (to[i] - v) * e);
        applyVB();
        anim = k < 1 ? requestAnimationFrame(step) : null;
      };
      anim = requestAnimationFrame(step);
    }
    function info() {
      panel.textContent = "";
      if (!sel) {
        panel.appendChild(el("div", { class: "ai-k" }, "Named by Microsoft"));
        panel.appendChild(el("div", { class: "ai-big" }, TF("~{0}, {1}", plural(A.ACTORS.length), N("{0} country", "{0} countries", order.length))));
        panel.appendChild(el("ul", { class: "ai-sum" }, order.map(cc => el("li", null, [el("span", { class: "ai-c" }, [FLAG(cc), C[cc].n]), el("b", null, String(groups(cc).length))]))));
        panel.appendChild(el("p", { class: "small muted" }, "Select a pin or a country to see the groups and what Microsoft says they target."));
        return;
      }
      const list = groups(sel);
      panel.appendChild(el("div", { class: "ai-k" }, [FLAG(sel), C[sel].n]));
      panel.appendChild(el("div", { class: "ai-big" }, plural(list.length)));
      panel.appendChild(el("ul", { class: "ai-acts" }, list.map(a => el("li", null, [el("b", null, a.n), el("span", null, a.m || a.o), el("small", null, "Targets: " + a.tg), cites(a.s)]))));
      const back = el("button", { type: "button", class: "btn sm" }, "← All countries");
      back.addEventListener("click", () => { touched = true; select(null); });
      panel.appendChild(back);
    }
    function select(cc, fromCard) {
      sel = cc;
      box.classList.toggle("sel", !!cc);
      pins.forEach(p => p.g.classList.toggle("on", p.cc === cc));
      all.setAttribute("aria-pressed", String(!cc));
      chips.forEach(c => c.b.setAttribute("aria-pressed", String(c.cc === cc)));
      $$("[data-r=actors] .actor").forEach(card => { card.classList.toggle("dim", !!cc && card.dataset.cc !== cc); card.classList.toggle("hl", !!cc && card.dataset.cc === cc); });
      if (actorBar) {
        actorBar.textContent = "";
        actorBar.hidden = !cc;
        if (cc) {
          const n = groups(cc).length, all2 = el("button", { type: "button", class: "btn sm" }, "Show all groups");
          all2.addEventListener("click", () => { touched = true; select(null); });
          actorBar.appendChild(FLAG(cc));
          actorBar.appendChild(el("span", null, (n === 1 ? TF("~Highlighting the group associated with {0}, as selected on the map.", T(C[cc].n)) : TF("~Highlighting the {0} groups associated with {1}, as selected on the map.", n, T(C[cc].n)))));
          actorBar.appendChild(all2);
        }
      }
      const reach = overlays.filter(o => o.cc === cc);
      overlays.forEach(o => o.g.classList.toggle("on", o.cc === cc));
      cap.textContent = !cc ? "" : reach.length ? reach.map(o => TF("~{0} targets {1}", o.a.n, T(o.a.reach.t))).reduce((a, b) => TF("~{0} · {1}", a, b)) : "Targets: not published for ARTEX";
      cap.classList.toggle("on", !!cc);
      info();
      if (cc) go(reach.some(o => o.a.reach.k === "world") ? "world" : "asia");
      if (fromCard) box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
    mapSelect = (cc, fromCard) => { touched = true; select(cc, fromCard); };
    info();
    go("world", true);
    if ("ResizeObserver" in window) new ResizeObserver(() => applyVB()).observe(svg);
    const intro = () => { box.classList.add("live"); setTimeout(() => { if (!touched) go("asia"); }, 1700); };
    if (reduce || !("IntersectionObserver" in window)) { box.classList.add("live"); go("asia", true); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); intro(); } }, { threshold: .35 });
    io.observe(box);
  }

  /* ---------- inside the agent ---------- */
  const STEP_IC = { goal: "target", plan: "brain_circuit", work: "bot", graph: "database", wake: "arrow_sync", report: "document_text", model: "sparkle" };
  function renderLoop() {
    const box = $("[data-r=loop]"), L = A.LOOP, CX = 300, CY = 225, R = 150;
    const st = (id, x, y, icon, a, b, outer) =>
      '<g class="' + (outer ? "ob" : "st") + '" data-s="' + id + '" transform="translate(' + x + "," + y + ')">' +
      '<rect class="card" x="-84" y="-28" width="168" height="56" rx="18"/>' +
      '<rect x="-74" y="-19" width="38" height="38" rx="11" fill="url(#' + (outer ? "lgV" : "lgA") + ')"/>' +
      '<rect x="-74" y="-19" width="38" height="38" rx="11" fill="url(#lgW)"/>' +
      '<svg class="tic" x="-65" y="-10" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><use href="#fi-' + icon + '"/></svg>' +
      '<text class="t1" x="-26" y="-3">' + a + '</text><text class="t2" x="-26" y="13">' + b + "</text></g>";
    const chev = [45, 135, 225, 315].map(a => {
      const r = a * Math.PI / 180;
      return '<path class="chev" d="M-5,-7 L6,0 L-5,7 L-2,0 z" transform="translate(' + (CX + R * Math.cos(r)).toFixed(1) + "," + (CY + R * Math.sin(r)).toFixed(1) + ") rotate(" + (a + 90) + ')"/>';
    }).join("");
    const kgN = [[268, 198, 7, "lkv"], [322, 186, 6, "lkb"], [298, 228, 10, "lkc"], [342, 226, 6, "lkv"], [262, 246, 6, "lkb"], [318, 264, 5, "lkv"], [282, 272, 4, "lkc"]];
    const kgL = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4], [2, 5], [4, 6], [5, 6], [3, 5]];
    const kg = '<g class="kg" data-s="graph"><circle class="kgc" cx="300" cy="226" r="66"/>' +
      kgL.map(([a, b]) => '<line class="kgl" x1="' + kgN[a][0] + '" y1="' + kgN[a][1] + '" x2="' + kgN[b][0] + '" y2="' + kgN[b][1] + '"/>').join("") +
      kgN.map(([x, y, r, f]) => '<circle class="kgn" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + f + ')"/>').join("") +
      '<svg class="kgi" x="232" y="300" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><use href="#fi-organization"/></svg><text class="kgt" x="310" y="312">Knowledge graph</text></g>';
    const grad = (id, a, b, c) => '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/>' + (c ? '<stop offset=".5" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/>' : '<stop offset="1" stop-color="' + b + '"/>') + "</linearGradient>";
    const ball = (id, a, b) => '<radialGradient id="' + id + '" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient>';
    box.innerHTML =
      '<div><div class="swipe"><svg class="loopsvg" viewBox="0 0 600 450" role="img" aria-labelledby="loopt"><title id="loopt">The ARTEX agent loop: a planner writes intents, workers act with a shell and tools, results update a knowledge graph, and each update wakes the planner again.</title>' +
      "<defs>" + grad("lgA", "#b8338f", "#eb483f") + grad("lgV", "#7347b2", "#2f86d6") + grad("lgR", "#7347b2", "#b8338f", "#eb483f") +
      '<linearGradient id="lgW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="lgH"><stop offset="0" stop-color="#895ec1" stop-opacity=".2"/><stop offset=".72" stop-color="#895ec1" stop-opacity=".07"/><stop offset="1" stop-color="#895ec1" stop-opacity="0"/></radialGradient>' +
      ball("lkv", "#b49be0", "#7347b2") + ball("lkb", "#8cc0f0", "#0f6cbd") + ball("lkc", "#f7a49b", "#eb483f") +
      '<marker id="lh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="head"/></marker></defs>' +
      '<circle cx="300" cy="225" r="205" fill="url(#lgH)"/>' +
      '<circle class="ringb" cx="300" cy="225" r="150"/><circle class="ring" cx="300" cy="225" r="150" stroke="url(#lgR)"/><circle class="ringd" cx="300" cy="225" r="150"/>' +
      chev + '<path class="wake" data-s="wake" d="M150,225 A150,150 0 0 1 300,75"/>' + kg +
      (reduce ? "" : '<circle class="pt" r="3.4"/><circle class="pt" r="2.6"/><circle class="pt" r="3"/>') + '<circle class="bot" r="9" cx="300" cy="75"/>' +
      '<path class="cn" d="M186,50 C202,52 206,70 214,72" marker-end="url(#lh)"/><path class="cn dot" d="M414,50 C398,52 394,70 386,72" marker-end="url(#lh)"/>' +
      '<path class="cn dot" d="M506,76 C512,128 494,170 476,195" marker-end="url(#lh)"/><path class="cn" d="M134,255 C122,300 106,345 102,374" marker-end="url(#lh)"/>' +
      st("plan", 300, 75, "brain_circuit", "Planner", "writes intents") + st("work", 450, 225, "bot", "Workers × 3", "claim intents") +
      st("work", 300, 375, "window_dev_tools", "Shell + tools", "act on the target") + st("graph", 150, 225, "database", "Results", "update the graph") +
      st("goal", 100, 46, "target", "Operator’s goal", "plain language", 1) + st("report", 100, 404, "document_text", "Reporter", "proof of concept", 1) +
      st("model", 500, 46, "sparkle", "Model pool", "any LLM, failover", 1) +
      '</svg></div><p class="swipe-hint">Swipe sideways to see the whole loop.</p></div>';
    const cap = el("div", { class: "loopcap", "data-swap": "" });
    box.appendChild(cap);
    const svg = $("svg", box), bot = $(".bot", svg), pts = $$(".pt", svg);
    const stepLab = el("div", { class: "step" }), title = el("h3"), what = el("p"), see = el("div", { class: "see" }), src = el("div");
    const pips = el("div", { class: "pips", "aria-hidden": "true" }, L.map(() => el("span")));
    const prev = el("button", { type: "button", class: "btn sm" }, "← Previous");
    const play = el("button", { type: "button", class: "btn primary sm" }, "▶ Play");
    const next = el("button", { type: "button", class: "btn sm" }, "Next →");
    cap.appendChild(stepLab); cap.appendChild(title); cap.appendChild(what); cap.appendChild(see); cap.appendChild(src);
    cap.appendChild(el("div", { class: "loopctl", "data-swap-ignore": "" }, [prev, play, next, pips]));
    // Resting angles sit just beside each station card so the agent dot stays visible.
    const angle = { goal: -130, plan: -50, work: 16, graph: 196, wake: 222, report: 165, model: -30 };
    let i = 0, timer = null, raf = null, cur = angle[L[0].id], goalA = cur;
    function at(node, a) { const r = a * Math.PI / 180; node.setAttribute("cx", (CX + R * Math.cos(r)).toFixed(1)); node.setAttribute("cy", (CY + R * Math.sin(r)).toFixed(1)); }
    function set(k) {
      i = (k + L.length) % L.length; const s = L[i];
      $$("[data-s]", svg).forEach(g => g.classList.toggle("on", g.getAttribute("data-s") === s.id || (s.id === "wake" && g.getAttribute("data-s") === "plan")));
      stepLab.textContent = ""; stepLab.appendChild(tile(STEP_IC[s.id], "xs atk")); stepLab.appendChild(el("span", null, "Step " + (i + 1) + " of " + L.length + " · " + s.n));
      title.textContent = s.t; what.textContent = s.x;
      see.textContent = ""; see.appendChild(tile("eye", "xs def")); see.appendChild(el("div", null, [el("b", null, "What a defender can see"), s.see]));
      src.textContent = ""; src.appendChild(cites(s.s));
      $$("span", pips).forEach((p, j) => p.classList.toggle("on", j === i));
      goalA = angle[s.id];
      if (reduce || !raf) { cur = goalA; at(bot, cur); }
    }
    function anim(t) {
      let d = ((goalA - cur) % 360 + 540) % 360 - 180;
      if (d < -110) d += 360;
      cur += Math.abs(d) < .5 ? d : d * .08;
      at(bot, cur);
      pts.forEach((p, k) => at(p, (t / 42 + k * 120) % 360));
      raf = requestAnimationFrame(anim);
    }
    function start() { if (timer) return; play.textContent = "❚❚ Pause"; timer = setInterval(() => set(i + 1), 5200); }
    function stop() { if (timer) clearInterval(timer); timer = null; play.textContent = "▶ Play"; }
    prev.addEventListener("click", () => { stop(); set(i - 1); });
    next.addEventListener("click", () => { stop(); set(i + 1); });
    play.addEventListener("click", () => (timer ? stop() : start()));
    set(0);
    // Translated labels can run longer than the English ones: squeeze any that would spill out of their card.
    const fitLabels = () => $$("text", svg).forEach(t => {
      const max = t.classList.contains("kgt") ? 124 : 104;
      t.removeAttribute("textLength"); t.removeAttribute("lengthAdjust");
      if (t.getComputedTextLength() > max) { t.setAttribute("textLength", String(max)); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
    });
    window.addEventListener("load", fitLabels);
    hooks.enter.agent = () => { requestAnimationFrame(fitLabels); if (!reduce && !raf) raf = requestAnimationFrame(anim); };
    hooks.leave.agent = () => { stop(); if (raf) cancelAnimationFrame(raf); raf = null; };
  }

  /* Toolbox: five stages, each tool a button; the detail panel explains the selected tool. */
  function renderTools() {
    const T = A.TOOLS, flow = $("[data-r=tools-flow]"), panel = $("[data-r=tool-d]");
    const nIn = T.tools.filter(t => t.b).length, nAdd = T.tools.length - nIn;
    $("[data-r=tools-legend]").append(el("span", { class: "k-in" }, "Built in (" + nIn + ")"), el("span", { class: "k-add" }, "Commonly added by attackers (" + nAdd + ")"));
    const chainIx = id => A.CHAIN.findIndex(c => c.id === id);
    const chips = new Map(), stages = new Map();
    T.stages.forEach((s, i) => {
      const ci = chainIx(s.tac), tac = A.CHAIN[ci];
      const box = el("div", { class: "ts-tools" }, T.tools.filter(t => t.st === s.id).map(t => {
        const b = el("button", { type: "button", class: "tchip" + (t.b ? "" : " add"), "aria-pressed": "false", "aria-controls": "tool-d" }, [t.b ? null : el("span", { class: "plus", "aria-hidden": "true" }, "+"), t.n]);
        b.addEventListener("click", () => pick(t, true));
        chips.set(t, b); return b;
      }));
      const card = el("div", { class: "tstage" }, [
        el("div", { class: "ts-h" }, [tile(s.ic, "sm"), el("span", { class: "ts-n", "aria-hidden": "true" }, "0" + (i + 1))]),
        el("h3", null, s.n), el("p", null, s.p), box,
        el("div", { class: "ts-tac" }, ["MITRE ATT&CK: ", el("a", { href: "https://attack.mitre.org/tactics/" + tac.ta.split(" ")[0] + "/", target: "_blank", rel: "noopener" }, tac.tac)])
      ]);
      card.style.setProperty("--c", tacColor(ci));
      stages.set(s.id, card); flow.appendChild(card);
    });
    const col = (ic, h, body) => el("div", { class: "td-c" }, [h4i(ic, h)].concat(body));
    function pick(t, user) {
      chips.forEach((b, x) => b.setAttribute("aria-pressed", x === t ? "true" : "false"));
      stages.forEach((c, id) => c.classList.toggle("on", id === t.st));
      const si = T.stages.findIndex(s => s.id === t.st), s = T.stages[si];
      panel.style.setProperty("--c", tacColor(chainIx(s.tac)));
      panel.textContent = "";
      panel.appendChild(el("div", { class: "td-h" }, [el("span", { class: "td-name" }, t.n), el("span", { class: "td-b " + (t.b ? "in" : "add") }, t.b ? "Built in" : "Commonly added"), el("span", { class: "td-st" }, [IC(s.ic), "Stage " + (si + 1) + ": " + s.n])]));
      panel.appendChild(el("div", { class: "td-g" }, [
        col("document_search", "What it is", el("p", null, t.w)),
        col("bot", "How the agent uses it", el("p", null, t.u)),
        col("eye", "What you can see", el("p", null, t.see)),
        col("shield_checkmark", "What helps", [
          el("ul", { class: "td-lay" }, t.lay.map(id => el("li", null, el("a", { href: "#defend-" + id }, LAYER_NAME(id))))),
          t.det.length ? el("div", { class: "td-det" }, [el("b", null, "Related alerts and hunts Microsoft lists"), el("ul", null, t.det.map(([p, a]) => el("li", null, [el("span", { class: "muted" }, p + ": "), a])))]) : null
        ])
      ]));
      if (user) { const r = panel.getBoundingClientRect(); if (r.top > window.innerHeight - 120) panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }); }
    }
    pick(T.tools[0], false);
  }

  function renderDoors() {
    const box = $("[data-r=doors]");
    A.DOORS.forEach(d => box.appendChild(el("div", { class: "card door" }, [el("div", { class: "card-head" }, [tile(d.ic, "atk"), el("div", null, [el("div", { class: "dn" }, "Door " + d.n), el("h3", null, d.h)])]), el("p", null, d.p), cites(d.s)])));
  }

  const LAYER_NAME = id => (A.LAYERS.find(l => l.id === id) || {}).n || id;
  const mixHex = (a, b, t) => "#" + [1, 3, 5].map(k => Math.round(parseInt(a.substr(k, 2), 16) * (1 - t) + parseInt(b.substr(k, 2), 16) * t).toString(16).padStart(2, "0")).join("");
  const h4i = (icon, text) => el("h4", null, [IC(icon), text]);
  const tacColor = i => mixHex("#7347b2", "#eb483f", A.CHAIN.length > 1 ? i / (A.CHAIN.length - 1) : 0);
  const taLinks = ta => ta.split(" ").map((id, i) => [i ? ", " : "", el("a", { href: "https://attack.mitre.org/tactics/" + id + "/", target: "_blank", rel: "noopener" }, id)]).flat();
  /* MITRE ATT&CK tactic chevrons, shared by the kill chain (Inside the agent) and the layer filter (Defend). */
  function chevrons(box, items, onPick) {
    const btns = items.map(it => {
      const b = el("button", { type: "button", "aria-pressed": "false", class: it.cls || null, title: it.title || null }, [el("span", { class: "ct", "aria-hidden": "true" }, IC(it.ic)), el("span", null, it.label), el("small", null, it.sub)]);
      b.style.setProperty("--c", it.c);
      b.addEventListener("click", () => onPick(it, b));
      box.appendChild(b); return b;
    });
    return { btns, press: on => btns.forEach(b => b.setAttribute("aria-pressed", b === on ? "true" : "false")) };
  }
  function renderChain() {
    const box = $("[data-r=chain]"), det = $("[data-r=chain-d]");
    const strip = chevrons(box, A.CHAIN.map((c, i) => ({ i, ic: c.ic, label: c.tac, sub: N("{0} technique", "{0} techniques", c.tech.length), c: tacColor(i), title: "MITRE ATT&CK " + c.ta.replace(" ", " and ") })), it => set(it.i));
    function set(i) {
      const c = A.CHAIN[i];
      strip.press(strip.btns[i]);
      det.textContent = "";
      det.appendChild(el("div", null, [h4i("code", TF("~{0}: techniques", c.tac)), el("p", { class: "small muted tac-id" }, ["MITRE ATT&CK tactic "].concat(taLinks(c.ta))), el("ul", null, c.tech.map(([id, n]) => el("li", null, [el("a", { class: "tech", href: "https://attack.mitre.org/techniques/" + id.replace(".", "/") + "/", target: "_blank", rel: "noopener" }, id), " " + n])))]));
      det.appendChild(el("div", null, [h4i("bot", "What the agent does"), el("p", null, c.x), h4i("shield_checkmark", "Example Microsoft detections"), c.det.length ? el("ul", null, c.det.map(d => el("li", null, d))) : el("p", { class: "muted small" }, "Happens on the attacker’s side, before it touches you.")]));
      det.appendChild(el("div", null, [h4i("shield_lock", "Layers that help"), el("ul", null, c.lay.map(l => el("li", null, el("a", { href: "#defend-" + l }, LAYER_NAME(l))))), el("p", { class: "small muted" }, "Source: Microsoft, 25 Nov 2026.")]));
    }
    set(1);
  }

  /* ---------- detect ---------- */
  function renderSigns() {
    const box = $("[data-r=signs]");
    A.SIGNS.forEach(s => box.appendChild(el("div", { class: "card sign" }, [el("div", { class: "card-head" }, [tile(s.ic, "sm atk"), el("h3", null, s.h)]), el("p", null, s.p)])));
  }

  function dur(m) {
    m = Math.round(m);
    if (m < 60) return N("{0} minute", "{0} minutes", m);
    if (m < 1440) { const h = Math.floor(m / 60), r = m % 60, hs = N("{0} hour", "{0} hours", h); return r ? TF("~{0} {1}", hs, TF("~{0} min", r)) : hs; }
    const th = Math.round(m / 60), d = Math.floor(th / 24), h = th % 24, ds = N("{0} day", "{0} days", d);
    return h ? TF("~{0} {1}", ds, TF("~{0} h", h)) : ds;
  }
  function renderClock() {
    const box = $("[data-r=clock]"), MAX = 10080, lg = Math.log10(MAX);
    const pos = m => Math.log10(Math.max(1, m)) / lg * 100;
    const track = el("div", { class: "ctrack" });
    track.appendChild(el("div", { class: "ax" }));
    const yours = el("div", { class: "yours" }); track.appendChild(yours);
    [[1, "1 min", "l"], [10, "10 min"], [60, "1 h"], [360, "6 h"], [2880, "2 days"], [10080, "7 days", "r"]].forEach(([m, l, a]) => { const t = el("div", { class: "tick" + (a ? " " + a : "") }, l); t.style.left = pos(m) + "%"; track.appendChild(t); });
    let altA = false, altD = false;
    const marks = A.CLOCK.map(c => {
      const p = pos(c.m);
      const cls = ["mk", c.side];
      if (c.side === "a") { if (altA) cls.push("alt"); altA = !altA; } else { if (altD) cls.push("alt"); altD = !altD; }
      if (p < 9) cls.push("l"); if (p > 91) cls.push("r");
      const m = el("div", { class: cls.join(" ") }, c.t);
      m.style.left = p + "%"; track.appendChild(m);
      return { c, m };
    });
    const slider = el("input", { type: "range", class: "cslider", min: "0", max: "1000", value: String(Math.round(Math.log10(240) / lg * 1000)), "aria-label": "Your time from first alert to containment" });
    box.appendChild(track); box.appendChild(slider);
    box.appendChild(el("div", { class: "cscale", "aria-hidden": "true" }, [el("span", null, "Faster"), el("span", null, "Slower")]));
    box.appendChild(el("div", { class: "clegend", "aria-hidden": "true" }, [el("span", { class: "k-a" }, "Attacker milestone"), el("span", { class: "k-d" }, "One defender’s timeline (DIVD)"), el("span", { class: "k-y" }, "Your time")]));
    const tip = el("p", { class: "ctip" });
    box.appendChild(tip);

    // Right-hand panel: built once, then updated in place so it doesn't jump while the slider moves.
    const side = $("[data-r=clock-out]");
    const atk = A.CLOCK.filter(c => c.side === "a");
    const val = el("b", { class: "co-v" });
    const fill = el("span");
    const cap = el("p", { class: "co-cap", "aria-live": "polite" });
    const rows = atk.map(c => el("li", null, [el("span", { class: "dot", "aria-hidden": "true" }, IC("flash")), el("div", null, [el("span", { class: "when" }, TF("~After {0}", dur(c.m))), el("span", null, c.t + " "), cites(c.s)])]));
    side.appendChild(el("div", { class: "co-k" }, [IC("timer"), "Your alert-to-containment time"]));
    side.appendChild(val);
    side.appendChild(el("div", { class: "co-meter", "aria-hidden": "true" }, fill));
    side.appendChild(cap);
    side.appendChild(el("ul", { class: "co-list" }, rows));
    function upd() {
      const m = Math.pow(10, slider.value / 1000 * lg);
      yours.style.width = pos(m) + "%";
      slider.setAttribute("aria-valuetext", dur(m));
      marks.forEach(x => { const on = x.c.side === "a" ? x.c.m <= m : true; x.m.classList.toggle("hit", x.c.side === "a" && on); x.m.classList.toggle("dim", x.c.side === "a" && !on); });
      let n = 0;
      atk.forEach((c, i) => { const hit = c.m <= m; rows[i].classList.toggle("hit", hit); if (hit) n++; });
      val.textContent = dur(m);
      fill.style.width = (n / atk.length * 100) + "%";
      cap.textContent = n ? TF("~By then, public cases show an agent could already have done {0} of these {1} things.", n, atk.length) : "Faster than every attacker milestone on this chart.";
      tip.textContent = "";
      tip.appendChild(n ? el("span", null, [IC("flash"), el("span", null, ["Close the gap with automation: ", el("a", { href: "#defend-contain" }, "contain at machine speed"), "."])]) : el("span", null, [IC("shield_checkmark"), el("span", null, "Keep it that way: let automation contain clear-cut attacks while people own the policy.")]));
    }
    slider.addEventListener("input", upd); upd();
  }

  function renderTelemetry() {
    const box = $("[data-r=tele]"), meter = $("[data-r=tele-meter]"), out = $("[data-r=tele-out]");
    const saved = store.get("artex-tele", []);
    const boxes = A.TELEMETRY.map((t, i) => {
      const id = "tele-" + i;
      const cb = el("input", { type: "checkbox", id });
      cb.checked = saved.includes(i);
      cb.addEventListener("change", upd);
      box.appendChild(el("li", null, [cb, badge(t.ic), el("label", { for: id }, [t.n, el("small", null, "Shows: " + t.w)])]));
      return cb;
    });
    function upd() {
      const on = boxes.map((b, i) => (b.checked ? i : -1)).filter(i => i >= 0);
      store.set("artex-tele", on);
      meter.style.width = (on.length / boxes.length * 100) + "%";
      out.textContent = TF("~{0} {1}", TF("~{0} of {1} sources collected.", on.length, boxes.length), T(on.length < boxes.length ? "Each gap is a place an agent can work unseen." : "Now check retention and that someone watches them."));
    }
    upd();
  }

  const GROUPS = [["all", "All"], ["endpoint", "Endpoint"], ["identity", "Identity"], ["apps", "Apps"], ["cloud", "Cloud"], ["xdr", "XDR"], ["siem", "SIEM"]];
  function renderDetections() {
    const box = $("[data-r=detections]"), filt = $("[data-r=det-filter]");
    const max = Math.max(...A.DETECTIONS.map(d => d.a.length));
    const total = A.DETECTIONS.reduce((n, d) => n + d.a.length, 0);
    const rows = A.DETECTIONS.map(d => {
      const bar = el("span", { class: "bar" }); bar.style.width = (d.a.length / max * 100) + "%";
      const row = el("details", { class: "det", "data-g": d.g }, [el("summary", null, [el("span", { class: "dp" }, [badge(d.ic), el("span", null, d.p)]), el("span", { class: "bw" }, bar), el("span", { class: "c" }, [el("span", { "aria-hidden": "true" }, String(d.a.length)), el("span", { class: "sr-only" }, String(d.a.length))])]), el("ul", null, d.a.map(a => el("li", null, a)))]);
      box.appendChild(row); return row;
    });
    box.appendChild(el("p", { class: "small muted" }, [TF("~{0} alert and rule names in total, as listed by Microsoft.", total) + " ", cites(["ms1125", "mti1211"])]));
    let replay = null;
    const btns = GROUPS.map(([g, l]) => {
      const b = el("button", { type: "button", class: "chip toggle", "aria-pressed": g === "all" ? "true" : "false" }, l);
      b.addEventListener("click", () => { btns.forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); rows.forEach(r => r.classList.toggle("dim", g !== "all" && r.dataset.g !== g)); if (replay) replay(); });
      filt.appendChild(b); return b;
    });

    // Each time the chart comes into view (page load, tab switch or scroll), and each time a filter is picked,
    // the bars grow from zero and the counts run up with them.
    if (reduce || !("IntersectionObserver" in window)) return;
    const runs = rows.map((r, i) => ({ row: r, bar: r.querySelector(".bar"), c: r.querySelector(".c > [aria-hidden]"), n: A.DETECTIONS[i].a.length }));
    let raf = 0, shown = false;
    // k gets each visible row's position, so the stagger follows what is on screen.
    const paint = k => { let j = 0; runs.forEach(x => { const e = x.row.classList.contains("dim") ? 1 : k(j++); x.bar.style.width = (x.n / max * 100 * e).toFixed(2) + "%"; x.c.textContent = String(Math.round(x.n * e)); }); };
    const zero = () => { cancelAnimationFrame(raf); paint(() => 0); };
    function grow() {
      cancelAnimationFrame(raf);
      const shownRows = runs.filter(x => !x.row.classList.contains("dim")).length;
      const t0 = performance.now(), dur = 700, gap = 35, end = dur + gap * Math.max(0, shownRows - 1);
      const step = now => {
        const t = now - t0;
        paint(i => { const p = Math.min(1, Math.max(0, (t - i * gap) / dur)); return 1 - Math.pow(1 - p, 3); });
        if (t < end) raf = requestAnimationFrame(step);
      };
      paint(() => 0);
      raf = requestAnimationFrame(step);
    }
    replay = () => { if (shown) grow(); };
    zero();
    new IntersectionObserver(es => es.forEach(e => {
      if (e.intersectionRatio >= 0.2 && !shown) { shown = true; grow(); }
      else if (!e.isIntersecting && shown) { shown = false; zero(); }
    }), { threshold: [0, 0.2] }).observe(box);
  }

  function renderHunts() {
    const box = $("[data-r=hunts]");
    A.HUNTS.forEach(h => box.appendChild(el("div", { class: "card hunt" }, [el("div", { class: "card-head" }, [tile(h.ic, "sm def"), el("div", null, [el("div", { class: "w" }, h.w), el("h3", null, h.n)])]), el("p", null, h.x), el("p", { class: "pre" }, "Needs: " + h.pre), h.s ? cites(h.s) : null])));
  }

  /* Reference for SOC and IAM teams: A indicators to vet, B Microsoft's hunting queries, C behaviour hunts. */
  const KQL_KW = new Set(["let", "union", "where", "summarize", "project", "project-away", "extend", "order", "by", "asc", "desc", "and", "or", "in", "in~", "has_any", "kind", "isfuzzy", "withsource", "true", "contains", "has"]);
  const KQL_FN = new Set(["dynamic", "datetime", "ago", "count", "countif", "dcount", "make_set", "bin", "min", "max", "now", "todatetime", "coalesce", "tostring", "tolower", "strcat", "parse_json"]);
  function kql(q) {
    const code = el("code"), re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|([A-Za-z_][\w-]*~?)|(\d+(?:\.\d+)?[dhm]?)|([\s\S])/g;
    let m, buf = "";
    const flush = () => { if (buf) { code.appendChild(document.createTextNode(buf)); buf = ""; } };
    const span = (c, t) => { flush(); const s = document.createElement("span"); s.className = c; s.textContent = t; code.appendChild(s); };
    while ((m = re.exec(q))) {
      if (m[1]) span("k-c", m[1]);
      else if (m[2]) span("k-s", m[2]);
      else if (m[3]) { const w = m[3]; if (KQL_KW.has(w)) span("k-k", w); else if (KQL_FN.has(w)) span("k-f", w); else if (/^(_Im_\w+|\w+(Events|Logs))$/.test(w)) span("k-t", w); else buf += w; }
      else if (m[4]) span("k-n", m[4]);
      else buf += m[5];
    }
    flush();
    return code;
  }
  function copyBtn(text, lab) {
    const b = el("button", { type: "button", class: "btn sm", "data-swap-ignore": "" });
    const set = (ic, t) => { b.textContent = ""; b.append(IC(ic), t); };
    set("copy", lab);
    b.addEventListener("click", () => {
      const done = ok => { set(ok ? "checkmark" : "copy", ok ? "Copied" : "Select the text to copy"); setTimeout(() => set("copy", lab), 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); else done(false);
    });
    return b;
  }
  function renderAppendix() {
    const box = $("[data-r=appendix]"), X = A.APPENDIX; if (!box || !X) return;
    const qCard = (x, n, first) => { const q = x.q.replace(/\r/g, ""); return el("div", { class: "card ref-q" + (first ? " first" : "") }, [
      el("div", { class: "ref-qh" }, [el("span", { class: "ref-qn", "aria-hidden": "true" }, n), el("div", null, [el("h4", null, x.n), el("span", { class: "ref-tag" }, x.p)]), copyBtn(q, "Copy query")]),
      el("p", { class: "ref-qd" }, x.d),
      el("pre", { class: "kql", tabindex: "0", "aria-label": "Query: " + x.n }, kql(q)),
      x.note ? el("p", { class: "small muted ref-qnote" }, x.note) : null,
      el("div", { class: "ref-qs" }, cites(x.s))
    ]); };
    const ips = X.iocs.flatMap(r => r.i).filter(v => /^\d/.test(v)).map(v => v.replace(/\[\.\]/g, "."));
    // A tip to act on, not a page error: it gets a label, and the error codes show as code. The sentence is translated whole, then split around the codes.
    const aadTip = () => el("div", { class: "ref-aad" }, [IC("key"), el("div", null, [
      el("b", { class: "ref-aad-h" }, "Look for these in your sign-in logs"),
      el("p", { "data-t": "" }, tx(X.aadsts.t).split(/(AADSTS\d+)/).map((s, i) => (i % 2 ? el("code", null, s) : document.createTextNode(s))).concat([document.createTextNode(" "), cites(X.aadsts.s)]))
    ])]);
    const pA = el("div", { class: "ref-p" }, [
      el("div", { class: "ref-warn" }, [IC("warning"), el("p", null, [el("b", null, "Vet before blocking. "), "Attacker infrastructure is often cloud-hosted and reassigned, and renamed forks change user agents easily. Use these as leads and context, not as a block list. ", cites(["ms1125"])])]),
      el("div", { class: "card ref-t", role: "table", "aria-label": "Indicators of compromise" }, [
        el("div", { class: "ref-tr ref-th", role: "row" }, ["Indicator", "Context", "Source"].map(h => el("span", { role: "columnheader" }, h))),
        ...X.iocs.map(r => el("div", { class: "ref-tr", role: "row" }, [el("span", { class: "ref-i", role: "cell" }, r.i.map(v => el("code", null, v))), el("span", { role: "cell" }, r.c), el("span", { role: "cell" }, cites(r.s))])),
        el("div", { class: "ref-tf" }, [el("span", { class: "small muted" }, "Defanged: [.] stands for a dot."), copyBtn('dynamic(["' + ips.join('", "') + '"])', "Copy IPs as a KQL list")])
      ]),
      X.more ? el("p", { class: "small muted ref-more" }, [IC("info"), el("span", null, [X.more.t + " ", cites(X.more.s)])]) : null,
      el("div", { class: "g3 ref-g" }, [
        el("div", { class: "card ref-k" }, [el("h4", null, [IC("globe"), "User agents"]), ...X.ua.map(u => el("div", { class: "ref-ua" }, [el("b", null, u.h), el("div", { class: "ref-codes" }, u.v.map(v => el("code", null, v))), u.n ? el("p", { class: "small muted" }, u.n) : null, cites(u.s)]))]),
        el("div", { class: "card ref-k" }, [el("h4", null, [IC("apps"), "Application IDs"]), el("p", { class: "small muted" }, "Search Entra enterprise applications by Application ID, not by display name."), el("ul", { class: "ref-apps" }, X.apps.map(([n, id]) => el("li", null, [el("span", null, n), el("code", null, id)]))), cites(X.appsS),
          aadTip()]),
        el("div", { class: "card ref-k" }, [el("h4", null, [IC("arrow_exit"), "Unexpected egress"]), ...X.egress.map(g => el("div", { class: "ref-ua" }, [el("div", { class: "ref-codes" }, g.v.map(v => el("code", null, v))), el("p", { class: "small muted" }, [g.n, " ", cites(g.s)])]))])
      ])
    ]);
    const pB = el("div", { class: "ref-p" }, [
      el("p", { class: "ref-lede" }, ["Published by Microsoft Threat Intelligence on 21 October, 6 November and 11 December 2026. A sign-in or a suspicious request on its own doesn’t establish compromise, so correlate the results. ", cites(["ms1021", "ms1106", "mti1211"])]),
      el("div", { class: "ref-qs-g" }, X.msq.map((x, i) => qCard(x, String(i + 1)))),
      el("p", { class: "small muted ref-how" }, ["Run queries 1, 2, 4, 5 and 6 in Defender XDR advanced hunting, and queries 3 and 7 in Microsoft Sentinel. Advanced hunting keeps 30 days of raw data by default, or 90 with ISOC, so use the Sentinel tables for older activity. Refresh the IP lists from the latest Microsoft and FBI indicators, and treat hits as leads, not verdicts. ", cites(["ahLearn", "fbi", "fbiPsa"])])
    ]);
    const pC = el("div", { class: "ref-p" }, [
      el("p", { class: "ref-lede" }, ["Hunts that keep working when attackers rotate IP addresses. Adapted from queries Jeffrey Appel published as starting points: validate column names and tune thresholds against your baseline before you turn any into a custom detection. ", cites(["appel"])]),
      el("div", { class: "ref-qs-g" }, [qCard(X.check, "✓", true), ...X.hunts.map((x, i) => qCard(x, String(i + 1)))]),
      el("p", { class: "small muted ref-how" }, "Treat results as leads, tune thresholds to your baseline, then promote the useful ones to custom detections with automated actions.")
    ]);
    const panels = [pA, pB, pC];
    const seg = el("div", { class: "seg ref-seg", role: "group", "aria-label": "Reference material" });
    const stage = el("div", { class: "ref-stage", "data-swap": "h" });
    const btns = [["A", "Indicators to vet"], ["B", "Microsoft’s hunting queries"], ["C", "Behaviour hunts"]].map(([k, l], i) => {
      const b = el("button", { type: "button", "aria-pressed": i === 0 ? "true" : "false" }, [el("b", null, k), " " + l]);
      b.addEventListener("click", () => { if (b.getAttribute("aria-pressed") === "true") return; btns.forEach(x => x.setAttribute("aria-pressed", String(x === b))); stage.textContent = ""; stage.appendChild(panels[i]); });
      seg.appendChild(b); return b;
    });
    stage.appendChild(pA);
    box.append(seg, stage);
  }

  /* ---------- defend ---------- */
  function renderLayers() {
    const box = $("[data-r=layers]"), filt = $("[data-r=stage-filter]");
    const cards = A.LAYERS.map(l => {
      const items = l.p.map(([n, t, u, ic]) => el("li", null, [badge(ic || "shield_checkmark"), el("div", null, [el("b", null, n), t + " ", el("a", { href: u, target: "_blank", rel: "noopener" }, u.indexOf("learn.microsoft.com") >= 0 ? "Microsoft Learn ↗" : "Microsoft blog ↗"), n === "Microsoft Perception" ? el("a", { class: "pc-link", href: "#agentic-soc" }, "See it against ARTEX →") : n === "Automatic attack disruption" ? el("a", { class: "pc-link", href: "#simulate-disruption" }, "Watch it stop ransomware →") : null])]));
      const c = el("article", { class: "card layer", id: "defend-" + l.id, "data-st": l.st.join(" ") }, [el("div", { class: "card-head" }, [tile(l.ic, "def"), el("h3", null, l.n)]), el("p", { class: "why" }, l.why), el("ul", null, items), el("div", { class: "lfoot" }, cites(l.s))]);
      box.appendChild(c); return c;
    });
    const n = id => A.LAYERS.filter(l => l.st.indexOf(id) >= 0).length;
    const plural = k => N("{0} layer", "{0} layers", k);
    const items = [{ id: "all", ic: "shield_checkmark", label: "All tactics", sub: plural(A.LAYERS.length), c: "#4a4560", cls: "all" }]
      .concat(A.CHAIN.map((c, i) => ({ id: c.id, ic: c.ic, label: c.tac, sub: plural(n(c.id)), c: tacColor(i), title: "MITRE ATT&CK " + c.ta.replace(" ", " and ") })));
    const status = $("[data-r=stage-status]");
    const strip = chevrons(filt, items, (it, b) => pick(it, b));
    function pick(it, b) {
      strip.press(b);
      cards.forEach(c => c.classList.toggle("dim", it.id !== "all" && c.dataset.st.split(" ").indexOf(it.id) < 0));
      const k = n(it.id);
      status.textContent = it.id === "all" ? TF("~Showing all {0} layers. Select a tactic to highlight the layers that help against it.", A.LAYERS.length) : TF(k === 1 ? "~{0} of {1} layers helps against {2}; the others are dimmed." : "~{0} of {1} layers help against {2}; the others are dimmed.", k, A.LAYERS.length, it.label.toLowerCase());
    }
    pick(items[0], strip.btns[0]);
  }

  /* ---------- Microsoft Perception ---------- */
  function renderPerception() {
    const P = A.PERCEPTION; if (!P || !$("[data-r=pc-app]")) return;
    const AG = id => P.agents.find(a => a.id === id);
    const short = n => n.replace(/ Agent$/, "");
    // A playbook is in preview when it needs an agent that is.
    const pbPv = p => p.a.some(id => AG(id).pv);
    const PV = () => el("span", { class: "pv" }, "Preview");

    /* Two orbits: the attacker's agent loop and the defender's. A dot circles each ring and lights each station as it passes. */
    function orbit(kind, name, sub, nodes) {
      const o = el("div", { class: "orb " + kind, "aria-hidden": "true" }, [el("div", { class: "orb-ring" }), el("div", { class: "orb-spin" }, el("span", { class: "orb-dot" }))]);
      nodes.forEach(([ic, l], i) => {
        const a = i * 360 / nodes.length, side = a < 30 || a > 330 ? "t" : a <= 150 ? "r" : a < 210 ? "b" : "l";
        const n = el("div", { class: "orb-node s-" + side }, [el("span", { class: "orb-ic" }, IC(ic)), el("span", { class: "orb-l" }, l)]);
        n.style.setProperty("--a", a + "deg");
        n.style.setProperty("--i", String(i)); n.style.setProperty("--n", String(nodes.length));
        o.appendChild(n);
      });
      o.appendChild(el("div", { class: "orb-c" }, [el("b", null, name), el("small", null, sub)]));
      return el("div", null, [o, el("ol", { class: "orb-seq " + kind }, nodes.map(([, l]) => el("li", null, l)))]);
    }
    $("[data-r=pc-orbits]").append(
      el("figure", { class: "pc-orb atk" }, [orbit("atk", "ARTEX", "attacker’s agents", [["target", "Goal"], ["brain_circuit", "Planner"], ["bot", "Workers"], ["window_dev_tools", "Shell + tools"], ["database", "Knowledge graph"]]),
        el("figcaption", null, [el("b", null, "Machine speed, set loose by an operator."), " The planner keeps releasing jobs until the goal is met. ", cites(["ms1125"])])]),
      el("div", { class: "pc-x", "aria-hidden": "true" }, "vs"),
      el("figure", { class: "pc-orb def" }, [orbit("def", "Perception", "defender’s agents", [["document_text", "Threat report"], ["document_search", "Threat Intelligence"], ["scan_camera", "Recon"], ["code_block", "Detection Authoring"], ["shield_checkmark", "Posture Prioritization"], ["person_available", "You approve"]]),
        el("figcaption", null, [el("b", null, "Machine speed, with people in control."), " A playbook runs the agents; analysts approve what changes. ", cites(["percLearn"])])])
    );

    /* Microsoft's introduction video. Nothing loads from YouTube until the visitor presses play (privacy-enhanced mode). */
    const vid = $("[data-r=pc-video]");
    if (vid) {
      const VID = "mKE9tIwOlq4", VURL = "https://www.youtube.com/watch?v=mKE9tIwOlq4", vTitle = "Introducing Microsoft Perception: The Next Evolution of Agentic Security";
      const play = el("button", { type: "button", class: "pc-vid-play", "aria-label": "Play video: " + vTitle }, [
        el("span", { class: "pc-vid-bg", "aria-hidden": "true" }),
        el("span", { class: "pc-vid-btn", "aria-hidden": "true" }, IC("play")),
        el("span", { class: "pc-vid-t" }, "Microsoft Security · YouTube"),
        el("span", { class: "pc-vid-len" }, "1:34")
      ]);
      play.addEventListener("click", () => {
        const f = el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + VID + "?autoplay=1&rel=0", title: vTitle, allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" });
        play.replaceWith(f);
        f.focus();
      });
      vid.append(el("div", { class: "pc-vid-box" }, play), el("figcaption", null, [
        el("p", { class: "eyebrow" }, "Watch · 1 min 34 s"),
        el("h3", null, vTitle),
        el("p", null, "Microsoft’s own introduction to Perception, from the Microsoft Security channel. It plays here in YouTube’s privacy-enhanced mode, and nothing loads until you press play."),
        el("a", { class: "btn sm", href: VURL, target: "_blank", rel: "noopener" }, [IC("play_circle"), "Open in YouTube ↗"])
      ]));
    }

    /* The same pattern, pointed the other way. */
    const vs = $("[data-r=pc-vs]");
    vs.appendChild(el("div", { class: "pv-row pv-h" }, [el("span"), el("span", { class: "pv-a" }, [IC("bot"), "ARTEX"]), el("span", { class: "pv-d" }, [IC("sparkle"), "Microsoft Perception"])]));
    [["Who does the work", "A planner, workers and a reporter", "Red, blue and green team agents"],
     ["How work is organised", "Small jobs (intents) released by the planner", "Playbooks: reusable, multi-agent workflows"],
     ["Speed", "Machine speed", "Machine speed"],
     ["Where people fit", "An operator sets the goal and scope", "Analysts approve or reject agent actions"],
     ["What comes out", "A proof-of-concept report for the attacker", "Exposure, detections, investigations and ranked fixes for you"]]
      .forEach(([k, a, d]) => vs.appendChild(el("div", { class: "pv-row" }, [el("b", null, k), el("span", { class: "pv-a" }, a), el("span", { class: "pv-d" }, d)])));
    vs.appendChild(el("p", { class: "small muted pv-src" }, ["Sources: ", cites(["ms1125", "fbi", "percLearn", "percPlay"])]));

    /* CISA's actions (30 Nov 2026), mapped to Perception's agents and playbooks, with the rest of Microsoft Security alongside. */
    const cm = $("[data-r=pc-cisa]");
    if (cm && P.cisa) {
      const all = P.cisa.flatMap(g => g.items), withP = all.filter(x => x.p).length;
      const pbChip = n => {
        const p = P.playbooks.find(x => x.n === n);
        const avs = el("span", { class: "cm-avs", "aria-hidden": "true" }, p.a.map(id => { const a = AG(id); return el("span", { class: "cm-av tm-" + a.team }, IC(a.ic)); }));
        return el("a", { class: "cm-pb", href: "#agentic-soc", "data-jump": n === "Protect against a threat" ? "agentic-soc-run" : "agentic-soc-when", title: TF("~{0} Agents: {1}.", T(p.d), p.a.map(id => AG(id).n).join(", ")) }, [avs, el("span", null, n), pbPv(p) ? PV() : null]);
      };
      let k = 0;
      const meter = el("div", { class: "cm-meter", "aria-hidden": "true" }, P.cisa.map(g => el("span", { class: "cm-mg" }, g.items.map(x => { const s = el("i", { class: x.p ? "on" : "" }); s.style.setProperty("--i", String(k++)); return s; }))));
      const big = el("b", null, String(withP));
      const sum = el("div", { class: "card cm-sum" }, [
        el("div", { class: "cm-big" }, [big, el("span", null, TF("~of {0}", all.length))]),
        el("div", { class: "cm-sum-t" }, [meter,
          el("div", { class: "cm-legend", "aria-hidden": "true" }, P.cisa.map(g => el("span", { class: "cm-lg" }, g.h))),
          el("p", null, [TF("~CISA actions where Perception’s agents have a role. The other {0} sit with the wider Microsoft Security stack.", all.length - withP) + " ", cites(["cisa"])])])
      ]);
      const cols = el("div", { class: "cm-cols" }, P.cisa.map((g, gi) => el("section", { class: "card cm-col", "aria-label": "CISA: " + g.h }, [
        el("div", { class: "cm-h" }, [el("span", { class: "cm-n", "aria-hidden": "true" }, String(gi + 1)), el("div", null, [el("small", null, "CISA asks you to"), el("h3", null, g.h)]), tile(g.ic, "sm def")]),
        el("ul", { class: "cm-list" }, g.items.map(x => el("li", { class: "cm-i" + (x.p ? "" : " ext") }, [
          el("b", { class: "cm-a" }, [IC(x.p ? "checkmark_circle" : "add_circle"), el("span", null, x.a)]),
          x.p ? el("p", { class: "cm-p" }, [el("span", { class: "cm-tag" }, "Perception"), " " + x.p]) : null,
          x.pb ? el("div", { class: "cm-pbs" }, x.pb.map(pbChip)) : null,
          x.also ? el("p", { class: "cm-also" }, [el("span", { class: "cm-tag alt" }, x.p ? "Alongside" : "Microsoft Security"), " " + x.also, x.go ? el("a", { class: "pc-link", href: x.go }, "Open the simulation →") : null]) : null,
          el("div", { class: "cm-src" }, cites(x.s))
        ])))
      ])));
      cm.append(sum, cols, el("p", { class: "small muted cm-note" }, ["Agent and playbook roles as Microsoft Learn describes them. The mapping is this site’s reading of CISA’s alert; CISA does not endorse commercial products. ", cites(["cisa", "percPlay"])]));
      // The meter fills and the count runs up each time the summary comes into view.
      if (!reduce && "IntersectionObserver" in window) {
        let raf = 0, shown = false;
        const count = () => { cancelAnimationFrame(raf); const t0 = performance.now(); const step = now => { const p = Math.min(1, (now - t0) / 700); big.textContent = String(Math.round(withP * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
        new IntersectionObserver(es => es.forEach(e => {
          if (e.intersectionRatio >= .5 && !shown) { shown = true; sum.classList.add("in"); count(); }
          else if (!e.isIntersecting && shown) { shown = false; sum.classList.remove("in"); cancelAnimationFrame(raf); big.textContent = "0"; }
        }), { threshold: [0, .5] }).observe(sum);
        big.textContent = "0";
      } else sum.classList.add("in");
    }

    /* "Protect against a threat" in an illustrated Defender window, modelled on the Perception UI in light mode:
       the playbook pane with its required input, then a session with a Session activity chat and a Summary panel.
       Content is only what Microsoft published for its two demo runs. */
    const app = $("[data-r=pc-app]");
    let runKey = null, timers = [], running = false;
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const label = (b, ic, t) => { b.textContent = ""; b.append(IC(ic), t); };
    const TASK = { ti: ["Analyze the article", "Threat intelligence report"], recon: ["Map exposure and attack paths", "Reconnaissance report"], det: ["Provide new detection rules", "Detection proposal report"], posture: ["Assess exposure and prioritize fixes", "Prioritized action list"] };
    const av = a => el("span", { class: "fav tm-" + a.team, "aria-hidden": "true" }, IC(a.ic));
    const pAv = () => el("span", { class: "fm-av p", "aria-hidden": "true" }, IC("sparkle"));
    const pb = P.playbooks[0];
    const sr = el("p", { class: "sr-only", role: "status" });

    // Guide cursor. The window is a mock-up, so a pointer with a hint shows what to click next.
    const gTxt = el("span", { class: "gcur-t" });
    const gPtr = el("span", { class: "gcur-p" });
    gPtr.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 2.5v16.4l4.3-4.1 2.9 6.5 2.9-1.3-2.9-6.4h6z"/></svg>';
    const gcur = el("div", { class: "gcur snap", "aria-hidden": "true", hidden: "" }, [el("span", { class: "gcur-m" }, [el("span", { class: "gcur-ring" }), gPtr]), gTxt]);
    let gTarget = null, gChoice = false;
    const at = (x, y) => { gcur.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)"; };
    // Where the pointer rests on an article card: on its radio button.
    const onRadio = (b, a) => { const r = b.querySelector(".rb").getBoundingClientRect(); return [r.left - a.left + r.width * .55, r.top - a.top + r.height * .6]; };
    function place() {
      if (!gTarget || gcur.hidden || !app.offsetParent) return;
      const a = app.getBoundingClientRect();
      if (gChoice) {
        // Step 1 is a choice: the hint sits under both cards while the pointer moves between their radio buttons.
        const f = inputs.getBoundingClientRect();
        if (!f.width) return;
        const x = f.left - a.left + f.width / 2, y = f.bottom - a.top + 2;
        const [ax, ay] = onRadio(ibtn[0], a), [bx, by] = onRadio(ibtn[1], a);
        [["--ax", ax - x], ["--ay", ay - y], ["--bx", bx - x], ["--by", by - y]].forEach(([k, v]) => gcur.style.setProperty(k, v.toFixed(1) + "px"));
        gcur.classList.remove("off", "flip", "up");
        at(x, y);
      } else {
        const r = gTarget.getBoundingClientRect();
        const box = gTarget.closest(".ffeed"), c = box && box.getBoundingClientRect();
        const out = !r.width || (c && (r.bottom < c.top + 6 || r.top > c.bottom - 6));
        gcur.classList.toggle("off", !!out);
        if (out) return;
        const x = r.left - a.left + Math.min(r.width * .55, r.width - 12), y = r.top - a.top + r.height * .6;
        at(x, y);
        gcur.classList.toggle("flip", x + 26 + gTxt.offsetWidth > a.width - 8);
        gcur.classList.toggle("up", y + 34 + gTxt.offsetHeight > a.height - 6);
      }
      if (gcur.classList.contains("snap")) { void gcur.offsetWidth; gcur.classList.remove("snap"); }
    }
    // Step 1: offer both articles. The pointer visits each card in turn until one is picked.
    function choose() {
      gChoice = true; gTarget = inputs;
      gTxt.textContent = "Step 1: pick one of the two articles";
      sr.textContent = "Step 1: pick one of the two threat intelligence articles.";
      gcur.classList.remove("tap");
      gcur.classList.add("choose", "snap");
      inputs.classList.add("choose");
      gcur.hidden = false;
      requestAnimationFrame(place);
    }
    function guide(target, text, tap) {
      gChoice = false; gcur.classList.remove("choose"); inputs.classList.remove("choose");
      gTarget = target;
      if (!target) { gcur.hidden = true; return; }
      gTxt.textContent = text;
      if (gcur.hidden) gcur.classList.add("snap");
      gcur.hidden = false;
      gcur.classList.toggle("tap", tap !== false);
      sr.textContent = text;
      requestAnimationFrame(place);
    }

    // Portal chrome: header, icon rail and the Perception panel.
    const navItems = [["add_circle", "New Chat"], ["history", "Sessions"], ["bot", "Agents"], ["play_circle", "Playbooks"], ["lightbulb", "Insights"]];
    const navLi = navItems.map(([ic, l]) => el("li", null, [IC(ic), el("span", { translate: "no" }, l)]));
    const recents = el("ul", { class: "frec" }, el("li", { class: "muted", translate: "no" }, "No recent sessions"));
    const setNav = name => navLi.forEach((li, i) => li.classList.toggle("on", navItems[i][1] === name));

    // View 1: the playbook pane, where you pick the required input.
    const inputs = el("div", { class: "fin", role: "group", "aria-label": "Threat intelligence article" });
    const ibtn = Object.keys(P.runs).map(k => {
      const r = P.runs[k];
      const b = el("button", { type: "button", "aria-pressed": String(k === runKey), "data-or": T("or") }, [el("span", { class: "rb", "aria-hidden": "true" }), el("span", null, [el("small", null, r.input), el("b", null, r.title), el("small", null, r.actor)])]);
      b.addEventListener("click", () => {
        runKey = k; ibtn.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        go.disabled = skip.disabled = false;
        const from = gChoice && !gcur.hidden ? onRadio(b, app.getBoundingClientRect()) : null;
        guide(go, "Step 2: start the session");
        // Coming from the choice, the pointer leaves from the card that was picked.
        if (from) { gcur.classList.add("snap"); at(from[0], from[1]); void gcur.offsetWidth; gcur.classList.remove("snap"); }
      });
      inputs.appendChild(b); return b;
    });
    const go = el("button", { type: "button", class: "fb pri" }, [IC("play_circle"), "Start session"]);
    const skip = el("button", { type: "button", class: "fb" }, "Skip to results");
    const vNew = el("div", { class: "fview fnew" }, [
      el("div", { class: "fcrumb", translate: "no" }, ["Playbooks", IC("chevron_right"), el("b", null, pb.n)]),
      el("h3", null, pb.n),
      el("p", { class: "fdesc" }, pb.d),
      el("div", { class: "fsec" }, [el("div", { class: "fsec-h", translate: "no" }, ["Required inputs", IC("chevron_up")]), el("p", { class: "fsec-k", translate: "no" }, "Threat intelligence article"), inputs]),
      el("div", { class: "fsec" }, [el("div", { class: "fsec-h", translate: "no" }, ["Agents", IC("chevron_up")]),
        el("ul", { class: "fagents" }, pb.a.map(id => { const a = AG(id); return el("li", null, [av(a), el("span", null, [el("b", null, a.n), a.d])]); }))]),
      el("div", { class: "fnew-a" }, [go, skip])
    ]);

    // View 2: the session.
    const sTitle = el("h3"), crumbT = el("b"), pill = el("span", { class: "fs" }), last = el("span", { class: "flast" });
    const again = el("button", { type: "button", class: "fb" }, [IC("add_circle"), "New session"]);
    const feed = el("div", { class: "ffeed" });
    const sumUp = el("p", { class: "fsum-up" }), sumSt = el("p"), keys = el("ul", { class: "fkey" }), fin = el("div");
    const actH = el("h4", { translate: "no" }, "Session activity");
    const sumH = el("div", { class: "fsum-h", "aria-hidden": "true", translate: "no" }, [IC("arrow_maximize"), el("b", { translate: "no" }, "Summary"), el("span", { translate: "no" }, [IC("arrow_download"), "Download"]), el("span", { translate: "no" }, [IC("document_text"), "Export PDF"]), IC("dismiss")]);
    const vSess = el("div", { class: "fview fsess", hidden: "" }, [
      el("div", { class: "fcrumb", translate: "no" }, ["Sessions", IC("chevron_right"), crumbT]),
      el("div", { class: "fsh" }, [sTitle, pill, last, el("span", { class: "fsh-a", "aria-hidden": "true", translate: "no" }, [IC("info"), "Session details"]), el("span", { class: "fsh-a stop", "aria-hidden": "true", translate: "no" }, [IC("dismiss_circle"), "Stop session"]), again]),
      el("div", { class: "fsplit" }, [
        el("section", { class: "fact", "aria-label": "Session activity" }, [actH, feed,
          el("div", { class: "fask", "aria-hidden": "true" }, [el("span", { translate: "no" }, "Ask about this session"), IC("send")]),
          el("p", { class: "fdisc", translate: "no" }, "AI-generated content may be incorrect. Check it for accuracy.")]),
        el("section", { class: "fsum", "aria-label": "Summary" }, [
          sumH,
          el("div", { class: "fsum-n", translate: "no" }, "AI-generated content may be incorrect. Check for accuracy."),
          el("div", { class: "fsum-b" }, [sumUp, sumSt, el("h5", { translate: "no" }, "Key findings"), keys, fin])])
      ])
    ]);

    app.append(
      el("div", { class: "ftop" }, [el("span", { "aria-hidden": "true" }, IC("grid_dots")), el("b", { translate: "no" }, "Microsoft Defender"), el("span", { class: "ftop-s", "aria-hidden": "true", translate: "no" }, [IC("search"), "Search"]),
        el("span", { class: "pa-ill" }, "Illustration, not a screenshot"),
        el("span", { class: "ftop-p", "aria-hidden": "true", translate: "no" }, [pAv(), "Perception"]), el("span", { class: "ftop-i", "aria-hidden": "true" }, [IC("alert"), IC("settings"), IC("question_circle")]), el("span", { class: "ftop-u", "aria-hidden": "true" }, IC("person"))]),
      el("div", { class: "fbody" }, [
        el("nav", { class: "frail", "aria-hidden": "true", translate: "no" }, [
          el("span", { translate: "no" }, [IC("home"), "Home"]), el("i", { class: "frail-d" }),
          el("span", { translate: "no" }, [IC("shield_error"), "Incidents"]), el("span", { translate: "no" }, [IC("document_search"), "Advanced hunting"]), el("i", { class: "frail-d" }),
          el("span", { translate: "no" }, [IC("panel_left_expand"), "Show navigation"])
        ]),
        el("nav", { class: "fside", "aria-hidden": "true", translate: "no" }, [el("div", { class: "fside-h" }, [el("b", { translate: "no" }, "Perception"), IC("panel_left")]), el("ul", null, navLi), el("div", { class: "fside-r", translate: "no" }, "Recents"), recents]),
        el("div", { class: "fmain" }, [vNew, vSess, sr])
      ]));
    app.appendChild(gcur);
    feed.addEventListener("scroll", () => { if (gTarget && feed.contains(gTarget)) place(); }, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(() => place()).observe(app);

    // Chat building blocks.
    const tools = () => el("div", { class: "fm-tools", "aria-hidden": "true" }, [IC("copy"), IC("thumb_like"), IC("thumb_dislike"), el("span", null, "Just now")]);
    const say = (body, extra) => el("div", { class: "fm" }, [el("div", { class: "fm-who" }, [pAv(), el("b", null, "Perception")]), el("div", { class: "fm-body" }, body), extra || null, tools()]);
    const you = text => el("div", { class: "fm user" }, [el("div", { class: "fm-who" }, [el("span", { class: "fm-av u", "aria-hidden": "true" }, IC("person")), el("b", null, "You")]), el("div", { class: "fm-bubble" }, text)]);
    const spinners = {};
    const started = id => { const a = AG(id), sp = el("span", { class: "spin", "aria-hidden": "true" }); spinners[id] = sp; return el("div", { class: "ft" }, [sp, el("span", { class: "ft-k" }, "Task started:"), el("span", { class: "ft-chip" }, [av(a), a.n]), el("span", { class: "ft-t" }, TASK[id][0]), el("span", { class: "fb sm", "aria-hidden": "true" }, "View details")]); };
    const done = s => { const a = AG(s.a); if (spinners[s.a]) spinners[s.a].replaceWith(el("span", { class: "ft-ok", "aria-hidden": "true" }, IC("checkmark_circle"))); return el("div", { class: "fc tm-" + a.team }, [
      el("div", { class: "fc-h" }, [av(a), el("b", null, a.n), el("span", { class: "ok" }, [IC("checkmark_circle"), "Task complete"]), el("span", { class: "fc-k" }, s.k)]),
      el("ul", null, s.f.map(x => el("li", null, x))),
      el("div", { class: "fart" }, [IC("document_text"), el("span", null, TASK[s.a][1]), el("span", { class: "fb sm", "aria-hidden": "true" }, "Open")])]); };
    const status = k => {
      pill.className = "fs " + k; pill.textContent = "";
      pill.append(IC(k === "run" ? "circle_half_fill" : k === "wait" ? "warning" : "checkmark_circle"), k === "run" ? "In progress" : k === "wait" ? "Waiting for input" : "Completed");
      last.textContent = ""; last.append(IC("history"), "Last activity: just now");
    };
    const post = (...nodes) => { nodes.forEach(n => feed.appendChild(n)); feed.scrollTo({ top: feed.scrollHeight, behavior: reduce ? "auto" : "smooth" }); };
    const note = (t, a11y) => { sumSt.textContent = t; sumUp.textContent = "Last updated: just now"; if (a11y) sr.textContent = a11y; };
    const key = s => { const a = AG(s.a); keys.appendChild(el("li", null, [el("b", null, short(a.n) + ": "), s.k.replace(/ · /g, ", ") + ".", el("small", null, s.f[0])])); };

    function show(view) { vNew.hidden = view !== "new"; vSess.hidden = view !== "sess"; setNav(view === "new" ? "Playbooks" : "Sessions"); }
    function reset(step) {
      clear(); running = false; show("new");
      if (step === "start" && runKey) { go.disabled = skip.disabled = false; guide(go, "Step 2: start the session"); return; }
      // A new session starts with no article chosen, so Start session waits for a pick.
      runKey = null; ibtn.forEach(x => x.setAttribute("aria-pressed", "false"));
      go.disabled = skip.disabled = true;
      choose();
    }
    function run(fast) {
      if (!runKey) return;
      clear(); running = true;
      const r = P.runs[runKey], st = id => r.steps.find(s => s.a === id);
      const T = (ms, f) => timers.push(setTimeout(f, fast || reduce ? 0 : ms));
      const name = pb.n + " - " + r.title;
      sTitle.textContent = name; sTitle.title = name; crumbT.textContent = name.length > 46 ? name.slice(0, 44) + "…" : name;
      recents.textContent = ""; recents.appendChild(el("li", null, name));
      feed.textContent = ""; keys.textContent = ""; fin.textContent = "";
      status("run"); note("The session has started.", "Session started.");
      show("sess");
      guide(actH, "Step 3: watch the agents work", false);
      T(0, () => post(you("Analyze the following article and produce a detailed report. Title: “" + r.title + "”")));
      T(700, () => post(say([el("p", null, "The Protect against a threat playbook is running. The Threat Intelligence Agent analyzes the article first; three more agents follow for reconnaissance, detection authoring and posture. I’ll post an update as each one finishes."),
        el("p", null, el("b", null, "Agent task plan:")), el("ol", null, pb.a.map(id => el("li", null, TASK[id][0] + " — " + AG(id).n)))])));
      T(1500, () => { post(started("ti")); note("The Threat Intelligence Agent is running."); });
      T(3400, () => { post(done(st("ti"))); key(st("ti")); guide(sumH, "Findings collect in the Summary", false); });
      T(3900, () => { post(say(el("p", null, "The Threat Intelligence Agent has finished, and the summary is updated. The Recon and Detection Authoring agents are now running.")), started("recon"), started("det")); note("Threat intelligence is done; the Recon and Detection Authoring agents are running.", "Threat Intelligence Agent finished."); });
      T(5800, () => { post(done(st("det"))); key(st("det")); });
      T(6600, () => { post(done(st("recon"))); key(st("recon")); });
      T(7100, () => { post(say(el("p", null, "The Recon and Detection Authoring agents have finished. The Posture Prioritization Agent is now running.")), started("posture")); note("Recon and detection authoring are done; posture prioritization is running.", "Recon and Detection Authoring agents finished."); });
      T(8900, () => { post(done(st("posture"))); key(st("posture")); });
      T(9400, () => ask(r));
    }
    function ask(r) {
      running = false;
      const yes = el("button", { type: "button", class: "fb pri sm" }, [IC("checkmark"), "Approve"]), no = el("button", { type: "button", class: "fb sm" }, "Reject");
      post(say(el("p", null, "All four agents have finished. Before anything changes in your tenant, I need your decision."),
        el("div", { class: "fgate" }, [el("div", { class: "fgate-h" }, [IC("warning"), "Waiting for your input"]), el("p", null, r.gate), el("div", { class: "fgb" }, [yes, no])])));
      status("wait"); note("All four agents finished. Waiting for your input.", "All agents finished. Waiting for your approval.");
      fin.append(el("div", { class: "fver " + r.vk }, [IC("warning"), el("span", null, ["Exposure verdict: ", el("b", null, r.verdict)])]),
        el("h5", null, "Fix first"), el("ol", { class: "ffix" }, r.fixes.map(x => el("li", null, x))),
        el("p", { class: "fcommon" }, [IC("lightbulb"), el("span", null, ["Both runs put internet-facing Function Apps without app authentication near the top of the fix list. ", cites(["ms1129"])])]));
      const decide = ok => {
        yes.disabled = no.disabled = true;
        post(you(ok ? "Approve." : "Reject."), say(el("p", null, ok ? "Approved. In Perception, people approve or reject agent actions, stop sessions or give the agents different guidance. This illustration stops here; nothing was deployed." : "Rejected. Nothing was deployed. You can give the agents different guidance, or stop the session.")));
        status("done"); note(ok ? "Session complete. Approved by you." : "Session complete. Nothing was deployed.", ok ? "Approved. Session complete." : "Rejected. Session complete.");
        endDemo();
      };
      yes.addEventListener("click", () => decide(true)); no.addEventListener("click", () => decide(false));
      guide(yes, "Step 4: approve or reject");
    }
    // The demo has a clear end: say so in the session, and point at the ways to go again.
    function endDemo() {
      const keysOf = Object.keys(P.runs), other = keysOf.find(k => k !== runKey);
      const againB = el("button", { type: "button", class: "fb pri sm" }, [IC("arrow_clockwise"), "Run it again"]);
      const otherB = el("button", { type: "button", class: "fb sm" }, "Try the other article");
      againB.addEventListener("click", () => reset("start"));
      otherB.addEventListener("click", () => { runKey = other; ibtn.forEach((x, i) => x.setAttribute("aria-pressed", String(keysOf[i] === other))); reset("start"); });
      post(el("div", { class: "fend", role: "status" }, [el("div", { class: "fend-h" }, [IC("checkmark_circle"), "End of demo"]),
        el("p", null, "That’s the whole Protect against a threat flow, replayed from the findings Microsoft published. Nothing was deployed."),
        el("div", { class: "fgb" }, [againB, otherB])]));
      guide(againB, "Demo complete. Run it again, or try the other article");
    }
    go.addEventListener("click", () => run(false));
    skip.addEventListener("click", () => run(true));
    again.addEventListener("click", () => reset());
    reset();
    hooks.leave["agentic-soc"] = () => { if (running) reset(); closePane(); };
    hooks.enter["agentic-soc"] = () => setTimeout(place, 80);

    /* The agent team, laid out like Perception's Agents page: a toolbar, agent cards grouped by team, and a details pane. */
    const team = $("[data-r=pc-team]");
    const TEAMS = Object.keys(P.teams);
    const q = el("input", { type: "search", placeholder: "Search agents", "aria-label": "Search agents", autocomplete: "off" });
    const pills = TEAMS.map(t => el("button", { type: "button", class: "ag-pill tm-" + t, "aria-pressed": "false" }, [el("i", { "aria-hidden": "true" }), P.teams[t].n]));
    const clearAll = el("button", { type: "button", class: "ag-clear", disabled: "" }, [IC("filter_dismiss"), "Clear all filters"]);
    const vCards = el("button", { type: "button", class: "ag-vb", "aria-pressed": "true", "aria-label": "View as cards", title: "View as cards" }, IC("grid"));
    const vList = el("button", { type: "button", class: "ag-vb", "aria-pressed": "false", "aria-label": "View as list", title: "View as list" }, IC("list"));
    const agCount = el("span", { class: "ag-count", role: "status" });
    const cardsById = new Map();
    const groups = TEAMS.map(t => {
      const grid = el("div", { class: "ag-grid" }, P.agents.filter(a => a.team === t).map(a => {
        const pbs = P.playbooks.filter(p => p.a.indexOf(a.id) >= 0);
        const btn = el("button", { type: "button", class: "ag-btn" }, "View details");
        const card = el("article", { class: "ag-card tm-" + a.team, "aria-label": a.n }, [
          el("span", { class: "ag-ic", "aria-hidden": "true" }, IC(a.ic)),
          el("div", { class: "ag-id" }, [el("h4", null, a.pv ? [a.n, PV()] : a.n), el("span", { class: "ag-pub" }, "Microsoft")]),
          el("span", { class: "ag-st" }, [el("i", { "aria-hidden": "true" }), P.teams[a.team].n]),
          el("p", { class: "ag-desc" }, a.d),
          el("div", { class: "ag-foot" }, [btn, el("span", { class: "ag-meta" }, [IC("play_circle"), N("{0} playbook", "{0} playbooks", pbs.length)])])
        ]);
        btn.addEventListener("click", () => openPane(a, btn));
        cardsById.set(a.id, { card, a, text: [a.n, a.d, a.vs, P.teams[a.team].n].concat(pbs.map(p => p.n)).map(s => s + " " + T(s)).join(" ").toLowerCase() });
        return card;
      }));
      return el("section", { class: "ag-g tm-" + t, "aria-label": P.teams[t].n }, [el("div", { class: "ag-gh" }, [el("h3", null, P.teams[t].n), el("span", null, P.teams[t].d)]), grid]);
    });
    const empty = el("p", { class: "ag-empty", hidden: "" }, ["No agents match. ", el("button", { type: "button", class: "linkish" }, "Clear all filters")]);
    const agWrap = el("div", { class: "ag-wrap", "data-view": "cards" }, groups.concat(empty));
    team.append(el("div", { class: "ag-bar" }, [
      el("label", { class: "ag-search" }, [IC("search"), q]),
      el("div", { class: "ag-pills", role: "group", "aria-label": "Filter by team" }, pills),
      clearAll,
      el("div", { class: "ag-right" }, [agCount, el("div", { class: "ag-view", role: "group", "aria-label": "Layout" }, [vCards, vList])])
    ]), agWrap);
    const picked = new Set();
    function applyAg() {
      const s = q.value.trim().toLowerCase();
      let n = 0;
      cardsById.forEach(({ card, a, text }) => { const ok = (!picked.size || picked.has(a.team)) && (!s || text.indexOf(s) >= 0); card.hidden = !ok; if (ok) n++; });
      groups.forEach(g => { g.hidden = !g.querySelector(".ag-card:not([hidden])"); });
      empty.hidden = n > 0;
      agCount.textContent = N("{0} agent", "{0} agents", n);
      clearAll.disabled = !picked.size && !s;
    }
    pills.forEach((b, i) => b.addEventListener("click", () => { const t = TEAMS[i]; if (picked.has(t)) picked.delete(t); else picked.add(t); b.setAttribute("aria-pressed", String(picked.has(t))); applyAg(); }));
    q.addEventListener("input", applyAg);
    const resetAg = () => { picked.clear(); pills.forEach(b => b.setAttribute("aria-pressed", "false")); q.value = ""; applyAg(); };
    clearAll.addEventListener("click", resetAg);
    empty.querySelector("button").addEventListener("click", resetAg);
    [vCards, vList].forEach(b => b.addEventListener("click", () => { const list = b === vList; vCards.setAttribute("aria-pressed", String(!list)); vList.setAttribute("aria-pressed", String(list)); agWrap.dataset.view = list ? "list" : "cards"; }));
    applyAg();

    // The details pane slides in from the right, like the portal's side panes.
    const pane = el("aside", { class: "ag-pane", role: "dialog", "aria-modal": "true", "aria-labelledby": "ag-pane-h", hidden: "" });
    const scrim = el("div", { class: "ag-scrim", hidden: "" });
    document.body.append(scrim, pane);
    let opener = null;
    // One side pane serves both the agents and the playbooks.
    function openSide(cls, head, body, from) {
      opener = from;
      const x = el("button", { type: "button", class: "ag-x", "aria-label": "Close details" }, IC("dismiss"));
      x.addEventListener("click", closePane);
      pane.className = cls;
      pane.textContent = "";
      pane.append(el("div", { class: "ag-ph" }, head.concat(x)), el("div", { class: "ag-pb" }, body));
      pane.hidden = false; scrim.hidden = false;
      void pane.offsetWidth;
      pane.classList.add("open"); scrim.classList.add("open");
      document.documentElement.classList.add("ag-lock");
      x.focus();
    }
    function openPane(a, from) {
      const pbs = P.playbooks.filter(p => p.a.indexOf(a.id) >= 0);
      openSide("ag-pane tm-" + a.team,
        [el("span", { class: "ag-ic", "aria-hidden": "true" }, IC(a.ic)),
          el("div", null, [el("h3", { id: "ag-pane-h" }, a.pv ? [a.n, PV()] : a.n), el("span", { class: "ag-pub" }, "Microsoft"), el("span", { class: "ag-st" }, [el("i", { "aria-hidden": "true" }), P.teams[a.team].n + ". " + P.teams[a.team].d + "."])])],
        [
          el("section", null, [el("h4", null, "Description"), el("p", null, a.d)]),
          el("div", { class: "pt-vs" }, [el("b", null, [IC("bot"), "Against ARTEX"]), el("p", null, a.vs)]),
          el("section", null, [el("h4", null, "MITRE ATT&CK tactics it helps with"), el("div", { class: "pt-pills" }, A.CHAIN.map((c, i) => {
            const on = a.st.indexOf(c.id) >= 0, s = el("span", { class: "pt-pill" + (on ? " on" : "") }, c.tac);
            if (on) s.style.setProperty("--c", tacColor(i));
            return s;
          })), el("small", { class: "muted" }, "This site’s mapping, for orientation.")]),
          el("section", { class: "pt-pb" }, [el("h4", null, pbs.length === 1 ? "Playbook it runs in" : "Playbooks it runs in"), el("ul", null, pbs.map(p => el("li", null, [IC("play_circle"), el("span", null, [el("b", null, pbPv(p) ? [p.n, PV()] : p.n), el("small", null, p.d)])])))]),
          el("div", { class: "pt-src" }, cites(a.s))
        ], from);
    }
    function closePane() {
      if (pane.hidden) return;
      pane.classList.remove("open"); scrim.classList.remove("open");
      document.documentElement.classList.remove("ag-lock");
      const done = () => { if (!pane.classList.contains("open")) { pane.hidden = true; scrim.hidden = true; } };
      if (reduce) done(); else setTimeout(done, 320);
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    }
    scrim.addEventListener("click", closePane);
    document.addEventListener("keydown", e => {
      if (pane.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closePane(); return; }
      if (e.key !== "Tab") return;
      const f = [...pane.querySelectorAll("button, a[href]")];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });

    /* Which playbook, when: laid out like Perception's Playbooks page. What ARTEX is doing filters the table; a row opens the side pane. */
    const when = $("[data-r=pc-when]");
    const pwAv = id => { const a = AG(id); return el("span", { class: "pw-av tm-" + a.team, title: a.n }, IC(a.ic)); };
    let scen = -1;
    const scenBtns = P.when.map((w, i) => {
      const b = el("button", { type: "button", class: "pw-sc", "aria-pressed": "false" }, [
        el("span", { class: "pw-sc-ic", "aria-hidden": "true" }, IC(w.ic)), el("b", null, w.h), el("span", { class: "pw-sc-p" }, w.p),
        el("span", { class: "pw-sc-n" }, N("{0} playbook", "{0} playbooks", w.pb.length))]);
      b.addEventListener("click", () => { scen = scen === i ? -1 : i; scenBtns.forEach((x, j) => x.setAttribute("aria-pressed", String(j === scen))); applyPw(); });
      return b;
    });
    const pq = el("input", { type: "search", placeholder: "Search playbooks", "aria-label": "Search playbooks", autocomplete: "off" });
    const agSel = el("select", { class: "pw-sel", "aria-label": "Filter by agent" }, [el("option", { value: "" }, "All agents")].concat(P.agents.map(a => el("option", { value: a.id }, a.n))));
    const pwClear = el("button", { type: "button", class: "ag-clear", disabled: "" }, [IC("filter_dismiss"), "Clear all filters"]);
    const pwCount = el("span", { class: "ag-count", role: "status" });
    const rowsPw = P.playbooks.map(p => {
      const more = Math.max(0, p.a.length - 3);
      const tr = el("tr", { class: "pw-r", tabindex: "0" }, [
        el("td", { class: "pw-n" }, el("b", null, pbPv(p) ? [p.n, PV()] : p.n)),
        el("td", { class: "pw-d" }, el("span", null, p.d)),
        el("td", null, el("span", { class: "pw-avs", "aria-label": p.a.map(id => AG(id).n).join(", ") }, p.a.slice(0, 3).map(pwAv).concat(more ? [el("span", { class: "pw-more" }, "+" + more)] : []))),
        el("td", { class: "pw-i" }, p.in || "—"),
        el("td", { class: "pw-tg" }, p.tr)
      ]);
      const open = () => openPlaybook(p, tr);
      tr.addEventListener("click", open);
      tr.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      return { tr, p, text: [p.n, p.d, p.in || ""].concat(p.a.map(id => AG(id).n)).map(s => s + " " + T(s)).join(" ").toLowerCase() };
    });
    const pwEmpty = el("p", { class: "ag-empty", hidden: "" }, ["No playbooks match. ", el("button", { type: "button", class: "linkish" }, "Clear all filters")]);
    when.append(
      el("h3", { class: "pw-h" }, "Start from what ARTEX is doing"),
      el("div", { class: "pw-scs" }, scenBtns),
      el("div", { class: "pw-h2" }, [el("h3", null, "Ready to run"), el("span", null, "Select a playbook to see its inputs and agents.")]),
      el("div", { class: "ag-bar" }, [el("label", { class: "ag-search" }, [IC("search"), pq]), agSel, pwClear, el("div", { class: "ag-right" }, pwCount)]),
      el("div", { class: "card pw-tw" }, el("table", { class: "pw-tb" }, [
        el("thead", null, el("tr", null, [el("th", null, "Playbook name"), el("th", { class: "pw-d" }, "Description"), el("th", null, "Agents"), el("th", { class: "pw-i" }, "Required inputs"),
          el("th", null, ["Trigger ", el("span", { class: "pw-info", title: "All playbooks can be run manually; some can also be triggered by automation rules." }, IC("info"))])])),
        el("tbody", null, rowsPw.map(r => r.tr))])),
      pwEmpty);
    function applyPw() {
      const s = pq.value.trim().toLowerCase(), ag = agSel.value, sc = scen >= 0 ? P.when[scen].pb : null;
      let n = 0;
      rowsPw.forEach(r => { const ok = (!s || r.text.indexOf(s) >= 0) && (!ag || r.p.a.indexOf(ag) >= 0) && (!sc || sc.indexOf(r.p.n) >= 0); r.tr.hidden = !ok; if (ok) n++; });
      pwEmpty.hidden = n > 0;
      pwCount.textContent = N("{0} item", "{0} items", n);
      pwClear.disabled = !s && !ag && scen < 0;
    }
    pq.addEventListener("input", applyPw);
    agSel.addEventListener("change", applyPw);
    const resetPw = () => { pq.value = ""; agSel.value = ""; scen = -1; scenBtns.forEach(x => x.setAttribute("aria-pressed", "false")); applyPw(); };
    pwClear.addEventListener("click", resetPw);
    pwEmpty.querySelector("button").addEventListener("click", resetPw);
    applyPw();
    function openPlaybook(p, from) {
      const scs = P.when.filter(w => w.pb.indexOf(p.n) >= 0);
      const go = p.n === pb.n ? el("a", { class: "btn primary sm pw-go", href: "#agentic-soc", "data-jump": "agentic-soc-run" }, [IC("play"), "Replay it against ARTEX"]) : null;
      if (go) go.addEventListener("click", closePane);
      openSide("ag-pane pw-pane",
        [el("span", { class: "pw-ph-ic", "aria-hidden": "true" }, IC("play_circle")), el("div", null, [el("h3", { id: "ag-pane-h" }, pbPv(p) ? [p.n, PV()] : p.n), el("span", { class: "ag-pub" }, "Playbook · Microsoft")])],
        [
          go,
          el("section", null, [el("h4", null, "Description"), el("p", null, p.d)]),
          el("section", null, [el("h4", null, "Required inputs"), el("p", null, p.in || "None")]),
          el("section", null, [el("h4", null, "Trigger"), el("p", null, p.tr === "Manual" ? "Manual" : "Manual, or an automation rule when a new alert arrives")]),
          el("section", { class: "pw-agents" }, [el("h4", null, p.a.length === 1 ? "Agent" : "Agents"), el("ul", null, p.a.map(id => { const a = AG(id); return el("li", null, [el("span", { class: "ag-ic sm tm-" + a.team, "aria-hidden": "true" }, IC(a.ic)), el("span", null, [el("b", null, a.pv ? [a.n, PV()] : a.n), el("small", null, a.d)])]); }))]),
          scs.length ? el("section", null, [el("h4", null, "When to run it against ARTEX"), el("ul", { class: "pw-when" }, scs.map(w => el("li", null, [IC(w.ic), el("span", null, [el("b", null, w.h), w.p])])))]) : null,
          el("div", { class: "pt-src" }, cites(["percPlay"]))
        ], from);
    }

    /* Two prompts Microsoft published, ready to copy. */
    const pr = $("[data-r=pc-prompts]");
    P.prompts.forEach(p => {
      const copy = el("button", { type: "button", class: "btn sm" });
      label(copy, "copy", "Copy prompt");
      copy.addEventListener("click", () => {
        const done = ok => { label(copy, ok ? "checkmark" : "copy", ok ? "Copied" : "Select the text to copy"); setTimeout(() => label(copy, "copy", "Copy prompt"), 2200); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(p.t).then(() => done(true), () => done(false)); else done(false);
      });
      pr.appendChild(el("div", { class: "card pq" }, [el("div", { class: "card-head" }, [tile("chat_sparkle", "sm def"), el("h3", null, p.h)]), el("blockquote", { class: "pq-b" }, p.t), el("div", { class: "pq-f" }, [copy, el("span", { class: "small muted" }, ["Published by Microsoft, 25 Nov 2026 ", cites(["ms1125"])])])]));
    });

    /* Keep it current, what it works with, and where to start. */
    $("[data-r=pc-end]").append(
      el("div", { class: "g3 pc-more" }, [
        el("div", { class: "card pc-keep" }, [el("div", { class: "card-head" }, [tile("arrow_sync", "sm def"), el("h3", null, "Keep it current")]),
          el("p", null, ["Rerun Protect against a threat on every new ARTEX report you trust: Microsoft’s, Wiz’s or your own team’s. ", cites(["ms1129"])]),
          el("ol", { class: "pk-loop" }, [["document_text", "New report"], ["play", "Run the playbook"], ["person_available", "You approve"], ["shield_checkmark", "Detections and fixes"]].map(([ic, l]) => el("li", null, [IC(ic), el("span", null, l)])))]),
        el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile("globe_shield", "sm vio"), el("h3", null, "ISOC in Microsoft Defender")]),
          el("p", null, ["Brings XDR and SIEM capabilities together in the Defender portal, so your team and Perception agents work from the same signals, context and workflows. Its core capabilities are generally available. ", cites(["ms1117", "isoc"])])]),
        el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile("code", "sm vio"), el("h3", null, ["Codename MDASH ", el("span", { class: "pv" }, "Preview")])]),
          el("p", null, ["Agentic code scanning in Defender. Its findings can feed Perception’s Run web pen test playbook to check whether a suspected weakness is exploitable in the deployed app; that capability is in Perception’s limited public preview. ", cites(["msemNew"])])])
      ]),
      el("div", { class: "pc-cta" }, [
        el("div", null, [el("p", { class: "eyebrow" }, "Available now"), el("h3", null, "Microsoft Perception is generally available to Microsoft Defender customers"),
          el("p", null, ["Open Perception in the Defender portal, start Protect against a threat and paste in the article you care about. ", cites(["ms1129", "percGet"])])]),
        el("div", { class: "pc-cta-b" }, [
          el("a", { class: "btn primary", href: A.SOURCES.percGet.u, target: "_blank", rel: "noopener" }, "Get started ↗"),
          el("a", { class: "btn", href: A.SOURCES.ms1129.u, target: "_blank", rel: "noopener" }, "Read Microsoft’s walkthrough ↗"),
          el("a", { class: "btn", href: A.SOURCES.percLearn.u, target: "_blank", rel: "noopener" }, "What is Perception? ↗")
        ])
      ])
    );
  }

  /* ---------- your action ---------- */
  function renderWeek() {
    const box = $("[data-r=week]");
    A.THIS_WEEK.forEach((w, i) => box.appendChild(el("div", { class: "card week" }, [el("div", { class: "card-head" }, [tile(w.ic, ["atk", "vio", "def"][i % 3]), el("div", { class: "n" }, String(i + 1))]), el("h3", null, w.h), el("p", null, w.p), w.go ? el("a", { class: "pc-link", href: w.go[0] }, w.go[1]) : null])));
  }

  /* The readiness check builds the 30/60/90-day plan: each plan action carries the number of the question it closes (0 = everyone). */
  const STATE = ["no", "part", "yes"];
  const TAGTXT = { no: "Not yet", part: "Partly", unk: "Unanswered" };
  const ARIA = { no: "~From question {0}, answered Not yet. Go to the question.", part: "~From question {0}, answered Partly. Go to the question.", unk: "~From question {0}, not answered yet. Go to the question.", full: "~From question {0}. Go to the question." };
  const stOf = v => (v == null ? "unk" : STATE[v]);
  const phasesFor = q => A.PLAN.map((p, pi) => (p.i.some(it => it[2] === q) ? pi : -1)).filter(pi => pi >= 0);
  let planUpdate = null;
  function goQ(n) {
    const li = document.getElementById("rq-" + n); if (!li) return;
    li.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    li.classList.remove("flash"); void li.offsetWidth; li.classList.add("flash");
    setTimeout(() => li.classList.remove("flash"), 1700);
    const b = $(".seg button", li); if (b) b.focus({ preventScroll: true });
  }
  function goPlan() { const h = $("#your-plan"); if (h) h.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }

  function renderReady() {
    const list = $("[data-r=ready]"), score = $("[data-r=score]");
    let ans = store.get("artex-ready", []);
    if (!Array.isArray(ans) || ans.length !== A.READINESS.length) ans = A.READINESS.map(() => null);
    const rows = A.READINESS.map((r, i) => {
      const seg = el("div", { class: "seg", role: "group", "aria-label": "Answer for question " + (i + 1) });
      [[2, "Yes"], [1, "Partly"], [0, "Not yet"]].forEach(([v, l]) => {
        const b = el("button", { type: "button", "data-v": String(v), "aria-pressed": ans[i] === v ? "true" : "false" }, l);
        b.addEventListener("click", () => { ans[i] = ans[i] === v ? null : v; store.set("artex-ready", ans); sync(); });
        seg.appendChild(b);
      });
      const qp = el("div", { class: "qp" }), li = el("li", { id: "rq-" + (i + 1) }, [el("div", { class: "q" }, [el("span", null, r.q), " ", el("a", { href: "#defend-" + r.l }, "How →"), qp]), seg]);
      list.appendChild(li);
      return { li, seg, qp, ph: phasesFor(i + 1) };
    });
    score.innerHTML = '<svg viewBox="0 0 170 170" role="img" aria-labelledby="sct"><title id="sct">Readiness score</title><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f6cbd"/><stop offset="1" stop-color="#0b7f6b"/></linearGradient></defs><circle class="bgc" cx="85" cy="85" r="70"/><circle class="fgc" cx="85" cy="85" r="70"/><text class="pct" x="85" y="92">0%</text><text class="lbl" x="85" y="114">ready</text></svg>';
    const msg = el("p", { class: "msg" }), tally = el("div", { class: "tally" }), cnt = el("p", { class: "small muted" });
    const toPlan = el("button", { type: "button", class: "btn primary sm toplan" });
    toPlan.addEventListener("click", goPlan);
    const reset = el("button", { type: "button", class: "btn sm" }, "Clear answers");
    reset.addEventListener("click", () => { ans = A.READINESS.map(() => null); store.set("artex-ready", ans); sync(); });
    [msg, tally, cnt, toPlan, reset].forEach(x => score.appendChild(x));
    const fg = $(".fgc", score), pctT = $(".pct", score), C = 2 * Math.PI * 70;
    fg.setAttribute("stroke-dasharray", C.toFixed(1));
    function sync() {
      rows.forEach(({ li, seg, qp, ph }, i) => {
        $$("button", seg).forEach(b => b.setAttribute("aria-pressed", ans[i] === Number(b.dataset.v) ? "true" : "false"));
        const st = stOf(ans[i]);
        li.className = "s-" + st;
        qp.textContent = "";
        if (st === "yes") { qp.appendChild(IC("shield_checkmark")); qp.appendChild(el("span", null, "In place, so nothing is added to your plan")); return; }
        qp.appendChild(IC("calendar"));
        qp.appendChild(el("span", null, st === "no" ? "Adds to your plan:" : st === "part" ? "Adds to your plan, to finish:" : "Feeds your plan:"));
        ph.forEach(pi => qp.appendChild(el("span", { class: "pp p" + pi }, A.PLAN[pi].h)));
      });
      const n = ans.filter(v => v != null).length, sum = ans.reduce((a, v) => a + (v || 0), 0);
      const p = Math.round(sum / (A.READINESS.length * 2) * 100);
      fg.setAttribute("stroke-dashoffset", (C * (1 - p / 100)).toFixed(1));
      pctT.textContent = p + "%";
      cnt.textContent = TF("~{0} of {1} answered", n, A.READINESS.length);
      msg.textContent = n === 0 ? "Answer the questions to see where you stand. Each answer shapes your plan below."
        : n < A.READINESS.length ? "Keep going. Unanswered questions still show in your plan, marked “to confirm”."
        : p < 40 ? "Your plan below starts with the biggest gaps in the first 30 days."
        : p < 75 ? "A solid base. Your plan below closes the “Not yet” gaps first."
        : "Strong. Your plan below is mostly about testing and rehearsing what you have.";
      tally.textContent = "";
      [[0, "no", "Not yet"], [1, "part", "Partly"], [2, "yes", "Yes"]].forEach(([v, k, l]) => { const c = ans.filter(a => a === v).length; if (c) tally.appendChild(el("span", { class: "s-" + k }, TF("~{0} " + l, c))); });
      const acts = planUpdate ? planUpdate(ans) : 0;
      toPlan.textContent = n ? N("See your plan: {0} action ↓", "See your plan: {0} actions ↓", acts) : N("See the full plan: {0} action ↓", "See the full plan: {0} actions ↓", acts);
    }
    sync();
  }

  function renderPlan() {
    const box = $("[data-r=plan]"), status = $("[data-r=plan-status]"), keep = $("[data-r=inplace]");
    A.PLAN.forEach(p => p.i.forEach(it => it[1].forEach(k => { if (A.SOURCES[k]) USED.add(k); })));
    const order = { no: 0, part: 1, full: 1, all: 2, unk: 3 };
    let seen = null;
    const cards = A.PLAN.map(p => {
      const count = el("span", { class: "pcount" }), list = el("ul", { class: "acts" });
      box.appendChild(el("div", { class: "card phase " + p.c }, [el("div", { class: "ph-top" }, [tile(p.ic, p.c), count]), el("div", { class: "h" }, p.h), el("h3", null, p.t), list]));
      return { count, list };
    });
    planUpdate = ans => {
      const answered = ans.filter(v => v != null).length, full = answered === 0, now = new Set();
      let total = 0;
      A.PLAN.forEach((p, pi) => {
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
            tag = el("button", { type: "button", class: "qtag s-" + x.st, title: TF("~Question {0}: {1}", x.q, T(A.READINESS[x.q - 1].q)), "aria-label": TF(ARIA[x.st], x.q) }, TAGTXT[x.st] ? TF("~Q{0} · {1}", x.q, T(TAGTXT[x.st])) : TF("~Q{0}", x.q));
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
        el("div", { class: "chips" }, yes.map(i => { const b = el("button", { type: "button", class: "chip yes", title: A.READINESS[i].q }, [IC("shield_checkmark"), TF("~Q{0} · {1}", i + 1, T(A.READINESS[i].k))]); b.addEventListener("click", () => goQ(i + 1)); return b; })),
        el("p", { class: "small muted" }, "Keep them working: test them with the tools attackers use, in an authorised scope, and rehearse your runbooks.")
      ])]));
      return total;
    };
  }

  function renderLeaders() {
    const box = $("[data-r=leaders]");
    A.LEADERSHIP.forEach(l => box.appendChild(el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile(l.ic, "sm vio"), el("h3", null, l.h)]), el("p", null, l.p), cites(l.s)])));
  }

  /* ---------- sources ---------- */
  const isLearn = u => /^https:\/\/learn\.microsoft\.com\//.test(u);
  /* Microsoft Learn pages, grouped by solution. Display order follows LEARN_CATS; LEARN_RULES are checked in order and the first match wins. */
  const LEARN_CATS = [
    { k: "entra", n: "Microsoft Entra", d: "Identity, access and app governance", ic: "p:entra-id" },
    { k: "intune", n: "Microsoft Intune", d: "Endpoint management, including Defender settings on servers", ic: "p:intune" },
    { k: "defender", n: "Microsoft Defender", d: "XDR, endpoints, identities, cloud apps, cloud and exposure management", ic: "shield_checkmark" },
    { k: "purview", n: "Microsoft Purview", d: "Audit and data security", ic: "document_search" },
    { k: "sentinel", n: "Microsoft Sentinel", d: "SIEM, hunting and honeytokens", ic: "p:sentinel" },
    { k: "isoc", n: "ISOC in Microsoft Defender", d: "Integrated Security Operations Center: XDR and SIEM in one place", ic: "globe_shield" },
    { k: "copilot", n: "Microsoft Security Copilot", d: "AI agents for everyday security work", ic: "bot_sparkle" },
    { k: "mdash", n: "Codename MDASH", d: "Agentic scanning of your own code", ic: "code", pv: true },
    { k: "perception", n: "Microsoft Perception", d: "Red, blue and green team agents working as one system", ic: "sparkle" },
    { k: "azure", n: "Azure", d: "Network, platform and AI service controls", ic: "cloud" },
    { k: "zt", n: "Zero Trust guidance", d: "Microsoft’s deployment guidance", ic: "shield_lock" },
    { k: "other", n: "Other Microsoft Learn pages", d: "", ic: "document_text" }
  ];
  const LEARN_RULES = [
    ["isoc", /\/isoc|transition-existing-sentinel/],
    ["copilot", /security-copilot|\/copilot\/security\//],
    ["mdash", /mdash|ai-code-security/],
    ["perception", /\/agentic-security\//],
    ["sentinel", /\/sentinel\//],
    ["intune", /\/intune\//],
    ["purview", /\/purview\//],
    ["entra", /\/entra\/|\/graph\//],
    ["defender", /\/defender-|\/security-exposure-management\/|\/external-attack-surface-management\//],
    ["zt", /\/zero-trust\//],
    ["azure", /\/azure\//]
  ];
  function renderLearn(box) {
    const key = u => u.replace(/^https:\/\/learn\.microsoft\.com\/(en-us\/)?/, "/").replace(/[#?].*$/, "").replace(/\/$/, "");
    const items = [], seen = {};
    const add = (n, t, u, ic) => {
      const k = key(u);
      if (seen[k]) return;
      const r = LEARN_RULES.find(([, re]) => re.test(k));
      seen[k] = { n, t, u, ic, c: r ? r[0] : "other" };
      items.push(seen[k]);
    };
    A.LAYERS.forEach(l => l.p.forEach(([n, t, u, ic]) => { if (isLearn(u)) add(n, t, u, ic); }));
    (A.SECURE_NOW || []).forEach(s => s.l.forEach(([n, u]) => add(n, TF("~Secure Now: {0}", s.n), u, null)));
    (A.LEARN_MORE || []).forEach(([n, t, u, ic]) => add(n, t, u, ic));
    Object.keys(A.SOURCES).forEach(k => { const s = A.SOURCES[k]; if (USED.has(k) && isLearn(s.u)) add(s.t, TF("~Cited as a source · {0}", s.d.replace(/^Updated/, "updated")), s.u, null); });
    const groups = LEARN_CATS.map(c => ({ c, list: items.filter(it => it.c === c.k) })).filter(g => g.list.length);

    box.appendChild(el("h3", null, "Microsoft Learn pages referenced"));
    box.appendChild(el("p", { class: "sub" }, TF("~All {0} Microsoft Learn pages this site links to, grouped by solution. Features marked Preview can change; check licensing and availability for your own tenant.", items.length)));
    box.appendChild(el("nav", { class: "lx-nav", "aria-label": "Jump to a solution" }, groups.map(({ c, list }) =>
      el("a", { class: "chip", href: "#sources-learn-" + c.k }, [IC(c.ic), c.n, el("span", { class: "lx-n", "aria-label": N("{0} page", "{0} pages", list.length) }, String(list.length))]))));

    // Two balanced columns that keep reading order: fill the left column until it holds about half the rows.
    const w = g => g.list.length + 2, total = groups.reduce((s, g) => s + w(g), 0);
    let acc = 0, split = groups.length;
    for (let i = 0; i < groups.length; i++) { if (acc + w(groups[i]) / 2 > total / 2) { split = i; break; } acc += w(groups[i]); }
    const cols = [el("div", { class: "lx-col" }), el("div", { class: "lx-col" })];
    groups.forEach(({ c, list }, i) => {
      cols[i < split ? 0 : 1].appendChild(el("section", { class: "card lx-cat", id: "learn-" + c.k, "aria-labelledby": "lxh-" + c.k }, [
        el("div", { class: "lx-h" }, [
          tile(c.ic, isProd(c.ic) ? "sm" : "sm def"),
          el("div", null, [el("h4", { id: "lxh-" + c.k }, [c.n, c.pv ? el("span", { class: "pv" }, "Preview") : null]), c.d ? el("p", null, c.d) : null]),
          el("span", { class: "lx-c" }, list.length + (list.length === 1 ? " page" : " pages"))
        ]),
        el("ul", null, list.map(it => el("li", null, [badge(it.ic || c.ic), el("div", null, [el("a", { href: it.u, target: "_blank", rel: "noopener" }, it.n), it.t ? el("small", null, it.t) : null])])))
      ]));
    });
    box.appendChild(el("div", { class: "lx" }, cols));
  }

  function renderSources() {
    const box = $("[data-r=sources]");
    $$("[data-cite]").forEach(s => s.replaceWith(cites(s.getAttribute("data-cite").split(","))));
    const groups = [
      ["Government advisories", ["fbiPsa", "fbi", "cisa", "ncsc"]],
      ["Microsoft (public)", ["mddr", "ms1211", "mti1211", "msrcOob", "waf105519", "cve105519", "wafNemes", "cve142748", "ms1129", "ms1125", "ms1117", "ms1106", "ms1105", "ms1029", "ms1021", "isocBlog", "mkeys", "percGet"]],
      ["Independent research", ["csa", "csapr", "infrawatch", "rl", "spectrum", "gitguardian", "starlog", "artexsh", "divd", "u42", "appel", "csaWorkos"]],
      ["Format inspiration", ["ref"]]
    ];
    USED.add("ref");
    groups.forEach(([h, keys]) => {
      const ks = keys.filter(k => USED.has(k) && !isLearn(A.SOURCES[k].u)); if (!ks.length) return;
      box.appendChild(el("h3", null, h));
      box.appendChild(el("ol", null, ks.map(k => { const s = A.SOURCES[k]; return el("li", null, [el("span", { class: "pub" }, s.pub + ". "), el("a", { href: s.u, target: "_blank", rel: "noopener" }, s.t), (/[.!?…]$/.test(s.t) ? " " : ". ") + s.d + "."]); })));
    });
    renderLearn(box);
  }

  /* ---------- page guide: the end of every tab says where the story goes next (and back), so the tabs read as one journey ---------- */
  function renderPager() {
    const P = A.PAGER || {};
    const tabs = $$(".tabs [role=tab]").map(b => [b.dataset.tab, b.textContent.trim()]);
    const card = (t, dir, k) => el("a", { class: "pg " + dir, href: "#" + t[0] }, [
      el("span", { class: "pg-k" }, dir === "prev" ? [IC("arrow_right"), el("span", null, k)] : [el("span", null, k), IC("arrow_right")]),
      el("b", null, t[1]), P[t[0]] ? el("small", null, P[t[0]]) : null]);
    tabs.forEach(([k], i) => {
      const panel = $("#p-" + k); if (!panel) return;
      panel.appendChild(el("nav", { class: "pager", "aria-label": "Pages" }, [
        i > 0 ? card(tabs[i - 1], "prev", "Previous") : el("span"),
        i < tabs.length - 1 ? card(tabs[i + 1], "next", "Next") : card(tabs[0], "next", "Back to the start")
      ]));
    });
  }

  /* ---------- automatic attack disruption (Simulation tab) ---------- */
  /* Simulation tab: automatic attack disruption against human-operated ransomware.
     Correlate the signals into one incident, identify and predict, contain every compromised asset, then hand back to people. */
  function renderDisruption() {
    const box = $("[data-r=disruption]"), D = A.DISRUPT; if (!box || !D) return;
    const SVGNS = "http://www.w3.org/2000/svg";
    const sv = (tag, at) => { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
    const PH = [["Correlate", "One high-confidence incident from many signals"], ["Identify and predict", "The attacker’s assets and the likely next targets"], ["Contain", "Every compromised asset, at once"], ["Hand back", "People investigate, remediate and restore"]];
    const BADGE = { hit: "alert", imp: "warning", cont: "shield_checkmark", blk: "prohibited" };
    const laneOf = c => { const k = parseInt(c, 10); return D.lanes.find(l => k >= l.c[0] && k <= l.c[1]).id; };
    let mode = "on", evs = [], at = 0, timer = null, nSig = 0, doms = new Set(), nCon = 0;

    // Controls
    const modeSeg = el("div", { class: "seg", role: "group", "aria-label": "Response" });
    const mBtns = [["off", "Without disruption"], ["on", "With automatic attack disruption"]].map(([k, l]) => {
      const b = el("button", { type: "button", "aria-pressed": String(k === mode), "data-k": k }, l);
      b.addEventListener("click", () => { if (mode === k) return; mode = k; mBtns.forEach(x => x.setAttribute("aria-pressed", String(x === b))); reset(); });
      modeSeg.appendChild(b); return b;
    });
    const play = el("button", { type: "button", class: "btn primary", "aria-pressed": "false" }, "▶ Play");
    const stepB = el("button", { type: "button", class: "btn" }, "Step →");
    const rst = el("button", { type: "button", class: "btn" }, "Reset");
    const cnt = el("span", { class: "dis-cnt", "aria-hidden": "true" });
    const phs = PH.map(([h, d], i) => el("li", { class: "dis-p" }, [el("span", { class: "dis-pn", "aria-hidden": "true" }, String(i + 1)), el("span", null, [el("b", null, h), el("small", null, d)])]));
    const sayK = el("b", { class: "dis-k" }), sayT = el("span");
    const say = el("p", { class: "dis-say", "aria-live": "polite" }, [sayK, sayT]);

    // The board: five domains, the attack path and its branches.
    const board = el("div", { class: "dis-board", role: "group", "aria-label": "Attack path across email, endpoints, identities, cloud apps and workloads" });
    const svg = sv("svg", { class: "dis-svg", "aria-hidden": "true", focusable: "false" });
    const defs = sv("defs", {});
    ["idle", "hot", "done", "pred", "cut"].forEach(k => {
      const m = sv("marker", { id: "dah-" + k, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
      m.appendChild(sv("path", { d: "M0,0 L10,5 L0,10 z", class: "dah " + k })); defs.appendChild(m);
    });
    svg.appendChild(defs); board.appendChild(svg);
    D.lanes.forEach(l => {
      const lane = el("div", { class: "dis-lane l-" + l.id }, el("div", { class: "dis-lh" }, [IC(l.ic), el("span", null, [el("b", null, l.n), el("small", { translate: "no" }, l.p)])]));
      lane.style.gridColumn = l.c[0] + " / " + (l.c[1] + 1);
      board.appendChild(lane);
    });
    const nodes = {};
    D.nodes.forEach(([id, c, r, ic, label]) => {
      const badgeEl = el("i", { class: "dis-b", "aria-hidden": "true" }), tag = el("span", { class: "dis-tag" });
      const base = "dis-n" + (r === 1 ? " r1" : "");
      const nd = el("div", { class: base, "data-n": id }, [el("span", { class: "dis-c", "aria-hidden": "true" }, [IC(ic), badgeEl]), el("span", { class: "dis-l" }, label), tag]);
      nd.style.gridColumn = String(c); nd.style.gridRow = String(r);
      board.appendChild(nd);
      nodes[id] = { el: nd, badge: badgeEl, tag, lane: laneOf(c), st: "", base };
    });
    const edges = {};
    D.edges.forEach(([a, b]) => {
      const p = sv("path", { class: "dis-e idle", "marker-end": "url(#dah-idle)" });
      const x = sv("g", { class: "dis-x" }); x.appendChild(sv("circle", { r: "8" })); x.appendChild(sv("path", { d: "M-3,-3 L3,3 M3,-3 L-3,3" }));
      svg.appendChild(p); svg.appendChild(x);
      edges[a + ">" + b] = { p, x, a, b, st: "idle", mid: [0, 0] };
    });
    // Lines follow the circles wherever the grid puts them, so they're redrawn whenever the board changes size.
    function layout() {
      const br = board.getBoundingClientRect(); if (!br.width) return;
      svg.setAttribute("viewBox", "0 0 " + br.width.toFixed(1) + " " + br.height.toFixed(1));
      const cen = id => { const r = nodes[id].el.querySelector(".dis-c").getBoundingClientRect(); return [r.left - br.left + r.width / 2, r.top - br.top + r.height / 2, r.width / 2]; };
      Object.values(edges).forEach(e => {
        const [x1, y1, r1] = cen(e.a), [x2, y2, r2] = cen(e.b);
        let d;
        if (Math.abs(y1 - y2) < 2 || Math.abs(x1 - x2) < 2) {
          const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
          const sx = x1 + dx / len * (r1 + 4), sy = y1 + dy / len * (r1 + 4), ex = x2 - dx / len * (r2 + 9), ey = y2 - dy / len * (r2 + 9);
          d = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " L" + ex.toFixed(1) + "," + ey.toFixed(1);
          e.mid = [(sx + ex) / 2, (sy + ey) / 2];
        } else {
          // Branch up and to the right: leave from the top of the circle and arrive from the left.
          const sx = x1, sy = y1 - r1 - 4, ex = x2 - r2 - 9, ey = y2;
          d = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " Q" + sx.toFixed(1) + "," + ey.toFixed(1) + " " + ex.toFixed(1) + "," + ey.toFixed(1);
          e.mid = [.25 * sx + .5 * sx + .25 * ex, .25 * sy + .5 * ey + .25 * ey];
        }
        e.p.setAttribute("d", d);
        e.x.setAttribute("transform", "translate(" + e.mid[0].toFixed(1) + " " + e.mid[1].toFixed(1) + ")");
      });
    }
    if (window.ResizeObserver) new ResizeObserver(() => layout()).observe(board);
    window.addEventListener("load", layout);

    // Incident and actions, as the SOC would see them.
    const kSig = el("b", null, "0"), kDom = el("b", null, "0"), kCon = el("b", null, "0");
    const adTag = el("span", { class: "dis-adtag", translate: "no", hidden: "" }, [IC("flash"), "Attack Disruption"]);
    const conf = el("p", { class: "dis-conf", hidden: "" }, [IC("shield_checkmark"), el("span", null, "Matches human-operated ransomware, with high confidence")]);
    const ban = el("div", { class: "dis-ban", hidden: "" }, [IC("flash"), el("span", null, "Automatic attack disruption took action in this incident. Every action is listed in the Action center.")]);
    const sigs = el("ol", { class: "dis-sigs" });
    const sigEmpty = el("p", { class: "small muted dis-empty" }, "No signals yet.");
    const inc = el("section", { class: "dis-inc", "aria-label": "Incident" }, [
      el("div", { class: "dis-ih" }, [el("span", { class: "dis-sev" }, "High"), el("b", null, "Multi-stage incident"), adTag]), conf, ban,
      el("div", { class: "dis-kpi" }, [el("div", null, [kSig, el("span", null, "Signals")]), el("div", null, [kDom, el("span", null, "Domains")]), el("div", null, [kCon, el("span", null, "Assets contained")])]),
      sigs, sigEmpty
    ]);
    const actNote = el("p", { class: "small muted dis-an" });
    const acts = el("ul", { class: "dis-acts" });
    const act = el("section", { class: "dis-act", "aria-label": "Automatic actions" }, [el("h4", null, [IC("flash"), "Automatic actions"]), actNote, acts]);
    const res = el("div", { class: "result dis-res", role: "status", hidden: "" });
    const leg = el("div", { class: "dis-leg", "aria-hidden": "true" }, [["atk", "Attacker progress"], ["sig", "Signal raised"], ["pred", "Predicted next"], ["def", "Contained or blocked"], ["unr", "Not reached"]].map(([k, l]) => el("span", { class: "k-" + k }, l)));

    box.append(
      el("div", { class: "dis-top" }, [modeSeg, play, stepB, rst, cnt]),
      el("ol", { class: "dis-ph", "aria-label": "Stages of automatic attack disruption" }, phs),
      say,
      el("div", { class: "swipe" }, board),
      el("p", { class: "swipe-hint" }, "Swipe sideways to see the whole attack path."),
      leg,
      el("div", { class: "dis-low" }, [inc, act]),
      res
    );

    // State changes
    function setNode(id, st, tagText) {
      const n = nodes[id]; n.st = st;
      n.el.className = n.base + (st ? " st-" + st : "");
      n.tag.textContent = tagText ? T(tagText) : "";
      n.badge.textContent = "";
      if (BADGE[st]) n.badge.appendChild(IC(BADGE[st]));
    }
    function setEdge(a, b, st, x) {
      const e = edges[a + ">" + b]; if (!e) return;
      e.st = st; e.p.setAttribute("class", "dis-e " + st); e.p.setAttribute("marker-end", "url(#dah-" + st + ")");
      e.x.setAttribute("class", "dis-x" + (x ? " on" : ""));
    }
    function nowAt(id) { Object.values(nodes).forEach(n => n.el.classList.toggle("now", n === nodes[id])); }
    function phaseAt(i, off) {
      const isOff = j => !!off && (j === 1 || j === 2);
      phs.forEach((p, j) => { p.classList.toggle("on", j === i); p.classList.toggle("done", i != null && j < i && !isOff(j)); p.classList.toggle("off", isOff(j)); });
      phs.forEach((p, j) => { if (j === i) p.setAttribute("aria-current", "step"); else p.removeAttribute("aria-current"); });
    }
    function narrate(k, t) { sayK.textContent = k; sayT.textContent = t; }
    function signal(prod, text) {
      nSig++; kSig.textContent = String(nSig); sigEmpty.hidden = true;
      sigs.appendChild(el("li", null, [el("span", { class: "dis-pc", translate: "no" }, prod), el("span", null, text)]));
      sigs.scrollTop = sigs.scrollHeight;
    }
    // The attacker reaches a node: earlier hot edges cool down, the edges into this node light up.
    const cool = () => Object.values(edges).forEach(e => { if (e.st === "hot") setEdge(e.a, e.b, "done"); });
    function hit(id, prod, text, st, tagText) {
      cool();
      Object.values(edges).forEach(e => { if (e.b === id && nodes[e.a].st && nodes[e.a].st !== "pred") setEdge(e.a, e.b, "hot"); });
      setNode(id, st || "hit", tagText); nowAt(id);
      doms.add(nodes[id].lane); kDom.textContent = String(doms.size);
      if (prod) signal(prod, text);
    }
    const row = (x, ps) => el("li", { class: "dis-ar" + (ps ? " ps" : "") }, [
      el("span", { class: "dis-ai", "aria-hidden": "true" }, IC(x.ic)),
      el("div", null, [
        ps ? el("span", { class: "dis-ak" }, [el("span", { translate: "no" }, "Predictive shielding"), x.pv ? el("span", { class: "pv" }, "Preview") : null]) : null,
        el("b", null, x.t),
        el("span", { class: "dis-chips", translate: "no" }, x.a.map(a => el("span", { class: "dis-chip", translate: "no" }, a))),
        el("small", null, [el("span", { translate: "no" }, x.p), " · ", x.d])
      ]),
      el("span", { class: "dis-ok" }, [IC("checkmark_circle"), el("span", { class: "sr-only" }, "Done")])
    ]);

    function build() {
      const s = [];
      const add = (f) => s.push(f);
      D.attack.forEach(([id, prod, sig, txt]) => add(() => { hit(id, prod, sig); return txt; }));
      if (mode === "on") {
        add(() => { phaseAt(0); conf.hidden = false; return TF("~Defender joins {0} signals from {1} domains into one incident and recognises human-operated ransomware with high confidence.", nSig, doms.size); });
        add(() => {
          phaseAt(1); nowAt(null); cool();
          D.predict.forEach(id => setNode(id, "pred", "Predicted"));
          [["priv", "sub"], ["sub", "exfil"], ["sub", "storage"], ["storage", "encrypt"]].forEach(([a, b]) => setEdge(a, b, "pred"));
          return "It identifies the assets the attacker controls and predicts the next moves: the cloud subscription, sensitive data and more hosts, the usual route to data theft and encryption.";
        });
        add(() => {
          phaseAt(2); adTag.hidden = false; ban.hidden = false; actNote.hidden = true;
          D.contain.forEach((x, i) => { setNode(x.n, "cont", x.tag); acts.appendChild(row(x)); nCon++; kCon.textContent = String(nCon); acts.lastChild.style.animationDelay = (i * .12) + "s"; });
          setEdge("priv", "sub", "cut", true); setEdge("sub", "exfil", "cut"); setEdge("sub", "storage", "cut"); setEdge("storage", "encrypt", "cut", true);
          return "In real time, it contains every compromised asset at once: the device, the phished user and the privileged account.";
        });
        add(() => { D.shield.forEach(x => acts.appendChild(row(x, true))); return "Predictive shielding (preview) acts on the prediction: it contains an admin account whose credentials were exposed on the device and hardens Group Policy before the attacker gets there."; });
        D.tried.forEach(([id, tagText, txt]) => add(() => { setNode(id, "blk", tagText); nowAt(id); return txt; }));
        add(() => { nowAt(null); D.unreached.forEach(id => setNode(id, "unr", "Not reached")); return "Data exfiltration and the storage account are never reached."; });
        add(() => {
          phaseAt(3);
          res.className = "result dis-res good"; res.textContent = T("Contained before encryption: one device and two accounts contained in real time, two protections applied ahead of the attacker, no data taken and no files encrypted."); res.hidden = false;
          return "The SOC takes over. The incident carries the Attack Disruption tag, every action is in the Action center, and analysts investigate, remediate and bring assets back online. Any action can be undone.";
        });
      } else {
        add(() => { phaseAt(0, true); actNote.textContent = T("Off. Nothing is contained until an analyst acts."); return TF("~Defender joins {0} signals from {1} domains into one incident. Without automatic attack disruption, it waits in the queue for an analyst.", nSig, doms.size); });
        D.finish.forEach(([id, prod, sig, txt, tagText], i) => add(() => { hit(id, prod, sig, i === D.finish.length - 1 ? "imp" : "hit", tagText); return txt; }));
        add(() => { nowAt(null); cool(); phaseAt(3, true);
          res.className = "result dis-res bad"; res.textContent = T("Same signals and the same incident, but every response waited for a person. Data was exfiltrated and files were encrypted on more hosts."); res.hidden = false;
          return "Analysts start their response now, after the data is gone and the files are encrypted.";
        });
      }
      return s;
    }
    function stepOnce() {
      if (at >= evs.length) { pause(); return; }
      const t = evs[at](); at++;
      narrate(TF("~Step {0} of {1}", at, evs.length), T(t));
      cnt.textContent = at + " / " + evs.length;
      if (at >= evs.length) pause();
    }
    function pause() { if (timer) clearInterval(timer); timer = null; play.textContent = T("▶ Play"); play.setAttribute("aria-pressed", "false"); }
    function start() {
      if (at >= evs.length) reset();
      play.textContent = T("❚❚ Pause"); play.setAttribute("aria-pressed", "true");
      stepOnce(); if (at < evs.length) timer = setInterval(stepOnce, reduce ? 2400 : 1900);
    }
    function reset() {
      pause(); at = 0; nSig = 0; nCon = 0; doms = new Set();
      Object.keys(nodes).forEach(id => setNode(id, "", ""));
      Object.values(edges).forEach(e => setEdge(e.a, e.b, "idle"));
      nowAt(null); phaseAt(null, mode === "off");
      sigs.textContent = ""; acts.textContent = ""; sigEmpty.hidden = false;
      kSig.textContent = kDom.textContent = kCon.textContent = "0";
      adTag.hidden = conf.hidden = ban.hidden = res.hidden = true;
      actNote.hidden = false;
      actNote.textContent = T(mode === "on" ? "Waiting. Automatic attack disruption acts only on a high-confidence incident." : "Off. Nothing is contained until an analyst acts.");
      evs = build();
      cnt.textContent = "0 / " + evs.length;
      narrate(T("Ready"), T(mode === "on" ? "Press Play to run the attack with automatic attack disruption, or step through it." : "Press Play to run the same attack without automatic attack disruption."));
    }
    play.addEventListener("click", () => (timer ? pause() : start()));
    stepB.addEventListener("click", () => { pause(); if (at >= evs.length) reset(); stepOnce(); });
    rst.addEventListener("click", reset);
    reset();
    const prevEnter = hooks.enter.simulate, prevLeave = hooks.leave.simulate;
    hooks.enter.simulate = () => { if (prevEnter) prevEnter(); requestAnimationFrame(layout); };
    hooks.leave.simulate = () => { if (prevLeave) prevLeave(); pause(); };
  }

  /* ---------- the race (Simulation tab) ---------- */
  /* An ARTEX-style agent and Microsoft Security on one clock. Each move raises a signal, the signals become one incident, attack disruption
     contains what the attacker controls, Perception's agents prepare the fixes and a person decides. The state of any step is replayed from
     the first one, so the timeline can jump anywhere; only a forward step animates. */
  function renderRace() {
    const box = $("[data-r=race]"), R = A.RACE; if (!box || !R) return;
    const SVGNS = "http://www.w3.org/2000/svg";
    const sv = (tag, at) => { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
    const secs = t => { const p = t.split(":"); return (+p[0]) * 60 + (+p[1]); };
    const fmt = n => "T+" + String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(Math.floor(n % 60)).padStart(2, "0");
    const TAG = { imp: "Data taken", cont: "Contained", blk: "Blocked", risk: "Next target", safe: "Fixed" };
    const BADGE = { hit: "alert", imp: "alert", cont: "shield_checkmark", blk: "prohibited", risk: "target", safe: "checkmark" };
    let key = Object.keys(R.scen)[0], sc = R.scen[key], at = -1, choice = null, timer = null, phaseT = 0, clockRaf = 0, clockNow = 0;
    let nodes = {}, edges = [];

    // Controls
    const scSeg = el("div", { class: "seg", role: "group", "aria-label": "Scenario" });
    const scBtns = Object.keys(R.scen).map(k => {
      const b = el("button", { type: "button", "aria-pressed": String(k === key), "data-k": k }, R.scen[k].n);
      b.addEventListener("click", () => { if (key !== k) pick(k); });
      scSeg.appendChild(b); return b;
    });
    const play = el("button", { type: "button", class: "btn primary", "aria-pressed": "false" }, "▶ Play");
    const stepB = el("button", { type: "button", class: "btn" }, "Step →");
    const rst = el("button", { type: "button", class: "btn" }, "Reset");
    const clock = el("span", { class: "clock rc-clock" }, "T+00:00");
    const basis = el("p", { class: "small muted rc-basis" });
    const sayK = el("b", { class: "dis-k" }), sayT = el("span");
    const live = el("p", { class: "sr-only", role: "status" });

    // The attacker's side
    const aStat = el("span", { class: "rc-stat" });
    const aGoal = el("b");
    const planner = el("span", { class: "rc-w pl" }, [IC("brain_circuit"), el("span", null, "Planner")]);
    const wbox = el("div", { class: "rc-ws" });
    const mvT = el("b", { class: "rc-mt" }), mvP = el("p", { class: "rc-mp" });
    const log = el("ol", { class: "rc-log", "aria-label": "Agent log" });
    const atk = el("section", { class: "rc-pan rc-atk", "aria-label": "The attacker’s agents" }, [
      el("div", { class: "rc-ph" }, [tile("bot", "sm atk"), el("div", null, [el("b", { translate: "no" }, "ARTEX"), el("small", null, "The attacker’s agents")]), aStat]),
      el("p", { class: "rc-goal" }, [el("span", null, "Goal"), aGoal]),
      el("div", { class: "rc-team" }, [planner, wbox]),
      el("div", { class: "rc-move" }, [el("h4", null, "Current move"), mvT, mvP]),
      el("h4", { class: "rc-lh" }, "Agent log"), log
    ]);

    // The organisation
    const board = el("div", { class: "rc-board", role: "group", "aria-label": "Your organisation" });
    const svg = sv("svg", { class: "rc-svg", "aria-hidden": "true", focusable: "false" });
    const map = el("section", { class: "rc-pan rc-map", "aria-label": "Your organisation" }, [
      el("div", { class: "rc-ph" }, [tile("building_multiple", "sm vio"), el("div", null, [el("b", null, "Your organisation"), el("small", null, "Fictional")])]),
      board,
      el("div", { class: "rc-leg", "aria-hidden": "true" }, [["atk", "Attacker reach"], ["sig", "Signal raised"], ["def", "Contained or blocked"], ["risk", "Next target"], ["safe", "Fixed"]].map(([k, l]) => el("span", { class: "k-" + k }, l)))
    ]);

    // The defender's side
    const rows = R.rows.map(r => el("li", { class: "rc-r" }, [el("span", { class: "rc-ri", "aria-hidden": "true" }, IC(r.ic)), el("span", { class: "rc-rt" }, [el("b", null, r.t), r.p ? el("small", { translate: "no" }, r.p) : el("small", null, r.d)])]));
    const resp = el("p", { class: "rc-resp" });
    const alertBox = el("div", { class: "rc-al" });
    const acts = el("ul", { class: "rc-acts" });
    const fixes = el("ul", { class: "rc-fixes" });
    const yesB = el("button", { type: "button", class: "btn primary sm rc-yes" }, [IC("checkmark_circle"), el("span", null, "Approve the fixes")]);
    const noB = el("button", { type: "button", class: "btn sm" }, "Not now");
    const ask = el("div", { class: "rc-ask", hidden: "" }, [
      el("p", { class: "rc-ak" }, [IC("person_available"), el("span", null, "Your decision")]),
      el("p", { class: "rc-aq" }, "Fixes prepared by Perception’s agents, ranked by the Posture Prioritization Agent:"),
      fixes,
      el("div", { class: "rc-ab" }, [yesB, noB]),
      el("p", { class: "small muted rc-an" }, ["Agents prepare the change; a person decides, and the owner carries it out. ", cites(["opModel", "percCats"])])
    ]);
    const def = el("section", { class: "rc-pan rc-def", "aria-label": "Microsoft Security" }, [
      el("div", { class: "rc-ph" }, [tile("shield_checkmark", "sm def"), el("div", null, [el("b", { translate: "no" }, "Microsoft Security"), el("small", null, "The defender’s side")])]),
      el("ol", { class: "rc-rows" }, rows),
      el("div", { class: "rc-out" }, [el("h4", null, "Response"), resp, alertBox, acts, ask])
    ]);

    // Timeline
    const fill = el("span", { class: "rc-fill" });
    const track = el("ol", { class: "rc-track", "aria-label": "Steps of the race" });
    const tl = el("div", { class: "rc-tl" }, [el("div", { class: "rc-bar", "aria-hidden": "true" }, fill), track]);
    const res = el("div", { class: "result rc-res", role: "status", hidden: "" });

    box.append(
      el("div", { class: "rc-top" }, [scSeg, play, stepB, rst, el("span", { class: "rc-cl" }, [el("small", null, "Elapsed, illustrative"), clock])]),
      basis,
      el("p", { class: "dis-say rc-say", "aria-hidden": "true" }, [sayK, sayT]),
      el("div", { class: "rc-grid" }, [map, atk, def]),
      tl, res, live
    );

    function buildScenario() {
      basis.textContent = "";
      basis.append(T(sc.basis) + " ", cites(sc.s));
      aGoal.textContent = T(sc.goal);
      wbox.textContent = "";
      sc.workers.forEach(w => wbox.appendChild(el("span", { class: "rc-w" }, [IC("bot"), el("span", { translate: "no" }, w)])));
      // The organisation: circles on a grid, the paths drawn over them.
      board.textContent = ""; svg.textContent = ""; nodes = {}; edges = [];
      const defs = sv("defs", {});
      ["idle", "hot", "done", "cut"].forEach(k => {
        const m = sv("marker", { id: "rah-" + k, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
        m.appendChild(sv("path", { d: "M0,0 L10,5 L0,10 z", class: "rah " + k })); defs.appendChild(m);
      });
      svg.appendChild(defs); board.appendChild(svg);
      board.append(el("div", { class: "rc-z z0", "aria-hidden": "true" }, el("span", null, "On the internet")), el("div", { class: "rc-z z1", "aria-hidden": "true" }, el("span", null, "Inside your organisation")));
      sc.nodes.forEach(([id, c, r, ic, label, ext]) => {
        const b = el("i", { class: "rc-b", "aria-hidden": "true" }), tag = el("span", { class: "rc-tag" });
        const base = "rc-n" + (r === 1 ? " r1" : "") + (ext ? " ext" : "");
        const n = el("div", { class: base }, [el("span", { class: "rc-c", "aria-hidden": "true" }, [IC(ic), b]), el("span", { class: "rc-l" }, label), tag]);
        // Grid rows 1 and 4 are flexible space around the path, so the zones fill the panel and the path stays centred.
        n.style.gridColumn = String(c); n.style.gridRow = String(r + 1);
        board.appendChild(n);
        nodes[id] = { el: n, b, tag, base, st: null };
      });
      sc.edges.forEach(([a, b]) => {
        const p = sv("path", { class: "rc-e idle", "marker-end": "url(#rah-idle)" });
        const x = sv("g", { class: "rc-x" }); x.appendChild(sv("circle", { r: "8" })); x.appendChild(sv("path", { d: "M-3,-3 L3,3 M3,-3 L-3,3" }));
        svg.appendChild(p); svg.appendChild(x);
        edges.push({ a, b, p, x, st: null, d: "" });
      });
      // Timeline markers
      track.textContent = "";
      tl.style.setProperty("--n", String(sc.steps.length));
      sc.steps.forEach((s, i) => {
        const b = el("button", { type: "button", class: "rc-mk" + (s.human ? " hu" : "") }, [el("span", { class: "rc-md", "aria-hidden": "true" }, s.human ? IC("person_available") : String(i + 1)), el("span", { class: "rc-ml" }, s.a)]);
        b.setAttribute("aria-label", TF("~Step {0} of {1}: {2}", i + 1, sc.steps.length, T(s.a)));
        b.addEventListener("click", () => { pause(); go(i, false); });
        track.appendChild(el("li", null, b));
      });
      requestAnimationFrame(layout);
    }
    // Paths follow the circles wherever the grid puts them, so they're redrawn whenever the board changes size.
    function layout() {
      const br = board.getBoundingClientRect(); if (!br.width) return;
      svg.setAttribute("viewBox", "0 0 " + br.width.toFixed(1) + " " + br.height.toFixed(1));
      const cen = id => { const r = nodes[id].el.querySelector(".rc-c").getBoundingClientRect(); return [r.left - br.left + r.width / 2, r.top - br.top + r.height / 2, r.width / 2]; };
      edges.forEach(e => {
        const [x1, y1, r1] = cen(e.a), [x2, y2, r2] = cen(e.b);
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
        const sx = x1 + dx / len * (r1 + 4), sy = y1 + dy / len * (r1 + 4), ex = x2 - dx / len * (r2 + 9), ey = y2 - dy / len * (r2 + 9);
        e.d = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " L" + ex.toFixed(1) + "," + ey.toFixed(1);
        e.p.setAttribute("d", e.d);
        e.x.setAttribute("transform", "translate(" + ((sx + ex) / 2).toFixed(1) + " " + ((sy + ey) / 2).toFixed(1) + ")");
      });
    }
    if (window.ResizeObserver) new ResizeObserver(() => layout()).observe(board);
    window.addEventListener("load", layout);

    /* The state after step k. pre = before the containment of step k lands (the forward animation shows that in two beats). */
    function stateAt(k, pre) {
      const S = { n: {}, tag: {}, sig: new Set(), cut: new Set(), reach: new Set(), hot: null, log: [], row: -1, now: null, stat: "Ready", w: -1, off: false, step: null };
      let contained = false;
      for (let i = 0; i <= k; i++) {
        const s = sc.steps[i], last = i === k, early = last && pre;
        S.step = s;
        if (s.hit) { S.reach.add(s.hit); S.n[s.hit] = s.imp && !early ? "imp" : (S.n[s.hit] === "cont" ? "cont" : "hit"); if (s.sig) S.sig.add(s.hit); if (last) S.hot = s.hit; }
        s.log.forEach(l => S.log.push([l[0], l[1], "a", i]));
        if (s.row != null && !(early && s.contain)) { S.row = Math.max(S.row, s.row); if (last) S.now = s.row; }
        else if (s.row != null && early) S.row = Math.max(S.row, s.row - 1);
        if (s.contain && !early) {
          contained = true;
          s.contain.forEach(c => { S.n[c.n] = "cont"; });
          (s.blocked || []).forEach(id => { S.n[id] = "blk"; sc.edges.forEach(([a, b]) => { if (b === id && S.n[a]) S.cut.add(a + ">" + b); }); });
          s.after.forEach(l => S.log.push([l[0], l[1], "b", i]));
        }
        if (s.risk) S.n[s.risk] = "risk";
        S.w = s.w != null ? s.w : S.w;
      }
      const s = S.step;
      S.stat = !s ? "Ready" : s.contain && !pre ? "Blocked" : contained ? (s.human ? "Waiting" : "Re-planning") : "Running";
      S.off = contained;
      if (s && s.human && choice) {
        const d = s[choice];
        d.log.forEach(l => S.log.push([l[0], l[1], choice === "yes" ? "b" : "a", k]));
        (d.safe || []).forEach(id => { S.n[id] = "safe"; S.tag[id] = d.tag || "Fixed"; });
        (d.hit || []).forEach(id => { S.reach.add(id); S.n[id] = d.imp ? "imp" : "hit"; S.hot = id; });
        S.stat = choice === "yes" ? "Goal abandoned" : "Got back in";
        S.off = choice === "yes";
      }
      return S;
    }

    function setNode(id, st, tagText, sig) {
      const n = nodes[id]; n.st = st || null;
      n.el.className = n.base + (st ? " st-" + st : "") + (sig && st === "hit" ? " sig" : "");
      n.tag.textContent = tagText ? T(tagText) : "";
      n.b.textContent = "";
      const bi = st === "hit" ? (sig ? "alert" : null) : BADGE[st];
      if (bi) n.b.appendChild(IC(bi));
    }
    function setEdge(e, st, x) {
      e.st = st; e.p.setAttribute("class", "rc-e " + st); e.p.setAttribute("marker-end", "url(#rah-" + st + ")");
      e.x.setAttribute("class", "rc-x" + (x ? " on" : ""));
    }
    // A dot runs along the path the attacker just took.
    function fly(e) {
      if (reduce || !e.d) return;
      const c = sv("circle", { r: "5", class: "rc-dot" });
      const m = sv("animateMotion", { dur: ".9s", path: e.d, fill: "freeze" });
      c.appendChild(m); svg.appendChild(c);
      if (m.beginElement) m.beginElement();
      setTimeout(() => c.remove(), 1000);
    }

    function paint(S, fresh, still) {
      const s = S.step;
      // Organisation
      Object.keys(nodes).forEach(id => setNode(id, S.n[id], S.tag[id] || (S.n[id] && TAG[S.n[id]]) || "", S.sig.has(id)));
      Object.values(nodes).forEach(n => n.el.classList.remove("now"));
      if (S.hot && nodes[S.hot] && (S.n[S.hot] === "hit" || S.n[S.hot] === "imp")) nodes[S.hot].el.classList.add("now");
      edges.forEach(e => {
        const x = S.cut.has(e.a + ">" + e.b), went = S.reach.has(e.a) && S.reach.has(e.b);
        if (x) setEdge(e, "cut", true);
        else if (went) setEdge(e, e.b === S.hot ? "hot" : "done", false);
        else setEdge(e, "idle", false);
        if (fresh && !still && !x && went && e.b === S.hot) fly(e);
      });
      // Attacker
      aStat.textContent = T(S.stat);
      aStat.className = "rc-stat s-" + ({ "Ready": "idle", "Running": "run", "Blocked": "blk", "Re-planning": "re", "Waiting": "re", "Goal abandoned": "done", "Got back in": "run" })[S.stat];
      planner.classList.toggle("on", !!s && !S.off);
      $$(".rc-w", wbox).forEach((w, i) => { w.classList.toggle("on", !S.off && i === S.w && !!s); w.classList.toggle("off", S.off); });
      if (!s) { mvT.textContent = T("Waiting to start"); mvP.textContent = T("Press Play, or step through the race."); }
      else if (s.human && choice) { mvT.textContent = T(s[choice].mv); mvP.textContent = T(s[choice].at); }
      else { mvT.textContent = T(s.a); mvP.textContent = T(s.at); }
      const had = log.children.length;
      log.textContent = "";
      S.log.forEach(([who, msg, cls], i) => {
        const li = el("li", { class: "rc-li " + cls }, [el("span", { class: "rc-lp", translate: "no" }, who + " ›"), el("span", null, msg)]);
        if (fresh && i >= had) { li.classList.add("new"); li.style.setProperty("--d", ((i - had) * .32).toFixed(2) + "s"); }
        log.appendChild(li);
      });
      log.scrollTop = log.scrollHeight;
      // Defender
      rows.forEach((r, i) => { r.classList.toggle("on", i <= S.row); r.classList.toggle("now", i === S.now); });
      alertBox.textContent = ""; acts.textContent = "";
      if (!s) resp.textContent = T("Sensors are on. Nothing has happened yet.");
      else if (s.human && choice) resp.textContent = T(s[choice].def);
      else if (s.contain && S.stat !== "Blocked") resp.textContent = T("Another alert joins the incident, and Defender weighs the attack as a whole.");
      else resp.textContent = T(s.def);
      if (s && s.sig) alertBox.append(el("span", { class: "rc-alk" }, "Alert"), el("span", { class: "dis-pc", translate: "no" }, s.sig[0]), el("span", { class: "rc-aln", translate: "no" }, s.sig[1]));
      if (s && s.prod) alertBox.append(el("span", { class: "rc-alk" }, "What works here"), ...s.prod.map(p => el("span", { class: "dis-pc", translate: "no" }, p)));
      alertBox.hidden = !alertBox.children.length;
      if (s && s.contain && S.stat === "Blocked") {
        s.contain.forEach((c, i) => {
          const li = el("li", { class: "rc-act" }, [el("span", { class: "dis-ai", "aria-hidden": "true" }, IC("flash")), el("div", null, [
            el("b", null, c.t), el("span", { class: "dis-chips", translate: "no" }, c.a.map(a => el("span", { class: "dis-chip", translate: "no" }, a))), el("small", { translate: "no" }, c.p)])]);
          if (fresh) li.style.setProperty("animation-delay", (i * .15).toFixed(2) + "s");
          acts.appendChild(li);
        });
      }
      acts.hidden = !acts.children.length;
      const asking = !!(s && s.human && !choice);
      ask.hidden = !asking;
      if (asking && !fixes.children.length) s.fixes.forEach(f => fixes.appendChild(el("li", null, [IC("checkmark"), el("span", null, f)])));
      if (!asking) fixes.textContent = "";
      res.hidden = !(s && s.human && choice);
      if (!res.hidden) { res.className = "result rc-res " + (choice === "yes" ? "good" : "bad"); res.textContent = T(s[choice].res); }
      // Timeline and narration
      $$(".rc-mk", track).forEach((m, i) => { m.classList.toggle("done", i < at); m.classList.toggle("cur", i === at); if (i === at) m.setAttribute("aria-current", "step"); else m.removeAttribute("aria-current"); });
      fill.style.width = (at < 0 ? 0 : at / (sc.steps.length - 1) * 100).toFixed(1) + "%";
      if (!s) { sayK.textContent = T("Ready"); sayT.textContent = T("Pick a scenario and press Play."); }
      else { sayK.textContent = TF("~Step {0} of {1}", at + 1, sc.steps.length); sayT.textContent = asking ? T("Your decision: approve the fixes, or not now.") : T(s.human && choice ? s[choice].mv : s.a); }
    }
    function tick(to, fresh) {
      cancelAnimationFrame(clockRaf);
      if (!fresh || reduce) { clockNow = to; clock.textContent = fmt(to); return; }
      const from = clockNow, t0 = performance.now(), dur = 900;
      const run = now => { const p = Math.min(1, (now - t0) / dur); clockNow = from + (to - from) * p; clock.textContent = fmt(clockNow); if (p < 1) clockRaf = requestAnimationFrame(run); };
      clockRaf = requestAnimationFrame(run);
    }
    function go(k, fresh) {
      clearTimeout(phaseT);
      at = k; choice = null;
      const s = sc.steps[k];
      tick(s ? secs(s.t) : 0, fresh);
      if (fresh && s && s.contain && !reduce) {
        paint(stateAt(k, true), true);
        phaseT = setTimeout(() => { paint(stateAt(k, false), true, true); live.textContent = T(s.def); }, 1100);
      } else paint(at < 0 ? stateAt(-1) : stateAt(k), fresh);
      if (s) live.textContent = T(s.human ? "Your decision: approve the fixes, or not now." : s.a);
      if (s && s.human) { pause(); if (fresh) yesB.classList.add("hint"); }
    }
    function decide(c) {
      const s = sc.steps[at]; if (!s || !s.human || choice) return;
      choice = c; yesB.classList.remove("hint");
      paint(stateAt(at), true);
      live.textContent = T(s[c].res);
    }
    yesB.addEventListener("click", () => decide("yes"));
    noB.addEventListener("click", () => decide("no"));

    function stepOnce() {
      const s = sc.steps[at];
      if (s && s.human && !choice) { pause(); ask.classList.remove("flash"); void ask.offsetWidth; ask.classList.add("flash"); return; }
      if (at >= sc.steps.length - 1) { pause(); return; }
      go(at + 1, true);
    }
    function pause() { if (timer) clearInterval(timer); timer = null; play.textContent = T("▶ Play"); play.setAttribute("aria-pressed", "false"); }
    function start() {
      if (at >= sc.steps.length - 1 && choice) reset();
      const s = sc.steps[at];
      if (s && s.human && !choice) { stepOnce(); return; }
      play.textContent = T("❚❚ Pause"); play.setAttribute("aria-pressed", "true");
      stepOnce(); if (timer === null && play.getAttribute("aria-pressed") === "true") timer = setInterval(stepOnce, reduce ? 2800 : 3400);
    }
    function reset() { pause(); clearTimeout(phaseT); yesB.classList.remove("hint"); go(-1, false); }
    function pick(k) {
      key = k; sc = R.scen[k];
      scBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
      buildScenario(); reset();
    }
    play.addEventListener("click", () => (timer ? pause() : start()));
    stepB.addEventListener("click", () => { pause(); if (at >= sc.steps.length - 1 && choice) reset(); stepOnce(); });
    rst.addEventListener("click", reset);
    buildScenario(); reset();

    const prevEnter = hooks.enter.simulate, prevLeave = hooks.leave.simulate;
    hooks.enter.simulate = () => { if (prevEnter) prevEnter(); requestAnimationFrame(layout); };
    hooks.leave.simulate = () => { if (prevLeave) prevLeave(); pause(); };

    // Every state, for the translation recorder and the QA harness: both scenarios, every step, both decisions.
    return {
      qa: async () => {
        const wait = ms => new Promise(r => setTimeout(r, ms));
        for (const k of Object.keys(R.scen)) {
          pick(k);
          for (let i = 0; i < sc.steps.length; i++) {
            // A containment step shows a first beat before the containment lands: paint it too, whatever the motion setting.
            if (sc.steps[i].contain) { at = i; choice = null; paint(stateAt(i, true), false); await wait(20); }
            go(i, false); await wait(20);
          }
          decide("no"); await wait(20);
          go(sc.steps.length - 1, false); decide("yes"); await wait(20);
        }
        pick(Object.keys(R.scen)[0]);
      }
    };
  }

  /* ---------- signals in, actions out (Simulation tab) ---------- */
  /* Microsoft's three layers under its security agents: sensors and signals, context, actuators. Select a product to see what it sees and
     which automatic actions Microsoft Learn lists for it. Paths are drawn from the boxes' positions, so they follow every layout. */
  function renderSignals() {
    const box = $("[data-r=signals]"), G = A.SIGNALS; if (!box || !G) return;
    const SVGNS = "http://www.w3.org/2000/svg";
    const sv = (tag, at) => { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
    let sel = G.sensors[0].id;
    const btn = {}, grp = {}, pin = {}, pout = {};
    const actChip = ([n, d, pv], ps) => el("li", { class: "sio-a" + (ps ? " ps" : "") }, [el("b", { translate: "no" }, n), pv || ps ? el("span", { class: "pv" }, "Preview") : null, el("small", null, d)]);

    const ins = el("ul", { class: "sio-list" }, G.sensors.map(s => {
      const b = el("button", { type: "button", class: "sio-s", "aria-pressed": "false" }, [tile(s.ic, "xs" + (isProd(s.ic) ? "" : " def")), el("span", null, [el("b", { translate: "no" }, s.p), el("small", null, s.k)])]);
      b.addEventListener("click", () => select(s.id));
      btn[s.id] = b;
      return el("li", null, b);
    }));
    const core = el("div", { class: "sio-core" }, [el("span", { class: "sio-ci", "aria-hidden": "true" }, IC("branch_fork")), el("b", null, "One incident"), el("small", { translate: "no" }, "Defender XDR")]);
    const hub = el("div", { class: "sio-hub" }, [
      core,
      el("ul", { class: "sio-ctx" }, G.ctx.map(c => el("li", null, [IC("lightbulb"), el("span", null, c)]))),
      el("p", { class: "sio-gate" }, [IC("shield_checkmark"), el("span", null, "Contains only at high confidence: 99% or higher detector precision")]),
      el("p", { class: "sio-gate" }, [IC("arrow_clockwise"), el("span", null, "Every automatic action can be undone")])
    ]);
    const outs = el("div", { class: "sio-out" }, G.sensors.filter(s => s.acts.length || s.ps).map(s => {
      const g = el("div", { class: "sio-g" }, [
        el("p", { class: "sio-gh", translate: "no" }, s.p),
        el("div", { class: "sio-chips" }, [
          ...s.acts.map(([n, d, pv]) => { const c = el("span", { class: "sio-c" + (pv ? " pvw" : ""), translate: "no" }, n); c.setAttribute("title", T(d)); return c; }),
          ...(s.ps || []).map(([n, d]) => { const c = el("span", { class: "sio-c ps", translate: "no" }, n); c.setAttribute("title", T(d)); return c; })
        ])
      ]);
      g.addEventListener("click", () => select(s.id));
      grp[s.id] = g;
      return g;
    }));
    const svg = sv("svg", { class: "sio-svg", "aria-hidden": "true", focusable: "false" });
    G.sensors.forEach(s => {
      pin[s.id] = sv("path", { class: "sio-p in" }); svg.appendChild(pin[s.id]);
      if (grp[s.id]) { pout[s.id] = sv("path", { class: "sio-p out" }); svg.appendChild(pout[s.id]); }
    });
    const grid = el("div", { class: "sio-grid" }, [
      svg,
      el("div", { class: "sio-col" }, [el("h4", null, [IC("pulse"), el("span", null, "Signals in")]), el("p", { class: "small muted" }, "Sensors"), ins]),
      el("div", { class: "sio-col mid" }, [el("h4", null, [IC("lightbulb"), el("span", null, "Context")]), el("p", { class: "small muted" }, "Understanding"), hub]),
      el("div", { class: "sio-col" }, [el("h4", null, [IC("flash"), el("span", null, "Actions out")]), el("p", { class: "small muted" }, "Actuators"), outs,
        el("p", { class: "sio-key small muted" }, [el("span", { class: "sio-c ps", "aria-hidden": "true" }), el("span", { translate: "no" }, "Predictive shielding"), el("span", { class: "pv" }, "Preview"),
          el("span", { class: "sio-c pvw", "aria-hidden": "true" }), el("span", null, "Preview action")])])
    ]);
    const det = el("div", { class: "sio-det", "aria-live": "polite" });
    box.append(grid, det);

    function layout() {
      const gr = grid.getBoundingClientRect(); if (!gr.width) return;
      svg.setAttribute("viewBox", "0 0 " + gr.width.toFixed(1) + " " + gr.height.toFixed(1));
      const hr = core.getBoundingClientRect(), hx1 = hr.left - gr.left, hx2 = hr.right - gr.left, hy = hr.top - gr.top + hr.height / 2;
      const curve = (x1, y1, x2, y2) => { const m = (x1 + x2) / 2; return "M" + x1.toFixed(1) + "," + y1.toFixed(1) + " C" + m.toFixed(1) + "," + y1.toFixed(1) + " " + m.toFixed(1) + "," + y2.toFixed(1) + " " + x2.toFixed(1) + "," + y2.toFixed(1); };
      G.sensors.forEach(s => {
        const r = btn[s.id].getBoundingClientRect();
        pin[s.id].setAttribute("d", curve(r.right - gr.left + 2, r.top - gr.top + r.height / 2, hx1 - 6, hy));
        if (grp[s.id]) { const q = grp[s.id].getBoundingClientRect(); pout[s.id].setAttribute("d", curve(hx2 + 6, hy, q.left - gr.left - 2, q.top - gr.top + Math.min(24, q.height / 2))); }
      });
    }
    if (window.ResizeObserver) new ResizeObserver(() => layout()).observe(grid);
    window.addEventListener("load", layout);

    function select(id) {
      sel = id;
      const s = G.sensors.find(x => x.id === id);
      G.sensors.forEach(x => {
        btn[x.id].setAttribute("aria-pressed", String(x.id === id));
        pin[x.id].classList.toggle("on", x.id === id);
        if (grp[x.id]) { grp[x.id].classList.toggle("on", x.id === id); grp[x.id].classList.toggle("dim", x.id !== id); pout[x.id].classList.toggle("on", x.id === id); }
      });
      core.classList.remove("ping"); void core.offsetWidth; core.classList.add("ping");
      det.textContent = "";
      const list = s.acts.map(a => actChip(a, false)).concat((s.ps || []).map(a => actChip(a, true)));
      det.append(
        el("div", { class: "sio-dh" }, [tile(s.ic, "sm" + (isProd(s.ic) ? "" : " def")), el("div", null, [el("b", { translate: "no" }, s.p), el("small", null, s.k)])]),
        el("dl", { class: "sio-dl" }, [
          el("div", null, [el("dt", null, "What it sees"), el("dd", null, s.sees)]),
          el("div", null, [el("dt", null, "In an ARTEX attack"), el("dd", null, s.artex)])
        ]),
        el("h4", { class: "sio-ah" }, "What Defender can do through it, automatically"),
        list.length ? el("ul", { class: "sio-al" }, list)
          : el("p", { class: "sio-none" }, [IC("info"), el("span", null, "No automatic action of its own in Microsoft Learn’s list. Its signals help Defender build the incident, and the actions run through the other products.")]),
        el("p", { class: "small muted sio-src" }, ["Sources: ", cites((s.src || ["aad"]).concat(s.ps ? ["predShield"] : []))])
      );
    }
    select(sel);
    const prevEnter = hooks.enter.simulate;
    hooks.enter.simulate = () => { if (prevEnter) prevEnter(); requestAnimationFrame(layout); };
    return { qa: async () => { for (const s of G.sensors) { select(s.id); await new Promise(r => setTimeout(r, 20)); } select(G.sensors[0].id); } };
  }

  /* ---------- Your action: beyond patching ---------- */
  /* Tick what has been done on one server and see which ways in stay open. A way closes only when every step it needs is done;
     the two ways that follow a compromise only matter when the server was attacked before the update. */
  function renderPatch() {
    const box = $("[data-r=patch]"), X = A.PATCH; if (!box || !X) return null;
    let hit = false, tryT = [];
    const done = new Set();
    const PILL = { open: "Still open", wait: "Waiting for a restart", shut: "Closed", idle: "If attacked" };
    const q = "Was the server attacked before you patched?";
    const scenBtns = X.scen.map(([k, l]) => {
      const b = el("button", { type: "button", "aria-pressed": k === "hit" ? "false" : "true" }, l);
      b.addEventListener("click", () => setScen(k === "hit"));
      return b;
    });
    const steps = X.steps.map(st => {
      const id = "bp-s-" + st.k, cb = el("input", { type: "checkbox", id });
      cb.addEventListener("change", () => { if (cb.checked) done.add(st.k); else done.delete(st.k); sync(); });
      return { st, cb, li: el("li", { class: "bp-s" }, [cb, el("span", { class: "bp-si", "aria-hidden": "true" }, IC(st.ic)), el("label", { for: id }, [st.n, el("small", null, st.d)])]) };
    });
    const rows = X.ways.map(w => {
      const pill = el("span", { class: "bp-pill" }), txt = el("p", { class: "bp-wt" }), tag = el("span", { class: "bp-try", "aria-hidden": "true" });
      const li = el("li", { class: "bp-w" }, [el("span", { class: "bp-wi", "aria-hidden": "true" }, IC(w.ic)),
        el("div", null, [el("div", { class: "bp-wh" }, [el("b", null, w.n), w.id ? el("code", { translate: "no" }, w.id) : null, pill, tag]), txt, cites(w.s)])]);
      return { w, li, pill, txt, tag };
    });
    const res = el("div", { class: "bp-res", "aria-live": "polite" });
    const tryBtn = el("button", { type: "button", class: "btn primary sm" }, "▶ Let ARTEX try");
    const reset = el("button", { type: "button", class: "btn sm" }, "Reset");
    const tryOut = el("p", { class: "bp-tout", "aria-live": "polite" });
    box.append(
      el("div", { class: "bp-l" }, [
        el("p", { class: "bp-q" }, q),
        el("div", { class: "seg", role: "group", "aria-label": q }, scenBtns),
        el("h4", null, "What you have done"),
        el("ol", { class: "bp-steps" }, steps.map(s => s.li))
      ]),
      el("div", { class: "bp-r" }, [el("h4", null, "Ways in"), el("ul", { class: "bp-ways" }, rows.map(r => r.li)), res, el("div", { class: "bp-act" }, [tryBtn, reset]), tryOut])
    );
    const stateOf = w => {
      if (w.hit && !hit) return "idle";
      if (w.need.every(k => done.has(k))) return "shut";
      if (w.wait && w.need.every(k => k === "boot" || done.has(k))) return "wait";
      return "open";
    };
    function clearTry() {
      tryT.forEach(clearTimeout); tryT = [];
      rows.forEach(r => { r.li.classList.remove("probe", "in", "blocked"); r.tag.textContent = ""; });
      tryOut.textContent = ""; tryBtn.disabled = false;
    }
    function sync() {
      clearTry();
      steps.forEach(s => s.li.classList.toggle("dim", !!s.st.hit && !hit));
      const st = rows.map(r => stateOf(r.w));
      rows.forEach((r, i) => {
        r.li.className = "bp-w s-" + st[i];
        r.pill.textContent = T(PILL[st[i]]);
        r.txt.textContent = T(st[i] === "idle" ? X.idle : r.w[st[i]]);
      });
      const open = st.filter(x => x === "open" || x === "wait").length;
      res.className = "bp-res " + (open ? "bad" : "ok");
      res.textContent = "";
      if (!open) res.append(IC("shield_checkmark"), el("div", null, [
        el("b", null, hit ? "Every way back in that this check covers is closed." : "Both flaws are closed on this server."),
        el("span", null, hit ? "Finish with a full compromise assessment before you restore normal access." : "Verify the updates with Microsoft Defender Vulnerability Management, and keep watching the server.")]));
      else res.append(IC("warning"), el("div", null, [
        el("b", null, N("{0} way in is still open.", "{0} ways in are still open.", open)),
        el("span", null, st.indexOf("wait") >= 0 ? "Restart the server: an installed update isn’t in force until then."
          : st[0] === "open" || st[1] === "open" ? "Install the missing update, then restart the server."
          : "Patched, but not cleaned up: an attacker who got in before the update can still get back in.")]));
    }
    function setScen(h) { hit = h; scenBtns.forEach((b, i) => b.setAttribute("aria-pressed", String((i === 1) === h))); sync(); }
    // The attacker tries every way in that is in play, one after the other, and reports where it got through.
    function attempt(instant) {
      clearTry();
      const st = rows.map(r => stateOf(r.w)), order = rows.map((r, i) => i).filter(i => st[i] !== "idle");
      const gap = instant || reduce ? 0 : 700;
      const later = (fn, ms) => { if (gap) tryT.push(setTimeout(fn, ms)); else fn(); };
      if (gap) tryBtn.disabled = true;
      order.forEach((i, j) => later(() => {
        const r = rows[i];
        r.li.classList.add("probe");
        later(() => { const gets = st[i] !== "shut"; r.li.classList.remove("probe"); r.li.classList.add(gets ? "in" : "blocked"); r.tag.textContent = T(gets ? "Gets in" : "Blocked"); }, gap * 0.6);
      }, j * gap));
      later(() => {
        tryBtn.disabled = false;
        const first = order.find(i => st[i] !== "shut");
        tryOut.className = "bp-tout " + (first != null ? "bad" : "ok");
        tryOut.textContent = first != null ? TF("~ARTEX got back in through: {0}.", T(rows[first].w.n)) : T("ARTEX found no way in through these paths.");
      }, order.length * gap);
    }
    tryBtn.addEventListener("click", () => attempt(false));
    reset.addEventListener("click", () => { done.clear(); steps.forEach(s => { s.cb.checked = false; }); setScen(false); });
    sync();
    hooks.leave.action = clearTry;
    return { qa: async () => {
      const put = (h, ks) => { done.clear(); steps.forEach(s => { s.cb.checked = ks.indexOf(s.st.k) >= 0; if (s.cb.checked) done.add(s.st.k); }); setScen(h); };
      for (const [h, ks] of [[false, []], [false, ["net", "iis"]], [false, ["net", "iis", "boot"]], [true, ["net", "iis", "boot"]], [true, ["net", "iis", "boot", "keys", "clean"]], [true, ["net"]]]) {
        put(h, ks); attempt(true); await new Promise(r => setTimeout(r, 30));
      }
      put(false, []);
    } };
  }

  /* If you're already compromised: three moves, in order (Microsoft's Detection and Response Team). Ticks aren't saved. */
  function renderRecover() {
    const box = $("[data-r=recover]"), X = A.RECOVER; if (!box || !X) return;
    const total = X.reduce((n, m) => n + m.i.length, 0), boxes = [];
    const fill = el("span"), prog = el("p", { class: "ir-prog", "aria-live": "polite" });
    const cols = X.map((m, mi) => {
      const sec = el("section", { class: "card ir-m" }, [
        el("div", { class: "card-head" }, [tile(m.ic, "sm " + ["atk", "vio", "def"][mi]), el("div", { class: "n" }, String(mi + 1))]),
        el("h3", null, m.h),
        el("ul", { class: "ir-list" }, m.i.map((t, ti) => {
          const id = "ir-" + mi + "-" + ti, cb = el("input", { type: "checkbox", id });
          cb.addEventListener("change", upd); boxes.push(cb);
          return el("li", null, [cb, el("label", { for: id }, t)]);
        }))
      ]);
      sec.setAttribute("aria-label", TF("~Move {0}: {1}", mi + 1, T(m.h)));
      return sec;
    });
    const clear = el("button", { type: "button", class: "btn sm" }, "Clear ticks");
    clear.addEventListener("click", () => { boxes.forEach(b => { b.checked = false; }); upd(); });
    box.append(el("div", { class: "ir-cols" }, cols), el("div", { class: "ir-foot" }, [el("div", { class: "meter ir-meter", "aria-hidden": "true" }, fill), prog, clear]));
    function upd() {
      const n = boxes.filter(b => b.checked).length;
      fill.style.width = (n / total * 100) + "%";
      prog.textContent = TF("~{0} of {1} done", n, total);
      boxes.forEach(b => b.closest("li").classList.toggle("done", b.checked));
    }
    upd();
  }

  /* Defend: the six Secure Now initiatives Microsoft pointed to on 11 December 2026, mapped to the layers above (this site's reading). */
  function renderSecureNow() {
    const box = $("[data-r=securenow]"); if (!box || !A.SECURE_NOW) return;
    A.SECURE_NOW.forEach((s, i) => box.appendChild(el("article", { class: "card sn-c" }, [
      el("div", { class: "card-head" }, [tile(s.ic, "sm " + ["vio", "def", "atk"][i % 3]), el("h3", { translate: "no" }, s.n)]),
      el("p", null, s.p),
      el("div", { class: "sn-lay" }, [el("span", { class: "sn-k" }, "Strengthens"), ...s.lay.map(l => el("a", { class: "chip def", href: "#defend-" + l }, [IC("shield_checkmark"), LAYER_NAME(l)]))]),
      el("ul", { class: "sn-links" }, s.l.map(([n, u]) => el("li", null, el("a", { href: u, target: "_blank", rel: "noopener" }, [n, " ↗"]))))
    ])));
  }

  /* ---------- boot ---------- */
  function boot() {
    initTheme(); initTabs();
    renderTakeaways(); renderThenNow(); renderNumbers(); renderTimeline(); renderActors(); renderActorMap();
    renderLoop(); renderTools(); renderDoors(); renderChain();
    renderSigns(); renderClock(); renderTelemetry(); renderDetections(); renderHunts(); renderAppendix();
    renderLayers(); renderSecureNow(); renderPerception(); renderWeek(); renderPlan(); renderReady(); renderLeaders(); renderRecover();
    const patch = renderPatch();
    if (window.ARTEX_SIM) {
      window.ARTEX_SIM.init($("#sim"), k => { if (history.replaceState) history.replaceState(null, "", "#simulate-" + k); });
      hooks.leave.simulate = () => window.ARTEX_SIM.stop();
    }
    renderDisruption();
    const race = renderRace(), sig = renderSignals();
    // Every interactive state of the Simulation tab's newest components, for the translation recorder and the QA harness.
    window.SITE_QA = window.SITE_QA || {};
    window.SITE_QA.simulate = async () => { if (race) await race.qa(); if (sig) await sig.qa(); };
    window.SITE_QA.action = async () => { if (patch) await patch.qa(); };
    renderSources();
    renderPager();
    route();
    // Keep every tab visible in every language: re-check after translation, fonts and resizes.
    let fitT = 0;
    fitTabs();
    document.addEventListener("DOMContentLoaded", fitTabs);
    window.addEventListener("load", fitTabs);
    window.addEventListener("resize", () => { clearTimeout(fitT); fitT = setTimeout(fitTabs, 120); });
  }
  // Tighten the tabs when their labels run long, and give them a row of their own if that is not enough.
  function fitTabs() {
    const top = $(".top"), tabs = $(".tabs");
    if (!top || !tabs) return;
    top.classList.remove("tight", "two-row");
    if (tabs.scrollWidth > tabs.clientWidth + 1) top.classList.add("tight");
    if (tabs.scrollWidth > tabs.clientWidth + 1 && window.innerWidth > 640) top.classList.add("two-row");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
