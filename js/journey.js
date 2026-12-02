/* ÈNVOQUE TENANT HANDBOOK: THE JOURNEY (scroll engine) */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- chapter rail ---------- */
  const secs = $$("main > section[data-name], main > footer[data-name]");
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
  frame();

  /* ---------- smooth anchor nav ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const t = $(a.getAttribute("href")); if (!t) return; e.preventDefault();
    t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
})();
