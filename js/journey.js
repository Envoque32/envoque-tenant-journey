/* ÈNVOQUE TENANT HANDBOOK: THE JOURNEY (scroll engine) */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- chapter rail ---------- */
  const secs = $$("main > section[data-name]");
  const rail = $(".rail");
  rail.innerHTML = secs.map(s => `<a href="#${s.id}" aria-label="${s.dataset.title}"><span>${s.dataset.name}</span></a>`).join("");
  const railA = $$("a", rail);

  /* ---------- intro ---------- */
  const intro = $("#intro");
  addEventListener("load", () => setTimeout(() => intro.classList.add("go"), 150));
  setTimeout(() => intro.classList.add("go"), 900);
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    intro.addEventListener("pointermove", e => {
      const r = intro.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * -34; ty = ((e.clientY - r.top) / r.height - .5) * -24;
    });
    (function loop() { cx += (tx - cx) * .06; cy += (ty - cy) * .06; intro.style.setProperty("--mx", cx.toFixed(1) + "px"); intro.style.setProperty("--my", cy.toFixed(1) + "px"); requestAnimationFrame(loop); })();
  }

  /* ---------- pinned beat sections (one routine, many sections) ---------- */
  const TRIO = ["Vogue implies style, trend, and cultural relevance.", "To evoke is to bring forth emotion, call something into being, or stir a response.", "To invoke is to summon power, energy, or action."];
  const pinned = $$("section").filter(s => $(".pin .beat", s)).map(sec => {
    const beats = $$(".beat", sec), dots = $(".dots", sec), bg = $(".bgimg", sec), pin = $(".pin", sec);
    beats.forEach(() => dots.appendChild(document.createElement("i")));
    const trioBeat = beats.findIndex(b => $(".trio", b));
    return { sec, beats, dotEls: $$("i", dots), bg, pin, last: -1, trio: $$(".trio span", sec), trioLine: $("#trio-line", sec), trioBeat, lastTrio: -1,
      bgBeats: (sec.dataset.bgbeats || "").split(",").filter(Boolean).map(Number) };
  });
  /* which beats show the photographic backdrop: set per section here so copy and look stay in one place */
  const BG = { meaning: [1, 3], welcome: [1, 5, 10] };
  pinned.forEach(p => { p.bgBeats = BG[p.sec.id] || []; });


  /* ---------- tenancy track: two sets, same engine, each keeps the book's own words and order ---------- */
  const SETS = {
    six: [
      ["Application confidence", "Apply like a LEGEND. We’ll guide you to present your best self."],
      ["Approval & welcome", "Receive our Concierge Message and Welcome Kit."],
      ["Key collection & move-in", "You’ll get a branded pack, your digital Quick-Start Guide, and day-one clarity."],
      ["Living with Ènvoque", "Know your portal, your points of contact, and your power as a tenant."],
      ["Lease renewal or vacate", "Choose your next chapter. We’ll support you either way."],
      ["Exit like a legend", "Final inspection, digital reference, and a proper thank you."]
    ],
    eight: [
      ["Apply & get approved", "Submit your ID, proof of income, and references. We’ll handle the rest with transparency."],
      ["Pay holding deposit", "This temporarily secures your home while paperwork is finalised."],
      ["Pay bond & sign lease", "Bond is lodged with NSW Rental Bond Board for protection."],
      ["Receive entry condition report", "You’ll receive a detailed snapshot of the home’s condition. Protect yourself by reviewing it thoroughly."],
      ["Move in & quick-start guide", "Your welcome pack includes essentials, contact info, and your tenant guide."],
      ["Routine inspections", "Typically every 3 to 6 months, designed to support your tenancy, not stress you out."],
      ["Lease review / renewal", "We’ll reach out in advance to offer clarity and options for your next step."],
      ["Vacate or renew", "Whatever you decide, we’ll make the transition respectful and smooth."]
    ]
  };
  const TR = $("#track"), tTrack = $("#ttrack"), tNum = $("#tnum"), tName = $("#tname"), tDots = $("#tdots"), tLine = $(".tline", TR);
  let tSet = "six", tStops = [], tLast = -1;
  function buildTrack(set) {
    tSet = set; const arr = SETS[set];
    tTrack.innerHTML = arr.map((a, i) => `<li class="tstop"><span class="tn">${String(i + 1).padStart(2, "0")}</span><h3 class="pan">${a[0]}</h3><p>${a[1]}</p></li>`).join("");
    tDots.innerHTML = arr.map(() => "<i></i>").join("");
    tStops = $$(".tstop", tTrack); tLast = -1;
    $$(".tswitch button", TR).forEach(b => b.setAttribute("aria-selected", b.dataset.set === set ? "true" : "false"));
    TR.style.height = (arr.length * 85 + 40) + "vh";
    TR.dataset.count = arr.length;
    if (typeof req === "function") req();
  }
  $$(".tswitch button", TR).forEach(b => b.addEventListener("click", () => buildTrack(b.dataset.set)));


  /* ---------- get ready and apply: tick lists, rings fill, nothing is stored or sent ---------- */
  (function () {
    const panels = $$("#ready .rpanel"), done = $("#rdone");
    if (!panels.length) return;
    function update() {
      let all = true;
      panels.forEach(pn => {
        const boxes = $$("input", pn), n = boxes.length, k = boxes.filter(b => b.checked).length;
        pn.style.setProperty("--rp", (k / n).toFixed(3)); $(".rn", pn).textContent = k + "/" + n;
        pn.classList.toggle("is-done", k === n); if (k !== n) all = false;
      });
      done.textContent = all ? "Welcome home." : ""; done.classList.toggle("is-on", all);
    }
    $$("#ready input").forEach(b => b.addEventListener("change", update));
    update();
  })();


  /* ---------- who you deal with: a proper tab set (click, arrow keys, home/end) ---------- */
  (function () {
    const tabs = $$("#who [role=tab]"), panes = $$("#who [role=tabpanel]");
    if (!tabs.length) return;
    function pick(i, focus) {
      tabs.forEach((t, k) => { const on = k === i; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
      panes.forEach((p, k) => { p.hidden = k !== i; p.classList.toggle("is-on", k === i); });
      if (focus) tabs[i].focus();
    }
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => pick(i));
      t.addEventListener("keydown", e => {
        const n = tabs.length; let j = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % n;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + n) % n;
        else if (e.key === "Home") j = 0; else if (e.key === "End") j = n - 1;
        if (j !== null) { e.preventDefault(); pick(j, true); }
      });
    });
  })();


  /* ---------- real talk: one-tap answers, one open at a time ---------- */
  (function () {
    const btns = $$("#real .qbtn"); if (!btns.length) return;
    function set(b, open) { b.setAttribute("aria-expanded", open); $("#" + b.getAttribute("aria-controls")).hidden = !open; }
    btns.forEach(b => b.addEventListener("click", () => { const was = b.getAttribute("aria-expanded") === "true"; btns.forEach(o => set(o, false)); set(b, !was); }));
  })();


  /* ---------- tenant power moves: twelve ticks fill an illustrative reputation bar; nothing stored ---------- */
  (function () {
    const boxes = $$("#moves input"); if (!boxes.length) return;
    const fill = $("#repfill"), num = $("#repn"), sec = $("#moves");
    function update() {
      const k = boxes.filter(b => b.checked).length;
      fill.style.setProperty("--rep", ""); $("#rep").style.setProperty("--rep", (k / boxes.length).toFixed(3));
      num.textContent = k; sec.classList.toggle("is-all", k === boxes.length);
    }
    boxes.forEach(b => b.addEventListener("change", update)); update();
  })();


  /* ---------- myth busters: ten real buttons; the hidden face is removed from the reading order ---------- */
  (function () {
    const cards = $$("#myths .fcard"); if (!cards.length) return;
    function sync(c) {
      const on = c.getAttribute("aria-pressed") === "true";
      $(".front", c).setAttribute("aria-hidden", on); $(".back", c).setAttribute("aria-hidden", !on);
      c.setAttribute("aria-label", on ? "Truth: " + $(".ft", c).textContent + " Press to turn back." : "Myth: " + $(".front b", c).textContent + " Press to see the truth.");
    }
    cards.forEach(c => { sync(c); c.addEventListener("click", () => { c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true"); sync(c); }); });
  })();


  /* ---------- jargon: live search across term and meaning, combined with an A to Z filter ---------- */
  (function () {
    const q = $("#jq"); if (!q) return;
    const rows = $$("#jlist .jrow"), chips = $$("#jaz .az"), n = $("#jn"), none = $("#jnone");
    let letter = "";
    const orig = rows.map(r => ({ dt: $("dt", r).textContent, dd: $("dd", r).textContent }));
    const esc = t => t.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    const hl = (t, v) => { if (!v) return esc(t); const i = t.toLowerCase().indexOf(v); return i < 0 ? esc(t) : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + v.length)) + "</mark>" + esc(t.slice(i + v.length)); };
    function run() {
      const v = q.value.trim().toLowerCase(); let k = 0;
      rows.forEach((r, i) => {
        const hit = (!letter || r.dataset.l === letter) && (!v || orig[i].dt.toLowerCase().includes(v) || orig[i].dd.toLowerCase().includes(v));
        r.hidden = !hit; if (hit) k++;
        $("dt", r).innerHTML = hl(orig[i].dt, v); $("dd", r).innerHTML = hl(orig[i].dd, v);
      });
      n.textContent = k; none.hidden = k !== 0;
    }
    q.addEventListener("input", run);
    chips.forEach(c => c.addEventListener("click", () => { const on = c.getAttribute("aria-pressed") === "true"; chips.forEach(o => o.setAttribute("aria-pressed", "false")); letter = on ? "" : c.dataset.l; c.setAttribute("aria-pressed", !on); run(); }));
  })();

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .14, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- scroll loop ---------- */
  const chapname = $("#chapname"), chapbar = $(".chapnow b i"), topbar = $(".top");
  const LIGHT = $$("[data-light]");
  let vh = innerHeight, ticking = false;
  const sectionProgress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - vh)); };

  function frame() {
    ticking = false;
    const doc = document.documentElement;
    doc.style.setProperty("--sp", (scrollY / Math.max(1, doc.scrollHeight - vh)).toFixed(4));

    let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .5) cur = i; });
    chapname.textContent = secs[cur].dataset.name; railA.forEach((a, i) => a.classList.toggle("is-on", i === cur));
    const cr = secs[cur].getBoundingClientRect(); chapbar.style.setProperty("--p", clamp(-cr.top / Math.max(1, cr.height - vh)).toFixed(3));

    /* header and rail follow the surface underneath (dark ink on pale sections, white elsewhere) */
    { const probe = 34; const onLight = LIGHT.some(el => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; });
      topbar.classList.toggle("is-light", onLight); rail.classList.toggle("is-light", onLight); }


    /* tenancy track: dwell-and-glide. The track HOLDS each stop in view, then glides to the next, so the stop that is lit is always the stop on screen */
    if (TR && tStops.length) {
      const n = tStops.length, raw = sectionProgress(TR), mobile = innerWidth <= 900;
      const seg = raw * (n - 1), i0 = Math.min(Math.max(n - 2, 0), Math.floor(seg)), f = seg - i0, HOLD = .3;
      const t = clamp((f - HOLD) / (1 - 2 * HOLD)), e = t * t * t * (t * (t * 6 - 15) + 10);
      const pos = n === 1 ? 0 : (raw >= 1 ? n - 1 : i0 + e);          /* 0 .. n-1, fractional while gliding */
      /* a stop is lit only once it has ARRIVED (within 6 percent of a step of its resting place); while gliding nothing is lit, so no stage glows half off screen */
      const near = Math.round(pos), arrived = Math.abs(pos - near) < .06, idx = arrived ? near : -1, pl = n === 1 ? 0 : pos / (n - 1);
      TR.style.setProperty("--tp", pl.toFixed(4));
      if (!mobile) {
        const first = tStops[0].offsetLeft, step = n > 1 ? (tStops[n - 1].offsetLeft - first) / (n - 1) : 0;
        tTrack.style.transform = `translate3d(${(-pos * step).toFixed(1)}px,0,0)`;
      } else tTrack.style.transform = "";
      if (idx !== tLast) {
        tLast = idx; tStops.forEach((el, i) => el.classList.toggle("is-on", i === idx)); $$("i", tDots).forEach((d, i) => d.classList.toggle("is-on", i === idx));
        if (idx > -1) { tNum.textContent = String(idx + 1).padStart(2, "0"); tName.textContent = SETS[tSet][idx][0]; tLine.classList.remove("ping"); void tLine.offsetWidth; tLine.classList.add("ping"); }
      }
    }

    /* pinned beats */
    pinned.forEach(P => {
      /* only the section currently on screen drives beats; the others switch every beat off (a section below the viewport clamps to progress 0 and would otherwise show its first beat underneath) */
      const rr = P.sec.getBoundingClientRect(), onScreen = rr.top < vh && rr.bottom > 0;
      if (!onScreen) { if (P.last !== -2) { P.last = -2; P.beats.forEach(b => b.classList.remove("is-on")); P.dotEls.forEach(d => d.classList.remove("is-on")); P.bg.style.opacity = 0; P.trio.forEach(s => s.classList.remove("is-lit")); P.lastTrio = -1; } return; }
      const p = sectionProgress(P.sec), n = P.beats.length, idx = Math.min(n - 1, Math.floor(p * n * .999));
      if (idx !== P.last) { P.last = idx; P.beats.forEach((b, i) => b.classList.toggle("is-on", i === idx)); P.dotEls.forEach((d, i) => d.classList.toggle("is-on", i === idx)); P.pin.dataset.n = String(idx + 1).padStart(2, "0"); }
      P.bg.style.opacity = P.bgBeats.includes(idx) ? 1 : 0;
      if (P.trioBeat > -1) {
        if (idx === P.trioBeat) { const local = p * n - P.trioBeat, k = clamp(Math.floor(local * 3), 0, 2);
          P.trio.forEach((s, i) => s.classList.toggle("is-lit", i <= k));
          if (k !== P.lastTrio) { P.lastTrio = k; P.trioLine.textContent = TRIO[k]; } }
        else if (P.lastTrio !== -1) { P.lastTrio = -1; P.trio.forEach(s => s.classList.remove("is-lit")); P.trioLine.textContent = TRIO[0]; }
      }
    });
  }
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", () => { vh = innerHeight; req(); });
  buildTrack("six");
  frame();

  /* ---------- smooth anchor nav ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const t = $(a.getAttribute("href")); if (!t) return; e.preventDefault();
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
})();
