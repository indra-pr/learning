/* Learning site: motion. Selections glide, panels open and close, and swapped content eases in.
   Pure enhancement: everything works without it, and it stands down for prefers-reduced-motion. */
(function () {
  "use strict";
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(.22,.8,.24,1)";
  const RO = window.ResizeObserver, MO = window.MutationObserver;
  if (!RO || !MO || !Element.prototype.animate) return;

  /* 1. A sliding indicator for single-select groups: the highlight moves from the old choice to the new one. */
  const SELECTED = '[aria-pressed="true"], [aria-selected="true"]';
  function slide(group, mode) {
    if (group.dataset.ind) return;
    group.dataset.ind = mode || "fill";
    const ind = document.createElement("span");
    ind.className = "sl-ind";
    ind.setAttribute("aria-hidden", "true");
    group.classList.add("has-ind");
    group.insertBefore(ind, group.firstChild);
    let snap = true;
    function place() {
      const b = Array.from(group.children).find(c => c !== ind && c.matches(SELECTED));
      if (!b || !group.offsetParent) { ind.style.opacity = "0"; snap = true; return; }
      if (snap || reduce) ind.classList.add("no-anim");
      if (b.dataset.v != null) ind.dataset.v = b.dataset.v;
      const c = getComputedStyle(b).getPropertyValue("--c");
      if (c) ind.style.setProperty("--c", c.trim());
      if (mode === "bar") {
        ind.style.width = Math.max(12, b.offsetWidth - 34) + "px"; ind.style.height = "4px";
        ind.style.transform = "translate(" + (b.offsetLeft + 18) + "px," + (b.offsetTop + b.offsetHeight + 3) + "px)";
      } else {
        ind.style.width = b.offsetWidth + "px"; ind.style.height = b.offsetHeight + "px";
        ind.style.transform = "translate(" + b.offsetLeft + "px," + b.offsetTop + "px)";
      }
      ind.style.opacity = "1";
      if (snap || reduce) { void ind.offsetWidth; ind.classList.remove("no-anim"); snap = false; }
    }
    new MO(place).observe(group, { subtree: true, attributes: true, attributeFilter: ["aria-pressed", "aria-selected"] });
    new RO(() => { snap = true; place(); }).observe(group);
    place();
  }

  /* 2. Swapped content eases in, and the container glides to its new height. */
  const swapIn = nodes => nodes.forEach((n, i) => n.animate(
    [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
    { duration: 340, delay: Math.min(i, 5) * 45, easing: EASE, fill: "backwards" }));
  function glide(box, from) {
    const to = box.offsetHeight;
    if (!from || Math.abs(from - to) < 3) return;
    box.style.overflow = "hidden";
    const a = box.animate([{ height: from + "px" }, { height: to + "px" }], { duration: 360, easing: EASE });
    a.onfinish = a.oncancel = () => { box.style.overflow = ""; };
  }
  function watchSwap(box) {
    let last = box.offsetHeight;
    const kids = () => Array.from(box.children).filter(k => !k.hasAttribute("data-swap-ignore") && !k.classList.contains("sl-ind"));
    new MO(ms => {
      if (!box.offsetParent) return;
      if (ms.every(m => { const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; return t && t.closest("[data-swap-ignore]"); })) return;
      if (reduce) { last = box.offsetHeight; return; }
      swapIn(kids());
      if (box.dataset.swap === "h") glide(box, last);
      last = box.offsetHeight;
    }).observe(box, { childList: true, subtree: true, characterData: true });
    new RO(() => { if (!box.getAnimations().length) last = box.offsetHeight; }).observe(box);
  }

  /* 3. Panels that appear (hidden removed) open from zero height. */
  function watchReveal(box) {
    new MO(() => {
      if (box.hidden || reduce || !box.offsetParent) return;
      const h = box.offsetHeight;
      box.style.overflow = "hidden";
      const a = box.animate([{ height: "0px", opacity: 0, transform: "translateY(-4px)" }, { height: h + "px", opacity: 1, transform: "none" }], { duration: 380, easing: EASE });
      a.onfinish = a.oncancel = () => { box.style.overflow = ""; };
    }).observe(box, { attributes: true, attributeFilter: ["hidden"] });
  }

  /* 4. <details> open and close with a height glide instead of a jump: the body fades in as it opens and out as it closes, and a
        reversal mid-way starts from the current height. Inside a [data-accordion] container only one stays open. */
  const D_EASE = "cubic-bezier(.4,0,.2,1)";
  const bodyOf = d => Array.from(d.children).filter(k => k.tagName !== "SUMMARY");
  function closedHeight(d) {
    const s = d.querySelector(":scope > summary"), cs = getComputedStyle(d);
    return s.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
  }
  function stop(d) {
    const h = d.getBoundingClientRect().height;
    d.getAnimations().forEach(a => a.cancel());
    bodyOf(d).forEach(k => k.getAnimations().forEach(a => a.cancel()));
    return h;
  }
  function shut(d) {
    if (!d.open || d.classList.contains("closing")) return;
    const start = stop(d), end = closedHeight(d);
    d.style.overflow = "hidden";
    d.classList.add("closing");
    bodyOf(d).forEach(k => k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-out", fill: "forwards" }));
    const a = d.animate([{ height: start + "px" }, { height: end + "px" }], { duration: 360, easing: D_EASE });
    a.onfinish = () => { d.open = false; d.classList.remove("closing"); d.style.overflow = ""; bodyOf(d).forEach(k => k.getAnimations().forEach(x => x.cancel())); };
    a.oncancel = () => { d.classList.remove("closing"); d.style.overflow = ""; };
  }
  function expand(d) {
    if (d.open && !d.classList.contains("closing")) return;
    const start = d.open ? stop(d) : closedHeight(d);
    d.classList.remove("closing");
    d.style.overflow = "hidden";
    d.open = true;
    const end = d.offsetHeight;
    const a = d.animate([{ height: start + "px" }, { height: end + "px" }], { duration: 420, easing: D_EASE });
    a.onfinish = a.oncancel = () => { d.style.overflow = ""; };
    bodyOf(d).forEach(k => k.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 360, delay: 80, easing: D_EASE, fill: "backwards" }));
  }
  document.addEventListener("click", e => {
    const s = e.target.closest && e.target.closest("details > summary");
    if (!s) return;
    const d = s.parentElement, group = d.closest("[data-accordion]");
    const opening = !d.open || d.classList.contains("closing");
    const others = group && opening ? Array.from(group.querySelectorAll("details[open]")).filter(o => o !== d && !o.classList.contains("closing")) : [];
    if (reduce) { others.forEach(o => { o.open = false; }); return; }
    e.preventDefault();
    if (!opening) { shut(d); return; }
    others.forEach(shut);
    expand(d);
    // If closing a long panel above pulled this row out of sight, bring it back into view.
    if (others.length) setTimeout(() => { const r = s.getBoundingClientRect(); if (r.top < 80 || r.bottom > window.innerHeight) s.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 340);
  });

  /* 5. Filtered rows collapse and expand rather than vanish (rows hide with the "dim" class). */
  function watchFilter(box, rowSel) {
    new MO(ms => ms.forEach(m => {
      const r = m.target;
      if (!r.matches || !r.matches(rowSel)) return;
      const was = (" " + (m.oldValue || "") + " ").indexOf(" dim ") >= 0, is = r.classList.contains("dim");
      if (was === is || reduce || !box.offsetParent) return;
      r.getAnimations().forEach(a => a.cancel());
      r.style.overflow = "hidden";
      if (is) {
        r.style.display = "block";
        const h = r.offsetHeight;
        const a = r.animate([{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0, paddingTop: "0px", paddingBottom: "0px", borderBottomWidth: "0px" }], { duration: 260, easing: EASE });
        a.onfinish = a.oncancel = () => { r.style.display = ""; r.style.overflow = ""; };
      } else {
        r.style.display = "";
        const h = r.offsetHeight;
        const a = r.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 320, easing: EASE });
        a.onfinish = a.oncancel = () => { r.style.overflow = ""; };
      }
    })).observe(box, { subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  }

  /* 6. Disclosure panels shown and hidden with the hidden attribute (e.g. "How to count"): the same glide as <details>, with the
        panel's margins animated too so nothing jumps at the end. Without motion the panel simply shows or hides. */
  function reveal(box, open) {
    const shown = !box.hidden && !box.classList.contains("closing");
    if (open === shown) return;
    if (reduce) { box.hidden = !open; return; }
    const was = box.hidden ? null : box.getBoundingClientRect().height;
    box.getAnimations().forEach(a => a.cancel());
    box.hidden = false;
    box.classList.toggle("closing", !open);
    const cs = getComputedStyle(box);
    const full = { height: box.offsetHeight + "px", opacity: 1, marginTop: cs.marginTop, marginBottom: cs.marginBottom };
    const zero = { height: "0px", opacity: 0, marginTop: "0px", marginBottom: "0px" };
    const from = was == null ? zero : { height: was + "px", opacity: 1, marginTop: cs.marginTop, marginBottom: cs.marginBottom };
    box.style.overflow = "hidden";
    const a = box.animate([from, open ? full : zero], { duration: open ? 420 : 340, easing: D_EASE });
    a.onfinish = () => { box.style.overflow = ""; if (!open) { box.hidden = true; box.classList.remove("closing"); } };
    a.oncancel = () => { box.style.overflow = ""; };
  }
  window.SITE_MOTION = { expand, shut, reveal, reduce };

  function init() {
    document.querySelectorAll(".tabs, .seg, .chips.filters, [data-slide]").forEach(g => slide(g));
    document.querySelectorAll(".chain").forEach(g => slide(g, "bar"));
    document.querySelectorAll("[data-swap]").forEach(watchSwap);
    document.querySelectorAll("[data-reveal]").forEach(watchReveal);
    // Filtered lists: rows that get the "dim" class collapse and expand. data-filter-rows holds the row selector.
    document.querySelectorAll("[data-filter-rows]").forEach(b => watchFilter(b, b.getAttribute("data-filter-rows") || ".det"));
    document.documentElement.classList.add("motion");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
