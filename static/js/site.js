/* GeoStitch project page: theme, the two schematic demos, comparisons, the results chart and table. No dependencies. */
(function () {
  "use strict";
  const root = document.documentElement;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rgb = (hex) => { const h = hex.replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16)); };
  const mix = (c0, c1, t, alpha) => { const a = rgb(c0), b = rgb(c1); return "rgba(" + a.map((v, i) => Math.round(lerp(v, b[i], t))).join(",") + "," + (alpha == null ? 1 : alpha) + ")"; };
  const withAlpha = (hex, alpha) => mix(hex, hex, 0, alpha);

  // ---- theme: redraw the canvases whenever the palette changes --------------------------------------------------------
  const redraws = [];
  const repaint = () => redraws.forEach((f) => f());
  new MutationObserver(repaint).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", repaint);
  /* A canvas that follows its CSS box and the device pixel ratio.  draw(ctx, w, h) works in CSS pixels. */
  function fitCanvas(cv, aspect, draw) {
    const ctx = cv.getContext("2d");
    let w = 0, h = 0;
    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = aspect ? Math.round(w * aspect) : cv.clientHeight;
      if (aspect) cv.style.height = h + "px";
      cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    }
    function paint() { if (w > 0) { ctx.clearRect(0, 0, w, h); draw(ctx, w, h); } }
    new ResizeObserver(size).observe(cv.parentElement);
    redraws.push(paint);
    size();
    return paint;
  }
  const whenVisible = (el, cb) => new IntersectionObserver((es) => cb(es[0].isIntersecting), { threshold: 0.15 }).observe(el);
  const play = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };

  function cameraIcon(ctx, x, y, s, fill, stroke, angle, dash) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-(angle || 0) * Math.PI / 180);
    ctx.beginPath();
    ctx.rect(-0.62 * s, -0.1 * s, 1.24 * s, 0.72 * s);
    ctx.moveTo(-0.26 * s, -0.1 * s); ctx.lineTo(0.26 * s, -0.1 * s); ctx.lineTo(0.42 * s, -0.5 * s); ctx.lineTo(-0.42 * s, -0.5 * s); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.setLineDash(dash || []); ctx.lineWidth = 1.6; ctx.strokeStyle = stroke; ctx.stroke(); }
    ctx.restore();
  }
  function treeIcon(ctx, x, y, r, crown, trunk, outline, alpha) {
    ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.fillStyle = trunk; ctx.fillRect(x - 0.2 * r, y + 0.5 * r, 0.4 * r, 1.25 * r);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = crown; ctx.fill();
    ctx.globalAlpha = 1;
    if (outline) { ctx.lineWidth = 2.2; ctx.strokeStyle = outline; ctx.stroke(); ctx.strokeRect(x - 0.2 * r, y + 0.9 * r, 0.4 * r, 0.85 * r); }
    ctx.restore();
  }
  const label = (ctx, text, x, y, color, px, align, weight) => {
    ctx.font = (weight || 600) + " " + px + "px " + (css("--font-body") || "sans-serif");
    ctx.fillStyle = color; ctx.textAlign = align || "left"; ctx.textBaseline = "middle"; ctx.fillText(text, x, y);
  };

  // ---- hero: rays of the canvas, each from its own center between the two cameras ------------------------------------
  (function navAfterCover() {                                           // the navigation shows once the cover is (nearly) scrolled past
    const nav = $(".nav"), hero = $(".hero"); if (!nav || !hero) return;
    new IntersectionObserver((es) => nav.classList.toggle("is-shown", es[0].intersectionRatio < 0.12), { threshold: [0, 0.12, 0.3] }).observe(hero);
  })();

  (function heroVideo() {                                               // the cover video: still under reduced motion, paused off screen
    const v = $("#hero-video"); if (!v) return;
    if (reduced) { v.removeAttribute("autoplay"); v.pause(); return; }
    whenVisible(v, (on) => { if (on) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); });
  })();

  // ---- demo 1: a single viewpoint exposes background that no camera observed; MPSC does not ----------------------------
  (function viewpoints() {                                              // a single viewpoint along the baseline vs. MPSC, on real pairs
    const v = $("#viewer-view"), D = window.GEOSTITCH_VIEWPOINTS; if (!v || !D) return;
    const img = $(".stage-frame img", v), tl = $(".tag.l", v), tr = $(".tag.r", v), range = $("#view-w"), base = "static/images/viewpoints/";
    let ex = D.order[0], mode = "single";
    const tag = () => (mode === "mpsc" ? "mpsc" : "w" + range.value);
    function show() {
      const t = tag(), s = D.shares[ex][t];
      img.src = base + ex + "_" + t + ".jpg";
      tl.textContent = mode === "mpsc" ? "MPSC" : "Single viewpoint · w = " + (range.value / 10).toFixed(1);
      tr.innerHTML = "Seen by neither camera · <b>" + (100 * s).toFixed(2) + "%</b>";
      range.disabled = mode === "mpsc";
    }
    function preload(n) { Object.keys(D.shares[n]).forEach((t) => { const i = new Image(); i.src = base + n + "_" + t + ".jpg"; }); }
    range.addEventListener("input", show);
    $$("[data-mode]", v).forEach((b) => b.addEventListener("click", () => {
      mode = b.dataset.mode; $$("[data-mode]", v).forEach((o) => o.setAttribute("aria-pressed", String(o === b))); show();
    }));
    const box = $(".thumbs", v);
    D.order.forEach((n, i) => {
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Example " + (i + 1)); b.setAttribute("aria-pressed", String(i === 0));
      const im = document.createElement("img"); im.src = base + n + "_mpsc.jpg"; im.alt = ""; im.loading = "lazy"; b.appendChild(im);
      b.addEventListener("click", () => { ex = n; $$("button", box).forEach((o) => o.setAttribute("aria-pressed", String(o === b))); preload(n); show(); });
      box.appendChild(b);
    });
    preload(ex); show();
  })();

  // ---- demo 2: the same tree lands twice on the canvas; correcting the cameras and the depth brings the copies together --
  // ---- before / after -------------------------------------------------------------------------------------------------
  $$(".compare").forEach((el) => {
    const input = $("input", el), set = () => el.style.setProperty("--pos", input.value + "%");
    input.addEventListener("input", set); set();
  });

  // ---- SGCF step by step on real pairs: the two photographs overlaid on the canvas (or their disagreement) ---------------
  const STG = window.GEOSTITCH_STAGES, STG_BASE = "static/images/steps/";
  const stgSrc = (n, k, view) => STG_BASE + n + "_" + view + k + ".jpg";
  function thumbRow(box, names, pick) {
    names.forEach((n, i) => {
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Example " + (i + 1));
      const im = document.createElement("img"); im.src = stgSrc(n, 6, "s"); im.alt = ""; im.loading = "lazy";
      b.appendChild(im); b.addEventListener("click", () => { $$("button", box).forEach((o) => o.setAttribute("aria-pressed", String(o === b))); pick(n); });
      b.setAttribute("aria-pressed", String(i === 0)); box.appendChild(b);
    });
  }
  (function stages() {
    const v = $("#viewer-stages"); if (!v || !STG) return;
    const img = $(".stage-frame img", v), tl = $(".stage-frame .tag.l", v), tr = $(".stage-frame .tag.r", v), chips = $$(".chips button", v), run = $("#stages-run");
    const last = chips.length - 1;
    let ex = STG.stages[0], k = 0, view = "s", timer = null;
    function show() {
      img.src = stgSrc(ex, k, view);
      tl.textContent = chips[k].textContent; tr.innerHTML = "PSNR · <b>" + STG.psnr[ex][k].toFixed(2) + " dB</b>";
      chips.forEach((c, i) => { c.classList.toggle("is-on", i === k); c.classList.toggle("is-done", i < k); });
    }
    function preload(n) { for (let i = 0; i <= last; i++) ["s", "d"].forEach((w) => { const im = new Image(); im.src = stgSrc(n, i, w); }); }
    function stop() { clearInterval(timer); timer = null; run.disabled = false; }
    function play() {
      stop(); k = 0; show(); run.disabled = true;
      timer = setInterval(() => { if (k >= last) { stop(); return; } k += 1; show(); }, 900);
    }
    run.addEventListener("click", play);
    chips.forEach((c, i) => c.addEventListener("click", () => { stop(); k = i; show(); }));
    $$("[data-view]", v).forEach((b) => b.addEventListener("click", () => {
      view = b.dataset.view; $$("[data-view]", v).forEach((o) => o.setAttribute("aria-pressed", String(o === b))); show();
    }));
    thumbRow($(".thumbs", v), STG.stages, (n) => { ex = n; preload(n); play(); });
    preload(ex); show();
    if (!reduced && "IntersectionObserver" in window) {                  // play once when it first comes into view
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); play(); } }, { threshold: 0.5 });
      io.observe(v);
    }
  })();

  (function priors() {
    const v = $("#viewer-priors"); if (!v || !STG) return;
    const cmp = $(".compare", v), after = $("img.after", cmp), before = $(".before img", cmp), input = $("input", cmp);
    function pick(n) {
      after.src = stgSrc(n, 6, "s"); before.src = stgSrc(n, 0, "s");
      $(".tag.l b", cmp).textContent = STG.psnr[n][0].toFixed(2) + " dB"; $(".tag.r b", cmp).textContent = STG.psnr[n][6].toFixed(2) + " dB";
      input.value = 50; cmp.style.setProperty("--pos", "50%");
    }
    thumbRow($(".thumbs", v), STG.priors, pick);
    pick(STG.priors[0]);
  })();

  // ---- UDIS-D: one example at a time, every method large ---------------------------------------------------------------
  (function udisd() {
    const v = $("#viewer-udisd"), ex = window.GEOSTITCH_EXAMPLES; if (!v || !ex) return;
    const grid = $(".method-grid", v), thumbs = $(".thumbs", v), base = "static/images/ex/";
    function show(i) {
      grid.innerHTML = "";
      ex.udisd[i].forEach((c) => {
        const f = document.createElement("figure"); f.className = "method" + (c.method === "Ours" ? " is-ours" : "");
        const im = document.createElement("img"); im.src = base + c.src; im.alt = c.method + ", UDIS-D example " + (i + 1); im.width = c.w; im.height = c.h;
        const s = document.createElement("span"); s.textContent = c.method === "Ours" ? "GeoStitch (ours)" : c.method;
        f.append(s, im); grid.appendChild(f);
      });
      $$("button", thumbs).forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    }
    ex.udisd.forEach((row, i) => {
      const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Example " + (i + 1));
      const im = document.createElement("img"); im.src = base + row[row.length - 1].src; im.alt = "";
      b.appendChild(im); b.addEventListener("click", () => show(i)); thumbs.appendChild(b);
    });
    show(0);
  })();

  // ---- zero-shot: one dataset at a time, two examples per page ----------------------------------------------------------
  (function highlights() {                                 // videos (one per page) and zero-shot pictures (two per page) in one frame
    const v = $("#viewer-highlights"), ex = window.GEOSTITCH_EXAMPLES, HL = window.GEOSTITCH_HIGHLIGHTS || {}; if (!v || !ex) return;
    const box = $(".example-pair", v), count = $(".count", v), base = "static/images/ex/", PER = 2;
    // A slot is 2.75 : 1; a picture narrower than 2 : 1 would fill less than three quarters of its width (the airplane in PTIS,
    // 1.98, and the taller ones), so it gets the whole frame to itself.
    const ALONE = 2, paged = {};
    const tall = (it) => it.w / it.h < ALONE;
    function pagesOf(list) {                               // in order; a wide picture waits on its page for the next wide one
      const out = []; let wait = -1;
      list.forEach((it, i) => {
        if (tall(it)) out.push([i]);
        else if (wait < 0) { wait = out.length; out.push([i]); }
        else { out[wait].push(i); wait = -1; }
      });
      return out;
    }
    const pagesIn = (s) => paged[s] || (paged[s] = pagesOf(ex.zeroshot[s]));
    const vid = document.createElement("video");
    vid.muted = true; vid.loop = true; vid.playsInline = true; vid.controls = true; vid.preload = "none"; vid.setAttribute("aria-label", "Comparison video");
    let set = $("[data-set][aria-pressed='true']", v).dataset.set, page = 0, seen = false;
    const pages = () => HL[set] ? HL[set].length : pagesIn(set).length;
    function picture(i) {
      const it = ex.zeroshot[set][i], im = document.createElement("img");
      im.src = base + it.src; im.width = it.w; im.height = it.h; im.alt = "Inputs and GeoStitch result, example " + (i + 1); return im;
    }
    function show() {
      vid.pause(); box.innerHTML = ""; box.classList.toggle("is-video", !!HL[set]);
      const idx = HL[set] ? [] : pagesIn(set)[page], one = idx.length === 1 && tall(ex.zeroshot[set][idx[0]]);
      for (let k = 0; k < PER; k++) {                      // always two slots of one size, so the frame never changes height
        const slot = document.createElement("div"); slot.className = "slot";
        if (!one && idx[k] !== undefined) slot.appendChild(picture(idx[k]));
        box.appendChild(slot);
      }
      if (one) box.appendChild(picture(idx[0]));           // a tall picture, and a video, lie over both slots
      if (HL[set]) {
        const it = HL[set][page];
        vid.poster = "static/images/vthumbs/" + it[0] + "_" + it[1] + ".jpg"; vid.src = "static/videos/" + it[0] + "/" + it[1] + ".mp4";
        box.appendChild(vid); if (seen && !reduced) play(vid);
      } else (pagesIn(set)[page + 1] || []).forEach((i) => { const im = new Image(); im.src = base + ex.zeroshot[set][i].src; });
      count.textContent = (page + 1) + " / " + pages();
    }
    $$("[data-set]", v).forEach((bt) => bt.addEventListener("click", () => {
      set = bt.dataset.set; page = 0; $$("[data-set]", v).forEach((o) => o.setAttribute("aria-pressed", String(o === bt))); show();
    }));
    $$(".arrow", v).forEach((bt) => bt.addEventListener("click", () => { page = (page + Number(bt.dataset.dir) + pages()) % pages(); show(); }));
    whenVisible(v, (on) => { seen = on; if (on && HL[set] && !reduced) play(vid); else vid.pause(); });
    show();
  })();

  // ---- Table 1 as a chart: bars to scale from zero -----------------------------------------------------------------------
  (function chart() {
    const data = window.GEOSTITCH && window.GEOSTITCH.images, host = $("#chart-bars"); if (!data || !host) return;
    const AXIS = { PSNR: { max: 40, ticks: [0, 10, 20, 30, 40], unit: "dB", digits: 2 }, SSIM: { max: 1, ticks: [0, 0.25, 0.5, 0.75, 1], unit: "", digits: 3 } };
    let ds = 0, metric = 0;
    const seg = (el, names, get, set) => names.forEach((name, i) => {
      const bt = document.createElement("button"); bt.type = "button"; bt.textContent = name; bt.setAttribute("aria-pressed", String(i === get()));
      bt.addEventListener("click", () => { set(i); $$("button", el).forEach((o, j) => o.setAttribute("aria-pressed", String(j === i))); draw(); });
      el.appendChild(bt);
    });
    seg($("#chart-datasets"), data.datasets.map((d) => d.name), () => ds, (i) => { ds = i; });
    seg($("#chart-metrics"), data.metrics, () => metric, (i) => { metric = i; });
    function draw() {
      const m = data.metrics[metric], ax = AXIS[m], d = data.datasets[ds];
      const rows = data.rows.map((r) => ({ name: r.method.replace("GeoStitch† (Ours)", "GeoStitch (images only)"), ours: r.ours, v: parseFloat(r.cells[2 * ds + metric][0]) })).sort((p, q) => q.v - p.v);
      $("#chart-title").innerHTML = m + (ax.unit ? " (" + ax.unit + ")" : "") + " on " + d.name + (d.zero ? " <span>· zero-shot</span>" : "") + " <span>· higher is better</span>";
      host.innerHTML = "";
      rows.forEach((r) => {
        const row = document.createElement("div"); row.className = "bar" + (r.ours ? " is-ours" : "");
        row.innerHTML = '<span class="bar-name"></span><span class="bar-track"><span class="bar-fill"></span></span><span class="bar-val"></span>';
        $(".bar-name", row).textContent = r.name.replace(" (Ours)", ""); $(".bar-val", row).textContent = r.v.toFixed(ax.digits);
        host.appendChild(row);
        const fill = $(".bar-fill", row), wd = clamp(100 * r.v / ax.max, 0, 100) + "%";
        if (reduced) fill.style.width = wd; else requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = wd; }));
      });
      $("#chart-axis").innerHTML = ax.ticks.map((t) => '<span style="left:' + 100 * t / ax.max + '%">' + t + "</span>").join("");
    }
    draw();
  })();

  // ---- Table 2 ------------------------------------------------------------------------------------------------------------
  (function videoTable() {
    const data = window.GEOSTITCH && window.GEOSTITCH.video, host = $("#table-video"); if (!data || !host) return;
    const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    let html = '<table class="tbl"><thead><tr><th></th>' + data.categories.map((c) => '<th class="gl" colspan="3">' + esc(c) + "</th>").join("") + "</tr><tr><th>Method</th>";
    data.categories.forEach(() => data.metrics.forEach((m, i) => { html += "<th" + (i ? "" : ' class="gl"') + ">" + esc(m) + " ↑</th>"; }));
    html += "</tr></thead><tbody>";
    data.rows.forEach((r) => {
      html += "<tr" + (r.ours ? ' class="is-ours"' : "") + "><td>" + esc(r.method.replace(" (Ours)", "")) + "</td>";
      r.cells.forEach((c, i) => { const cls = [c[1], i % 3 ? "" : "gl"].filter(Boolean).join(" "); html += "<td" + (cls ? ' class="' + cls + '"' : "") + ">" + esc(c[0] === "--" ? "–" : c[0]) + "</td>"; });
      html += "</tr>";
    });
    host.innerHTML = html + "</tbody></table>";
  })();

  // ---- videos: tabs; play while in view -----------------------------------------------------------------------------------
  $$("video[data-autoplay]").forEach((v) => whenVisible(v, (on) => { if (on && !reduced && !v.closest("[hidden]")) play(v); else v.pause(); }));
  (function videoViewer() {                                             // one frame; a category's videos picked by thumbnail
    const v = $("#viewer-videos"), D = window.GEOSTITCH_VIDEOS; if (!v || !D) return;
    const vid = $("video", v), tabs = $(".tabs", v), thumbs = $(".thumbs", v);
    let cat = 0, seen = false;
    function pick(i) {
      const it = D[cat].items[i];
      vid.poster = "static/images/vthumbs/" + it[0] + "_" + it[1] + ".jpg"; vid.src = "static/videos/" + it[0] + "/" + it[1] + ".mp4";
      $$("button", thumbs).forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      if (seen && !reduced) play(vid);
    }
    function show(c) {
      cat = c; $$("button", tabs).forEach((b, k) => b.setAttribute("aria-pressed", String(k === c)));
      thumbs.innerHTML = "";
      D[c].items.forEach((it, i) => {
        const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", D[c].name + " " + (it[2] || it[1]));
        const im = document.createElement("img"); im.src = "static/images/vthumbs/" + it[0] + "_" + it[1] + ".jpg"; im.alt = ""; im.loading = "lazy";
        b.appendChild(im);
        if (it[2]) { const s = document.createElement("span"); s.className = "lbl"; s.textContent = it[2]; b.appendChild(s); }
        b.addEventListener("click", () => pick(i)); thumbs.appendChild(b);
      });
      pick(0);
    }
    D.forEach((d, c) => { const b = document.createElement("button"); b.type = "button"; b.textContent = d.name; b.addEventListener("click", () => show(c)); tabs.appendChild(b); });
    whenVisible(vid, (on) => { seen = on; if (on && !reduced) play(vid); else vid.pause(); });
    show(0);
  })();

  // ---- gallery tabs ---------------------------------------------------------------------------------------------------------
  $$("#gallery-tabs button").forEach((bt) => bt.addEventListener("click", () => {
    $$("#gallery-tabs button").forEach((o) => o.setAttribute("aria-pressed", String(o === bt)));
    $$("[data-gallery-panel]").forEach((p) => { p.hidden = p.dataset.galleryPanel !== bt.dataset.gallery; });
  }));

  // ---- figures open enlarged ---------------------------------------------------------------------------------------------
  (function lightbox() {
    const dlg = $("#lightbox"); if (!dlg || !dlg.showModal) return;
    const img = $("img", dlg), close = () => dlg.close();
    $$(".zoom .media").forEach((fr) => {
      const src = $("img", fr); fr.tabIndex = 0; fr.setAttribute("role", "button"); fr.setAttribute("aria-label", "Enlarge the figure");
      const open = () => { img.src = src.currentSrc || src.src; img.alt = src.alt; dlg.showModal(); };
      fr.addEventListener("click", open);
      fr.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    $(".lightbox-inner", dlg).addEventListener("click", close); $(".lightbox-close", dlg).addEventListener("click", close);
  })();

  // ---- BibTeX, navigation, entrances --------------------------------------------------------------------------------------
  const copy = $("#bib-copy");
  if (copy) copy.addEventListener("click", () => {
    const pre = $("#bib-text"), done = (ok) => { copy.textContent = ok ? "Copied" : "Select and copy"; setTimeout(() => { copy.textContent = "Copy"; }, 1800); };
    const select = () => { const r = document.createRange(); r.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); done(false); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pre.textContent).then(() => done(true), select); else select();
  });
  const links = $$(".nav-links a"), byId = {}; links.forEach((l) => { byId[l.getAttribute("href").slice(1)] = l; });
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l === byId[e.target.id]));
  }), { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(byId).forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  if (!reduced) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.08 }); $$(".rise").forEach((el) => io.observe(el)); }
})();
