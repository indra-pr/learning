/* Mobile, secured: page logic. Topic renderers register with SITE_CORE.render(); shared helpers come from core.js.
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
      det.appendChild(el("div", null, [C.h4i(s.ic, s.n), el("p", null, s.x)]));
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

    // seen = a device event recorded and sent on to the SOC (Knox telemetry); flow links draw that telemetry path.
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

  /* ===== Mobile, secured: topic components ===== */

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

  /* ---------- gate: pick the device's state and what your policy does when a check fails; the request walks through the
     checks on the device and the outcome explains what the user sees. Illustrative, from the Intune settings on Learn. ---------- */
  C.render(function renderGate() {
    const box = $("[data-r=gate]"), D = S.GATE; if (!box || !D) return;
    box.classList.add("card", "gate");
    let st = 0, act = 1, timers = [];
    const mkSeg = (label, list, cur, on) => {
      const seg = el("div", { class: "seg", role: "group", "aria-label": label });
      const bs = list.map((x, i) => {
        const b = el("button", { type: "button", "aria-pressed": String(i === cur) }, [x.ic ? IC(x.ic) : null, x.keep ? el("span", { translate: "no" }, x.n) : x.n]);
        b.addEventListener("click", () => { bs.forEach(y => y.setAttribute("aria-pressed", String(y === b))); on(i); });
        seg.appendChild(b); return b;
      });
      return { seg, bs };
    };
    const sSeg = mkSeg("Device state", D.states, st, i => { st = i; run(); });
    const aSeg = mkSeg("Action when a check fails", D.actions, act, i => { act = i; run(); });
    const desc = el("p", { class: "gt-d" });
    const nodes = D.nodes.map(n => {
      const stx = el("span", { class: "gt-st" });
      return { li: el("li", { class: "gt-n" }, [tile(n.ic, isProd(n.ic) ? "sm" : "sm def"), el("b", null, n.n), el("small", null, n.w), stx]), stx };
    });
    const res = el("div", { class: "gt-res", "aria-live": "polite", "data-swap": "h" });
    box.append(
      el("div", { class: "gt-ctl" }, [
        el("div", { class: "gt-c" }, [el("span", { class: "gt-l" }, [IC("phone"), "The device"]), sSeg.seg]),
        el("div", { class: "gt-c" }, [el("span", { class: "gt-l" }, [IC("settings"), "Your policy when a check fails"]), aSeg.seg])
      ]),
      desc, el("ol", { class: "gt-pipe" }, nodes.map(x => x.li)), res);
    const LAB = { go: "Asks for work data", pass: "Pass", fail: "Fail", skip: "Not reached", grant: "Opened", warn: "Warning shown", block: "Blocked", wipe: "Work data wiped" };
    function run(now) {
      timers.forEach(clearTimeout); timers = [];
      const s = D.states[st], a = D.actions[act];
      const failed = s.att === "fail" || s.patch === "fail";
      const out = failed ? a.k : "grant";
      const seq = ["go", s.att, s.att === "fail" && a.k !== "warn" ? "skip" : s.patch, out];
      // The link after a step: lit while the request moves on, amber after a warning, cut where a block or wipe stops it.
      const conn = i => { const v = seq[i]; if (i === seq.length - 1) return ""; if (v === "go" || v === "pass") return " lit"; if (v === "fail") return a.k === "warn" ? " lit warn" : " cut"; return ""; };
      desc.textContent = T(s.d);
      nodes.forEach(x => { x.li.className = "gt-n"; x.stx.textContent = ""; });
      res.textContent = "";
      const show = i => {
        const x = nodes[i];
        x.li.className = "gt-n s-" + seq[i] + conn(i);
        x.stx.textContent = T(LAB[seq[i]]);
        if (i === seq.length - 1) {
          const R = D.result[out];
          res.className = "gt-res r-" + out;
          res.append(tile(R.ic, "sm " + (out === "grant" ? "def" : out === "warn" ? "amb" : "atk")), el("div", null, [el("h4", null, R.h), el("p", null, [R.p + " ", cites(R.s)])]));
        }
      };
      const gap = now || reduce ? 0 : 520;
      seq.forEach((_, i) => { if (gap) timers.push(setTimeout(() => show(i), i * gap)); else show(i); });
    }
    run(true);
    const tab = qaHook(box, async () => {
      for (let i = 0; i < D.states.length; i++) for (let j = 0; j < D.actions.length; j++) {
        sSeg.bs[i].click(); aSeg.bs[j].click(); run(true); await wait(20);
      }
      sSeg.bs[0].click(); aSeg.bs[1].click(); run(true);
    });
    if (tab) { const enter = hooks.enter[tab]; hooks.enter[tab] = () => { if (enter) enter(); run(); }; }
  });

  /* ---------- settings: the Intune settings that turn device health into an access decision (names stay English) ---------- */
  C.render(function renderSettings() {
    const box = $("[data-r=settings]"), D = S.SETTINGS; if (!box || !D) return;
    const cell = (i, kids, cls) => { const c = el("span", { role: i ? "cell" : "rowheader", class: cls || null }, kids); c.setAttribute("data-l", T(D.cols[i])); return c; };
    const head = el("div", { class: "set-row set-h", role: "row" }, D.cols.map(c => el("span", { role: "columnheader" }, c)));
    const rows = D.rows.map(r => el("div", { class: "set-row", role: "row" }, [
      cell(0, [el("b", { translate: "no" }, r.n), r.pv ? el("span", { class: "pv" }, "Preview") : null], "set-n"),
      cell(1, r.w, "set-w"),
      cell(2, [r.p + " ", cites(r.s)]),
      cell(3, r.keep ? el("span", { translate: "no" }, r.a) : r.a, "set-a")
    ]));
    box.appendChild(el("div", { class: "card set", role: "table", "aria-label": D.label }, [head].concat(rows)));
  });

  /* ---------- ktables: the six Samsung Knox tables in Microsoft Sentinel: what each holds, sample columns, rules that read it ---------- */
  C.render(function renderKTables() {
    const box = $("[data-r=ktables]"), D = S.KTABLES; if (!box || !D) return;
    const list = el("ol", { class: "kt-list" }), det = el("div", { class: "card kt-d", "aria-live": "polite", "data-swap": "h" });
    const btns = D.map((t, i) => {
      const b = el("button", { type: "button", class: "kt-b", "aria-pressed": "false" }, [tile(t.ic, "sm def"), el("span", { class: "kt-bt" }, [el("b", null, t.h), el("code", { translate: "no" }, t.n)])]);
      b.addEventListener("click", () => set(i, true));
      list.appendChild(el("li", null, b)); return b;
    });
    function set(i, focus) {
      const t = D[i];
      btns.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      det.textContent = "";
      det.append(...[
        el("div", { class: "kt-h" }, [tile(t.ic, "def"), el("div", null, [el("code", { translate: "no" }, t.n), el("h3", null, t.h)])]),
        el("p", null, [t.p + " ", cites(t.s)]),
        el("h4", null, [IC("list"), "Columns include"]),
        el("div", { class: "kt-cols" }, t.cols.map(c => el("code", { translate: "no" }, c))),
        t.rules && t.rules.length ? el("h4", null, [IC("alert"), "Analytic rules that read it"]) : null,
        t.rules && t.rules.length ? el("ul", { class: "kt-rules" }, t.rules.map(r => el("li", { translate: "no" }, r))) : null
      ].filter(Boolean));
      if (focus && window.innerWidth <= 900) det.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }
    D.forEach(t => cites(t.s));
    box.append(el("div", { class: "kt" }, [list, det]));
    set(0);
    qaHook(box, async () => { for (let i = 0; i < D.length; i++) { set(i); await wait(20); } set(0); });
  });

  /* ---------- rules: the solution's analytic rule templates, filtered by MITRE ATT&CK tactic (names stay English) ---------- */
  C.render(function renderRules() {
    const box = $("[data-r=rules]"), D = S.RULES; if (!box || !D) return;
    let cur = "all";
    const chips = el("div", { class: "chips filters", role: "group", "aria-label": "Filter by tactic" });
    const rows = D.items.map(r => el("div", { class: "rule", "data-tac": r.tac }, [
      el("div", { class: "ru-top" }, [el("span", { class: "ru-sev" }, [IC("alert_urgent"), "High"]), el("span", { class: "ru-kind" }, r.kind === "NRT" ? "Near-real-time" : "Scheduled")]),
      el("b", { class: "ru-n", translate: "no" }, r.n),
      el("p", null, [r.p + " ", cites(r.s)]),
      el("div", { class: "ru-tags" }, [el("code", { translate: "no" }, r.t), r.tacN ? el("span", { class: "chip vio", translate: "no" }, r.tacN) : null, r.tech ? el("span", { class: "chip", translate: "no" }, r.tech) : null])
    ]));
    const cBtns = D.cats.map(([k, lab, keep]) => {
      const n = k === "all" ? D.items.length : D.items.filter(r => r.tac === k).length;
      const b = el("button", { type: "button", class: "chip toggle", "aria-pressed": String(k === cur) }, [keep ? el("span", { translate: "no" }, lab) : lab, el("span", { class: "lx-n" }, String(n))]);
      b.addEventListener("click", () => { cur = k; cBtns.forEach(x => x.setAttribute("aria-pressed", String(x === b))); rows.forEach(r => r.classList.toggle("dim", cur !== "all" && r.dataset.tac !== cur)); });
      chips.appendChild(b); return b;
    });
    box.append(chips, el("div", { class: "card rules", "data-filter-rows": ".rule" }, rows));
    qaHook(box, async () => { for (const b of cBtns) { b.click(); await wait(20); } cBtns[0].click(); });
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
      const pre = el("pre", { class: "kql", tabindex: "0", translate: "no" }, el("code", { translate: "no" }, D.code));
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
        el("p", { class: "small muted" }, "Keep them working: check new devices as they arrive, and review the Knox events in Microsoft Sentinel regularly.")
      ])]));
      return total;
    };
  });

  C.render(function renderReady() {
    const list = $("[data-r=ready]"), score = $("[data-r=score]"); if (!list || !score || !S.READINESS) return;
    let ans = C.store.get("knox-ready", []);
    if (!Array.isArray(ans) || ans.length !== S.READINESS.length) ans = S.READINESS.map(() => null);
    const rows = S.READINESS.map((r, i) => {
      const seg = el("div", { class: "seg", role: "group" });
      seg.setAttribute("aria-label", TF("~Answer for question {0}", i + 1));
      [[2, "Yes"], [1, "Partly"], [0, "Not yet"]].forEach(([v, l]) => {
        const b = el("button", { type: "button", "data-v": String(v), "aria-pressed": ans[i] === v ? "true" : "false" }, l);
        b.addEventListener("click", () => { ans[i] = ans[i] === v ? null : v; C.store.set("knox-ready", ans); sync(); });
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
    reset.addEventListener("click", () => { ans = S.READINESS.map(() => null); C.store.set("knox-ready", ans); sync(); });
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
        : "Strong. Your plan below is mostly about keeping every new device enrolled, attested and visible.");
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
