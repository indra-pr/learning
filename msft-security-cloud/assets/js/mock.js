/* Cloud, secured: click-through product mock-ups (Defender coverage, regulatory compliance).
   Drawn for this site after the real Azure portal and Microsoft Defender portal, in light and dark.
   Fictional names and numbers; no prices. */
(function () {
  "use strict";
  const C = window.SITE_CORE; if (!C) return;
  const S = C.S, { $, el, T, TF, IC, cites, reduce, hooks } = C;

  Object.assign(S.SOURCES, {
    mkCompDash: { pub: "Microsoft Learn", t: "Improve regulatory compliance", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/regulatory-compliance-dashboard" },
    mkAssignStd: { pub: "Microsoft Learn", t: "Assign regulatory compliance standards", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/assign-regulatory-compliance-standards" },
    mkPlansDp: { pub: "Microsoft Learn", t: "Manage cloud security plans in the Defender portal", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-portal/manage-plans-defender-portal" }
  });
  Object.assign(S.SHORT, { mkCompDash: "Learn: compliance dashboard", mkAssignStd: "Learn: assign standards", mkPlansDp: "Learn: manage plans" });

  const ui = (tag, cls, kids, attrs) => el(tag, Object.assign({ class: cls || null, translate: "no" }, attrs || {}), kids);

  /* ---------- window chrome ---------- */
  function chrome(app, o) {
    const win = ui("div", "mk-win app-" + app, null, { role: "group", "aria-label": T(o.label) });
    win.append(ui("div", "mk-top", [ui("span", "mk-waffle", IC("grid_dots")), ui("b", null, app === "azure" ? "Microsoft Azure" : "Microsoft Defender"), ui("span", "mk-search", [IC("search"), "Search"]), ui("span", "mk-top-r", [IC("alert"), IC("settings"), ui("span", "mk-av", "CA")])]));
    // Same rail rhythm as the ARTEX mock-up: Home, divider, pinned pages, divider, Show navigation
    const railItems = [["home", "Home"], ["shield_checkmark", "Cloud"], ["data_trending", "Cost"], ["settings", "Settings"]].map(([i, n], k) => ui("span", k === (o.railOn != null ? o.railOn : 2) ? "on" : null, [IC(i), n]));
    const main = ui("div", "mk-main"), rail = app === "defender" ? ui("div", "mk-rail", [railItems[0], ui("i", "mk-rail-d")].concat(railItems.slice(1), [ui("i", "mk-rail-d"), ui("span", "mk-rail-nav", [IC("panel_left_expand"), "Show navigation"])])) : null;
    const body = ui("div", "mk-body");
    if (rail) main.append(rail);
    main.append(body);
    win.append(main);
    return { win, body };
  }

  /* An Azure portal blade: breadcrumb, title, resource menu and command bar. */
  function blade(st, title, menuOn, cmds, content) {
    const menu = ui("div", "mk-menu", [ui("span", "mk-msearch", [IC("search"), "Search"]), ui("small", null, "General")].concat(
      [["Overview", "shield_checkmark"], ["Recommendations", "list"], ["Attack path analysis", "branch_fork"], ["Security alerts", "alert"], ["Inventory", "cube"], ["Regulatory compliance", "clipboard_task"], ["Environment settings", "settings"]].map(([n, i]) =>
        ui("span", "mk-mi" + (n === menuOn ? " on" : ""), [IC(i), n], { "data-t": "menu:" + n }))));
    return [
      ui("div", "mk-crumb", "Home  ›  Microsoft Defender for Cloud"),
      ui("div", "mk-title", [ui("span", "mk-tic", IC("shield_checkmark")), ui("div", null, [ui("h5", null, "Microsoft Defender for Cloud | " + title, { "data-t": "title" }), ui("small", null, "Showing 5 subscriptions")])]),
      ui("div", "mk-split", [menu, ui("div", "mk-pane", [ui("div", "mk-cmd", cmds.map(([n, i, t]) => ui("span", "mk-cb", [IC(i), n], { "data-t": t || null })))].concat(content))])
    ];
  }

  /* ---------- the guided click-through engine ---------- */
  function mount(box, spec) {
    if (!box) return null;
    const { win, body } = chrome(spec.app, spec);
    const cur = ui("span", "mk-cur", null, { "aria-hidden": "true" });
    cur.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M5 3l14 8-6.2 1.6L9.5 19z" class="mk-cur-p"/></svg>';
    win.append(cur);
    const cap = el("div", { class: "mk-cap", "aria-live": "polite" });
    const back = el("button", { type: "button", class: "btn sm" }, "← Back");
    const next = el("button", { type: "button", class: "btn sm primary" }, "Next →");
    const play = el("button", { type: "button", class: "btn sm", "aria-pressed": "false" }, "▶ Play all");
    const dots = el("div", { class: "mk-dots" }, spec.steps.map((s, i) => { const b = el("button", { type: "button", "aria-label": TF("~Step {0}: {1}", i + 1, T(s.t)) }); b.addEventListener("click", () => go(i)); return b; }));
    box.append(el("div", { class: "mkx" }, [el("div", { class: "mk-stage" }, win), el("div", { class: "mk-side" }, [cap, el("div", { class: "mk-ctl" }, [back, next, play]), dots])]),
      el("p", { class: "note mk-note" }, "Illustration, not a screenshot. Drawn for this site after the real product; names and numbers are fictional."));
    let at = 0, timer = null, st = null;
    function stateAt(i) { const s = spec.state(); for (let k = 0; k <= i; k++) if (spec.steps[k].act) spec.steps[k].act(s); return s; }
    function go(i) {
      at = Math.max(0, Math.min(spec.steps.length - 1, i));
      const step = spec.steps[at];
      st = stateAt(at);
      if (spec.keep) spec.keep(st);
      body.textContent = "";
      body.append.apply(body, [].concat(spec.screens[step.screen](st)));
      const tgt = [].concat(step.target).map(k => body.querySelector('[data-t="' + k + '"]')).find(n => n && n.offsetParent) || null;
      body.querySelectorAll(".mk-hl").forEach(n => n.classList.remove("mk-hl"));
      if (tgt) { tgt.classList.add("mk-hl"); tgt.addEventListener("click", onTarget); }
      place(tgt);
      cap.textContent = "";
      cap.append(el("p", { class: "mk-k" }, TF("~Step {0} of {1}", at + 1, spec.steps.length)), el("h4", null, step.t), el("p", null, [step.cap + " ", cites(step.s || spec.s)]));
      [...dots.children].forEach((d, k) => { if (k === at) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current"); });
      back.disabled = at === 0; next.disabled = at === spec.steps.length - 1;
    }
    function onTarget(e) { e.preventDefault(); if (at < spec.steps.length - 1) go(at + 1); }
    function place(tgt) {
      requestAnimationFrame(() => {
        const w = win.getBoundingClientRect();
        let x = w.width * .5, y = w.height * .5;
        if (tgt && tgt.offsetParent) { const r = tgt.getBoundingClientRect(); x = r.left - w.left + Math.min(r.width * .5, 60); y = r.top - w.top + r.height * .6; }
        cur.classList.toggle("instant", !!reduce);
        cur.style.transform = "translate(" + Math.round(x) + "px, " + Math.round(y) + "px)";
        cur.classList.remove("tap"); void cur.offsetWidth; cur.classList.add("tap");
      });
    }
    function stop() { if (timer) clearInterval(timer); timer = null; play.setAttribute("aria-pressed", "false"); play.textContent = T("▶ Play all"); }
    back.addEventListener("click", () => { stop(); go(at - 1); });
    next.addEventListener("click", () => { stop(); go(at + 1); });
    play.addEventListener("click", () => {
      if (timer) { stop(); return; }
      if (at === spec.steps.length - 1) go(0);
      play.setAttribute("aria-pressed", "true"); play.textContent = T("❚❚ Pause");
      timer = setInterval(() => { if (at >= spec.steps.length - 1) stop(); else go(at + 1); }, 3200);
    });
    window.addEventListener("resize", () => place(body.querySelector(".mk-hl")));
    go(0);
    return { go, stop, n: spec.steps.length, at: () => at };
  }

  /* ---------- 1. Defender coverage: Environments management in the Microsoft Defender portal (preview, Azure environments).
     Drawn after the screenshots on Microsoft Learn's "Manage cloud security plans in the Defender portal"; plan unit ratios are left out. */
  const ENVS = [
    ["corp", "Contoso Corporate", "Azure management group", "part", "Azure", true],
    ["prod", "Contoso Production", "Azure subscription", "full", "Defender (All capabilities)"],
    ["retail", "Contoso Retail", "Azure subscription", "part", "Defender (plans only)"],
    ["dev", "Contoso Dev/Test", "Azure subscription", "none", "Azure"],
    ["data", "Contoso Analytics", "Azure subscription", "part", "Azure"]
  ];
  const EN = { full: ["checkmark_circle", "Full"], part: ["circle_half_fill", "Partial"], none: ["warning", "None"] };
  const seg = c => ui("span", "mk-seg", [["f", c[0]], ["p", c[1]], ["n", c[2]]].filter(x => x[1] > 0).map(([k, v]) => { const i = ui("i", k, null); i.style.flexGrow = v; return i; }));
  function envPage(st) {
    const rows = ENVS.map(r => (st.saved && r[0] === "dev") ? [r[0], r[1], r[2], "part", "Defender (plans only)"] : r);
    const subs = rows.filter(r => !r[5]);
    const tot = ["full", "part", "none"].map(k => subs.filter(r => r[3] === k).length);
    const nav = (n, on) => ui("span", "mk-mi" + (on ? " on" : ""), n, on ? { "data-t": "nav:env" } : null);
    return [
      ui("div", "mk-crumb", "Settings  ›  Cloud Security"),
      ui("div", "mk-split", [
        ui("div", "mk-menu mk-snav", [ui("small", null, "Setup & management"), nav("Global enablement"), nav("Global configurations"), nav("Connectors"), nav("Environments", true),
          ui("small", null, "Servers security"), nav("Onboard and manage"), nav("Usage and licenses")]),
        ui("div", "mk-pane", [
          ui("div", "mk-dtitle", [ui("h5", null, "Environments management", { "data-t": "envtitle" }), ui("small", null, "Configure settings and enable Cloud Security plans on connected environments")]),
          ui("div", "mk-tabs", ["All", "Groups", "Environments"].map((n, i) => ui("span", i ? null : "on", n))),
          ui("div", "mk-covsum", [
            ui("div", "mk-tot", [ui("small", null, "Total subscriptions"), ui("b", null, String(subs.length))]),
            ui("div", "mk-covc", [ui("small", null, "Connected subscriptions coverage"), seg(tot),
              ui("span", "mk-leg", [ui("span", "f", "Full (" + tot[0] + ")"), ui("span", "p", "Partial (" + tot[1] + ")"), ui("span", "n", "None (" + tot[2] + ")")])], { "data-t": "covbar" })
          ]),
          tot[2] ? ui("div", "mk-banner warn", [IC("warning"), "Enable cloud security plans for " + tot[2] + " environment to ensure full protection."]) : null,
          ui("div", "mk-cmd", [ui("span", "mk-cb", [IC("list"), "Bulk edit plans"]), ui("span", "mk-cb", [IC("arrow_download"), "Export"])]),
          ui("div", "mk-tw", ui("div", "mk-tb mk-envs", [ui("div", "mk-tr mk-th", [ui("span", null, "Name"), ui("span", null, "Plans enablement"), ui("span", null, "Managed in", { "data-t": "col:managed" }), ui("span", null, "Subscriptions coverage")])].concat(
            rows.map(([k, n, type, en, man, grp]) => ui("div", "mk-tr", [
              ui("span", null, [ui("b", null, n), ui("small", null, type)]),
              ui("span", "mk-en " + en, [IC(EN[en][0]), EN[en][1]]),
              ui("span", null, man),
              ui("span", "mk-sc", grp ? [seg(tot), String(subs.length)] : "—")
            ], { "data-t": "row:" + k })))))
        ])
      ])
    ];
  }
  /* A side sheet over the dimmed Environments page. */
  const sheet = (st, title, sub, body, foot) => ui("div", "mk-ov", [ui("div", "mk-ov-bg", envPage(st), { "aria-hidden": "true" }),
    ui("div", "mk-sheet", [ui("div", "mk-sh-h", [ui("h5", null, title), ui("small", null, sub)]), ui("div", "mk-sh-b", body), ui("div", "mk-sh-f", foot)])]);
  const chk = (on, b, s, attrs, cls) => ui("div", "mk-chk" + (on ? " on" : "") + (cls ? " " + cls : ""), [ui("i", null, null), ui("div", null, [ui("b", null, b), ui("small", null, s)])], attrs);
  const PLANS = [
    ["Posture Management (1 plans)"],
    ["cspm", "CSPM", "shield_checkmark", "", true],
    ["Cloud Workload Protection (10 plans)"],
    ["servers", "Servers", "server", "Plan 2", true],
    ["containers", "Containers", "cube", "", false],
    ["databases", "Databases", "database", "", true],
    ["storage", "Storage", "storage", "", false],
    ["kv", "Key Vaults", "key", "", false],
    ["ai", "AI Services", "bot_sparkle", "", false]
  ];
  const COV = {
    app: "defender", railOn: 3, label: "Illustration of Environments management in the Microsoft Defender portal", s: ["mkPlansDp"],
    state: () => ({ dwu: false, plans: false, saved: false }),
    screens: {
      env: envPage,
      transfer: st => sheet(st, "Transfer to Defender", "Contoso Dev/Test · Azure subscription", [
        ui("p", "mk-sub", "Choose what moves from the Azure portal to the Defender portal."),
        chk(st.dwu, "DWU", "Plan enablement moves to the Defender portal and uses Defender Workload Unit (DWU) billing. Other capabilities stay in the Azure portal.", { "data-t": "dwu" }),
        chk(false, "Management", "Also moves all supported cloud security capabilities to the Defender portal. Available after you select DWU.", null, st.dwu ? null : "off"),
        ui("div", "mk-banner", [IC("info"), "Resource-level plan settings aren’t kept: plans apply to the whole management group or subscription."])
      ], [ui("span", "mk-btn pri", "Continue", { "data-t": "continue" }), ui("span", "mk-btn", "Cancel")]),
      edit: st => sheet(st, "Contoso Dev/Test - Edit plans", "Azure subscription", [
        ui("div", "mk-banner", [IC("info"), "Configuration changes may take a few minutes to propagate to descendant environments."]),
        ui("div", "mk-pl mk-plh", [ui("span", null, "Security plan"), ui("span", null, "Enablement"), ui("span", null, "Enforcement")])
      ].concat(PLANS.map(p => {
        if (p.length === 1) return ui("small", "mk-plg", p[0]);
        const [k, n, ic, det, turn] = p, on = st.plans && turn;
        return ui("div", "mk-pl", [ui("span", null, [IC(ic), ui("b", null, n), det ? ui("small", null, det) : null]),
          ui("span", "mk-dd " + (on ? "en" : "un"), [IC(on ? "checkmark_circle" : "circle"), on ? "Enabled" : "Unconfigured (Inherit)", IC("chevron_down")], { "data-t": "plan:" + k }),
          ui("span", "mk-lock", IC("lock_open"))]);
      }), [
        ui("small", "mk-more", "+ 4 more plans"),
        chk(false, "Start a 30-day free trial for all plans on this subscription", "Applies from now on and can be changed.", { "data-t": "trial" }, "trial")
      ]), [ui("span", "mk-btn pri", "Save and apply", { "data-t": "save" }), ui("span", "mk-btn", "Cancel")])
    },
    steps: [
      { screen: "env", target: ["nav:env", "envtitle"], t: "Environments management", cap: "In the Microsoft Defender portal, go to Cloud security, then Define Cloud Security plans, then View environments. It lists your connected Azure management groups and subscriptions. This experience is in preview and covers Azure commercial environments." },
      { screen: "env", target: "covbar", t: "Coverage at a glance", cap: "The coverage bar counts subscriptions with full, partial or no cloud security plans, and a banner flags environments that have none." },
      { screen: "env", target: "col:managed", t: "Where each environment is managed", cap: "Azure means plans and billing stay in the Azure portal. Defender (plans only) means DWU billing, with plans managed in the Defender portal. Defender (All capabilities) moves every supported capability." },
      { screen: "env", target: "row:dev", t: "Spot the gap", cap: "Contoso Dev/Test has no plans and is still managed in Azure. Select an environment to see coverage across its hierarchy." },
      { screen: "transfer", target: "dwu", t: "Transfer it to the Defender portal", cap: "Editing plans for an Azure-managed environment opens Transfer to Defender. DWU is required; Management is optional and can follow later. Resource-level plan settings aren’t kept.", act: st => { st.dwu = true; }, s: ["mkPlansDp", "learnPlanChanges"] },
      { screen: "edit", target: "plan:servers", t: "Turn plans on", cap: "Set each plan to Enabled or Disabled, or leave it unconfigured to inherit from the nearest configured parent. The lock enforces a setting on child environments.", act: st => { st.plans = true; } },
      { screen: "edit", target: "save", t: "Save and apply", cap: "If a 30-day trial is offered for eligible plans, you opt in explicitly. Changes can take a few minutes to reach child environments." },
      { screen: "env", target: "row:dev", t: "Coverage updated", cap: "Contoso Dev/Test now has partial coverage and is managed in Defender (plans only). Its usage appears in the Cloud security cost report.", act: st => { st.saved = true; }, s: ["mkPlansDp", "learnDwuCost"] }
    ]
  };

  /* ---------- 2. Regulatory compliance ---------- */
  const CONTROLS = [
    ["a515", "A.5.15 Access control", "fail", "3 of 7 assessments passed"],
    ["a820", "A.8.20 Networks security", "fail", "1 of 3 assessments passed"],
    ["a824", "A.8.24 Use of cryptography", "pass", "5 of 5 assessments passed"],
    ["a816", "A.8.16 Monitoring activities", "grey", "Can’t be assessed automatically"]
  ];
  const ASSESS = [
    ["Storage accounts should restrict network access", "fail", "4 of 31 resources unhealthy"],
    ["Management ports should be closed on your virtual machines", "fail", "2 of 18 resources unhealthy"],
    ["Subnets should be associated with a network security group", "pass", "All 24 resources healthy"]
  ];
  const COMP = {
    app: "azure", label: "Illustration of the regulatory compliance dashboard in the Azure portal", s: ["learnCompliance", "mkCompDash"],
    state: () => ({ tab: 0, open: false }),
    screens: {
      dash: st => blade(st, "Regulatory compliance", "Regulatory compliance", [["Download report", "arrow_download", "download"], ["Manage compliance standards", "settings", "manage"], ["Open query", "search"]], [
        ui("div", "mk-banner", [IC("info"), "You can now fully customize the standards you track in the dashboard."]),
        ui("div", "mk-tiles", [
          ui("div", "mk-tile col", [ui("b", null, "Microsoft cloud security benchmark"), ui("div", "mk-big", [ui("strong", null, "38"), " of 63 controls passed"]), ui("span", "mk-prog", ui("i", null, null))]),
          ui("div", "mk-tile col", [ui("b", null, "Lowest compliance standards"), ui("small", null, "ISO 27001:2022 · 19 of 93"), ui("small", null, "PCI DSS v4 · 41 of 112"), ui("small", "mk-link", "Show all 3")])
        ]),
        ui("div", "mk-tabs", ["Microsoft cloud security benchmark", "ISO 27001:2022", "PCI DSS v4"].map((n, i) => ui("span", i === st.tab ? "on" : null, n, { "data-t": "tab:" + i }))),
        ui("p", "mk-sub", "Select a standard to see its controls.")
      ]),
      std: st => blade(st, "Regulatory compliance", "Regulatory compliance", [["Download report", "arrow_download", "download"], ["Manage compliance standards", "settings", "manage"], ["Open query", "search"]], [
        ui("div", "mk-tabs", ["Microsoft cloud security benchmark", "ISO 27001:2022", "PCI DSS v4"].map((n, i) => ui("span", i === st.tab ? "on" : null, n))),
        ui("div", "mk-ctrls", CONTROLS.map(([k, n, s, d]) => ui("div", "mk-ctl-r s-" + s + (st.open && k === "a820" ? " open" : ""), [ui("div", "mk-ctl-h", [IC(s === "pass" ? "checkmark_circle" : s === "fail" ? "dismiss_circle" : "circle_half_fill"), ui("b", null, n), ui("small", null, d)], { "data-t": "ctl:" + k }),
          st.open && k === "a820" ? ui("div", "mk-ass", ASSESS.map(([an, as, ad], i) => ui("div", "s-" + as, [IC(as === "pass" ? "checkmark_circle" : "dismiss_circle"), ui("span", null, an), ui("small", null, ad)], { "data-t": "ass:" + i }))) : null])))
      ]),
      res: st => blade(st, "Regulatory compliance", "Regulatory compliance", [["Take action", "wrench", "fix"], ["Exempt", "shield_checkmark", "exempt"], ["Open query", "search"]], [
        ui("p", "mk-sub", "Storage accounts should restrict network access  ·  4 unhealthy resources"),
        ui("div", "mk-tw", ui("div", "mk-tb", [ui("div", "mk-tr mk-th", [ui("span", null, "Resource"), ui("span", null, "Subscription"), ui("span", null, "Status")])].concat(
          [["contosoclaims", "Contoso Production"], ["contosologs01", "Contoso Production"], ["devtestfiles", "Contoso Dev/Test"], ["exportstage", "Contoso Dev/Test"]].map(([r, s]) => ui("div", "mk-tr", [ui("b", null, r), ui("span", null, s), ui("span", "mk-bad", "Unhealthy")])))))
      ])
    },
    steps: [
      { screen: "dash", target: ["menu:Regulatory compliance", "title"], t: "The regulatory compliance dashboard", cap: "Defender for Cloud continually assesses your resources against the standards assigned to them. The Microsoft cloud security benchmark is included.", s: ["learnCompliance", "learnCspm"] },
      { screen: "dash", target: "manage", t: "Choose the standards you track", cap: "Assign standards for Azure, AWS and Google Cloud in the Azure portal; regulatory standards beyond the benchmark come with Defender CSPM. The Microsoft Defender portal shows progress for standards already assigned.", s: ["mkAssignStd", "learnCspm", "learnCompliance"] },
      { screen: "dash", target: "tab:1", t: "Pick a standard", cap: "Each standard is made of compliance controls: logical groups of related security recommendations.", act: st => { st.tab = 1; } },
      { screen: "std", target: "ctl:a820", t: "Open a failing control", cap: "Expand a control to see its assessments. Controls that can’t be assessed automatically are greyed out.", act: st => { st.open = true; } },
      { screen: "std", target: "ass:0", t: "Find the failing assessment", cap: "Each assessment shows how many resources fail it. Select one to see the resources." },
      { screen: "res", target: "fix", t: "Fix it, or exempt what doesn’t apply", cap: "Take action on the recommendation, or exempt resources: a mitigated exemption counts them as healthy, a waiver takes them out of the calculation.", s: ["learnExempt", "mkCompDash"] },
      { screen: "dash", target: "download", t: "Download a report for auditors", cap: "Download a report on the standard’s status. It’s evidence about configuration; it doesn’t replace an audit.", act: st => { st.tab = 1; }, s: ["mkCompDash"] }
    ]
  };

  C.render(function renderMockups() {
    const A = {
      cov: mount($("[data-r=mock-cov]"), COV),
      comp: mount($("[data-r=mock-comp]"), COMP)
    };
    [["cost", ["cov"]], ["how", ["comp"]]].forEach(([tab, keys]) => {
      const pl = hooks.leave[tab];
      hooks.leave[tab] = () => { if (pl) pl(); keys.forEach(k => A[k] && A[k].stop()); };
      window.SITE_QA = window.SITE_QA || {};
      const prev = window.SITE_QA[tab];
      window.SITE_QA[tab] = async () => {
        if (prev) await prev();
        for (const k of keys) { const a = A[k]; if (!a) continue; for (let i = 0; i < a.n; i++) { a.go(i); await new Promise(r => setTimeout(r, 30)); } a.go(0); }
      };
    });
  });
})();
