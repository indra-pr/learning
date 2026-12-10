/* ARTEX, decoded: languages.
   English is the source. Another language loads one dictionary (assets/i18n/<code>.js) before the page renders,
   and text is translated as it is created. Product, brand, threat actor and tool names, technical terms,
   queries and indicators stay in English: they are simply not in the dictionaries.
   ?i18n=record collects every string the page shows, to build the dictionaries. */
(function () {
  "use strict";
  var LANGS = [["en", "EN", "English", "en"], ["id", "ID", "Bahasa Indonesia", "id"], ["th", "TH", "ไทย", "th"], ["vi", "VN", "Tiếng Việt", "vi"],
    ["ja", "JP", "日本語", "ja"], ["zh", "CH", "中文（简体）", "zh-Hans"], ["ko", "KR", "한국어", "ko"]];
  var BY = {};
  LANGS.forEach(function (l) { BY[l[0]] = l; });
  var lang = "en", rec = /[?&]i18n=record\b/.test(location.search);
  try {
    var q = /[?&]lang=([a-z]{2})\b/.exec(location.search);
    if (q && BY[q[1]]) { lang = q[1]; localStorage.setItem("artex-lang", lang); }
    else { var s = localStorage.getItem("artex-lang"); if (s && BY[s]) lang = s; }
  } catch (e) { /* storage unavailable */ }
  if (rec) lang = "en";
  document.documentElement.setAttribute("lang", BY[lang][3]);

  var dict = null, tpls = [], fmts = {}, seen = new Set(), got = rec ? new Map() : null, cur = null;
  var SKIP = "script, style, code, pre, textarea, select, [translate='no'], [data-t]";
  var ATTRS = ["title", "aria-label", "placeholder", "alt"];

  // Keys with {0}, {1}... are templates for text built from numbers or other strings; each part is translated in turn.
  // Keys starting with "~" are formats only, used through ARTEX_TF and never matched against page text.
  function template(key, val) {
    var order = [];
    var src = key.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{(\d)\}/g, function (_, n) { order.push(+n); return "([\\s\\S]+?)"; });
    return { re: new RegExp("^" + src + "$"), order: order, val: val, w: key.replace(/\{\d\}/g, "").length };
  }
  function note(s, n) {
    var e = n && (n.nodeType === 1 ? n : n.parentElement), c = "", p = "";
    if (e) {
      var b = e.closest("p, li, h1, h2, h3, h4, td, th, button, label, figcaption, blockquote, summary, dd, dt") || e;
      c = (b.textContent || "").replace(/\s+/g, " ").trim().slice(0, 260);
      var pn = e.closest(".panel, header, footer, .notice");
      p = pn ? (pn.id || pn.tagName.toLowerCase()) : "";
    }
    var o = got.get(s);
    if (!o) got.set(s, { c: c === s ? "" : c, p: p });
    else { if (!o.c && c && c !== s) o.c = c; if (!o.p && p) o.p = p; }
  }
  function T(s) {
    if (typeof s !== "string") return s;
    if (got) { var g = s.trim(); if (g && /[A-Za-z]/.test(g) && !seen.has(g)) note(g, cur); return s; }
    if (!dict) return s;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), c = m[2];
    if (!c || !/[A-Za-z]/.test(c) || seen.has(c)) return s;
    var t = Object.prototype.hasOwnProperty.call(dict, c) ? dict[c] : null;
    if (t == null) {
      for (var i = 0; i < tpls.length; i++) {
        var x = tpls[i], r = x.re.exec(c);
        if (r) { t = x.val.replace(/\{(\d)\}/g, function (_, n) { var k = x.order.indexOf(+n); return k < 0 ? "" : T(r[k + 1]); }); break; }
      }
    }
    return t == null ? s : m[1] + t + m[3];
  }
  // Fills a template with values the caller has already translated: ARTEX_TF("Contained at {0}.", time).
  function TF(key) {
    var a = arguments;
    if (got && /[A-Za-z]/.test(key)) note(key, cur);
    var v = (dict && (fmts[key] || dict[key])) || key.replace(/^~/, "");
    var out = v.replace(/\{(\d)\}/g, function (_, n) { var x = a[+n + 1]; return x == null ? "" : String(x); });
    seen.add(out.trim());
    return out;
  }
  window.ARTEX_T = T;
  window.ARTEX_TF = TF;
  window.ARTEX_LANG = lang;
  window.ARTEX_I18N_LOAD = function (d) {
    dict = {};
    Object.keys(d).forEach(function (k) {
      var v = d[k];
      if (typeof v !== "string" || !v) return;
      if (/\{\d\}/.test(k)) { fmts[k] = v; if (k.charAt(0) !== "~") tpls.push(template(k, v)); }
      else dict[k] = v;
      if (v !== k) seen.add(v);
    });
    // The most specific template wins: "#{0} blocked. {1}" before "#{0} {1}".
    tpls.sort(function (x, y) { return y.w - x.w; });
  };
  // The dictionary carries this file's ?v= stamp, so a published update reaches browsers on a normal refresh.
  var ver = /[?&]v=([\w.-]+)/.exec((document.currentScript && document.currentScript.src) || "");
  if (lang !== "en") document.write('<script src="assets/i18n/' + lang + '.js' + (ver ? "?v=" + ver[1] : "") + '"><\/script>');

  function skip(n) { var e = n.nodeType === 1 ? n : n.parentElement; return !e || !!e.closest(SKIP); }
  function text(n) { cur = n; var v = n.nodeValue, t = T(v); cur = null; if (t !== v) n.nodeValue = t; }
  function attrs(e) {
    cur = e;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = e.getAttribute(ATTRS[i]);
      if (a) { var t = T(a); if (t !== a) e.setAttribute(ATTRS[i], t); }
    }
    cur = null;
  }
  function walk(r) {
    if (r.nodeType === 3) { if (!skip(r)) text(r); return; }
    if (r.nodeType !== 1 || skip(r)) return;
    attrs(r);
    var w = document.createTreeWalker(r, 5, { acceptNode: function (n) { return n.nodeType === 1 && n.matches(SKIP) ? 2 : 1; } }), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) text(n); else attrs(n); }
  }

  // The language picker sits in the notice bar, so the header keeps its layout in every language.
  function picker() {
    var host = document.querySelector(".notice");
    if (!host || host.querySelector(".lang")) return;
    var box = document.createElement("label"), sel = document.createElement("select");
    box.className = "lang";
    box.setAttribute("title", T("Language"));
    box.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 6h-2.95a15.7 15.7 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a8.2 8.2 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26Zm.81 2h2.95c.32 1.25.78 2.45 1.38 3.56A8 8 0 0 1 5.07 16Zm2.95-8H5.07a8 8 0 0 1 4.33-3.56A15.7 15.7 0 0 0 8.02 8ZM12 19.96A14.1 14.1 0 0 1 10.09 16h3.82A14.1 14.1 0 0 1 12 19.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.2 8.2 0 0 1 0 4h-3.38Z"/></svg>';
    sel.setAttribute("aria-label", "Language");
    sel.setAttribute("translate", "no");
    LANGS.forEach(function (l) {
      var o = document.createElement("option");
      o.value = l[0]; o.textContent = l[1] + " · " + l[2]; o.lang = l[3];
      if (l[0] === lang) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () {
      var saved = true;
      try { localStorage.setItem("artex-lang", sel.value); } catch (e) { saved = false; }
      var search = location.search.replace(/([?&])lang=[a-z]{2}&?/, "$1").replace(/[?&]$/, "");
      if (!saved) search += (search ? "&" : "?") + "lang=" + sel.value;
      // Navigating to the same path and query only moves to the #hash and never reloads, so reload explicitly.
      if (search === location.search) location.reload();
      else location.replace(location.pathname + search + location.hash);
    });
    box.appendChild(sel);
    host.appendChild(box);
    // Size the select to the chosen language, then reserve the picker's width on both sides of the centred notice text.
    function fit() {
      var m = document.createElement("span");
      m.className = "lang-m";
      m.setAttribute("translate", "no");
      m.textContent = sel.options[sel.selectedIndex].textContent;
      box.appendChild(m);
      sel.style.width = Math.ceil(m.getBoundingClientRect().width + 32) + "px";
      box.removeChild(m);
      host.style.setProperty("--lang-w", Math.ceil(box.getBoundingClientRect().width) + "px");
    }
    fit();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }

  document.addEventListener("DOMContentLoaded", function () {
    picker();
    if (!dict && !got) return;
    document.title = T(document.title);
    walk(document.body);
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.type === "childList") { for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]); }
        else if (m.type === "characterData") { if (!skip(m.target)) text(m.target); }
        else if (!skip(m.target)) attrs(m.target);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  });
  if (got) window.ARTEX_I18N_REC = function () { var r = []; got.forEach(function (v, k) { r.push([k, v.c, v.p]); }); return r; };
})();
