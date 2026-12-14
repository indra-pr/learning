/* Agents, secured: page logic. Topic renderers register with SITE_CORE.render(); shared helpers come from core.js.
   Patterns for richer components (simulations with defences, product mock-ups with a guide cursor, maps, readiness check to
   a 30/60/90 plan, KQL hunts, timelines) are catalogued in the skill's references/components.md with the code to adapt. */
(function () {
  "use strict";
  const C = window.SITE_CORE, S = C.S;
  const { $, el, sv, T, TF, N, IC, tile, cites, chevrons, stageColor, reduce, hooks } = C;

  /* ---------- cards: three takeaways with an icon tile, a number and citations ---------- */
  C.render(function renderCards() {
    const box = $("[data-r=cards]"); if (!box || !S.CARDS) return;
    S.CARDS.forEach((t, i) => box.appendChild(el("div", { class: "card take" }, [
      el("div", { class: "n grad-text" }, String(i + 1).padStart(2, "0")), tile(t.ic, ["vio", "atk", "def"][i % 3]),
      el("h3", null, t.h), el("p", null, [t.p + " ", cites(t.s)])
    ])));
  });

  /* ---------- flow: numbered process cards joined by arrows (rows line up through CSS subgrid) ---------- */
  C.render(function renderFlow() {
    const box = $("[data-r=flow]"); if (!box || !S.FLOW) return;
    box.classList.add("lifecycle");
    box.style.setProperty("--n", S.FLOW.length);
    S.FLOW.forEach((f, i) => box.appendChild(el("div", { class: "lc" }, [
      el("div", { class: "lch" }, [tile(f.ic, C.isProd(f.ic) ? "sm" : "sm def"), el("span", { class: "lcs", "aria-hidden": "true" }, String(i + 1).padStart(2, "0"))]),
      el("div", { class: "lcn" }, [el("span", { class: "sr-only" }, TF("~Step {0}:", i + 1) + " "), f.n]),
      el("h3", null, f.h), el("p", null, [f.p, f.s ? " " : null, f.s ? cites(f.s) : null]), el("p", { class: "sig" }, f.sig || "")
    ])));
  });

  /* ---------- stages: a chevron strip with a detail panel (kill chain, ATT&CK tactics, phases) ---------- */
  C.render(function renderStages() {
    const box = $("[data-r=stages]"), det = $("[data-r=stages-d]"); if (!box || !S.STAGES) return;
    const strip = chevrons(box, S.STAGES.map((s, i) => ({ i, ic: s.ic, label: s.n, sub: s.sub, c: stageColor(i, S.STAGES.length) })), it => set(it.i));
    function set(i) {
      const s = S.STAGES[i];
      strip.press(strip.btns[i]);
      if (!det) return;
      det.textContent = "";
      det.appendChild(el("div", null, [C.h4i(s.ic, s.n), el("p", null, [s.x, s.s ? " " : null, s.s ? cites(s.s) : null])]));
      det.appendChild(el("div", null, [C.h4i("eye", "What you can see"), el("ul", null, (s.see || []).map(x => el("li", null, x)))]));
      det.appendChild(el("div", null, [C.h4i("shield_checkmark", "What helps"), el("ul", null, (s.help || []).map(x => el("li", null, x)))]));
    }
    set(0);
    // QA and string recording: show every stage's details, then return to the first.
    qaHook(box, async () => { for (let i = 0; i < S.STAGES.length; i++) { set(i); await wait(20); } set(0); });
  });

  /* ---------- story: a step-through scenario on lanes, with and without a control ---------- */
  C.render(function renderStory() {
    const box = $("[data-r=story]"), D = S.STORY; if (!box || !D) return;
    const modes = D.modes || [["on", ""]];
    let mode = D.start || modes[modes.length - 1][0], at = 0, timer = null;
    const steps = () => D.steps[mode] || [];

    const seg = el("div", { class: "seg", role: "group", "aria-label": "Scenario" });
    const mBtns = modes.length > 1 ? modes.map(([k, l]) => {
      const b = el("button", { type: "button", "aria-pressed": String(k === mode), "data-k": k }, l);
      b.addEventListener("click", () => { if (mode === k) return; mode = k; mBtns.forEach(x => x.setAttribute("aria-pressed", String(x === b))); reset(); });
      seg.appendChild(b); return b;
    }) : [];
    const play = el("button", { type: "button", class: "btn primary", "aria-pressed": "false" }, "▶ Play");
    const stepB = el("button", { type: "button", class: "btn" }, "Step →");
    const rst = el("button", { type: "button", class: "btn" }, "Reset");
    const cnt = el("span", { class: "st-cnt", "aria-hidden": "true" });
    const sayK = el("b", { class: "st-k" }), sayT = el("span");
    const say = el("p", { class: "st-say", "aria-live": "polite" }, [sayK, " ", sayT]);
    const board = el("div", { class: "st-board", role: "group", "aria-label": D.title || "Scenario" });
    const svg = sv("svg", { class: "st-svg", "aria-hidden": "true", focusable: "false" });
    const defs = sv("defs");
    ["idle", "hot", "cut", "flow"].forEach(k => { const m = sv("marker", { id: "sta-" + k, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }); m.appendChild(sv("path", { d: "M0,0 L10,5 L0,10 z", class: "sta " + k })); defs.appendChild(m); });
    svg.appendChild(defs); board.appendChild(svg);
    board.style.setProperty("--lanes", D.lanes.length);
    const nodes = {};
    D.lanes.forEach(l => {
      const col = el("div", { class: "st-lane" }, [el("div", { class: "st-lh" }, [IC(l.ic), l.n])]);
      D.nodes.filter(n => n.lane === l.id).forEach(n => {
        const b = el("div", { class: "st-node", "data-id": n.id }, [el("span", { class: "st-ic", "aria-hidden": "true" }, IC(n.ic)), el("span", { class: "st-nl" }, n.n), el("span", { class: "st-st" })]);
        nodes[n.id] = b; col.appendChild(b);
      });
      board.appendChild(col);
    });
    const result = el("p", { class: "st-res", role: "status", hidden: "" });
    box.append(el("div", { class: "st-ctl" }, [modes.length > 1 ? seg : null, play, stepB, rst, cnt]), say, board, result);

    // seen = an event recorded and sent on to the SOC (telemetry); flow links draw that telemetry path.
    const STATE_LABEL = { hit: "Reached", block: "Stopped", safe: "Protected", pred: "Next target", seen: "Recorded" };
    const links = [];
    function setNode(id, st) {
      const b = nodes[id]; if (!b) return;
      b.className = "st-node" + (st ? " st-" + st : "");
      b.querySelector(".st-st").textContent = st ? T(STATE_LABEL[st]) : "";
    }
    function layout() {
      const r = board.getBoundingClientRect();
      svg.setAttribute("viewBox", "0 0 " + r.width + " " + r.height);
      svg.querySelectorAll("path.st-e").forEach(p => p.remove());
      links.forEach(({ a, b, k }) => {
        const ra = nodes[a].getBoundingClientRect(), rb = nodes[b].getBoundingClientRect();
        const ax = ra.left - r.left + ra.width / 2, ay = ra.top - r.top + ra.height / 2, bx = rb.left - r.left + rb.width / 2, by = rb.top - r.top + rb.height / 2;
        const sameCol = Math.abs(ax - bx) < 4;
        const x1 = sameCol ? ax : ax + Math.sign(bx - ax) * ra.width / 2, y1 = sameCol ? ay + Math.sign(by - ay) * ra.height / 2 : ay;
        const x2 = sameCol ? bx : bx - Math.sign(bx - ax) * rb.width / 2, y2 = sameCol ? by - Math.sign(by - ay) * rb.height / 2 : by;
        const mx = (x1 + x2) / 2;
        const d = sameCol ? "M" + x1 + "," + y1 + " L" + x2 + "," + y2 : "M" + x1 + "," + y1 + " C" + mx + "," + y1 + " " + mx + "," + y2 + " " + x2 + "," + y2;
        svg.appendChild(sv("path", { d, class: "st-e " + k, "marker-end": "url(#sta-" + k + ")" }));
      });
    }
    function apply(ev) {
      (ev.hit || []).forEach(id => setNode(id, "hit"));
      (ev.block || []).forEach(id => setNode(id, "block"));
      (ev.safe || []).forEach(id => setNode(id, "safe"));
      (ev.pred || []).forEach(id => setNode(id, "pred"));
      (ev.seen || []).forEach(id => setNode(id, "seen"));
      // link and cut take one [from, to] pair or a list of pairs; flow is always a list (telemetry links).
      const pairs = x => (!x ? [] : Array.isArray(x[0]) ? x : [x]);
      pairs(ev.link).forEach(([a, b]) => links.push({ a, b, k: "hot" }));
      pairs(ev.cut).forEach(([a, b]) => links.push({ a, b, k: "cut" }));
      (ev.flow || []).forEach(([a, b]) => links.push({ a, b, k: "flow" }));
      layout();
    }
    function stepOnce() {
      const list = steps();
      if (at >= list.length) { pause(); return; }
      const ev = list[at]; at++;
      Object.values(nodes).forEach(n => n.classList.remove("now"));
      apply(ev);
      [].concat(ev.hit || [], ev.block || [], ev.seen || []).forEach(id => nodes[id] && nodes[id].classList.add("now"));
      sayK.textContent = TF("~Step {0} of {1}", at, list.length);
      sayT.textContent = T(ev.say);
      cnt.textContent = at + " / " + list.length;
      if (at >= list.length) { pause(); result.textContent = T((D.result || {})[mode] || ""); result.hidden = !result.textContent; result.className = "st-res " + mode; }
    }
    function pause() { if (timer) clearInterval(timer); timer = null; play.textContent = T("▶ Play"); play.setAttribute("aria-pressed", "false"); }
    function start() {
      if (at >= steps().length) reset();
      play.textContent = T("❚❚ Pause"); play.setAttribute("aria-pressed", "true");
      stepOnce(); if (at < steps().length) timer = setInterval(stepOnce, reduce ? 2600 : 1900);
    }
    function reset() {
      pause(); at = 0; links.length = 0;
      Object.keys(nodes).forEach(id => { setNode(id, ""); nodes[id].classList.remove("now"); });
      layout();
      result.hidden = true;
      sayK.textContent = T("Ready");
      sayT.textContent = T("Press Play, or step through it.");
      cnt.textContent = "0 / " + steps().length;
    }
    play.addEventListener("click", () => (timer ? pause() : start()));
    stepB.addEventListener("click", () => { pause(); if (at >= steps().length) reset(); stepOnce(); });
    rst.addEventListener("click", reset);
    if (window.ResizeObserver) new ResizeObserver(() => layout()).observe(board);
    reset();
    // Leaving the tab pauses the run; entering redraws the connectors (the board had no size while hidden).
    const tab = box.closest(".panel") && box.closest(".panel").id.replace(/^p-/, "");
    if (tab) {
      const pe = hooks.enter[tab], pl = hooks.leave[tab];
      hooks.enter[tab] = () => { if (pe) pe(); requestAnimationFrame(layout); };
      hooks.leave[tab] = () => { if (pl) pl(); pause(); };
    }
    // QA and string recording step through every mode (scripts\qa_tabs.js and i18n_record.js call SITE_QA).
    window.SITE_QA = window.SITE_QA || {};
    const prev = window.SITE_QA[tab];
    window.SITE_QA[tab] = async () => {
      if (prev) await prev();
      for (const [k] of modes) {
        if (modes.length > 1) seg.querySelector('[data-k="' + k + '"]').click();
        reset();
        for (let i = 0; i < steps().length; i++) { stepOnce(); await new Promise(r => setTimeout(r, 30)); }
      }
    };
  });

  /* ===== Story and explainer components (from the Cloud, secured site, Dec 2026). Each renders only when its container and
     data exist; data shapes and markup are in references/components.md. ===== */
  const isProd = C.isProd;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  /* QA and string recording (qa_tabs.js, i18n_record.js) call SITE_QA[tab]; each component chains its own walk-through. */
  function qaHook(box, fn) {
    const panel = box.closest(".panel"), tab = panel && panel.id.replace(/^p-/, ""); if (!tab) return null;
    window.SITE_QA = window.SITE_QA || {};
    const prev = window.SITE_QA[tab];
    window.SITE_QA[tab] = async () => { if (prev) await prev(); await fn(); };
    return tab;
  }

  /* Environment marks next to environment names: cloud logos for Azure, AWS and Google Cloud on a white chip (readable in dark
     mode), product icons or Fluent icons for the rest. Decorative: the name always sits next to it. Extend with SITE.ENV_MARK. */
  const ENV_MARK = Object.assign({ "Azure": "p:azure", "AWS": "p:aws", "Google Cloud": "p:google-cloud", "Azure DevOps": "p:devops", "On-premises": "building_multiple", "Self-hosted": "server", "GitHub": "code", "GitLab": "code" }, S.ENV_MARK || {});
  const envMark = name => { const spec = ENV_MARK[name] || "globe"; return el("span", { class: "env-lg" + (isProd(spec) ? "" : " f"), "aria-hidden": "true" }, IC(spec)); };
  C.envMark = envMark;

  /* ---------- breach: an attack told move by move. A timeline that turns from amber to red, the scene with its sourced number
     (and report page), what the attacker holds so far, and a reveal of what would have stopped each move. The closing step
     lists further findings and maps every move to its defence. Play tells the whole story on its own. ---------- */
  C.render(function renderBreach() {
    const box = $("[data-r=breach]"), D = S.BREACH; if (!box || !D) return;
    const A = D.acts, last = A.length, seen = new Set(), X = D.next || {};
    let cur = 0, timer = null;
    const steps = A.map(a => [a.t, a.ic, a.h]).concat([[X.t || "What’s next", X.ic || "arrow_trending", X.h || ""]]);
    const fill = el("span", { class: "br-fill" });
    const track = el("ol", { class: "br-track" });
    const dots = steps.map(([t, ic, h], i) => {
      const b = el("button", { type: "button", class: "br-dot", "aria-pressed": "false" },
        [el("span", { class: "br-pin", "aria-hidden": "true" }, [IC(ic), el("span", { class: "br-ok" }, IC("shield_checkmark"))]), el("span", { class: "br-t", "aria-hidden": "true" }, t)]);
      b.style.setProperty("--k", (i / last).toFixed(3));
      // Composed labels are set after el(): el() would translate the already translated text a second time.
      b.setAttribute("aria-label", i < last ? TF("~Move {0} of {1}: {2}", i + 1, last, T(h)) : T(h || t));
      b.addEventListener("click", () => { stopPlay(); go(i); });
      track.appendChild(el("li", null, b));
      return b;
    });
    const stage = el("div", { class: "br-stage", "aria-live": "polite", "data-swap": "h" });
    const prev = el("button", { type: "button", class: "btn sm" }, [IC("arrow_left"), "Previous"]);
    const play = el("button", { type: "button", class: "btn sm br-play", "aria-pressed": "false" });
    const rev = el("button", { type: "button", class: "btn sm br-rev", "aria-expanded": "false", "aria-controls": "br-stop" }, [IC("shield_checkmark"), "What would have stopped this?"]);
    const next = el("button", { type: "button", class: "btn sm primary br-next-b" });
    box.style.setProperty("--n", steps.length);
    box.append(el("div", { class: "br-trackw" }, [el("span", { class: "br-line", "aria-hidden": "true" }, fill), track]), stage,
      el("div", { class: "br-foot" }, [el("div", { class: "br-fl" }, [prev, play]), rev, next]));
    const M = () => window.SITE_MOTION;
    const pg = p => (p ? el("span", { class: "br-pg" }, TF("~p. {0}", p)) : null);

    function scene(i) {
      const a = A[i];
      const stop = el("div", { class: "br-stop", id: "br-stop" }, [tile("shield_checkmark", "sm def"), el("div", null, [
        el("p", { class: "br-k" }, "What would have stopped it"), el("h4", null, a.stop.n), el("p", null, [a.stop.p + " ", cites(a.stop.s)])])]);
      if (!seen.has(i)) stop.hidden = true;
      return [
        el("div", { class: "br-main" }, [
          el("p", { class: "br-k" }, TF("~{0} · move {1} of {2}", T(a.t), i + 1, last)),
          el("h3", { class: "br-h" }, a.h),
          el("p", { class: "br-p" }, [a.p + " ", a.ps ? cites(a.ps) : null]),
          el("div", { class: "br-stat" }, [el("b", { class: "br-v" }, a.v), el("p", null, [a.l + " ", pg(a.pg), " ", cites(a.s)])])
        ]),
        el("aside", { class: "br-loot", "aria-label": D.loot || "What the attacker holds" }, [
          el("h4", null, [IC("person_warning"), D.loot || "What the attacker holds"]),
          el("ul", null, A.slice(0, i + 1).map((x, j) => el("li", { class: j === i ? "new" : null }, [IC(x.ic), x.loot])))
        ]),
        stop
      ];
    }
    function ending() {
      return [el("div", { class: "br-end" }, [
        el("p", { class: "br-k" }, X.t || "What’s next"),
        X.h ? el("h3", { class: "br-h" }, X.h) : null,
        X.p ? el("p", { class: "br-p" }, X.p) : null,
        X.i ? el("div", { class: "g3 br-more" }, X.i.map(x => el("div", { class: "br-ni" }, [tile(x.ic, "sm atk"), el("b", { class: "br-v" }, x.v), el("p", null, [x.l + " ", pg(x.pg), " ", cites(x.s)])]))) : null,
        el("h4", { class: "br-sh" }, [IC("shield_checkmark"), X.sum || "Every move was a chance to stop it"]),
        el("ol", { class: "br-sum" }, A.map((a, j) => el("li", { class: seen.has(j) ? "seen" : null }, [
          tile(a.ic, "xs def"), el("small", null, TF("~{0} · {1}", T(a.t), T(a.h))), el("b", null, a.stop.n)]))),
        X.cta ? el("div", { class: "br-cta" }, X.cta.map(c => el("a", { class: "btn" + (c.primary ? " primary" : ""), href: c.href }, [c.ic ? IC(c.ic) : null, c.t]))) : null
      ])];
    }
    function go(i) {
      cur = Math.max(0, Math.min(last, i));
      dots.forEach((d, j) => { d.setAttribute("aria-pressed", String(j === cur)); d.classList.toggle("past", j < cur); d.classList.toggle("saved", seen.has(j)); });
      fill.style.width = (cur / last * 100) + "%";
      stage.textContent = "";
      stage.append(...(cur < last ? scene(cur) : ending()));
      prev.disabled = cur === 0;
      rev.hidden = cur === last;
      rev.setAttribute("aria-expanded", String(seen.has(cur)));
      next.textContent = "";
      next.append(...(cur === last ? [IC("arrow_repeat_all"), T("Start again")] : [T(cur === last - 1 ? (X.t || "What’s next") : "Next move"), IC("arrow_right")]));
    }
    function reveal(open) {
      const p = $("#br-stop", stage); if (!p) return;
      if (open) seen.add(cur); else seen.delete(cur);
      rev.setAttribute("aria-expanded", String(open));
      dots[cur].classList.toggle("saved", open);
      if (M()) M().reveal(p, open); else p.hidden = !open;
    }
    const setPlay = on => { play.textContent = ""; play.append(IC(on ? "pause" : "play"), T(on ? "Pause" : "Play the story")); play.setAttribute("aria-pressed", String(on)); };
    function stopPlay() { if (timer) clearInterval(timer); timer = null; setPlay(false); }
    play.addEventListener("click", () => {
      if (timer) { stopPlay(); return; }
      if (cur >= last) { seen.clear(); go(0); }
      setPlay(true);
      timer = setInterval(() => {
        if (cur >= last) { stopPlay(); return; }
        if (!seen.has(cur)) reveal(true); else go(cur + 1);
      }, 3400);
    });
    prev.addEventListener("click", () => { stopPlay(); go(cur - 1); });
    next.addEventListener("click", () => { stopPlay(); if (cur === last) { seen.clear(); go(0); } else go(cur + 1); });
    rev.addEventListener("click", () => { stopPlay(); reveal(rev.getAttribute("aria-expanded") !== "true"); });
    setPlay(false);
    go(0);
    const tab = qaHook(box, async () => {
      play.click(); stopPlay();
      for (let i = 0; i < last; i++) { go(i); reveal(true); await wait(30); }
      go(last); await wait(30);
      seen.clear(); go(0);
    });
    if (tab) { const leave = hooks.leave[tab]; hooks.leave[tab] = () => { if (leave) leave(); stopPlay(); }; }
  });

  /* ---------- howsee: an animated two-mode explainer (e.g. "Agentless scan" vs "Sensor at runtime"). Steps joined by links:
     the link into the current step carries moving dashes, finished links turn solid; the second mode uses the defender blue.
     It plays while in view (unless the reader takes over or prefers reduced motion), runs every mode in turn, and every step
     can be selected. ---------- */
  C.render(function renderHowSee() {
    const box = $("[data-r=howsee]"), D0 = S.HOWSEE; if (!box || !D0) return;
    const D = Array.isArray(D0) ? D0 : D0.modes, label = Array.isArray(D0) ? "Modes" : (D0.label || "Modes");
    let mode = 0, cur = 0, timer = null, user = false, nodes = [];
    box.classList.add("card", "howsee");
    const seg = el("div", { class: "seg", role: "group", "aria-label": label });
    const mBtns = D.map((m, i) => {
      const b = el("button", { type: "button", "aria-pressed": String(i === 0) }, m.n);
      b.addEventListener("click", () => { stopPlay(true); setMode(i); });
      seg.appendChild(b); return b;
    });
    const play = el("button", { type: "button", class: "btn sm hs-play", "aria-pressed": "false" });
    const desc = el("p", { class: "hs-d" }), list = el("ol", { class: "hs-steps" }), cap = el("div", { class: "hs-cap", "aria-live": "polite" });
    box.append(el("div", { class: "hs-top" }, D.length > 1 ? [seg, play] : [play]), desc, list, cap);
    function setMode(i) {
      mode = i;
      mBtns.forEach((x, j) => x.setAttribute("aria-pressed", String(j === i)));
      const m = D[i];
      desc.textContent = m.d ? T(m.d) : "";
      list.textContent = ""; list.dataset.mode = m.k || String(i); list.dataset.alt = String(i % 2);
      list.style.setProperty("--hs-n", m.steps.length);
      nodes = m.steps.map((s, j) => {
        const b = el("button", { type: "button", class: "hs-n" }, [el("span", { class: "hs-ic", "aria-hidden": "true" }, IC(s.ic)), el("span", { class: "hs-no", "aria-hidden": "true" }, String(j + 1).padStart(2, "0")), el("b", null, s.h)]);
        b.addEventListener("click", () => { stopPlay(true); go(j); });
        list.appendChild(el("li", null, b));
        return b;
      });
      go(0);
    }
    function go(i) {
      cur = i;
      const s = D[mode].steps[i];
      nodes.forEach((b, j) => { b.parentNode.className = j < i ? "done" : j === i ? "cur" : ""; b.setAttribute("aria-current", j === i ? "step" : "false"); });
      cap.textContent = "";
      cap.append(el("p", { class: "hs-k" }, TF("~Step {0} of {1}", i + 1, nodes.length)), el("h4", null, s.h), el("p", null, [s.p + " ", s.s ? cites(s.s) : null]));
    }
    const setPlay = on => { play.textContent = ""; play.append(IC(on ? "pause" : "play"), T(on ? "Pause" : "Play")); play.setAttribute("aria-pressed", String(on)); };
    const tick = () => { if (cur + 1 < nodes.length) go(cur + 1); else setMode((mode + 1) % D.length); };
    function startPlay() { if (timer) return; setPlay(true); timer = setInterval(tick, 2800); }
    function stopPlay(byUser) { if (timer) clearInterval(timer); timer = null; setPlay(false); if (byUser) user = true; }
    play.addEventListener("click", () => { if (timer) stopPlay(true); else { user = false; startPlay(); } });
    setPlay(false); setMode(0);
    if (window.IntersectionObserver && !reduce) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !user) startPlay(); else if (!e.isIntersecting) stopPlay(false); }), { threshold: 0.4 }).observe(box);
    qaHook(box, async () => {
      play.click(); stopPlay(false);
      for (let i = 0; i < D.length; i++) { setMode(i); for (let j = 0; j < nodes.length; j++) { go(j); await wait(20); } }
      setMode(0); user = false;
    });
  });

  /* ---------- howto: numbered how-to steps in a tinted panel (e.g. how to run a query before a checklist). Several per page:
     data-k picks the data set (default HOWTO). ---------- */
  C.render(function renderHowTo() {
    C.$$("[data-r=howto]").forEach(box => {
      const D = S[box.dataset.k || "HOWTO"]; if (!D) return;
      box.classList.add("howto");
      const ol = el("ol", { class: "howto-steps" }, D.steps.map((s, i) => el("li", null, [
        el("span", { class: "howto-sh", "aria-hidden": "true" }, [el("span", { class: "howto-ic" }, IC(s.ic || "checkmark_circle")), el("span", { class: "howto-no" }, String(i + 1).padStart(2, "0"))]),
        el("b", null, s.h), el("p", null, [s.p + (s.s ? " " : ""), s.s ? cites(s.s) : null])
      ])));
      ol.style.setProperty("--ht-n", Math.min(4, D.steps.length));
      ol.style.setProperty("--ht-n2", Math.min(2, D.steps.length));
      box.append(...[
        D.h ? el("h3", null, [tile(D.ic || "play_circle", "sm def"), D.h]) : null,
        ol,
        D.note || D.s ? el("p", { class: "howto-src" }, [D.note ? el("span", { class: "small muted" }, D.note) : null, D.s ? " " : null, D.s ? cites(D.s) : null]) : null
      ].filter(Boolean));
    });
  });

  /* ---------- envs: where it works, one card per environment with its mark, a status pill and a note, tinted by status
     (covered = teal, partly = amber). Several per page: data-k picks the data set (default ENVS). ---------- */
  const ENV_ST = { yes: ["checkmark_circle", "Covered"], part: ["warning", "Partly covered"], no: ["dismiss_circle", "Not covered"], na: ["circle_half_fill", "Not applicable"] };
  C.render(function renderEnvs() {
    C.$$("[data-r=envs]").forEach(box => {
      const D = S[box.dataset.k || "ENVS"]; if (!D) return;
      const items = Array.isArray(D) ? D : D.items, ST = Object.assign({}, ENV_ST, (!Array.isArray(D) && D.st) || {});
      const grid = el("div", { class: "envs" }, items.map(([n, st, note]) => el("div", { class: "env st-" + st }, [
        el("span", { class: "env-h" }, [envMark(n), el("b", null, n)]),
        el("small", { class: "env-st" }, [IC(ST[st][0]), ST[st][1]]),
        note ? el("p", null, note) : null
      ])));
      grid.style.setProperty("--env-n", Math.min(4, items.length));
      grid.style.setProperty("--env-n2", Math.min(2, items.length));
      box.append(...[grid, D.s ? el("p", { class: "envs-src" }, [el("span", { class: "small muted" }, D.label || "Sources:"), " ", cites(D.s)]) : null].filter(Boolean));
    });
  });

  /* ---------- faq: questions heard in the field, answered from public sources. Answers glide open and shut (motion.js);
     "Open all" flips to "Close all" as soon as a glide starts. ---------- */
  C.render(function renderFaq() {
    const box = $("[data-r=faq]"); if (!box || !S.FAQ) return;
    const items = S.FAQ.map(([q, a, s, pv], i) => el("details", { class: "faq", id: "faq-" + (i + 1) }, [
      el("summary", null, [el("span", { class: "faq-q" }, [q, pv ? el("span", { class: "pv" }, "Preview") : null]), el("span", { class: "faq-i", "aria-hidden": "true" }, IC("chevron_down"))]),
      el("div", { class: "faq-a" }, el("p", null, [a + " ", cites(s)]))
    ]));
    const all = el("button", { type: "button", class: "btn sm" }, "Open all");
    const isOpen = d => d.open && !d.classList.contains("closing");
    const sync = () => { all.textContent = T(items.every(isOpen) ? "Close all" : "Open all"); };
    all.addEventListener("click", () => {
      const open = !items.every(isOpen), Mo = window.SITE_MOTION;
      items.forEach(d => { if (Mo && !Mo.reduce) (open ? Mo.expand : Mo.shut)(d); else d.open = open; });
      sync();
    });
    items.forEach(d => { d.addEventListener("toggle", sync); d.querySelector("summary").addEventListener("click", () => setTimeout(sync)); });
    box.append(el("div", { class: "faq-tools" }, [el("span", { class: "small muted" }, N("{0} question", "{0} questions", items.length)), all]), el("div", { class: "card faqs" }, items));
    qaHook(box, async () => { items.forEach(d => { d.open = true; }); sync(); });
  });

  /* ---------- pager: the bottom of every page says where the story goes next (and back), so the tabs read as one journey.
     SITE.PAGER holds an optional teaser per tab id; without SITE.PAGER there is no pager. ---------- */
  C.render(function renderPager() {
    const P = S.PAGER; if (!P) return;
    const tabs = C.$$(".tabs [role=tab]").map(b => [b.dataset.tab, b.textContent.trim()]);
    const card = (t, dir, k) => el("a", { class: "pg " + dir, href: "#" + t[0] }, [
      el("span", { class: "pg-k" }, dir === "prev" ? [IC("arrow_left"), k] : [k, IC("arrow_right")]), el("b", null, t[1]), P[t[0]] ? el("small", null, P[t[0]]) : null]);
    tabs.forEach(([k], i) => {
      const panel = $("#p-" + k); if (!panel) return;
      panel.appendChild(el("nav", { class: "pager", "aria-label": "Pages" }, [
        i > 0 ? card(tabs[i - 1], "prev", "Previous") : el("span"),
        i < tabs.length - 1 ? card(tabs[i + 1], "next", "Next") : card(tabs[0], "next", "Back to the start")
      ]));
    });
  });

  /* ===== Agents, secured: topic components ===== */

  /* ---------- numbers: headline numbers that count up when they scroll into view; data-k picks the data set (default NUMBERS) ---------- */
  C.render(function renderNumbers() {
    C.$$("[data-r=numbers]").forEach(box => {
      const D = S[box.getAttribute("data-k") || "NUMBERS"]; if (!D) return;
      box.classList.add("n" + D.length);
      D.forEach(n => {
        const f = v => (n.pre || "") + (n.dec ? v.toFixed(n.dec) : Math.round(v).toLocaleString("en-US")) + (n.unit || "");
        const v = el("div", { class: "v" }, f(reduce ? n.v : 0));
        box.appendChild(el("div", { class: "card num" }, [tile(n.ic, "sm"), v,
          el("p", null, [n.l, n.pg ? " " : null, n.pg ? el("span", { class: "br-pg" }, TF("~p. {0}", n.pg)) : null]), cites(n.s)]));
        C.countUp(v, n.v, f);
      });
    });
  });

  /* ---------- cardset: same-shaped cards (label, title, text, sources, optional tag line, Preview pill and a link to a tab).
     The container's class sets the grid (g2, g3, g4); data-k picks the data set. ---------- */
  C.render(function renderCardSet() {
    C.$$("[data-r=cardset]").forEach(box => {
      const D = S[box.dataset.k]; if (!D) return;
      D.forEach(c => box.appendChild(el("div", { class: "card cs" + (c.tone ? " t-" + c.tone : "") }, [
        el("div", { class: "cs-h" }, [tile(c.ic, isProd(c.ic) ? "sm" : "sm " + (c.tone || "def")),
          el("div", null, [c.n ? el("p", { class: "cs-n" }, c.n) : null, el("h3", null, [c.h, c.pv ? el("span", { class: "pv" }, "Preview") : null])])]),
        el("p", null, [c.p + " ", cites(c.s)]),
        c.tag ? el("p", { class: "cs-tag" + (c.tag[2] ? " k-" + c.tag[2] : "") }, [IC(c.tag[0]), c.tag[1]]) : null,
        c.go ? el("a", { class: "cs-go", href: c.go[0] }, [c.go[1], IC("arrow_right")]) : null
      ])));
    });
  });

  /* ---------- hunts: hunting queries with copy buttons (queries stay English; credit the rule they adapt) ---------- */
  C.render(function renderHunts() {
    const box = $("[data-r=hunts]"), D = S.HUNTS; if (!box || !D) return;
    D.forEach(h => {
      const pre = el("pre", { class: "kql", tabindex: "0", translate: "no" });
      pre.appendChild(C.kql(h.q));
      box.appendChild(el("div", { class: "card hunt" }, [
        el("div", { class: "card-head" }, [tile(h.ic, "sm def"), el("div", null, [el("div", { class: "w" }, h.w), el("h3", null, h.h)])]),
        el("p", null, [h.p + " ", cites(h.s)]), pre,
        el("div", { class: "hunt-f" }, [C.copyBtn(h.q, "Copy query"), h.cr ? el("span", { class: "small muted" }, h.cr) : null])
      ]));
    });
  });

  /* ---------- snippet: a labelled code sample with a copy button (code stays English); data-k picks the data set ---------- */
  C.render(function renderSnippet() {
    C.$$("[data-r=snippet]").forEach(box => {
      const D = S[box.dataset.k]; if (!D) return;
      box.classList.add("card", "snip");
      const pre = el("pre", { class: "kql", tabindex: "0", translate: "no" }, D.kql ? C.kql(D.code) : el("code", { translate: "no" }, D.code));
      box.append(el("div", { class: "snip-h" }, [tile(D.ic || "code", "xs def"), el("b", null, D.h), C.copyBtn(D.code, D.btn || "Copy")]), pre,
        D.p ? el("p", { class: "small muted" }, [D.p + " ", cites(D.s)]) : null);
    });
  });

  /* ---------- Your action: a readiness check that builds the 30/60/90-day plan (each action carries the question it closes;
     no question = everyone). Ported from Cloud, secured. ---------- */
  const STATE = ["no", "part", "yes"];
  const TAGTXT = { no: "Not yet", part: "Partly", unk: "Unanswered" };
  const ARIA = { no: "~From question {0}, answered Not yet. Go to the question.", part: "~From question {0}, answered Partly. Go to the question.", unk: "~From question {0}, not answered yet. Go to the question.", full: "~From question {0}. Go to the question." };
  const stOf = v => (v == null ? "unk" : STATE[v]);
  const phasesFor = q => S.PLAN.map((p, pi) => (p.i.some(it => it[2] === q) ? pi : -1)).filter(pi => pi >= 0);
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
    S.PLAN.forEach(p => p.i.forEach(it => cites(it[1])));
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
            tag = el("button", { type: "button", class: "qtag s-" + x.st }, TAGTXT[x.st] ? TF("~Q{0} · {1}", x.q, T(TAGTXT[x.st])) : TF("~Q{0}", x.q));
            tag.setAttribute("title", TF("~Question {0}: {1}", x.q, T(S.READINESS[x.q - 1].q)));
            tag.setAttribute("aria-label", TF(ARIA[x.st], x.q));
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
        el("p", { class: "small muted" }, "Keep them working: review the agent registry and its risk signals every week, and apply your policy template to every new agent.")
      ])]));
      return total;
    };
  });

  C.render(function renderReady() {
    const list = $("[data-r=ready]"), score = $("[data-r=score]"); if (!list || !score || !S.READINESS) return;
    let ans = C.store.get("agents-ready", []);
    if (!Array.isArray(ans) || ans.length !== S.READINESS.length) ans = S.READINESS.map(() => null);
    const rows = S.READINESS.map((r, i) => {
      const seg = el("div", { class: "seg", role: "group" });
      seg.setAttribute("aria-label", TF("~Answer for question {0}", i + 1));
      [[2, "Yes"], [1, "Partly"], [0, "Not yet"]].forEach(([v, l]) => {
        const b = el("button", { type: "button", "data-v": String(v), "aria-pressed": ans[i] === v ? "true" : "false" }, l);
        b.addEventListener("click", () => { ans[i] = ans[i] === v ? null : v; C.store.set("agents-ready", ans); sync(); });
        seg.appendChild(b);
      });
      const qp = el("div", { class: "qp" }), li = el("li", { id: "rq-" + (i + 1) }, [el("div", { class: "q" }, [el("span", null, r.q), " ", el("a", { href: "#" + r.l }, "How →"), qp]), seg]);
      list.appendChild(li);
      return { li, seg, qp, ph: phasesFor(i + 1) };
    });
    score.innerHTML = '<svg viewBox="0 0 170 170" role="img" aria-labelledby="sct"><title id="sct">Readiness score</title><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f6cbd"/><stop offset="1" stop-color="#0b7f6b"/></linearGradient></defs><circle class="bgc" cx="85" cy="85" r="70"/><circle class="fgc" cx="85" cy="85" r="70"/><text class="pct" x="85" y="92">0%</text><text class="lbl" x="85" y="114">ready</text></svg>';
    $("#sct", score).textContent = T("Readiness score");
    $(".lbl", score).textContent = T("ready");
    const msg = el("p", { class: "msg" }), tally = el("div", { class: "tally" }), cnt = el("p", { class: "small muted" });
    const toPlan = el("button", { type: "button", class: "btn primary sm toplan" });
    toPlan.addEventListener("click", goPlan);
    const reset = el("button", { type: "button", class: "btn sm" }, "Clear answers");
    reset.addEventListener("click", () => { ans = S.READINESS.map(() => null); C.store.set("agents-ready", ans); sync(); });
    [msg, tally, cnt, toPlan, reset].forEach(x => score.appendChild(x));
    const fg = $(".fgc", score), pctT = $(".pct", score), CIRC = 2 * Math.PI * 70;
    fg.setAttribute("stroke-dasharray", CIRC.toFixed(1));
    function sync() {
      rows.forEach(({ li, seg, qp, ph }, i) => {
        C.$$("button", seg).forEach(b => b.setAttribute("aria-pressed", ans[i] === Number(b.dataset.v) ? "true" : "false"));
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
        : "Strong. Your plan below is mostly about keeping every new agent registered, owned and watched.");
      tally.textContent = "";
      [[0, "no", "Not yet"], [1, "part", "Partly"], [2, "yes", "Yes"]].forEach(([v, k, l]) => { const c = ans.filter(a => a === v).length; if (c) tally.appendChild(el("span", { class: "s-" + k }, TF("~{0} " + l, c))); });
      const acts = planUpdate ? planUpdate(ans) : 0;
      toPlan.textContent = TF(n ? (acts === 1 ? "~See your plan: {0} action ↓" : "~See your plan: {0} actions ↓") : (acts === 1 ? "~See the full plan: {0} action ↓" : "~See the full plan: {0} actions ↓"), acts);
    }
    sync();
    // QA and string recording: every result state (all "Yes", all "Partly", all "Not yet", partly answered, mixed), then restore.
    qaHook(list, async () => {
      const saved = ans.slice();
      for (const v of [2, 1, 0]) { ans = S.READINESS.map(() => v); sync(); await wait(30); }
      for (const v of [2, 1, 0]) { ans = S.READINESS.map((_, i) => (i % 3 === 0 ? null : v)); sync(); await wait(30); }
      ans = S.READINESS.map((_, i) => [0, 1, 2][i % 3]); sync(); await wait(30);
      ans = saved; sync();
    });
  });

  C.render(function renderLeaders() {
    const box = $("[data-r=leaders]"); if (!box || !S.LEADERSHIP) return;
    S.LEADERSHIP.forEach(l => box.appendChild(el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile(l.ic, "sm vio"), el("h3", null, l.h)]), el("p", null, l.p), cites(l.s)])));
  });

  /* ===== Agents, secured: components for this site ===== */
  const ST_LABEL = { yes: "Covered", part: "Partly", no: "Not covered", na: "Not applicable" };

  /* ---------- anatomy: the six parts of an agent around it; select a part to see what can go wrong and what governs it ---------- */
  C.render(function renderAnatomy() {
    const box = $("[data-r=anatomy]"), D = S.ANATOMY; if (!box || !D) return;
    box.classList.add("card", "anat");
    const det = el("div", { class: "anat-d", "data-swap": "h", "aria-live": "polite" });
    const btns = D.parts.map((p, i) => {
      const b = el("button", { type: "button", class: "anat-p", "aria-pressed": "false" }, [tile(p.ic, "sm"), el("span", null, [el("b", null, p.n), el("small", null, p.d)])]);
      b.addEventListener("click", () => set(i));
      return b;
    });
    const half = Math.ceil(D.parts.length / 2);
    box.append(el("div", { class: "anat-map", role: "group", "aria-label": D.label }, [
      el("div", { class: "anat-col l" }, btns.slice(0, half)),
      el("div", { class: "anat-core", "aria-hidden": "true" }, [el("span", { class: "anat-ring" }), tile("bot_sparkle", "vio"), el("b", null, D.core), el("small", null, D.sub)]),
      el("div", { class: "anat-col r" }, btns.slice(half))
    ]), det);
    function set(i) {
      const p = D.parts[i];
      btns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
      det.textContent = "";
      det.append(
        el("div", { class: "anat-dh" }, [tile(p.ic, "sm vio"), el("div", null, [el("h3", null, p.n), el("p", null, p.d)])]),
        el("div", { class: "anat-dg" }, [
          el("div", { class: "anat-risk" }, [C.h4i("warning", "What can go wrong"), el("p", null, p.risk)]),
          el("div", { class: "anat-ctl" }, [C.h4i("shield_checkmark", "What governs it"), el("p", null, [p.ctl + " ", cites(p.s)])])
        ]));
    }
    set(0);
    qaHook(box, async () => { for (let i = 0; i < D.parts.length; i++) { set(i); await wait(20); } set(0); });
  });

  /* ---------- coverage: kinds of agent down the side with a dot per control family; select one for the details ---------- */
  C.render(function renderCoverage() {
    const box = $("[data-r=coverage]"), D = S.COVERAGE; if (!box || !D) return;
    box.classList.add("card", "cov");
    const det = el("div", { class: "cov-d", "data-swap": "h", "aria-live": "polite" });
    const head = el("div", { class: "cov-hd", "aria-hidden": "true" }, [el("span", { class: "cov-hk" }, "Kind of agent"),
      el("span", { class: "cov-cols" }, D.cols.map(c => el("span", { class: "cov-ch", title: c.n }, IC(c.ic))))]);
    const list = el("div", { class: "cov-list", role: "group", "aria-label": "Kinds of agent" });
    const rows = [];
    const groupName = g => (D.groups.find(x => x[0] === g) || [g, g])[1];
    D.groups.forEach(([g, gn]) => {
      list.appendChild(el("p", { class: "cov-g" }, gn));
      D.kinds.forEach((k, i) => {
        if (k.g !== g) return;
        const b = el("button", { type: "button", class: "cov-row", "aria-pressed": "false" }, [
          el("span", { class: "cov-n" }, [tile(k.ic, isProd(k.ic) ? "xs" : "xs def"), el("span", null, k.n)]),
          el("span", { class: "cov-cols", "aria-hidden": "true" }, D.cols.map(c => el("span", { class: "cov-dot s-" + k.c[c.k][0] })))
        ]);
        b.setAttribute("aria-label", T(k.n) + ". " + D.cols.map(c => TF("~{0}: {1}", T(c.n), T(ST_LABEL[k.c[c.k][0]]))).join(", "));
        b.addEventListener("click", () => set(i));
        rows[i] = b; list.appendChild(b);
      });
    });
    const legend = el("div", { class: "cov-leg", "aria-hidden": "true" }, ["yes", "part", "no", "na"].map(s => el("span", null, [el("span", { class: "cov-dot s-" + s }), ST_LABEL[s]])));
    box.append(el("div", { class: "cov-l" }, [head, list, legend]), det);
    function set(i) {
      const k = D.kinds[i];
      rows.forEach((r, j) => r && r.setAttribute("aria-pressed", String(j === i)));
      det.textContent = "";
      det.append(
        el("div", { class: "cov-dh" }, [tile(k.ic, isProd(k.ic) ? "" : "def"), el("div", null, [el("p", { class: "cov-k" }, groupName(k.g)), el("h3", null, k.n), el("p", { class: "cov-eg" }, k.eg)])]),
        el("p", { class: "cov-how" }, [IC("plug_connected"), el("b", null, "How it joins:"), " ", el("span", null, k.how)]),
        el("ul", { class: "cov-rows" }, D.cols.map(c => {
          const [st, note, s] = k.c[c.k];
          return el("li", { class: "s-" + st }, [el("span", { class: "cov-ci", "aria-hidden": "true" }, IC(c.ic)),
            el("div", null, [el("div", { class: "cov-rh" }, [el("b", null, c.n), el("span", { class: "cov-st s-" + st }, ST_LABEL[st])]), el("p", null, [note + " ", s && s.length ? cites(s) : null])])]);
        })));
    }
    set(0);
    qaHook(box, async () => { for (let i = 0; i < D.kinds.length; i++) { set(i); await wait(20); } set(0); });
  });

  /* ---------- platforms: what registry sync can do on each connected platform ---------- */
  C.render(function renderPlatforms() {
    const box = $("[data-r=platforms]"), D = S.PLATFORMS; if (!box || !D) return;
    box.classList.add("card", "plat");
    const mark = n => (S.ENV_MARK && S.ENV_MARK[n] ? C.envMark(n) : el("span", { class: "env-lg f", "aria-hidden": "true" }, IC("cloud")));
    box.appendChild(el("div", { class: "pl-row pl-h" }, [el("span", null, [el("b", null, "Platform"), " ", el("span", { class: "pv" }, "Preview")])].concat(D.cols.map(c => el("span", { class: "pl-hc" }, c)))));
    D.rows.forEach(([n, d, f]) => box.appendChild(el("div", { class: "pl-row" }, [
      el("span", { class: "pl-n" }, [mark(n), el("span", null, [el("b", { translate: "no" }, n), el("small", null, d)])])
    ].concat(D.cols.map((c, i) => {
      const y = f[i] === "y";
      return el("span", { class: "pl-c " + (y ? "y" : "s") }, [IC(y ? "checkmark_circle" : "timer"), el("span", { class: "pl-lab" }, c), el("span", { class: "pl-v" }, y ? "Yes" : "Coming soon")]);
    })))));
    box.appendChild(el("p", { class: "small muted pl-foot" }, ["“Coming soon” means support is planned but not available yet. An agent ID here is an identifier for a synced agent, not an identity it signs in with. ", cites(D.s)]));
  });

  /* ---------- local agents: the support matrix as chips, filtered by what Defender and the admin center can do with them ---------- */
  C.render(function renderLocal() {
    const box = $("[data-r=local]"), D = S.LOCAL; if (!box || !D) return;
    box.classList.add("card", "loc");
    const count = el("p", { class: "loc-c", "aria-live": "polite" });
    const fl = el("div", { class: "chips filters", role: "group", "aria-label": "Filter local agents" });
    const chips = D.items.map(([n, v, f]) => {
      const li = el("li", { class: "loc-i", "data-f": f }, [el("b", { translate: "no" }, n), el("small", { translate: "no" }, v)]);
      if (f.indexOf("b") >= 0) { const x = el("span", { class: "loc-b" }, IC("prohibited")); x.setAttribute("title", T("Can be blocked from the Shadow AI page (preview)")); li.appendChild(x); }
      return li;
    });
    const fb = D.filters.map(([k, l]) => { const b = el("button", { type: "button", class: "chip toggle", "aria-pressed": String(k === "all") }, l); b.addEventListener("click", () => pick(k)); fl.appendChild(b); return b; });
    function pick(k) {
      fb.forEach((b, i) => b.setAttribute("aria-pressed", String(D.filters[i][0] === k)));
      let n = 0;
      chips.forEach(c => { const on = k === "all" || c.dataset.f.indexOf(k) >= 0; c.classList.toggle("dim", !on); if (on) n++; });
      count.textContent = k === "all" ? TF("~{0} local agents on Windows in Defender’s support matrix", D.items.length) : TF("~{0} of {1} match this filter", n, D.items.length);
    }
    box.append(fl, count, el("ul", { class: "loc-l" }, chips),
      el("p", { class: "small muted" }, ["Names as Defender for Endpoint’s support matrix lists them. Runtime protection: inspection through the agent’s own hooks or its network traffic, on Windows. Shadow AI page: detection in the Microsoft 365 admin center, in preview, where OpenClaw can also be blocked. ", cites(D.s)]));
    pick("all");
    qaHook(box, async () => { for (const [k] of D.filters) { pick(k); await wait(20); } pick("all"); });
  });

  /* ---------- guided demos: one illustrated product window per step, a guide cursor on what to select next, and a narration
     card with the team, the product, the feature's status and citations. Data: S.DEMO_* in data.js, one container per demo:
     <div data-r="demo" data-k="DEMO_X">. Window content (product chrome, tables, panes, terminal lines) stays English;
     narration, tips, chapters and end cards are translated. ---------- */
  const GD_APPS = {
    mac: { n: "Microsoft 365 admin center", ic: "grid_dots", me: "AR", nav: [["home", "Home"], ["person", "Users"], ["chat_sparkle", "Copilot"], ["bot", "Agents", ["Overview", "All agents", "Agent map", "Shadow AI", "Tools", "Settings"]], ["apps", "Apps"], ["people_team", "Teams & groups"], ["money", "Billing"], ["settings", "Setup"]] },
    entra: { n: "Microsoft Entra admin center", ic: "p:entra-id", me: "ML", nav: [["home", "Home"], ["person_key", "Entra ID", ["Overview", "Users", "Agents", "Conditional Access"]], ["person_warning", "ID Protection", ["Dashboard", "Risky users", "Risky agents"]], ["shield_task", "ID Governance", ["Entitlement management", "Dynamic permissions (Preview)", "Lifecycle workflows"]], ["pulse", "Monitoring & health", ["Sign-in logs", "Audit logs"]]] },
    myaccess: { n: "My Access", ic: "p:entra-id", me: "HK", nav: [["apps_list", "Access packages"], ["clipboard_task", "Requests"], ["checkmark_circle", "Approvals"], ["history", "Request history"]] },
    purview: { n: "Microsoft Purview", ic: "shield_lock", me: "SC", nav: [["home", "Home"], ["data_usage", "DSPM", ["Posture", "AI observability", "Activity explorer"]], ["document_lock", "Data Loss Prevention", ["Overview", "Policies", "Alerts"]], ["person_warning", "Insider Risk Management", ["Alerts", "Policies"]], ["history", "Audit"]] },
    defender: { n: "Microsoft Defender", ic: "shield_checkmark", me: "DM", nav: [["home", "Home"], ["alert_urgent", "Investigation & response", ["Incidents", "Alerts", "Advanced hunting"]], ["layer", "Assets", ["Devices", "Identities", "Applications", "Cloud", "AI agents"]], ["settings", "Settings", ["Security for AI"]]] },
    intune: { n: "Microsoft Intune admin center", ic: "p:intune", me: "AR", nav: [["home", "Home"], ["data_bar_vertical", "Dashboard"], ["grid", "All services"], ["laptop", "Devices", ["Overview", "All devices", "Configuration", "Compliance"]], ["apps", "Apps"], ["shield_lock", "Endpoint security"], ["bot", "Agents"], ["people", "Users"], ["settings", "Tenant administration"]] },
    term: { n: "Terminal", ic: "window_dev_tools", term: true },
    // Not a product window: a plain frame for a summary diagram. Its name is translated.
    concept: { n: "One agent ID across tools", ic: "person_key", plain: true }
  };
  const GD_ST = { ga: ["ga", "Generally available"], pv: ["pv", "Preview"], ppv: ["pv", "Private preview"], int: ["int", "Depends on how it connects"] };
  // Blocks drawn outside the page column: side panes, wizards that cover the page, and notifications.
  const GD_OUT = { pane: 1, flyout: 1, toast: 1 };

  C.render(function renderDemos() {
    C.$$("[data-r=demo]").forEach(box => { const D = S[box.dataset.k]; if (D) buildDemo(box, D); });
  });

  function buildDemo(box, D) {
    const NO = { translate: "no" };
    const E = (tag, cls, kids, a) => el(tag, Object.assign({ translate: "no" }, cls ? { class: cls } : null, a || null), kids);
    const steps = D.steps, n = steps.length;
    let cur = 0, done = false, appKey = null, curT = null;

    /* Chapters, then the narration card, then the window. */
    const chBtns = D.chapters.map(([label], i) => {
      const b = el("button", { type: "button", class: "gd-ch", "aria-pressed": "false" }, [el("i", { "aria-hidden": "true" }, String(i + 1)), label]);
      b.addEventListener("click", () => go(steps.findIndex(s => s.ch === i)));
      return b;
    });
    const prog = el("span", { class: "gd-prog", "aria-hidden": "true" });
    const mStep = el("b", { class: "gd-n" }), mWho = el("span", { class: "gd-who" }), mSt = el("span", { class: "gd-pill" });
    const say = el("p", { class: "gd-say" }), live = el("p", { class: "sr-only", role: "status", translate: "no" }); // composed from parts that are already translated
    const back = el("button", { type: "button", class: "btn sm" }, [IC("arrow_left"), "Back"]);
    const next = el("button", { type: "button", class: "btn sm primary gd-next" });
    const restart = el("button", { type: "button", class: "btn sm", hidden: "" }, [IC("arrow_clockwise"), "Start again"]);
    const nar = el("div", { class: "gd-nar" }, [prog, el("div", { class: "gd-meta" }, [mStep, mWho, mSt]), say, el("div", { class: "gd-ctl" }, [back, next, restart]), live]);

    const win = el("div", { class: "pa rg gd", role: "group" });
    const top = E("div", "rg-top gd-top"), nav = E("nav", "rg-nav gd-nav", null, { "aria-hidden": "true" }), main = E("div", "rg-main gd-main");
    const body = E("div", "rg-body gd-body", [nav, main]);
    const endT = el("b"), again = el("button", { type: "button", class: "btn sm primary" }, [IC("arrow_clockwise"), "Run it again"]);
    const endBtns = el("div", { class: "gd-endb" }, [again]);
    if (D.endLink) endBtns.appendChild(el("a", { class: "btn sm", href: "#" + D.endLink[0] }, [D.endLink[1], IC("arrow_right")]));
    const endCard = el("div", { class: "rg-end gd-end", hidden: "" }, [el("div", { class: "rg-endc" }, [tile("checkmark_circle", "def"), endT, endBtns])]);

    // Guide cursor, as in the product windows elsewhere on the site: a pointer with a hint on what to select next.
    const gTxt = el("span", { class: "gcur-t" }), gPtr = el("span", { class: "gcur-p" });
    gPtr.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 2.5v16.4l4.3-4.1 2.9 6.5 2.9-1.3-2.9-6.4h6z"/></svg>';
    const gcur = el("div", { class: "gcur snap", "aria-hidden": "true", hidden: "" }, [el("span", { class: "gcur-m" }, [el("span", { class: "gcur-ring" }), gPtr]), gTxt]);
    let gTarget = null;
    const at = (x, y) => { gcur.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)"; };
    function place() {
      if (!gTarget || gcur.hidden || !win.offsetParent) return;
      const a = win.getBoundingClientRect(), r = gTarget.getBoundingClientRect();
      const out = !r.width || r.bottom < a.top || r.top > a.bottom;
      gcur.classList.toggle("off", out);
      if (out) return;
      // Wide targets (list rows, banners) get the pointer near their text, not in the empty middle.
      const x = r.left - a.left + Math.min(r.width * .55, r.width - 10, 200), y = r.top - a.top + r.height * .6;
      at(x, y);
      gcur.classList.toggle("flip", x + 26 + gTxt.offsetWidth > a.width - 8);
      gcur.classList.toggle("up", y + 34 + gTxt.offsetHeight > a.height - 6);
      if (gcur.classList.contains("snap")) { void gcur.offsetWidth; gcur.classList.remove("snap"); }
    }
    function guide(target, text) {
      gTarget = target;
      if (!target) { gcur.hidden = true; return; }
      gTxt.textContent = T(text);
      if (gcur.hidden) gcur.classList.add("snap");
      gcur.hidden = false;
      gcur.classList.add("tap");
      // A target inside a scrolling area (a wizard or a long pane) is brought into view first.
      const sc = target.closest(".gd-flb, .gd-pane");
      if (sc && sc.scrollHeight > sc.clientHeight) {
        const r = target.getBoundingClientRect(), b = sc.getBoundingClientRect();
        if (r.bottom > b.bottom - 8 || r.top < b.top) sc.scrollTop += r.top - b.top - 24;
      }
      requestAnimationFrame(place);
    }
    win.append(top, body, endCard, gcur);
    box.classList.add("gd-box");
    box.append(el("div", { class: "gd-chs", role: "group", "aria-label": "Chapters" }, chBtns), nar, win);

    /* Window content. tg() turns the step's target into something to click: a button, or role=button with a tab stop. */
    const tn = t => (t ? " t-" + t : "");
    function tg(e, t) {
      if (!t || t !== curT) return e;
      e.dataset.gt = t; e.classList.add("gd-go");
      if (e.tagName === "BUTTON") e.type = "button"; else { e.setAttribute("role", "button"); e.tabIndex = 0; }
      return e;
    }
    const tag = t => (t && t === curT ? "button" : "span");
    const trail = (list, cls) => E("div", cls, list.reduce((a, c, i) => a.concat(i ? [IC("chevron_right"), c] : [c]), []));
    // Table cells: text, an agent or item with an icon, a risk level bar, a chip, or a coloured status.
    function cell(c) {
      if (c == null || c === "") return E("span", "rg-none", "—");
      if (typeof c === "string") return E("span", null, c);
      if (c.ai) return tg(E(tag(c.t), "rg-nm" + (c.lnk ? " lnk" : ""), [E("span", "rg-ai", IC(c.ai), { "aria-hidden": "true" }), E("b", null, c.v), c.cnt ? E("span", "gd-cntb", c.cnt) : null]), c.t);
      if (c.lv) return tg(E(tag(c.t), "gd-lv l" + c.lv, [E("span", "gd-lvb", [E("i"), E("i"), E("i")], { "aria-hidden": "true" }), c.v]), c.t);
      if (c.chips) return E("span", "gd-tchips", c.chips.map(x => E("span", "gd-tchip", x)));
      return tg(E(tag(c.t), "gd-cell" + tn(c.tone) + (c.b ? " b" : "") + (c.lnk ? " lnk" : ""), [c.ic ? IC(c.ic) : null, c.v]), c.t);
    }
    const btn = ([l, cls, t, ic]) => tg(E(tag(t), "fb" + (cls ? " " + cls : ""), [ic ? IC(ic) : null, l]), t);
    // A blade's own menu (Microsoft Entra): items, with ["#", "Group"] for group headings.
    const bmenu = (items, on) => E("nav", "gd-bm", items.map(x => Array.isArray(x) ? E("span", "gd-bmh", x[1]) : E("span", "gd-bmi" + (x === on ? " on" : ""), x)), { "aria-hidden": "true" });
    const B = {
      h: b => E("h4", "gd-h", b.v),
      p: b => E("p", "gd-p", b.v),
      // Stat cards: big numbers, or the admin center's compact pills (label, info icon, number) when b.pill.
      stats: b => E("div", b.pill ? "gd-pills" : "rg-stats gd-stats", b.items.map(([l, v, o]) => {
        o = o || {};
        const kids = b.pill ? [E("span", null, l), IC("info"), E("b", null, v)] : [E("span", null, [l, " ", IC("info")]), E("b", null, v)];
        return tg(E(o.t && o.t === curT ? "button" : "div", (b.pill ? "gd-pl" : "rg-stat") + tn(o.tone) + (o.on ? " on" : ""), kids), o.t);
      })),
      // A list page's toolbar: search box and buttons, then filter chips and the item count.
      bar: b => E("div", "gd-tb", [
        E("div", "gd-tb1", [b.q ? E("span", "gd-q", [IC("search"), E("span", null, b.q)]) : null, E("span", "gd-sp"), b.btns ? E("span", "gd-bb", b.btns.map(([l, ic, t, off]) => tg(E(tag(t), "fb" + (off ? " off" : ""), [ic ? IC(ic) : null, l]), t))) : null]),
        b.chips || b.n ? E("div", "gd-tb2", [E("span", "gd-fc", (b.chips || []).map(c => Array.isArray(c) ? E("span", "gd-fch on", c[0]) : E("span", "gd-fch", c))), b.n ? E("span", "gd-cnt", b.n) : null]) : null
      ]),
      // A flat command bar (Microsoft Entra, Microsoft Purview): [label, icon, target, disabled].
      cmd: b => E("div", "gd-cmd", b.items.map(([l, ic, t, off]) => tg(E(tag(t), "gd-cb" + (off ? " off" : ""), [ic ? IC(ic) : null, l]), t))),
      // Overview cards: a label, a number with an optional change badge, a line of context and a link.
      ocards: b => E("div", "gd-oc", b.items.map(c => E("div", "gd-ocd", [E("span", "gd-och", [c.h, c.i ? IC("info") : null]), E("span", "gd-ocn", [E("b", null, c.n), c.d ? E("span", "gd-dl" + tn(c.dt), c.d) : null]), c.p ? E("small", null, c.p) : null, c.a ? E("span", "gd-lnk", c.a + " →") : null]))),
      // Action cards (Top actions for you): a count, a few rows and a button.
      acards: b => E("div", "gd-ac", b.items.map(c => E("div", "gd-acd" + tn(c.tone), [
        E("span", "gd-ach", [c.h, c.i ? IC("info") : null]),
        E("span", "gd-acn", [E("b", null, c.n), c.badge ? E("span", "gd-bdg", c.badge) : null]),
        c.p ? E("small", null, c.p) : null,
        c.rows ? E("div", "gd-acr", c.rows.map(([l, r]) => E("div", null, [E("span", null, l), E("span", null, r)]))) : null,
        c.btn ? tg(E(tag(c.btn[1]), "fb gd-acb", c.btn[0]), c.btn[1]) : null
      ]))),
      // Risk tiles with a coloured edge (ID Protection reports).
      rtiles: b => E("div", "gd-rt", b.items.map(([l, v, c]) => E("div", "gd-rti" + (c ? " c-" + c : ""), [E("span", null, l), E("b", null, v)]))),
      // Conditional Access policy assignments: sections and rows, the open one outlined.
      assign: b => E("div", "gd-asg", b.items.map(it => it.sec ? E("span", "gd-asgh", it.sec) : tg(E(it.t && it.t === curT ? "button" : "div", "gd-asgi" + (it.on ? " on" : ""), [E("span", null, [it.h, it.req ? E("i", "gd-req", "*") : null, IC("info")]), E("span", "gd-lnk", it.v)]), it.t))),
      seg: b => E("div", "gd-fld", [b.l ? E("span", "gd-lbl", b.l) : null, tg(E(tag(b.t), "gd-seg", b.items.map((x, i) => E("span", i === b.on ? "on" : null, x))), b.t)]),
      sect: b => E("div", "gd-sec", [E("div", "gd-sech", [IC(b.open === false ? "chevron_right" : "chevron_down"), E("b", null, b.h), b.n != null ? E("span", "gd-secn", b.n) : null])].concat(b.open === false ? [] : (b.blocks || []).map(block))),
      kvg: b => E("div", "gd-kvg", b.items.map(([k, v]) => E("div", null, [E("span", null, k), E("span", null, cell(v))]))),
      cond: b => E("div", "gd-cond", [E("div", "gd-condh", [E("span", null, "Criteria"), E("span", null, "Operator"), E("span", null, "Value")])]
        .concat(b.rows.map(r => E("div", "gd-condr", r.map(x => E("span", "gd-dd", [E("span", null, x), IC("chevron_down")])))), [E("span", "gd-lnk gd-addc", [IC("add"), "Add condition"])])),
      num: b => E("div", "gd-fld" + (b.dis ? " dis" : ""), [b.l ? E("span", "gd-lbl", b.l) : null, b.p ? E("small", "gd-help", b.p) : null, E("span", "gd-num", [b.pre ? E("span", null, b.pre) : null, E("span", "gd-inp gd-n2", b.v), b.u ? E("span", null, b.u) : null])]),
      table(b) {
        const opt = new Set(b.opt || []), wr = new Set(b.wrap || []), cls = i => "rg-c" + (opt.has(i) ? " gd-o" : "") + (wr.has(i) ? " gd-wr" : "");
        const t = E("div", "rg-tbl gd-tbl", [E("div", "rg-tr rg-th", b.cols.map((c, i) => E("span", cls(i), c, { role: "columnheader" })), { role: "row" })].concat(b.rows.map((r, ri) =>
          E("div", "rg-tr" + (b.hl === ri ? " hl" : "") + ((b.dim || []).indexOf(ri) >= 0 ? " dim" : ""), r.map((c, i) => E("span", cls(i), cell(c), { role: "cell" })), { role: "row" }))).concat(b.empty ? [E("div", "gd-empty", b.empty)] : []), { role: "table" });
        t.style.setProperty("--gw", b.w || "minmax(0,1.6fr) repeat(" + (b.cols.length - 1) + ",minmax(0,1fr))");
        if (b.wm) t.style.setProperty("--gwm", b.wm);
        return t;
      },
      list: b => E("div", "gd-list", b.items.map(it => tg(E(tag(it.t), "gd-li" + tn(it.tone), [it.ic ? E("span", "gd-lic", IC(it.ic), { "aria-hidden": "true" }) : null, E("span", "gd-lt", [E("b", null, it.h), it.p ? E("small", null, it.p) : null]), it.tag ? E("span", "gd-tag" + tn(it.tag[0]), it.tag[1]) : null]), it.t))),
      kv: b => E("dl", "rg-meta gd-kv", b.items.reduce((a, [k, v]) => a.concat([E("dt", null, k), E("dd", null, cell(v))]), [])),
      radio: b => E("div", "gd-fld" + (b.dis ? " dis" : ""), [b.l ? E("span", "gd-lbl", b.l) : null, b.p ? E("small", "gd-help", b.p) : null].concat(b.opts.map((o, i) => E("span", "gd-rad" + (i === b.on ? " on" : ""), [E("i", null, null, { "aria-hidden": "true" }), o])))),
      field: b => E("div", "gd-fld", [b.l ? E("span", "gd-lbl", b.l) : null, b.p ? E("small", "gd-help", b.p) : null, tg(E(tag(b.t), "gd-inp" + (b.ph ? " ph" : ""), [b.ic ? IC(b.ic) : null, E("span", null, b.v), b.dd ? IC("chevron_down") : null]), b.t)]),
      toggle: b => E("div", "gd-tgl" + (b.on ? " on" : ""), [E("i", null, null, { "aria-hidden": "true" }), E("span", null, [b.l, b.p ? E("small", null, b.p) : null])]),
      check: b => E("div", "gd-fld", [b.l ? E("span", "gd-lbl", b.l) : null].concat(b.items.map(([t, on]) => E("span", "gd-chk" + (on ? " on" : ""), [E("i", null, on ? IC("checkmark") : null, { "aria-hidden": "true" }), t])))),
      chips: b => E("div", "gd-chips", [b.l ? E("span", "gd-lbl", b.l) : null].concat(b.items.map(([t, x]) => E("span", "gd-chip" + tn(t), x)))),
      banner: b => tg(E(b.t === curT && b.t ? "button" : "div", "rg-msg gd-ban" + tn(b.tone), [IC(b.ic || "checkmark_circle"), E("span", null, b.v)]), b.t),
      meter: b => tg(E(tag(b.t), "gd-meter l" + b.lvl, [E("span", "gd-lbl", b.l), E("span", "gd-bar", [E("i"), E("i"), E("i")], { "aria-hidden": "true" }), E("b", null, b.v), b.p ? E("small", null, b.p) : null]), b.t),
      sig: b => E("div", "rg-sig", [E("div", "rg-sih", [E("span", null, "Risk signal"), E("span", null, "Occurrences")])].concat(b.items.map(([sev, list]) => E("div", "rg-sv s-" + sev.toLowerCase(), [
        E("div", "rg-svh", [IC("chevron_down"), E("b", null, sev), E("span", null, String(list.reduce((x, y) => x + y[2], 0)))])
      ].concat(list.map(([t, src, k]) => E("div", "rg-si", [E("span", null, [t, E("small", null, src)]), E("span", null, String(k))]))))))),
      term: b => E("div", "gd-term", b.lines.map(([k, t, id]) => tg(E(id && id === curT ? "button" : "div", "gd-tl " + k, t), id))),
      steps: b => E("ol", "gd-steps", b.items.map(([w, t, st]) => E("li", st ? "s-" + st : "", [E("b", null, w), E("span", null, t)]))),
      btns: b => E("div", "rg-pf gd-btns", b.items.map(btn)),
      card: b => E("div", "gd-card", [b.h ? E("h4", "gd-h", b.h) : null].concat(b.blocks.map(block))),
      cols: b => E("div", "gd-cols" + (b.w ? " w" + b.w : ""), b.c.map(col => E("div", null, col.map(block)))),
      graph(b) {
        const w = E("div", "gd-graph"), g = sv("svg", { class: "gd-gsvg", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false" });
        b.n.forEach(x => g.appendChild(sv("line", { x1: 50, y1: 50, x2: x.x, y2: x.y, "vector-effect": "non-scaling-stroke" })));
        w.appendChild(g);
        const node = (x, cls, t) => { const e = tg(E(tag(t), "gd-gn" + cls, [E("span", "gd-gi", IC(x.ic), { "aria-hidden": "true" }), E("span", "gd-gt", [E("b", null, x.h), x.p ? E("small", null, x.p) : null])]), t); e.style.left = (x.x == null ? 50 : x.x) + "%"; e.style.top = (x.y == null ? 50 : x.y) + "%"; return e; };
        w.appendChild(node(b.c, " hub", b.t));
        b.n.forEach(x => w.appendChild(node(x, "", null)));
        return w;
      },
      toast: b => tg(E(tag(b.t), "gd-toast" + tn(b.tone), [E("span", "gd-tic", IC(b.ic), { "aria-hidden": "true" }), E("span", "gd-tt", [E("b", null, b.h), E("small", null, b.p)])]), b.t),
      // A side pane: header with an optional chip and action button, optional tabs (a tab can be the target), then blocks.
      pane: b => E("aside", "rg-pane gd-pane", [
        E("div", "rg-ph", [b.ic ? E("span", "rg-ai", IC(b.ic), { "aria-hidden": "true" }) : null, E("div", null, [E("b", null, [b.h, b.chip ? E("span", "gd-pchip", b.chip) : null]), b.sub ? E("small", null, b.sub) : null]),
          b.act ? tg(E(tag(b.act[2]), "fb gd-pact", [b.act[1] ? IC(b.act[1]) : null, b.act[0]]), b.act[2]) : null, E("span", "rg-x", IC("dismiss"), { "aria-hidden": "true" })]),
        b.links ? E("div", "gd-plinks", b.links.map(([l, ic]) => E("span", null, [IC(ic), l]))) : null,
        b.cmd ? B.cmd({ items: b.cmd }) : null,
        b.tabs ? E("div", "rg-tabs gd-ptabs", b.tabs.map((x, i) => typeof x === "string" ? E("span", i === b.tab ? "on" : null, x) : tg(E(tag(x.t), i === b.tab ? "on" : null, x.v), x.t))) : null,
        b.wiz ? E("ol", "gd-wiz", b.wiz[0].map((x, i) => E("li", i < b.wiz[1] ? "done" : i === b.wiz[1] ? "on" : "", [E("i", null, i < b.wiz[1] ? IC("checkmark") : String(i + 1), { "aria-hidden": "true" }), x]))) : null
      ].concat((b.blocks || []).map(block), [b.btns ? E("div", "rg-pf", b.btns.map(btn)) : null])),
      // A wizard that covers most of the page (the admin center's publish and rule wizards): trail, steps, form, footer.
      flyout: b => E("section", "gd-fly", [
        trail(b.crumb, "gd-flc"),
        E("ol", "gd-fls", b.steps.map((x, i) => E("li", i < b.cur ? "done" : i === b.cur ? "on" : null, [E("i", null, i < b.cur ? IC("checkmark") : null, { "aria-hidden": "true" }), E("span", null, x)]))),
        E("div", "gd-flb", [E("h4", "gd-flh", b.h), b.p ? E("p", "gd-p", b.p) : null].concat((b.blocks || []).map(block))),
        E("div", "gd-flf", [E("span", "gd-bb", (b.btns || []).map(btn)), E("span", "gd-sp"), E("span", "fb", "Cancel")])
      ])
    };
    function block(b) { return (B[b.k] || (() => E("div")))(b); }

    function chrome(k) {
      const A = GD_APPS[k];
      appKey = k; win.dataset.app = k;
      win.setAttribute("aria-label", A.plain ? T(A.n) : TF("~Illustration of {0}", A.n));
      const ill = el("span", { class: "pa-ill" }, "Illustration, not a screenshot");
      if (A.term) {
        top.replaceChildren(E("span", "gd-wt", [IC("window_dev_tools"), E("span", null, "PowerShell")]), E("span", "gd-wtp", "+", { "aria-hidden": "true" }), ill,
          E("span", "gd-wctl", [E("i"), E("i"), E("i")], { "aria-hidden": "true" }));
      } else if (A.plain) {
        top.replaceChildren(E("span", "gd-logo", IC(A.ic), { "aria-hidden": "true" }), el("b", null, A.n), el("span", { class: "pa-ill" }, "Illustration"));
      } else {
        top.replaceChildren(E("span", "gd-logo", IC(A.ic), { "aria-hidden": "true" }), E("b", null, A.n), E("span", "rg-search", [IC("search"), E("span", null, "Search")], { "aria-hidden": "true" }), ill,
          E("span", "rg-ics", [IC("settings"), IC("question_circle")], { "aria-hidden": "true" }), E("span", "rg-me", A.me, { "aria-hidden": "true" }));
      }
      body.classList.toggle("nonav", !A.nav);
      nav.hidden = !A.nav;
    }
    // nav: an item name, or [group, item] when two groups share an item name (Alerts in Microsoft Purview).
    function navFor(A, on) {
      const g = Array.isArray(on) ? on[0] : null, it = Array.isArray(on) ? on[1] : on;
      nav.replaceChildren.apply(nav, [E("span", "rg-ham", IC("navigation"))].concat(A.nav.map(([ic, l, sub]) => {
        const open = !!sub && (g ? l === g : sub.indexOf(it) >= 0 || l === it);
        return E("div", "rg-ni" + (open ? " open" : ""), [
          E("span", "rg-nl" + (!sub && l === it ? " on" : ""), [IC(ic), E("span", null, l), sub ? IC(open ? "chevron_up" : "chevron_down") : null]),
          open ? E("ul", null, sub.map(x => E("li", x === it ? "on" : null, x))) : null
        ]);
      })));
    }
    function page(s) {
      const kids = [], view = E("div", "gd-view"), extra = [], inner = [];
      if (s.crumb) kids.push(trail(s.crumb, "rg-crumb"));
      if (s.h) kids.push(E("div", "rg-title", [s.hic ? E("span", "gd-hic", IC(s.hic), { "aria-hidden": "true" }) : null, E("h3", null, s.h), s.hsub ? E("small", "gd-hsub", s.hsub) : null, s.chip ? E("span", "rg-chip", [IC(s.chip[1] || "bot_sparkle"), s.chip[0]]) : null]));
      if (s.sub) kids.push(E("p", "gd-sub", s.sub));
      if (s.desc) kids.push(E("p", "rg-desc", s.desc));
      if (s.tabs) inner.push(E("div", "rg-tabs", s.tabs.map((x, i) => E("span", i === s.tab ? "on" : null, x)).concat(s.tlink ? [E("span", "gd-tlink", s.tlink)] : []), { "aria-hidden": "true" }));
      (s.view || []).forEach(b => { if (GD_OUT[b.k]) extra.push(block(b)); else view.appendChild(block(b)); });
      inner.push(view);
      if (s.bmenu) kids.push(E("div", "gd-blade", [bmenu(s.bmenu, s.bon), E("div", "gd-bc", inner)]));
      else kids.push.apply(kids, inner);
      main.replaceChildren.apply(main, kids);
      Array.from(body.children).forEach(x => { if (x !== nav && x !== main) x.remove(); });
      extra.forEach(x => body.appendChild(x));
      const has = k => (s.view || []).some(b => b.k === k);
      body.classList.toggle("haspane", has("pane"));
      body.classList.toggle("hasfly", has("flyout"));
      body.classList.toggle("hasbm", !!s.bmenu);
    }

    function go(i) {
      if (i < 0 || i >= n) return;
      const s = steps[i], A = GD_APPS[s.app];
      cur = i; done = false; curT = s.t || null;
      if (appKey !== s.app) chrome(s.app);
      if (A.nav) navFor(A, s.nav);
      page(s);
      endCard.hidden = true;
      prog.style.width = ((i + 1) / n * 100).toFixed(1) + "%";
      const k = TF("~Step {0} of {1}", i + 1, n);
      mStep.textContent = k;
      mWho.replaceChildren(IC(A.ic), el("span", null, s.who), E("span", "gd-dot", "·", { "aria-hidden": "true" }), el("span", A.plain ? null : NO, A.n));
      const st = GD_ST[s.st] || GD_ST.ga;
      mSt.className = "gd-pill " + st[0]; mSt.textContent = T(st[1]);
      say.replaceChildren(el("span", null, s.say), " ", cites(s.s));
      live.textContent = k + ". " + T(s.say);
      back.disabled = i === 0;
      next.hidden = false; restart.hidden = true;
      next.replaceChildren(T(i === n - 1 ? "Finish" : "Next"), IC(i === n - 1 ? "checkmark" : "arrow_right"));
      chBtns.forEach((b, j) => { b.setAttribute("aria-pressed", String(j === s.ch)); b.classList.toggle("done", j < s.ch); });
      guide(curT && win.querySelector(".gd-go"), s.tip);
    }
    function finish() {
      done = true; curT = null;
      guide(null);
      Array.from(body.querySelectorAll(".gd-go")).forEach(x => { x.classList.remove("gd-go"); x.removeAttribute("tabindex"); });
      endT.textContent = T(D.end[0]);
      endCard.hidden = false;
      prog.style.width = "100%";
      mStep.textContent = T(D.end[0]);
      mWho.replaceChildren(); mSt.className = "gd-pill"; mSt.textContent = "";
      say.replaceChildren(el("span", null, D.end[1]));
      live.textContent = T(D.end[0]) + ". " + T(D.end[1]);
      back.disabled = false; next.hidden = true; restart.hidden = false;
      chBtns.forEach(b => { b.setAttribute("aria-pressed", "false"); b.classList.add("done"); });
    }
    function advance(fromWindow) {
      if (done) return;
      if (cur >= n - 1) finish(); else go(cur + 1);
      if (!fromWindow) return;
      const r = nar.getBoundingClientRect();
      if (r.top < 70 || r.top > window.innerHeight - 80) nar.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      const t = win.querySelector(".gd-go");
      (t || (done ? again : next)).focus({ preventScroll: true });
    }
    next.addEventListener("click", () => advance(false));
    back.addEventListener("click", () => go(done ? n - 1 : cur - 1));
    restart.addEventListener("click", () => { go(0); next.focus({ preventScroll: true }); });
    again.addEventListener("click", () => { go(0); const t = win.querySelector(".gd-go"); (t || next).focus({ preventScroll: true }); });
    win.addEventListener("click", e => { if (e.target.closest(".gd-go")) advance(true); });
    win.addEventListener("keydown", e => {
      const t = e.target.closest && e.target.closest(".gd-go");
      if (t && t.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); advance(true); }
    });
    // Scrolling a wizard or pane moves its target; keep the pointer on it.
    win.addEventListener("scroll", () => requestAnimationFrame(place), true);
    if (window.ResizeObserver) new ResizeObserver(() => place()).observe(win);
    const panel = box.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) {
      const pe = hooks.enter[tab];
      hooks.enter[tab] = () => { if (pe) pe(); requestAnimationFrame(place); };
    }
    go(0);
    qaHook(box, async () => { for (let i = 0; i < n; i++) { go(i); await wait(25); } finish(); await wait(25); go(0); });
  }

  /* ---------- included: core capabilities vs those that need an Agent 365 licence, filtered by product ---------- */
  C.render(function renderIncluded() {
    const box = $("[data-r=included]"), D = S.INCLUDED; if (!box || !D) return;
    box.classList.add("card", "inc");
    const ICS = ["apps_list", "p:entra-id", "shield_lock", "shield_checkmark", "p:intune"];
    const ST = { 1: ["inc-y", "Included"], 0: ["inc-p", "Needs Agent 365"], 3: ["inc-e", "Included with Microsoft 365 E5 or E7"] };
    let surf = -1, only = false;
    const opts = [["All products", -1]].concat(D.surfaces.map((s, i) => [s, i]));
    const fl = el("div", { class: "chips filters", role: "group", "aria-label": "Filter by product" });
    const fb = opts.map(([l, i]) => { const b = el("button", { type: "button", class: "chip toggle", "aria-pressed": String(i === -1) }, l); b.addEventListener("click", () => { surf = i; sync(); }); fl.appendChild(b); return b; });
    const tog = el("button", { type: "button", class: "chip toggle inc-only", "aria-pressed": "false" }, [IC("filter"), "Only what Agent 365 adds"]);
    tog.addEventListener("click", () => { only = !only; sync(); });
    const count = el("p", { class: "inc-c", "aria-live": "polite" });
    // Minimum standalone licence: l = licence names (kept English) or t = a phrase; x = [qualifier, names for its {0}].
    const LH = "Minimum standalone licence";
    const lic = L => {
      const x = L.x ? el("span", { class: "inc-x" }) : null;
      if (x) x.textContent = L.x[1] ? TF(L.x[0], L.x[1].join(" + ")) : T(L.x[0]);
      const names = L.l && L.l.reduce((a, n, i) => a.concat(i ? [" + "] : [], [el("span", { class: "inc-n", translate: "no" }, n)]), []);
      return el("span", { class: "inc-l" }, [el("span", { class: "inc-lab" }, LH),
        names ? el("span", { class: "inc-ln", translate: "no" }, names) : el("span", { class: "inc-ln" }, L.t), x]);
    };
    const rows = D.rows.map(([f, s, core, , L]) => el("div", { class: "inc-row" }, [
      el("span", { class: "inc-f" }, f),
      el("span", { class: "inc-s" }, [C.badge(ICS[s]), el("span", { translate: "no" }, D.surfaces[s])]),
      el("span", { class: "inc-st " + ST[core][0] }, ST[core][1]),
      lic(L)
    ]));
    const tbl = el("div", { class: "inc-t", "data-filter-rows": ".inc-row" }, [el("div", { class: "inc-hd", "aria-hidden": "true" }, [el("span", null, "Capability"), el("span", null, "Product"), el("span", null, "Who gets it"), el("span", null, LH)])].concat(rows));
    box.append(el("div", { class: "inc-ctl" }, [fl, tog]), count, tbl);
    function sync() {
      fb.forEach((b, i) => b.setAttribute("aria-pressed", String(opts[i][1] === surf)));
      tog.setAttribute("aria-pressed", String(only));
      let n = 0, a = 0;
      D.rows.forEach(([, s, core], i) => { const on = (surf < 0 || s === surf) && (!only || core === 0); rows[i].classList.toggle("dim", !on); if (on) { n++; if (core === 0) a++; } });
      count.textContent = TF(a === 1 ? "~Showing {0} of {1} capabilities; {2} needs Agent 365." : "~Showing {0} of {1} capabilities; {2} need Agent 365.", n, D.rows.length, a);
    }
    sync();
    qaHook(box, async () => { for (let i = 0; i < opts.length; i++) { surf = opts[i][1]; sync(); await wait(20); } surf = -1; only = true; sync(); await wait(20); surf = 4; sync(); await wait(20); only = false; surf = -1; sync(); });
  });

  /* ---------- layers: defence in depth, filtered by the risk each layer helps against (risks come from STAGES) ---------- */
  C.render(function renderLayers() {
    const box = $("[data-r=layers]"), filt = $("[data-r=layer-filter]"), status = $("[data-r=layer-status]"); if (!box || !filt || !S.LAYERS || !S.STAGES) return;
    const cards = S.LAYERS.map(l => {
      const items = l.p.map(([n, t, u, ic, pv]) => el("li", null, [C.badge(ic || "shield_checkmark"), el("div", null, [
        el("b", null, [el("span", { translate: "no" }, n), pv ? el("span", { class: "pv" }, "Preview") : null]), t + " ",
        el("a", { href: u, target: "_blank", rel: "noopener" }, "Microsoft Learn ↗")])]));
      const c = el("article", { class: "card layer", id: "protect-" + l.id, "data-st": l.st.join(" ") }, [
        el("div", { class: "card-head" }, [tile(l.ic, isProd(l.ic) ? "" : "def"), el("div", null, [el("p", { class: "cs-n" }, l.k), el("h3", null, l.n)])]),
        el("p", { class: "why" }, l.why), el("ul", null, items), el("div", { class: "lfoot" }, cites(l.s))]);
      box.appendChild(c); return c;
    });
    const n = id => S.LAYERS.filter(l => l.st.indexOf(id) >= 0).length;
    const plural = k => N("{0} layer", "{0} layers", k);
    const items = [{ id: "all", ic: "shield_checkmark", label: "All risks", sub: plural(S.LAYERS.length), c: "#4a4560", cls: "all" }]
      .concat(S.STAGES.map((s, i) => ({ id: s.id, ic: s.ic, label: s.n, sub: plural(n(s.id)), c: stageColor(i, S.STAGES.length) })));
    const strip = chevrons(filt, items, (it, b) => pick(it, b || strip.btns[items.indexOf(it)]));
    function pick(it, b) {
      strip.press(b);
      cards.forEach(c => c.classList.toggle("dim", it.id !== "all" && c.dataset.st.split(" ").indexOf(it.id) < 0));
      const k = n(it.id);
      status.textContent = it.id === "all" ? TF("~All {0} layers. Select a risk to highlight the layers that help against it.", S.LAYERS.length)
        : TF(k === 1 ? "~{0} of {1} layers helps against “{2}”. The others are dimmed." : "~{0} of {1} layers help against “{2}”. The others are dimmed.", k, S.LAYERS.length, T(it.label));
    }
    pick(items[0], strip.btns[0]);
    qaHook(box, async () => { for (let i = 0; i < items.length; i++) { pick(items[i], strip.btns[i]); await wait(20); } pick(items[0], strip.btns[0]); });
  });

  /* ---------- points: the four points of an agent's loop; select a threat to see where it can be stopped, and by what ---------- */
  C.render(function renderPoints() {
    const box = $("[data-r=points]"), D = S.POINTS; if (!box || !D) return;
    box.classList.add("card", "pts");
    const fl = el("div", { class: "chips filters", role: "group", "aria-label": "Threats" });
    const tb = D.threats.map((t, i) => { const b = el("button", { type: "button", class: "chip toggle", "aria-pressed": "false" }, t.n); b.addEventListener("click", () => set(i)); fl.appendChild(b); return b; });
    const pts = D.pts.map((p, i) => el("div", { class: "pt", "data-k": p.k }, [el("span", { class: "pt-i", "aria-hidden": "true" }, String(i + 1)), tile(p.ic, "sm"), el("b", null, p.n), el("small", null, p.d), el("span", { class: "pt-st" })]));
    const loop = el("div", { class: "pt-loop" }, [el("p", { class: "pt-cap" }, [IC("arrow_sync"), "The agent’s loop"])].concat([].concat.apply([], pts.map((p, i) => i ? [el("span", { class: "pt-ar", "aria-hidden": "true" }, IC("arrow_right")), p] : [p]))));
    const det = el("div", { class: "pt-d", "data-swap": "h", "aria-live": "polite" });
    const cov = el("div", { class: "pt-cov" }, [C.h4i("shield_task", "Defender real-time protection, by kind of agent"),
      el("ul", null, D.agents.map(([a, w, s]) => el("li", null, [el("b", null, a), el("span", null, w), el("span", { class: "pt-pill " + (s === "Preview" ? "p" : "g") }, s)]))), cites(D.s)]);
    box.append(fl, loop, det, cov);
    function set(i) {
      const t = D.threats[i];
      tb.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
      pts.forEach((p, j) => { const on = t.at.indexOf(D.pts[j].k) >= 0; p.classList.toggle("on", on); p.querySelector(".pt-st").textContent = T(on ? "Can be caught here" : "Not this threat"); });
      det.textContent = "";
      det.append(el("p", { class: "pt-p" }, [el("b", null, t.n), " ", el("span", null, t.p)]),
        el("ul", { class: "pt-who" }, t.who.map(([w, x, st]) => el("li", null, [tile(/Defender/.test(w) ? "shield_checkmark" : "p:foundry", /Defender/.test(w) ? "xs def" : "xs"),
          el("div", null, [el("b", null, [el("span", { translate: "no" }, w), st ? el("span", { class: "pv" }, st) : null]), el("p", null, x)])]))),
        el("p", { class: "pt-s" }, cites(t.s)));
    }
    set(0);
    qaHook(box, async () => { for (let i = 0; i < D.threats.length; i++) { set(i); await wait(20); } set(0); });
  });

  /* Register every source the data cites, including those only shown in later states (breach moves, explainer modes, gate
     results), so the Sources tab and the Learn index list them all. Runs last, before renderSources. */
  C.render(function registerAllSources() {
    const walk = o => {
      if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === "object") Object.keys(o).forEach(k => {
        const v = o[k];
        if ((k === "s" || k === "ps") && Array.isArray(v) && v.every(x => typeof x === "string")) cites(v); else walk(v);
      });
    };
    Object.keys(S).filter(k => !/^(SOURCES|SHORT|SOURCE_GROUPS|LEARN_CATS|LEARN_RULES|LEARN_MORE|PAGER)$/.test(k)).forEach(k => walk(S[k]));
    (S.FAQ || []).forEach(f => cites(f[2]));
  });

  C.boot();
})();
