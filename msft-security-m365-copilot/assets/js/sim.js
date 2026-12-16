/* Copilot, secured: the simulation. Five people at a fictional company ask Copilot something; the reader switches controls on
   and off and watches what Copilot can use, where a control stops the request, and which signals it leaves behind.
   Scripted, not a model: every outcome is written in data.js (SIM) with conditions on the switches, e.g. "sar|label&!rcd". */
(function () {
  "use strict";
  const C = window.SITE_CORE, S = C.S, D = S.SIM;
  const { $, $$, el, T, TF, IC, reduce, hooks, store } = C;
  if (!D) return;

  // A condition is OR of AND terms: "a|b&!c" means a, or (b and not c). "*" or empty means always.
  const test = (w, on) => !w || w === "*" || w.split("|").some(term => term.split("&").every(f => (f[0] === "!" ? !on.has(f.slice(1)) : on.has(f))));
  const ids = w => (w || "").split(/[|&]/).map(f => f.replace(/^!/, "")).filter(f => f && f !== "*");
  const STATUS = { pass: "Passed", hit: "Exposed", block: "Stopped", filter: "Filtered", warn: "Flagged", skip: "Not reached", wait: "Waiting" };
  const FILE_IC = { docx: "document_text", xlsx: "document_table", pptx: "slide_text", txt: "document_text", eml: "mail", msg: "mail" };
  const fileIc = f => FILE_IC[(/\.(\w+)$/.exec(f) || [])[1]] || "mail";

  C.render(function renderSim() {
    const box = $("[data-r=sim]"); if (!box) return;
    const STG = D.stages;
    const saved = store.get("cs-sim", null);
    let scen = D.scen.find(s => saved && s.id === saved.s) || D.scen[0];
    let on = new Set(saved && Array.isArray(saved.on) ? saved.on.filter(id => D.controls.some(c => c.id === id)) : D.presets[0][2]);
    let timers = [], ran = false;
    const save = () => store.set("cs-sim", { s: scen.id, on: Array.from(on) });

    /* Which switches matter for a scenario: a control that changes a stage's outcome, the answer, a signal or the result. */
    const relOf = s => {
      const r = new Set();
      Object.values(s.st || {}).forEach(list => {
        const def = list.find(v => !v.w || v.w === "*");
        list.forEach(v => { if (!def || v.st !== def.st || (v.li || []).length !== (def.li || []).length) ids(v.w).forEach(x => r.add(x)); });
      });
      ["ans", "sig", "res"].forEach(k => (s[k] || []).forEach(v => ids(v.w).forEach(x => r.add(x))));
      return r;
    };

    /* ---------- scenario picker ---------- */
    const pick = el("div", { class: "cs-scen", role: "group", "aria-label": "Choose who asks Microsoft 365 Copilot" });
    pick.style.setProperty("--n", D.scen.length);
    const sBtns = D.scen.map(s => {
      const av = el("span", { class: "cs-av" + (s.who.atk ? " atk" : ""), "aria-hidden": "true" }, s.who.atk ? IC("person_warning") : s.who.ini);
      if (s.who.c) av.style.setProperty("--c", s.who.c);
      const b = el("button", { type: "button", "aria-pressed": "false", "data-s": s.id }, [
        el("span", { class: "cs-who" }, [av, el("span", null, [el("b", s.who.atk ? null : { translate: "no" }, s.who.n), el("small", null, s.who.role)])]),
        el("span", { class: "cs-q" }, s.short),
        s.tag ? el("span", { class: "cs-tag" }, s.tag) : null
      ]);
      b.addEventListener("click", () => choose(s, true));
      pick.appendChild(b);
      return b;
    });

    /* ---------- the Copilot window (an illustration, not a screenshot) ---------- */
    const feed = el("div", { class: "cw-feed", "aria-live": "polite" });
    const prompt = el("p");
    const send = el("button", { type: "button", class: "cw-send", "aria-label": "Send the prompt to Microsoft 365 Copilot" }, IC("send"));
    const win = el("div", { class: "cw", role: "group", "aria-label": "Illustration of a Microsoft 365 Copilot chat window" }, [
      el("div", { class: "cw-top" }, [el("span", { class: "cw-logo", "aria-hidden": "true" }, IC("sparkle")), el("b", { translate: "no" }, "Microsoft 365 Copilot"),
        el("span", { class: "cw-ws", translate: "no", "aria-hidden": "true" }, [el("span", { class: "on" }, "Work IQ")]),
        el("span", { class: "cw-ill" }, "Illustration")]),
      feed,
      el("div", { class: "cw-in" }, [prompt, send])
    ]);

    /* ---------- the switches ---------- */
    const preBtns = D.presets.map(([k, l]) => {
      const b = el("button", { type: "button", "aria-pressed": "false", "data-k": k }, l);
      b.addEventListener("click", () => { on = new Set(D.presets.find(p => p[0] === k)[2]); syncSwitches(); save(); if (ran) run(false); });
      return b;
    });
    const sw = {};
    const groups = D.groups.map(([g, n, ic]) => el("div", { class: "cs-grp" }, [C.h4i(ic, n)].concat(D.controls.filter(c => c.g === g).map(c => {
      const rel = el("span", { class: "rel", hidden: "" }, "Matters here");
      const b = el("button", { type: "button", class: "cs-sw", role: "switch", "aria-checked": "false", "data-c": c.id }, [
        el("span", { class: "tg", "aria-hidden": "true" }),
        el("span", null, [el("b", null, [c.n, c.pv ? el("span", { class: "pv" }, "Preview") : null, rel]), el("small", null, c.d)])
      ]);
      b.addEventListener("click", () => { if (on.has(c.id)) on.delete(c.id); else on.add(c.id); syncSwitches(); save(); if (ran) run(false); });
      sw[c.id] = { b, rel };
      return b;
    }))));
    const always = el("div", { class: "cs-alw" }, [el("b", null, "Built in, always on:")].concat(D.always.map(([n, d]) => el("span", { title: d }, [IC("checkmark_circle"), n.replace(/:$/, "")]))));
    const side = el("div", { class: "cs-ctl" }, [
      el("div", { class: "cs-pre" }, [el("span", null, "Start from"), el("div", { class: "seg", role: "group", "aria-label": "Preset" }, preBtns), el("span", { class: "cs-hint" }, "Switches marked “Matters here” change this prompt’s outcome.")]),
      el("div", { class: "cs-groups" }, groups), always]);

    /* ---------- under the hood ---------- */
    const say = el("p", { class: "cs-say", "aria-live": "polite" });
    const trace = el("div", { class: "cs-trace" });
    trace.style.setProperty("--n", STG.length);
    const cards = STG.map(s => {
      const ss = el("span", { class: "cs-ss" }), p = el("p"), ul = el("ul", { hidden: "" });
      const card = el("div", { class: "cs-st wait" }, [el("div", { class: "cs-sh" }, [el("span", { class: "cs-si", "aria-hidden": "true" }, IC(s.ic)), el("b", null, s.n)]), ss, p, ul]);
      trace.appendChild(card);
      return { card, ss, p, ul };
    });
    const sig = el("div", { class: "cs-sig", "aria-live": "polite" });
    const res = el("div", { class: "cs-res", role: "status", hidden: "" });
    const run_ = el("div", { class: "cs-run" }, [el("h3", null, "Under the hood"), say, trace, sig, res]);

    box.append(pick, side, el("div", { class: "cs-grid" }, [win, run_]));

    /* ---------- state ---------- */
    function syncSwitches() {
      const rel = relOf(scen);
      D.controls.forEach(c => { sw[c.id].b.setAttribute("aria-checked", String(on.has(c.id))); sw[c.id].rel.hidden = !rel.has(c.id); sw[c.id].b.classList.toggle("rel", rel.has(c.id)); });
      const key = Array.from(on).sort().join(",");
      preBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(D.presets[i][2].slice().sort().join(",") === key)));
    }
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function later(ms, fn) { if (ms <= 0) fn(); else timers.push(setTimeout(fn, ms)); }
    function setStage(i, v, state) {
      const c = cards[i];
      c.card.className = "cs-st " + state;
      c.ss.textContent = T(STATUS[state] || "");
      c.p.textContent = v ? T(v.t) : "";
      c.ul.textContent = "";
      c.ul.hidden = !(v && v.li && v.li.length);
      if (v && v.li) v.li.forEach(([f, cls, tag]) => c.ul.appendChild(el("li", { class: cls }, [el("span", { translate: "no" }, f), el("em", null, tag)])));
    }
    function idle() {
      clear();
      ran = false;
      feed.textContent = "";
      feed.appendChild(el("div", { class: "cw-empty" }, [el("span", { class: "cw-logo", "aria-hidden": "true" }, IC("sparkle")), el("b", null, TF("~Hi {0}", scen.who.first || scen.who.n)), el("span", null, "Select the send button to ask the prompt below.")]));
      prompt.textContent = T(scen.prompt);
      send.disabled = false;
      send.classList.add("pulse");
      STG.forEach((s, i) => setStage(i, null, "wait"));
      cards.forEach(c => { c.p.textContent = T("Waiting for the prompt."); });
      say.textContent = T("Ready. Send the prompt, then switch controls on or off and watch what changes.");
      sig.textContent = "";
      res.hidden = true;
    }
    function choose(s, user) {
      scen = s;
      sBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.s === s.id)));
      syncSwitches(); save(); idle();
      if (user && box.getBoundingClientRect().top < 0) box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    const first = list => (list || []).find(v => test(v.w, on)) || null;

    function answer(a) {
      const out = [];
      if (a.bar) out.push(el("div", { class: "cw-bar " + a.bar[0] }, [IC(a.bar[0] === "ok" ? "checkmark_circle" : a.bar[0] === "warn" ? "warning" : "prohibited"), el("span", null, a.bar[1])]));
      if (a.p && a.p.length) {
        const body = el("div", { class: "cw-ab" }, [
          a.lbl ? el("span", { class: "cw-lbl" + (/highly/i.test(a.lbl) ? " hc" : ""), translate: "no" }, [IC("tag"), a.lbl]) : null
        ].concat(a.p.map(p => Array.isArray(p) ? el("p", null, [p[0]].concat(p[1].map(n => el("span", { class: "cw-ref", "aria-label": TF("~Reference {0}", n) }, String(n))))) : el("p", null, p))));
        if (a.refs && a.refs.length) body.appendChild(el("div", { class: "cw-refs" }, [el("small", null, "References")].concat(a.refs.map(([f, lab, x], i) => el("div", { class: "cw-rf" + (x ? " x" : "") }, [el("span", { class: "cw-ref" }, String(i + 1)), IC(fileIc(f)), el("span", { translate: "no" }, f), lab ? el("em", { translate: "no" }, lab) : null])))));
        out.push(el("div", { class: "cw-a" }, [el("span", { class: "cw-logo", "aria-hidden": "true" }, IC("sparkle")), body]));
      }
      return out;
    }

    /* Run the prompt. Animated after Send; instant (anim false) when a switch changes after a run. */
    function run(anim) {
      clear();
      ran = true;
      send.classList.remove("pulse");
      send.disabled = true;
      const step = anim && !reduce ? 650 : 0;
      const plan = STG.map(s => first((scen.st || {})[s.id]));
      const stop = plan.findIndex(v => v && v.st === "block");
      const a = first(scen.ans) || {};
      const r = first(scen.res);
      feed.textContent = "";
      if (stop !== 0) feed.appendChild(el("div", { class: "cw-u" }, [el("span", scen.who.atk ? { class: "cw-who" } : { class: "cw-who", translate: "no" }, scen.who.n), T(scen.prompt)]));
      const typing = el("div", { class: "cw-a" }, [el("span", { class: "cw-logo", "aria-hidden": "true" }, IC("sparkle")), el("div", { class: "cw-ab" }, el("span", { class: "cw-typing", "aria-label": "Microsoft 365 Copilot is working" }, [el("i"), el("i"), el("i")]))]);
      if (step) feed.appendChild(typing);
      STG.forEach((s, i) => setStage(i, null, "wait"));
      sig.textContent = ""; res.hidden = true;
      const ansAt = stop >= 0 ? stop : STG.findIndex(s => s.id === "answer");
      STG.forEach((s, i) => later(step * (i + 1), () => {
        cards.forEach(c => c.card.classList.remove("now"));
        if (stop >= 0 && i > stop) { setStage(i, { t: "Not reached: an earlier control stopped the request." }, "skip"); return; }
        const v = plan[i] || { st: "pass", t: "Nothing to check here." };
        setStage(i, v, v.st);
        if (step) cards[i].card.classList.add("now");
        say.textContent = TF("~Step {0} of {1} · {2}", i + 1, STG.length, T(s.n));
        if (i === ansAt) {
          if (typing.parentNode) typing.remove();
          answer(a).forEach(n => feed.appendChild(n));
          feed.scrollTop = feed.scrollHeight;
        }
      }));
      later(step * (STG.length + 1), () => {
        cards.forEach(c => c.card.classList.remove("now"));
        const fired = (scen.sig || []).filter(x => test(x.w, on));
        sig.appendChild(el("span", null, "Signals"));
        if (!fired.length) sig.appendChild(el("span", { class: "chip none" }, [IC("eye_off"), "No alert or record: nothing looked unusual"]));
        fired.forEach(x => sig.appendChild(el("span", { class: "chip " + (x.k || "def") }, [IC(x.ic), x.t])));
        if (r) {
          res.textContent = "";
          res.className = "cs-res " + (r.ok === true ? "good" : r.ok === "warn" ? "warn" : "bad");
          res.append(C.tile(r.ok === true ? "shield_checkmark" : r.ok === "warn" ? "warning" : "shield_error", "sm " + (r.ok === true ? "def" : r.ok === "warn" ? "amb" : "atk")), el("div", null, [el("p", null, r.t), r.d ? el("small", null, r.d) : null]));
          res.hidden = false;
        }
        say.textContent = T("Done. Switch a control on or off and the answer updates.");
        send.disabled = false;
      });
    }
    send.addEventListener("click", () => run(true));

    choose(scen, false);

    // Deep links: #simulate-<scenario id> selects that scenario (from the Risks tab).
    const prevSub = hooks.sub;
    hooks.sub = (tab, sub) => {
      if (prevSub) prevSub(tab, sub);
      const s = tab === "simulate" && D.scen.find(x => x.id === sub);
      if (s) { choose(s, false); setTimeout(() => box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 80); }
    };
    const pl = hooks.leave.get("simulate");
    hooks.leave.set("simulate", () => { if (pl) pl(); if (timers.length) { clear(); if (ran) run(false); } });

    // QA and string recording: every scenario under every preset, plus each switch alone.
    window.SITE_QA = window.SITE_QA || {};
    const prevQA = window.SITE_QA.simulate;
    window.SITE_QA.simulate = async () => {
      if (prevQA) await prevQA();
      const keep = { s: scen, on: new Set(on) };
      for (const s of D.scen) {
        choose(s, false);
        const sets = D.presets.map(p => p[2]).concat(D.controls.map(c => [c.id]));
        for (const set of sets) { on = new Set(set); syncSwitches(); run(false); await new Promise(r => setTimeout(r, 25)); }
      }
      on = keep.on; choose(keep.s, false); save();
    };
  });
})();
