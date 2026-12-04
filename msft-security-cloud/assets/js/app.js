/* Cloud, secured: page logic. Topic renderers register with SITE_CORE.render(); shared helpers come from core.js.
   Patterns for richer components (simulations with defences, product mock-ups with a guide cursor, maps, readiness check to
   a 30/60/90 plan, KQL hunts, timelines) are catalogued in the skill's references/components.md with the code to adapt. */
(function () {
  "use strict";
  const C = window.SITE_CORE, S = C.S;
  const { $, el, sv, T, TF, N, IC, tile, cites, chevrons, stageColor, reduce, hooks } = C;

  /* Environment marks next to environment names: cloud logos for Azure, AWS and Google Cloud (on a white chip, like the product
     icons, so they read in dark mode too), the Azure DevOps product icon, and Fluent icons for the rest. Decorative: the name
     always sits next to it. */
  const ENV_MARK = { "Azure": "p:azure", "AWS": "p:aws", "Google Cloud": "p:google-cloud", "Azure DevOps": "p:devops", "On-premises": "building_multiple", "Self-hosted": "server", "GitHub": "code", "GitLab": "code" };
  const envMark = name => { const spec = ENV_MARK[name] || "globe"; return el("span", { class: "env-lg" + (C.isProd(spec) ? "" : " f"), "aria-hidden": "true" }, IC(spec)); };

  /* ---------- breach: a cloud breach, move by move. The reader steps through the attack (the haul grows with each move) and
     reveals what would have stopped each move; the closing step maps every move to its defence ---------- */
  C.render(function renderBreach() {
    const box = $("[data-r=breach]"), D = S.BREACH; if (!box || !D) return;
    const A = D.acts, last = A.length, seen = new Set();
    let cur = 0;
    const steps = A.map(a => [a.t, a.ic, a.h]).concat([[D.next.t, "arrow_trending", D.next.h]]);
    const fill = el("span", { class: "br-fill" });
    const track = el("ol", { class: "br-track" });
    const dots = steps.map(([t, ic, h], i) => {
      const b = el("button", { type: "button", class: "br-dot", "aria-pressed": "false" },
        [el("span", { class: "br-pin", "aria-hidden": "true" }, [IC(ic), el("span", { class: "br-ok" }, IC("shield_checkmark"))]), el("span", { class: "br-t", "aria-hidden": "true" }, t)]);
      b.style.setProperty("--k", (i / last).toFixed(3));
      b.setAttribute("aria-label", i < last ? TF("~Move {0} of {1}: {2}", i + 1, last, T(h)) : T(h));
      b.addEventListener("click", () => go(i));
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
        el("aside", { class: "br-loot", "aria-label": "What the attacker holds" }, [
          el("h4", null, [IC("person_warning"), "What the attacker holds"]),
          el("ul", null, A.slice(0, i + 1).map((x, j) => el("li", { class: j === i ? "new" : null }, [IC(x.ic), x.loot])))
        ]),
        stop
      ];
    }
    function ending() {
      const N = D.next;
      return [el("div", { class: "br-end" }, [
        el("p", { class: "br-k" }, N.t),
        el("h3", { class: "br-h" }, N.h),
        el("p", { class: "br-p" }, N.p),
        el("div", { class: "g3 br-more" }, N.i.map(x => el("div", { class: "br-ni" }, [tile(x.ic, "sm atk"), el("b", { class: "br-v" }, x.v), el("p", null, [x.l + " ", pg(x.pg), " ", cites(x.s)])]))),
        el("h4", { class: "br-sh" }, [IC("shield_checkmark"), "Six moves, six chances to stop it"]),
        el("ol", { class: "br-sum" }, A.map((a, j) => el("li", { class: seen.has(j) ? "seen" : null }, [
          tile(a.ic, "xs def"), el("small", null, TF("~{0} · {1}", T(a.t), T(a.h))), el("b", null, a.stop.n)]))),
        el("div", { class: "br-cta" }, [
          el("a", { class: "btn primary", href: "#simulate" }, [IC("play"), "Run the simulation"]),
          el("a", { class: "btn", href: "#coverage" }, [IC("globe"), "See what covers which cloud"])
        ])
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
      next.append(...(cur === last ? [IC("arrow_repeat_all"), T("Start again")] : [T(cur === last - 1 ? "What’s next" : "Next move"), IC("arrow_right")]));
    }
    function reveal(open) {
      const p = $("#br-stop", stage); if (!p) return;
      if (open) seen.add(cur); else seen.delete(cur);
      rev.setAttribute("aria-expanded", String(open));
      dots[cur].classList.toggle("saved", open);
      if (M()) M().reveal(p, open); else p.hidden = !open;
    }
    // Play tells the whole story on its own: each move, then what would have stopped it, then the next move.
    let timer = null;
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
    dots.forEach(d => d.addEventListener("click", stopPlay));
    rev.addEventListener("click", () => { stopPlay(); reveal(rev.getAttribute("aria-expanded") !== "true"); });
    setPlay(false);
    go(0);

    // QA and string recording: every move with its defence, then the closing step, then back to the start.
    window.SITE_QA = window.SITE_QA || {};
    const panel = box.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) {
      const leave = hooks.leave[tab];
      hooks.leave[tab] = () => { if (leave) leave(); stopPlay(); };
      const prevQa = window.SITE_QA[tab];
      window.SITE_QA[tab] = async () => {
        if (prevQa) await prevQa();
        play.click(); stopPlay();
        for (let i = 0; i < last; i++) { go(i); reveal(true); await new Promise(r => setTimeout(r, 30)); }
        go(last); await new Promise(r => setTimeout(r, 30));
        seen.clear(); go(0);
      };
    }
  });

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
      el("h3", null, f.h), el("p", null, f.p), el("p", { class: "sig" }, f.sig || "")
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
  });

  /* ---------- story: a step-through scenario on lanes, with and without a control ---------- */
  C.render(function renderStory() {
    const box = $("[data-r=story]"), D = S.STORY; if (!box || !D) return;
    const modes = D.modes || [["on", ""]];
    let mode = modes[modes.length - 1][0], at = 0, timer = null;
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
    ["idle", "hot", "cut"].forEach(k => { const m = sv("marker", { id: "sta-" + k, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }); m.appendChild(sv("path", { d: "M0,0 L10,5 L0,10 z", class: "sta " + k })); defs.appendChild(m); });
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

    const STATE_LABEL = { hit: "Reached", block: "Stopped", safe: "Protected", pred: "Next target" };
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
      if (ev.link) links.push({ a: ev.link[0], b: ev.link[1], k: "hot" });
      if (ev.cut) links.push({ a: ev.cut[0], b: ev.cut[1], k: "cut" });
      layout();
    }
    function stepOnce() {
      const list = steps();
      if (at >= list.length) { pause(); return; }
      const ev = list[at]; at++;
      Object.values(nodes).forEach(n => n.classList.remove("now"));
      apply(ev);
      [].concat(ev.hit || [], ev.block || []).forEach(id => nodes[id] && nodes[id].classList.add("now"));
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

  /* ---------- Plans and cost: the official estimator first, then a counting checklist that mirrors its rows ---------- */
  C.render(function renderEstimatorCta() {
    const box = $("[data-r=est-cta]"); if (!box) return;
    const link = (u, kids, cls) => el("a", { class: "btn" + (cls ? " " + cls : ""), href: u, target: "_blank", rel: "noopener" }, kids);
    box.append(
      tile("calculator", "def"),
      el("div", null, [
        el("h3", null, "Use the official Cloud Security Cost Estimator"),
        el("p", null, ["It lists every workload you can protect and turns your counts into Defender Workload Units and an estimate, after you sign in. ", cites(["estimator", "learnDwuCost"])]),
        el("div", { class: "cnt-btns" }, [
          link(S.SOURCES.estimator.u, [IC("open"), "Open the estimator"], "primary"),
          link(S.SOURCES.learnDwuCost.u, [IC("document_text"), "How DWU billing works"])
        ])
      ]),
      el("ol", { class: "cnt-steps" }, [
        el("li", null, [el("b", null, "Count."), " Use the checklist below. The queries run in Azure Resource Graph Explorer in the Azure portal."]),
        el("li", null, [el("b", null, "Enter."), " Type each number into the matching row of the estimator."]),
        el("li", null, [el("b", null, "Review."), " Compare scenarios. After you turn plans on, the Cost & usage report in the Defender portal shows actual cost. ", cites(["learnDwuCost"])])
      ])
    );
  });

  C.render(function renderCount() {
    const box = $("[data-r=count]"), D = S.COUNT; if (!box || !D) return;
    let filter = "all";
    const seg = el("div", { class: "seg", role: "group", "aria-label": "Show rows" });
    const fBtns = [["all", "All rows"], ["cspm", "Posture"], ["cwp", "Workload protection"]].map(([k, l]) => {
      const b = el("button", { type: "button", "aria-pressed": String(k === filter), "data-k": k }, l);
      b.addEventListener("click", () => { filter = k; fBtns.forEach(x => x.setAttribute("aria-pressed", String(x === b))); apply(); });
      seg.appendChild(b); return b;
    });
    const list = el("div", { class: "cnt-list" });
    box.append(el("div", { class: "cnt-ctl" }, [seg]), list);

    const togs = [];
    D.groups.forEach(g => {
      const sec = el("section", { class: "card cnt-grp", "data-g": g.k, "aria-labelledby": "cnt-h-" + g.k });
      sec.appendChild(el("div", { class: "cnt-gh" }, [tile(g.ic, "def"), el("div", null, [el("h3", { id: "cnt-h-" + g.k }, g.n), el("p", null, g.d)])]));
      D.rows.filter(r => r.g === g.k).forEach(r => {
        const more = el("div", { class: "cnt-more", id: "cnt-m-" + r.id, hidden: "" });
        more.appendChild(el("p", null, [r.what + " ", cites(r.s)]));
        (r.q || []).forEach(([lab, q]) => {
          const pre = el("pre", { class: "kql" }); pre.appendChild(C.kql(q));
          more.appendChild(el("div", { class: "cnt-q" }, [el("div", { class: "cnt-qh" }, [el("span", null, lab), C.copyBtn(q, "Copy query")]), pre]));
        });
        if (r.tip) more.appendChild(el("p", { class: "cnt-tip" }, [IC("info"), el("span", null, r.tip)]));
        const tog = el("button", { type: "button", class: "btn sm cnt-tog", "aria-expanded": "false", "aria-controls": more.id, "aria-describedby": "cnt-n-" + r.id }, [IC("chevron_down"), "How to count"]);
        tog.addEventListener("click", () => {
          const open = tog.getAttribute("aria-expanded") !== "true", M = window.SITE_MOTION;
          tog.setAttribute("aria-expanded", String(open));
          if (M) M.reveal(more, open); else more.hidden = !open;
        });
        togs.push(tog);
        sec.appendChild(el("div", { class: "cnt-row" }, [
          el("div", { class: "cnt-main" }, [
            tile(r.ic, "sm def"),
            el("div", { class: "cnt-name" }, [el("b", { id: "cnt-n-" + r.id, translate: "no" }, r.n), el("small", { translate: "no" }, r.unit)]),
            tog
          ]),
          more
        ]));
      });
      list.appendChild(sec);
    });

    function apply() { C.$$(".cnt-grp", list).forEach(s => { s.hidden = !(filter === "all" || s.getAttribute("data-g") === filter); }); }

    // QA and string recording: open every row and try each filter.
    window.SITE_QA = window.SITE_QA || {};
    const panel = box.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) {
      const prev = window.SITE_QA[tab];
      window.SITE_QA[tab] = async () => {
        if (prev) await prev();
        togs.forEach(t => { if (t.getAttribute("aria-expanded") !== "true") t.click(); });
        for (const b of fBtns) { b.click(); await new Promise(r => setTimeout(r, 30)); }
        fBtns[0].click();
      };
    }
  });

  /* ---------- Headline numbers that count up when they scroll into view; data-k picks the data set (default NUMBERS) ---------- */
  C.render(function renderNumbers() {
    C.$$("[data-r=numbers]").forEach(box => {
      const D = S[box.getAttribute("data-k") || "NUMBERS"]; if (!D) return;
      box.classList.add("n" + D.length);
      D.forEach(n => {
        const f = v => (n.pre || "") + (n.dec ? v.toFixed(n.dec) : Math.round(v).toLocaleString("en-US")) + (n.unit || "") + (n.suf || "");
        const v = el("div", { class: "v" }, f(reduce ? n.v : 0));
        box.appendChild(el("div", { class: "card num" }, [tile(n.ic, "sm"), v, el("p", null, n.l), cites(n.s)]));
        C.countUp(v, n.v, f);
      });
    });
  });

  /* ---------- Overview: myth vs fact ---------- */
  C.render(function renderMyths() {
    const box = $("[data-r=myths]"); if (!box || !S.MYTHS) return;
    S.MYTHS.forEach(m => box.appendChild(el("div", { class: "card myth" }, [
      el("div", { class: "myth-m" }, [el("span", { class: "myth-k" }, [IC("dismiss_circle"), "Myth"]), el("p", null, m.m)]),
      el("div", { class: "myth-f" }, [el("span", { class: "myth-k" }, [IC("checkmark_circle"), "Fact"]), el("p", null, [m.f + " ", cites(m.s)])])
    ])));
  });

  /* ---------- How it works: free and paid posture management side by side ---------- */
  C.render(function renderCompare() {
    const box = $("[data-r=compare]"), D = S.COMPARE; if (!box || !D) return;
    const head = el("div", { class: "cmp-row cmp-h", role: "row" }, [el("span", { role: "columnheader" }, "Capability")].concat(
      D.cols.map((c, i) => el("span", { role: "columnheader", class: "cmp-c c" + i }, [el("b", { translate: "no" }, c), D.tags ? el("small", null, D.tags[i]) : null]))));
    const rows = D.rows.map(([l, has, s]) => el("div", { class: "cmp-row", role: "row" }, [el("span", { role: "rowheader", class: "cmp-l" }, [l + " ", cites(s)])].concat(
      has.map((h, i) => el("span", { role: "cell", class: "cmp-c c" + i + (h ? " yes" : " no") }, h
        ? [IC("checkmark_circle"), el("span", { class: "sr-only" }, "Included")]
        : [el("span", { "aria-hidden": "true" }, "—"), el("span", { class: "sr-only" }, "Not included")])))));
    box.appendChild(el("div", { class: "card cmp", role: "table", "aria-label": D.cols.join(" / ") }, [head].concat(rows)));
    if (D.note) box.appendChild(el("p", { class: "note" }, [D.note + " ", cites(D.s)]));
  });

  /* ---------- Coverage: layer explorer. Each layer: hybrid multicloud risks, what helps, and coverage per environment ---------- */
  C.render(function renderLayers() {
    const box = $("[data-r=layers]"), L = S.LAYERS; if (!box || !L) return;
    const ST = { yes: ["checkmark_circle", "Covered"], part: ["warning", "Partly covered"], no: ["dismiss_circle", "Not covered"], na: ["circle_half_fill", "Not applicable"] };
    const KIND = { posture: ["eye", "Posture"], protect: ["shield_lock", "Protection"], ops: ["pulse", "Operations"] };
    const list = el("ol", { class: "ly-list" }), det = el("div", { class: "card ly-d", "aria-live": "polite", "data-swap": "h" });
    const btns = L.map((l, i) => {
      const dots = el("span", { class: "ly-dots", "aria-hidden": "true" }, l.env.map(e => el("i", { class: "st-" + e[1], title: TF("~{0}: {1}", T(e[0]), T(ST[e[1]][1])) })));
      const b = el("button", { type: "button", class: "ly-b", "aria-pressed": "false" }, [tile(l.ic, "sm def"), el("span", { class: "ly-n" }, l.n), dots]);
      b.addEventListener("click", () => set(i, true));
      list.appendChild(el("li", null, b));
      return b;
    });
    function set(i, focus) {
      const l = L[i];
      btns.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
      det.textContent = "";
      det.append(...[
        el("div", { class: "ly-h" }, [tile(l.ic, "def"), el("div", null, [el("p", { class: "ly-x" }, TF("~Layer {0} of {1}", i + 1, L.length)), el("h3", null, l.n)])]),
        el("h4", null, [IC("warning"), "What hybrid and multicloud add"]),
        el("ul", { class: "ly-risks" }, l.risks.map(([t, s]) => el("li", null, [t + " ", cites(s)]))),
        el("h4", null, [IC("shield_checkmark"), "What Defender for Cloud does"]),
        el("div", { class: "ly-helps" }, l.helps.map(h => el("div", { class: "ly-help k-" + h.t }, [el("span", { class: "ly-k" }, [IC(KIND[h.t][0]), KIND[h.t][1]]), el("b", null, h.n), el("p", null, [h.p + " ", cites(h.s)])]))),
        el("h4", null, [IC("globe"), "Where it works"]),
        el("div", { class: "ly-env" }, l.env.map(([lab, st, note]) => el("div", { class: "ly-e st-" + st }, [el("span", { class: "ly-es" }, [envMark(lab), el("b", null, lab)]), el("small", { class: "ly-sl" }, [IC(ST[st][0]), ST[st][1]]), note ? el("p", null, note) : null]))),
        l.envs ? el("p", { class: "ly-src" }, [el("span", { class: "small muted" }, "Coverage sources: "), cites(l.envs)]) : null,
        l.note ? el("p", { class: "note" }, [l.note[0] + " ", cites(l.note[1])]) : null
      ].filter(Boolean));
      if (focus && window.innerWidth <= 900) det.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    box.append(
      el("div", { class: "ly-legend small muted", "aria-hidden": "true" }, [el("span", null, "Dots show"), el("b", null, "Azure · AWS · Google Cloud · On-premises"), el("span", { class: "ly-lg" }, [el("i", { class: "st-yes" }), "Covered"]), el("span", { class: "ly-lg" }, [el("i", { class: "st-part" }), "Partly"]), el("span", { class: "ly-lg" }, [el("i", { class: "st-no" }), "Not covered"])]),
      el("div", { class: "ly" }, [list, det]));
    L.forEach(l => { l.risks.forEach(r => cites(r[1])); l.helps.forEach(h => cites(h.s)); if (l.envs) cites(l.envs); if (l.note) cites(l.note[1]); });
    set(0);
    window.SITE_QA = window.SITE_QA || {};
    const panel = box.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) { const prev = window.SITE_QA[tab]; window.SITE_QA[tab] = async () => { if (prev) await prev(); for (let i = 0; i < L.length; i++) { set(i); await new Promise(r => setTimeout(r, 25)); } set(0); }; }
  });

  /* ---------- Agentic SOC: the loop, the agents and the playbooks ---------- */
  C.render(function renderFixFlow() {
    const box = $("[data-r=fixflow]"); if (!box || !S.FIXFLOW) return;
    box.classList.add("lifecycle");
    box.style.setProperty("--n", S.FIXFLOW.length);
    S.FIXFLOW.forEach((f, i) => box.appendChild(el("div", { class: "lc" }, [
      el("div", { class: "lch" }, [tile(f.ic, C.isProd(f.ic) ? "sm" : "sm def"), el("span", { class: "lcs", "aria-hidden": "true" }, String(i + 1).padStart(2, "0"))]),
      el("div", { class: "lcn" }, [el("span", { class: "sr-only" }, TF("~Step {0}:", i + 1) + " "), f.n]),
      el("h3", null, [f.h, f.pv ? el("span", { class: "pv" }, "Preview") : null]), el("p", null, [f.p + " ", cites(f.s)]), el("p", { class: "sig" }, f.sig || "")
    ])));
  });

  /* Microsoft Perception's agents and playbooks, ported from ARTEX: a gallery like Perception's Agents page (team filters, search,
     cards or list) and a table like its Playbooks page (scenario filters), sharing one side pane for details. */
  C.render(function renderPerception() {
    const P = S.PERCEPTION, team = $("[data-r=pc-team]"), when = $("[data-r=pc-when]"); if (!P || !team || !when) return;
    const AG = id => P.agents.find(a => a.id === id);
    const pill = x => (x.pv ? el("span", { class: "pv" }, "Preview") : null);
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
          el("div", { class: "ag-id" }, [el("h4", null, [a.n, pill(a)]), el("span", { class: "ag-pub" }, "Microsoft")]),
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

    // One side pane, sliding in from the right like the portal's, serves both the agents and the playbooks.
    const pane = el("aside", { class: "ag-pane", role: "dialog", "aria-modal": "true", "aria-labelledby": "ag-pane-h", hidden: "" });
    const scrim = el("div", { class: "ag-scrim", hidden: "" });
    document.body.append(scrim, pane);
    let opener = null;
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
          el("div", null, [el("h3", { id: "ag-pane-h" }, [a.n, pill(a)]), el("span", { class: "ag-pub" }, "Microsoft"), el("span", { class: "ag-st" }, [el("i", { "aria-hidden": "true" }), TF("~{0}. {1}.", T(P.teams[a.team].n), T(P.teams[a.team].d))])])],
        [
          el("section", null, [el("h4", null, "Description"), el("p", null, a.d)]),
          el("div", { class: "pt-vs" }, [el("b", null, [IC("cloud"), "In your cloud"]), el("p", null, a.vs)]),
          el("section", { class: "pt-pb" }, [el("h4", null, pbs.length === 1 ? "Playbook it runs in" : "Playbooks it runs in"), el("ul", null, pbs.map(p => el("li", null, [IC("play_circle"), el("span", null, [el("b", null, [p.n, pill(p)]), el("small", null, p.d)])])))]),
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

    // Which playbook, when: what is happening filters the table; a row opens the side pane.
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
        el("td", { class: "pw-n" }, el("b", null, [p.n, pill(p)])),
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
      el("h3", { class: "pw-h" }, "Start from what’s happening"),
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
      openSide("ag-pane pw-pane",
        [el("span", { class: "pw-ph-ic", "aria-hidden": "true" }, IC("play_circle")), el("div", null, [el("h3", { id: "ag-pane-h" }, [p.n, pill(p)]), el("span", { class: "ag-pub" }, "Playbook · Microsoft")])],
        [
          el("section", null, [el("h4", null, "Description"), el("p", null, p.d)]),
          el("section", null, [el("h4", null, "Required inputs"), el("p", null, p.in || "None")]),
          el("section", null, [el("h4", null, "Trigger"), el("p", null, p.tr === "Manual" ? "Manual" : "Manual, or an automation rule when a new alert arrives")]),
          el("section", { class: "pw-agents" }, [el("h4", null, p.a.length === 1 ? "Agent" : "Agents"), el("ul", null, p.a.map(id => { const a = AG(id); return el("li", null, [el("span", { class: "ag-ic sm tm-" + a.team, "aria-hidden": "true" }, IC(a.ic)), el("span", null, [el("b", null, a.n), el("small", null, a.d)])]); }))]),
          scs.length ? el("section", null, [el("h4", null, "When to run it"), el("ul", { class: "pw-when" }, scs.map(w => el("li", null, [IC(w.ic), el("span", null, [el("b", null, w.h), w.p])])))]) : null,
          el("div", { class: "pt-src" }, cites(p.s))
        ], from);
    }

    // Leaving the tab closes the pane; QA and string recording open every agent, playbook, filter and layout.
    const panel = team.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) {
      const pl = hooks.leave[tab];
      hooks.leave[tab] = () => { if (pl) pl(); closePane(); };
      window.SITE_QA = window.SITE_QA || {};
      const prev = window.SITE_QA[tab];
      window.SITE_QA[tab] = async () => {
        if (prev) await prev();
        const wait = ms => new Promise(r => setTimeout(r, ms));
        for (const b of pills) { b.click(); await wait(20); b.click(); }
        q.value = "zzz"; applyAg(); await wait(20); resetAg();
        vList.click(); await wait(20); vCards.click();
        for (const a of P.agents) { openPane(a, null); await wait(20); }
        for (const b of scenBtns) { b.click(); await wait(20); b.click(); }
        pq.value = "zzz"; applyPw(); await wait(20); resetPw();
        for (const r of rowsPw) { openPlaybook(r.p, null); await wait(20); }
        closePane();
      };
    }
  });

  /* ---------- FAQ & action: questions heard in the field, answered from public sources ---------- */
  C.render(function renderFaq() {
    const box = $("[data-r=faq]"); if (!box || !S.FAQ) return;
    const items = S.FAQ.map(([q, a, s, pv], i) => el("details", { class: "faq", id: "faq-" + (i + 1) }, [
      el("summary", null, [el("span", { class: "faq-q" }, [q, pv ? el("span", { class: "pv" }, "Preview") : null]), el("span", { class: "faq-i", "aria-hidden": "true" }, IC("chevron_down"))]),
      el("div", { class: "faq-a" }, el("p", null, [a + " ", cites(s)]))
    ]));
    const all = el("button", { type: "button", class: "btn sm" }, "Open all");
    // A closing answer counts as closed, so the label flips as soon as the glide starts (motion.js adds .closing).
    const isOpen = d => d.open && !d.classList.contains("closing");
    const sync = () => { all.textContent = T(items.every(isOpen) ? "Close all" : "Open all"); };
    all.addEventListener("click", () => {
      const open = !items.every(isOpen), M = window.SITE_MOTION;
      items.forEach(d => { if (M && !M.reduce) (open ? M.expand : M.shut)(d); else d.open = open; });
      sync();
    });
    items.forEach(d => { d.addEventListener("toggle", sync); d.querySelector("summary").addEventListener("click", () => setTimeout(sync)); });
    box.append(el("div", { class: "faq-tools" }, [el("span", { class: "small muted" }, N("{0} question", "{0} questions", items.length)), all]), el("div", { class: "card faqs" }, items));
    window.SITE_QA = window.SITE_QA || {};
    const panel = box.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) { const prev = window.SITE_QA[tab]; window.SITE_QA[tab] = async () => { if (prev) await prev(); items.forEach(d => { d.open = true; }); sync(); }; }
  });

  /* ---------- FAQ & action: a readiness check that builds the 30/60/90-day plan (each action carries the question it closes; 0 = everyone) ---------- */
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
    S.PLAN.forEach(p => p.i.forEach(it => cites(it[1])));  // register every plan source, even for actions a saved answer hides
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
        el("p", { class: "small muted" }, "Keep them working: review the findings regularly, and check that new subscriptions and accounts are connected as they appear.")
      ])]));
      return total;
    };
  });

  C.render(function renderReady() {
    const list = $("[data-r=ready]"), score = $("[data-r=score]"); if (!list || !score || !S.READINESS) return;
    let ans = C.store.get("mdc-ready", []);
    if (!Array.isArray(ans) || ans.length !== S.READINESS.length) ans = S.READINESS.map(() => null);
    const rows = S.READINESS.map((r, i) => {
      const seg = el("div", { class: "seg", role: "group", "aria-label": TF("~Answer for question {0}", i + 1) });
      [[2, "Yes"], [1, "Partly"], [0, "Not yet"]].forEach(([v, l]) => {
        const b = el("button", { type: "button", "data-v": String(v), "aria-pressed": ans[i] === v ? "true" : "false" }, l);
        b.addEventListener("click", () => { ans[i] = ans[i] === v ? null : v; C.store.set("mdc-ready", ans); sync(); });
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
    reset.addEventListener("click", () => { ans = S.READINESS.map(() => null); C.store.set("mdc-ready", ans); sync(); });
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
        : "Strong. Your plan below is mostly about keeping coverage complete as your estate grows.");
      tally.textContent = "";
      [[0, "no", "Not yet"], [1, "part", "Partly"], [2, "yes", "Yes"]].forEach(([v, k, l]) => { const c = ans.filter(a => a === v).length; if (c) tally.appendChild(el("span", { class: "s-" + k }, TF("~{0} " + l, c))); });
      const acts = planUpdate ? planUpdate(ans) : 0;
      toPlan.textContent = TF(n ? (acts === 1 ? "~See your plan: {0} action ↓" : "~See your plan: {0} actions ↓") : (acts === 1 ? "~See the full plan: {0} action ↓" : "~See the full plan: {0} actions ↓"), acts);
    }
    sync();
    // QA and string recording: every result state (all "Yes", all "Partly", all "Not yet", partly answered, mixed), then restore.
    window.SITE_QA = window.SITE_QA || {};
    const panel = list.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) {
      const prev = window.SITE_QA[tab];
      window.SITE_QA[tab] = async () => {
        if (prev) await prev();
        const saved = ans.slice();
        for (const v of [2, 1, 0]) { ans = S.READINESS.map(() => v); sync(); await new Promise(r => setTimeout(r, 30)); }
        for (const v of [2, 1, 0]) { ans = S.READINESS.map((_, i) => (i % 3 === 0 ? null : v)); sync(); await new Promise(r => setTimeout(r, 30)); }
        ans = S.READINESS.map((_, i) => [0, 1, 2][i % 3]); sync();
        ans = saved; sync();
      };
    }
  });

  C.render(function renderLeaders() {
    const box = $("[data-r=leaders]"); if (!box || !S.LEADERSHIP) return;
    S.LEADERSHIP.forEach(l => box.appendChild(el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile(l.ic, "sm vio"), el("h3", null, l.h)]), el("p", null, l.p), cites(l.s)])));
  });

  /* ---------- Coverage: agentless or agent, with a filter ---------- */
  C.render(function renderAgentModel() {
    const box = $("[data-r=agentmodel]"), D = S.AGENT_MODEL; if (!box || !D) return;
    const M = { agentless: ["cloud", "Agentless"], agent: ["server", "Agent or sensor"], both: ["arrow_swap", "Both options"], service: ["plug_connected", "Service-side"] };
    let f = "all";
    const seg = el("div", { class: "seg", role: "group", "aria-label": "Filter by model" });
    const fb = [["all", "All"], ["agentless", "Agentless"], ["agent", "Agent or sensor"], ["both", "Both options"], ["service", "Service-side"]].map(([k, l]) => {
      const b = el("button", { type: "button", "aria-pressed": String(k === f) }, l);
      b.addEventListener("click", () => { f = k; fb.forEach(x => x.setAttribute("aria-pressed", String(x === b))); apply(); });
      seg.appendChild(b); return b;
    });
    const rows = D.map(r => el("div", { class: "am-r m-" + r.m, role: "row" }, [
      el("div", { class: "am-c", role: "rowheader" }, [el("b", null, r.c), el("small", null, r.p)]),
      el("div", { class: "am-m", role: "cell" }, el("span", { class: "am-b m-" + r.m }, [IC(M[r.m][0]), M[r.m][1]])),
      el("div", { class: "am-h", role: "cell" }, [r.h + " ", cites(r.s)]),
      el("div", { class: "am-w", role: "cell" }, r.w)
    ]));
    const head = el("div", { class: "am-r am-hd", role: "row" }, ["Capability and plan", "Model", "How it works", "Where"].map(h => el("span", { role: "columnheader" }, h)));
    function apply() { rows.forEach((r, i) => { r.hidden = !(f === "all" || D[i].m === f); }); }
    box.append(el("div", { class: "am-tools" }, seg), el("div", { class: "card am", role: "table", "aria-label": "Agentless or agent, by capability" }, [head].concat(rows)));
    window.SITE_QA = window.SITE_QA || {};
    const tab = box.closest(".panel").id.replace(/^p-/, ""), prev = window.SITE_QA[tab];
    window.SITE_QA[tab] = async () => { if (prev) await prev(); for (const b of fb) { b.click(); await new Promise(r => setTimeout(r, 20)); } fb[0].click(); };
  });

  /* ---------- Coverage: plan by environment, then known limitations per environment ---------- */
  /* howsee: how Defender for Cloud sees a machine. Two modes of steps joined by animated links; it plays while in view
     (unless the reader takes over or prefers reduced motion), runs both modes in turn, and every step can be clicked. */
  C.render(function renderHowSee() {
    const box = $("[data-r=howsee]"), D = S.HOWSEE; if (!box || !D) return;
    let mode = 0, cur = 0, timer = null, user = false, nodes = [];
    const seg = el("div", { class: "seg", role: "group", "aria-label": "How Defender for Cloud sees a machine" });
    const mBtns = D.map((m, i) => {
      const b = el("button", { type: "button", "aria-pressed": String(i === 0) }, m.n);
      b.addEventListener("click", () => { stopPlay(true); setMode(i); });
      seg.appendChild(b); return b;
    });
    const play = el("button", { type: "button", class: "btn sm hs-play", "aria-pressed": "false" });
    const desc = el("p", { class: "hs-d" }), list = el("ol", { class: "hs-steps" }), cap = el("div", { class: "hs-cap", "aria-live": "polite" });
    box.append(el("div", { class: "hs-top" }, [seg, play]), desc, list, cap);
    function setMode(i) {
      mode = i;
      mBtns.forEach((x, j) => x.setAttribute("aria-pressed", String(j === i)));
      const m = D[i];
      desc.textContent = T(m.d);
      list.textContent = ""; list.dataset.mode = m.k;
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
      cap.append(el("p", { class: "hs-k" }, TF("~Step {0} of {1}", i + 1, nodes.length)), el("h4", null, s.h), el("p", null, [s.p + " ", cites(s.s)]));
    }
    const setPlay = on => { play.textContent = ""; play.append(IC(on ? "pause" : "play"), T(on ? "Pause" : "Play")); play.setAttribute("aria-pressed", String(on)); };
    const tick = () => { if (cur + 1 < nodes.length) go(cur + 1); else setMode((mode + 1) % D.length); };
    function startPlay() { if (timer) return; setPlay(true); timer = setInterval(tick, 2800); }
    function stopPlay(byUser) { if (timer) clearInterval(timer); timer = null; setPlay(false); if (byUser) user = true; }
    play.addEventListener("click", () => { if (timer) stopPlay(true); else { user = false; startPlay(); } });
    setPlay(false); setMode(0);
    if (window.IntersectionObserver && !reduce) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !user) startPlay(); else if (!e.isIntersecting) stopPlay(false); }), { threshold: 0.4 }).observe(box);
    window.SITE_QA = window.SITE_QA || {};
    const panel = box.closest(".panel"), tab = panel && panel.id.replace(/^p-/, "");
    if (tab) {
      const prevQa = window.SITE_QA[tab];
      window.SITE_QA[tab] = async () => {
        if (prevQa) await prevQa();
        play.click(); stopPlay(false);
        for (let i = 0; i < D.length; i++) { setMode(i); for (let j = 0; j < nodes.length; j++) { go(j); await new Promise(r => setTimeout(r, 20)); } }
        setMode(0); user = false;
      };
    }
  });

  /* pager: the bottom of every page says where the story goes next (and back), so the tabs read as one journey. */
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

  C.render(function renderCovMatrix() {
    const box = $("[data-r=covmatrix]"), D = S.COV_MATRIX; if (!box || !D) return;
    const ST = { yes: ["checkmark_circle", "Supported"], part: ["warning", "Partly"], pv: ["warning", "Preview"], no: ["dismiss_circle", "Not supported"], na: ["circle_half_fill", "Not applicable"] };
    // A workload icon per plan: posture plans in violet, protection plans in blue (the Posture and Protection colours on this tab).
    const PLAN_IC = [[/^Foundational CSPM/, "shield_checkmark", "vio"], [/^Defender CSPM/, "branch_fork", "vio"], [/Servers/, "server", "def"], [/Containers/, "cube", "def"], [/Databases/, "database", "def"], [/Storage/, "storage", "def"], [/./, "apps", "def"]];
    const planHead = plan => { const [, ic, v] = PLAN_IC.find(([re]) => re.test(plan)); return [tile(ic, "sm " + v), el("span", null, plan)]; };
    const head = el("div", { class: "cm-r cm-hd", role: "row" }, [el("span", { role: "columnheader" }, "Defender for Cloud plan")].concat(D.cols.map(c => el("span", { role: "columnheader", class: "cm-hc" }, [envMark(c), el("span", null, c)]))));
    const rows = D.rows.map(([plan, cells]) => el("div", { class: "cm-r", role: "row" }, [el("span", { class: "cm-pl", role: "rowheader" }, planHead(plan))].concat(
      cells.map(([st, note], i) => el("span", { class: "cm-c st-" + st, role: "cell" }, [el("b", { class: "cm-e", "aria-hidden": "true" }, [envMark(D.cols[i]), el("span", null, D.cols[i])]), el("span", { class: "cm-s" }, [IC(ST[st][0]), ST[st][1]]), note ? el("small", null, note) : null])))));
    box.append(
      el("div", { class: "cm-wrap" }, el("div", { class: "card cm", role: "table", "aria-label": "Plan coverage by environment" }, [head].concat(rows))),
      el("p", { class: "note" }, [D.devops + " ", cites(D.s)]),
      el("div", { class: "g3 cm-lim" }, (S.COV_LIMITS || []).map(l => el("div", { class: "card" }, [
        el("div", { class: "card-head" }, [tile(l.ic, "sm vio"), el("h3", null, TF("~Limits on {0}", T(l.n)))]),
        el("ul", { class: "cm-li" }, l.i.map(([t, s]) => el("li", null, [t + " ", cites(s)])))
      ]))));
  });

  /* ---------- Coverage: DevOps security platforms, free and paid tiers, tools ---------- */
  C.render(function renderDevops() {
    const box = $("[data-r=devops]"), D = S.DEVOPS; if (!box || !D) return;
    box.append(
      el("div", { class: "g3" }, D.platforms.map(p => el("div", { class: "card dv" }, [
        el("div", { class: "card-head" }, [tile(p.ic, C.isProd(p.ic) ? "sm" : "sm def"), el("h3", { translate: "no" }, p.n)]),
        el("dl", null, [el("dt", null, "Who connects it"), el("dd", null, p.who), el("dt", null, "Requirements"), el("dd", null, p.need), el("dt", null, "What Defender for Cloud gets"), el("dd", null, p.get), el("dt", null, "Worth knowing"), el("dd", null, p.plus)]),
        cites(p.s)
      ]))),
      el("div", { class: "g2 dv-tiers" }, D.tiers.map(([n, t, s], i) => el("div", { class: "card" }, [el("div", { class: "card-head" }, [tile(i ? "branch_fork" : "eye", i ? "sm vio" : "sm def"), el("h3", null, [el("span", { translate: "no" }, n), el("small", { class: "dv-tag" }, i ? "Paid plan" : "Free")])]), el("p", null, [t + " ", cites(s)])]))),
      el("p", { class: "note" }, [D.tools[0] + " ", cites(D.tools[1])]));
  });

  /* ---------- How it works: the posture family ---------- */
  C.render(function renderSpm() {
    const box = $("[data-r=spm]"); if (!box || !S.SPM) return;
    S.SPM.forEach((x, i) => box.appendChild(el("div", { class: "card spm" }, [
      el("div", { class: "card-head" }, [tile(x.ic, C.isProd(x.ic) ? "sm" : ["sm def", "sm vio"][i % 2]), el("div", null, [el("small", { class: "spm-sub" }, x.sub), el("h3", { translate: "no" }, x.n)])]),
      el("p", null, [x.p + " ", cites(x.s)]),
      el("p", { class: "spm-cov" }, [IC("globe"), el("span", null, x.cov)])
    ])));
  });

  C.boot();
})();
