/* Learning site: core. Helpers, routing, theme, citations, the sources list and the Microsoft Learn index, plus small
   shared components (chevrons, KQL highlighting, copy buttons). Topic code in assets/js/app.js registers renderers with
   SITE_CORE.render(fn) and calls SITE_CORE.boot() as its last line, so everything is drawn before motion.js runs.
   Vanilla JS, no external dependencies. Content lives in window.SITE (assets/js/data.js). */
(function () {
  "use strict";
  const S = window.SITE || {};
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STORE = document.documentElement.getAttribute("data-store") || "learning";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- translation hooks (assets/js/i18n.js) ---------- */
  // T: exact text. TF: formats ("~" keys) for text built from numbers or lists; pass values that are already translated.
  // N: plural pairs, N(one, many, count), where one and many are format strings with {0}.
  const T = s => (window.SITE_T ? window.SITE_T(s) : s);
  const TF = (k, ...a) => (window.SITE_TF ? window.SITE_TF(k, ...a) : k.replace(/^~/, "").replace(/\{(\d)\}/g, (_, n) => a[n]));
  const N = (one, many, n) => TF("~" + (n === 1 ? one : many), n);
  const READ_ATTR = { title: 1, "aria-label": 1, placeholder: 1, alt: 1 };
  // el(tag, attrs, kids): text kids and readable attributes are translated as they are created.
  // attrs.translate === "no" keeps the element's own text English (product UI chrome, names, queries).
  const el = (tag, attrs, kids) => {
    const e = document.createElement(tag);
    const tr = attrs && attrs.translate === "no" ? (s => s) : T;
    if (attrs) for (const k in attrs) { if (attrs[k] != null) e.setAttribute(k, READ_ATTR[k] ? tr(String(attrs[k])) : attrs[k]); }
    if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(c => { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(tr(c)) : c); });
    return e;
  };
  const sv = (tag, attrs) => {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    return e;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(STORE + "-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(STORE + "-" + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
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
  // Flags from flag-icons (MIT), assets/img/flags/<cc>.svg. Decorative: the country name always sits next to the flag.
  const FLAG = cc => el("img", { class: "flag", src: "assets/img/flags/" + cc.toLowerCase() + ".svg", alt: "", width: "20", height: "15", decoding: "async" });
  const h4i = (icon, text) => el("h4", null, [IC(icon), text]);

  /* ---------- citations: <span data-cite="key1,key2"> in markup, cites([...]) in code ---------- */
  const USED = new Set();
  function cites(keys) {
    const span = el("span", { class: "cites" });
    (keys || []).forEach(k => {
      const s = (S.SOURCES || {})[k]; if (!s) { console.warn("Unknown source key", k); return; }
      USED.add(k);
      span.appendChild(el("a", { class: "cite", href: s.u, target: "_blank", rel: "noopener", title: s.pub + ": " + s.t + " (" + s.d + ")" }, (S.SHORT || {})[k] || s.pub));
    });
    return span;
  }

  /* ---------- tabs and routing: #tab, #tab-section (scrolls to id "tab-section" or "section"), #about ---------- */
  let TABS = [], current = null;
  const hooks = { enter: {}, leave: {} };
  const ALIASES = S.ALIASES || {};          // renamed tabs keep old links working: { oldTab: "newTab" }
  const ONE_ADDRESS = S.ONE_ADDRESS || [];  // tabs whose URL stays "#tab" whatever section a link points to

  function show(tab) {
    if (tab === current) return false;
    if (current && hooks.leave[current]) hooks.leave[current]();
    // The new page slides in from the direction of travel: forward from the right, back from the left (see .panel in the CSS).
    if (current) document.documentElement.dataset.dir = TABS.indexOf(tab) < TABS.indexOf(current) ? "back" : "fwd";
    TABS.forEach(t => {
      const on = t === tab, b = $("#t-" + t), p = $("#p-" + t);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      p.hidden = !on;
    });
    current = tab;
    if (hooks.enter[tab]) hooks.enter[tab]();
    return true;
  }

  function route() {
    let h = decodeURIComponent((location.hash || "#" + TABS[0]).slice(1));
    Object.keys(ALIASES).forEach(o => { if (h === o || h.indexOf(o + "-") === 0) h = ALIASES[o] + h.slice(o.length); });
    let tab = h, sub = null;
    if (h === "about") { tab = TABS[TABS.length - 1]; sub = "about"; }
    else { const t = TABS.find(x => h.indexOf(x + "-") === 0); if (t) { tab = t; sub = h.slice(t.length + 1); } }
    if (!TABS.includes(tab)) { tab = TABS[0]; sub = null; }
    if (ONE_ADDRESS.includes(tab) && location.hash !== "#" + tab) history.replaceState(null, "", "#" + tab);
    const changed = show(tab);
    if (hooks.sub && sub) hooks.sub(tab, sub);
    const target = sub && (document.getElementById(tab + "-" + sub) || document.getElementById(sub));
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        if (target.classList.contains("flashable")) { target.classList.add("flash"); setTimeout(() => target.classList.remove("flash"), 1800); }
      }, 60);
    } else if (changed) {
      // A new page starts at its top at once; a long smooth scroll under the incoming page would look like flying.
      const top = $("#main").getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    }
  }

  function initTabs() {
    TABS = $$(".tabs [role=tab]").map(b => b.dataset.tab);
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
    // <a data-go="tab"> switches tab without a section; <a href="#tab" data-jump="id"> scrolls without changing the address.
    document.addEventListener("click", e => {
      const a = e.target.closest("a[data-jump]"), t = a && document.getElementById(a.dataset.jump);
      if (!t || a.getAttribute("href") !== location.hash) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  }

  function initTheme() {
    const b = $("[data-r=theme]"); if (!b) return;
    const sync = () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      b.setAttribute("aria-label", T(dark ? "Switch to light theme" : "Switch to dark theme"));
      b.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
    };
    b.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(STORE + "-theme", next); } catch (e) { /* storage unavailable */ }
      sync();
    });
    sync();
  }

  /* ---------- shared components ---------- */
  const mixHex = (a, b, t) => "#" + [1, 3, 5].map(k => Math.round(parseInt(a.substr(k, 2), 16) * (1 - t) + parseInt(b.substr(k, 2), 16) * t).toString(16).padStart(2, "0")).join("");
  // Chevron strip (kill chains, MITRE ATT&CK tactics, process stages). items: [{ ic, label, sub, c (colour), title, cls }].
  // Wrap the box in .chain; the first chevron has a flat left side (.chain button:first-of-type).
  function chevrons(box, items, onPick) {
    const btns = items.map(it => {
      const b = el("button", { type: "button", "aria-pressed": "false", class: it.cls || null, title: it.title || null }, [el("span", { class: "ct", "aria-hidden": "true" }, IC(it.ic)), el("span", null, it.label), el("small", null, it.sub)]);
      if (it.c) b.style.setProperty("--c", it.c);
      b.addEventListener("click", () => onPick(it, b));
      box.appendChild(b); return b;
    });
    return { btns, press: on => btns.forEach(b => b.setAttribute("aria-pressed", b === on ? "true" : "false")) };
  }
  // Colour for item i of n along the brand attacker gradient (violet to coral).
  const stageColor = (i, n) => mixHex("#7347b2", "#eb483f", n > 1 ? i / (n - 1) : 0);

  // KQL highlighting for <pre class="kql">. Queries stay English (pre and code are never translated).
  const KQL_KW = new Set(["let", "union", "where", "summarize", "project", "project-away", "extend", "order", "by", "asc", "desc", "and", "or", "in", "in~", "has", "has_any", "contains", "startswith", "kind", "isfuzzy", "withsource", "true", "false", "join", "on", "top", "take", "distinct", "mv-expand", "parse", "render"]);
  const KQL_FN = new Set(["dynamic", "datetime", "ago", "count", "countif", "dcount", "make_set", "make_list", "bin", "min", "max", "now", "todatetime", "coalesce", "tostring", "toint", "isnotempty", "isempty", "strcat", "split", "tolower", "arg_max", "arg_min", "take_any", "replace_regex", "datetime_diff", "toscalar"]);
  function kql(q) {
    const code = el("code"), re = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|([A-Za-z_][\w-]*~?)|(\d+(?:\.\d+)?[dhm]?)|([\s\S])/g;
    let m, buf = "";
    const flush = () => { if (buf) { code.appendChild(document.createTextNode(buf)); buf = ""; } };
    const span = (c, t) => { flush(); const s = document.createElement("span"); s.className = c; s.textContent = t; code.appendChild(s); };
    while ((m = re.exec(q))) {
      if (m[1]) span("k-c", m[1]);
      else if (m[2]) span("k-s", m[2]);
      else if (m[3]) { const w = m[3]; if (KQL_KW.has(w)) span("k-k", w); else if (KQL_FN.has(w)) span("k-f", w); else if (/^(_Im_\w+|\w+(Events|Logs|Info|_CL)|IntuneDevices)$/.test(w)) span("k-t", w); else buf += w; }
      else if (m[4]) span("k-n", m[4]);
      else buf += m[5];
    }
    flush();
    return code;
  }
  function copyBtn(text, lab) {
    const b = el("button", { type: "button", class: "btn sm", "data-swap-ignore": "" });
    const set = (ic, t) => { b.textContent = ""; b.append(IC(ic), T(t)); };
    set("copy", lab || "Copy");
    b.addEventListener("click", () => {
      const done = ok => { set(ok ? "checkmark" : "copy", ok ? "Copied" : "Select the text to copy"); setTimeout(() => set("copy", lab || "Copy"), 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => done(true), () => done(false)); else done(false);
    });
    return b;
  }
  // Count a number up when it scrolls into view (respects reduced motion). The final value is set at once for screen readers.
  function countUp(node, to, fmt) {
    const f = fmt || (v => Math.round(v).toLocaleString("en-US"));
    node.setAttribute("aria-label", f(to));
    if (reduce || !("IntersectionObserver" in window)) { node.textContent = f(to); return; }
    node.textContent = f(0);
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now(), d = 1100;
      const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); node.textContent = f(to * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: .4 });
    io.observe(node);
  }

  /* ---------- sources and the Microsoft Learn index (Sources tab, container [data-r=sources]) ---------- */
  const isLearn = u => /^https:\/\/learn\.microsoft\.com\//.test(u);
  // Display order follows LEARN_CATS; LEARN_RULES are checked in order and the first match wins. Override in data.js.
  const LEARN_CATS = S.LEARN_CATS || [
    { k: "entra", n: "Microsoft Entra", d: "Identity, access and app governance", ic: "p:entra-id" },
    { k: "intune", n: "Microsoft Intune", d: "Endpoint management", ic: "p:intune" },
    { k: "defender", n: "Microsoft Defender", d: "XDR, endpoints, identities, cloud apps, cloud and exposure management", ic: "shield_checkmark" },
    { k: "purview", n: "Microsoft Purview", d: "Data security, compliance and audit", ic: "document_search" },
    { k: "sentinel", n: "Microsoft Sentinel", d: "SIEM, hunting and automation", ic: "p:sentinel" },
    { k: "copilot", n: "Microsoft Security Copilot", d: "AI agents for everyday security work", ic: "bot_sparkle" },
    { k: "m365", n: "Microsoft 365 and Microsoft 365 Copilot", d: "Productivity apps, Copilot and admin controls", ic: "chat_sparkle" },
    { k: "perception", n: "Microsoft Perception", d: "Agentic security", ic: "sparkle" },
    { k: "azure", n: "Azure", d: "Network, platform and AI service controls", ic: "cloud" },
    { k: "zt", n: "Zero Trust guidance", d: "Microsoft’s deployment guidance", ic: "shield_lock" },
    { k: "other", n: "Other Microsoft Learn pages", d: "", ic: "document_text" }
  ];
  const LEARN_RULES = (S.LEARN_RULES || [
    ["copilot", "security-copilot|/copilot/security/"],
    ["perception", "/agentic-security/"],
    ["sentinel", "/sentinel/"],
    ["intune", "/intune/"],
    ["purview", "/purview/"],
    ["entra", "/entra/|/graph/"],
    ["defender", "/defender-|/security-exposure-management/|/external-attack-surface-management/"],
    ["m365", "/microsoft-365|/copilot/|/sharepoint/|/exchange/|/microsoftteams/"],
    ["zt", "/zero-trust/"],
    ["azure", "/azure/"]
  ]).map(([k, re]) => [k, re instanceof RegExp ? re : new RegExp(re)]);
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
    (S.LEARN_MORE || []).forEach(([n, t, u, ic]) => add(n, t, u, ic));
    Object.keys(S.SOURCES || {}).forEach(k => { const s = S.SOURCES[k]; if (USED.has(k) && isLearn(s.u)) add(s.t, TF("~Cited as a source · {0}", s.d.replace(/^Updated/, "updated")), s.u, null); });
    if (!items.length) return;
    const groups = LEARN_CATS.map(c => ({ c, list: items.filter(it => it.c === c.k) })).filter(g => g.list.length);
    box.appendChild(el("h3", null, "Microsoft Learn pages referenced"));
    box.appendChild(el("p", { class: "sub" }, TF("~All {0} Microsoft Learn pages this site links to, grouped by solution. Features marked Preview can change; check licensing and availability for your own tenant.", items.length)));
    box.appendChild(el("nav", { class: "lx-nav", "aria-label": "Jump to a solution" }, groups.map(({ c, list }) =>
      el("a", { class: "chip", href: "#" + TABS[TABS.length - 1] + "-learn-" + c.k }, [IC(c.ic), c.n, el("span", { class: "lx-n", "aria-label": N("{0} page", "{0} pages", list.length) }, String(list.length))]))));
    // Two balanced columns that keep reading order.
    const w = g => g.list.length + 2, total = groups.reduce((s, g) => s + w(g), 0);
    let acc = 0, split = groups.length;
    for (let i = 0; i < groups.length; i++) { if (acc + w(groups[i]) / 2 > total / 2) { split = i; break; } acc += w(groups[i]); }
    const cols = [el("div", { class: "lx-col" }), el("div", { class: "lx-col" })];
    groups.forEach(({ c, list }, i) => {
      cols[i < split ? 0 : 1].appendChild(el("section", { class: "card lx-cat flashable", id: "learn-" + c.k, "aria-labelledby": "lxh-" + c.k }, [
        el("div", { class: "lx-h" }, [
          tile(c.ic, isProd(c.ic) ? "sm" : "sm def"),
          el("div", null, [el("h4", { id: "lxh-" + c.k }, [c.n, c.pv ? el("span", { class: "pv" }, "Preview") : null]), c.d ? el("p", null, c.d) : null]),
          el("span", { class: "lx-c" }, N("{0} page", "{0} pages", list.length))
        ]),
        el("ul", null, list.map(it => el("li", null, [badge(it.ic || c.ic), el("div", null, [el("a", { href: it.u, target: "_blank", rel: "noopener" }, it.n), it.t ? el("small", null, it.t) : null])])))
      ]));
    });
    box.appendChild(el("div", { class: "lx" }, cols));
  }
  function renderSources() {
    $$("[data-cite]").forEach(s => s.replaceWith(cites(s.getAttribute("data-cite").split(","))));
    const box = $("[data-r=sources]"); if (!box) return;
    // SOURCE_GROUPS: [["Government advisories", ["cisa", ...]], ...]. Only cited sources are listed; Learn pages go to the index.
    (S.SOURCE_GROUPS || [["Sources", Object.keys(S.SOURCES || {})]]).forEach(([h, keys]) => {
      const ks = keys.filter(k => S.SOURCES[k] && USED.has(k) && !isLearn(S.SOURCES[k].u)); if (!ks.length) return;
      box.appendChild(el("h3", null, h));
      box.appendChild(el("ol", null, ks.map(k => { const s = S.SOURCES[k]; return el("li", null, [el("span", { class: "pub" }, s.pub + ". "), el("a", { href: s.u, target: "_blank", rel: "noopener" }, s.t), (/[.!?…]$/.test(s.t) ? " " : ". ") + s.d + "."]); })));
    });
    renderLearn(box);
  }

  /* ---------- header fit: tighten the tabs when labels run long, and give them their own row if that is not enough ---------- */
  function fitTabs() {
    const top = $(".top"), tabs = $(".tabs");
    if (!top || !tabs) return;
    top.classList.remove("tight", "two-row");
    if (tabs.scrollWidth > tabs.clientWidth + 1) top.classList.add("tight");
    if (tabs.scrollWidth > tabs.clientWidth + 1 && window.innerWidth > 640) top.classList.add("two-row");
  }

  /* ---------- boot ---------- */
  const renderers = [];
  let booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    initTheme(); initTabs();
    renderers.forEach(fn => { try { fn(); } catch (e) { console.error("Renderer failed:", fn.name || fn, e); } });
    renderSources();
    route();
    let fitT = 0;
    fitTabs();
    document.addEventListener("DOMContentLoaded", fitTabs);
    window.addEventListener("load", fitTabs);
    window.addEventListener("resize", () => { clearTimeout(fitT); fitT = setTimeout(fitTabs, 120); });
  }

  window.SITE_CORE = {
    S, reduce, $, $$, el, sv, T, TF, N, store, IC, isProd, tile, badge, FLAG, h4i, cites, chevrons, stageColor, mixHex, kql, copyBtn, countUp,
    hooks, show, route, boot,
    render: fn => { if (booted) fn(); else renderers.push(fn); }
  };
  // Fallback if app.js forgets to call boot().
  document.addEventListener("DOMContentLoaded", boot);
})();
