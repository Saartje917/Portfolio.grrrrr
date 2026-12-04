document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  // The form provider receives the submission after its endpoint has been configured.
  const form = document.querySelector("#contact-form");
  if (form) form.addEventListener("submit", event => {
    if ((form.getAttribute("action") || "").includes("VUL_HIER_JE_FORM_ID_IN")) {
      event.preventDefault();
      const feedback = document.querySelector("#form-feedback");
      feedback.textContent = "Het formulier is nog niet gekoppeld. Volg de Formspree-stappen in de README.";
    }
  });
});

/* ===== v4: donker thema — 3D, oogjes-pad, intro ===== */
document.addEventListener("DOMContentLoaded", () => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Contactformulier (mailto, gratis) */
  const f = document.querySelector("#contact-form");
  if (f) f.addEventListener("submit", e => {
    e.preventDefault();
    const v = id => f.querySelector("#" + id).value.trim(), fb = document.querySelector("#form-feedback");
    if (!v("name") || !v("email") || !v("message")) { fb.textContent = "Vul je naam, e-mailadres en bericht in."; return; }
    location.href = "mailto:Selouasgiri@hotmail.com?subject=" + encodeURIComponent(v("subject") || "Bericht via portfolio") + "&body=" + encodeURIComponent(v("message") + "\n\nGroet,\n" + v("name") + "\n" + v("email"));
    fb.textContent = "Je e-mailprogramma wordt geopend. Verstuur het bericht daar.";
  });

  /* Voortgangsbalk + parallax van kaartjes */
  const bar = document.createElement("div"); bar.className = "scroll-progress"; document.body.appendChild(bar);
  const par = $("[data-speed]");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
    if (!reduce) par.forEach(c => c.style.transform = `translateY(${scrollY * c.dataset.speed}px)`);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Onthullen bij scrollen */
  const els = $(".feature-card,.project-card,.timeline-item,.section-heading,.skill-card,.two-column,.about-text,.about-photo,.cta-section,.contact-detail,.contact-form,.dash-shell");
  $(".about-photo").forEach(e => e.classList.add("rv-left")); $(".about-text,.contact-form").forEach(e => e.classList.add("rv-right")); $(".feature-card,.skill-card").forEach(e => e.classList.add("rv-zoom"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
    els.forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(el); });
  }

  /* ---------- Einde van de pagina: poppetje (per pagina anders) ---------- */
  const foot = document.querySelector(".footer");
  const page = ({ "": "home", "index": "home", "over-mij": "over", "ervaring": "ervaring", "projecten": "projecten", "contact": "contact", "dashboard": "dashboard" })[(location.pathname.split("/").pop() || "").replace(".html", "")] || "home";
  const J0 = "Je bent aan het einde van de lijn! Klik op mij voor een grapje.";
  const JK = { home: [J0, "Alles komt goed. En zo niet, dan maken we er een Excel-bestand van.", "Ik analyseer graag data. Mijn eigen planning is helaas nog niet geoptimaliseerd. ☕", "Ik heb mijn leven niet helemaal op orde, maar mijn browser-tabs wel. Ongeveer."],
    over: [J0, "Ik heb geen boekenprobleem. Ik heb een tekort aan boekenkasten.", "Ik noem het geen chaos, maar een dynamische werkomgeving.", "Error 404: vrije tijd niet gevonden."],
    ervaring: [J0, "Mijn relatie met Excel is ingewikkeld. Het werkt, totdat het niet meer werkt.", "HR-weetje: de tevredenheid stijgt waar de koffie goed is.", "Ctrl+Z is mijn favoriete sneltoets. Ook in het echte leven."],
    projecten: [J0, "Python leren: 10% code schrijven, 90% uitzoeken waarom het niet werkt. 😅", "Plot twist: het was de verkeerde kolom.", "Ik noem het geen chaos, maar een dynamische werkomgeving."],
    contact: [J0, "Error 404: vrije tijd niet gevonden.", "Alles komt goed. En zo niet, dan maken we er een Excel-bestand van.", "Ik heb mijn leven niet helemaal op orde, maar mijn browser-tabs wel. Ongeveer."],
    dashboard: [J0, "Plot twist: het was de verkeerde kolom.", "HR-weetje: de tevredenheid stijgt waar de koffie goed is.", "Mijn relatie met Excel is ingewikkeld. Het werkt, totdat het niet meer werkt."] };
  const frame = (x, c) => `<rect x="${x}" y="100" width="48" height="40" rx="4" fill="#0b2a6b" stroke="#2de2d0" stroke-width="2"/>${c}`;
  const PROPS = {
    home: frame(138, '<g fill="#2de2d0"><rect class="eg-bar" x="145" y="124" width="7" height="10"/><rect class="eg-bar" x="156" y="116" width="7" height="18"/><rect class="eg-bar" x="167" y="120" width="7" height="14"/></g>'),
    projecten: frame(138, '<polyline points="145,128 155,118 163,124 177,108" fill="none" stroke="#2de2d0" stroke-width="2.5" stroke-linecap="round"/><circle cx="177" cy="108" r="3" fill="#ffc24b"/>'),
    over: '<rect x="136" y="128" width="50" height="12" rx="2" fill="#3d7bff"/><rect x="140" y="116" width="44" height="12" rx="2" fill="#2de2d0"/><rect x="137" y="104" width="46" height="12" rx="2" fill="#ff8a65"/><path d="M170 104v-8l4 3 4-3v8" fill="#ffc24b"/>',
    ervaring: '<rect x="140" y="92" width="42" height="48" rx="3" fill="#fff"/><g stroke="#2de2d0" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M146 104l3 3 5-6M146 118l3 3 5-6"/></g><g stroke="#9fb2d0" stroke-width="2.5" stroke-linecap="round"><path d="M158 104h16M158 118h16M146 130h28"/></g>',
    contact: '<rect x="136" y="112" width="48" height="28" rx="3" fill="#fff"/><path d="M136 113l24 16 24-16" fill="none" stroke="#14284b" stroke-width="2"/><path class="eg-bar" d="M160 100c-5-7-14-1-8 5l8 7 8-7c6-6-3-12-8-5z" fill="#ff8a65"/>',
    dashboard: '<rect x="134" y="90" width="54" height="40" rx="4" fill="#0b2a6b" stroke="#2de2d0" stroke-width="2"/><rect x="156" y="130" width="10" height="10" fill="#1d3a78"/><g fill="#2de2d0"><rect x="140" y="96" width="14" height="9" rx="2" opacity=".8"/><rect x="157" y="96" width="14" height="9" rx="2" opacity=".5"/><rect x="174" y="96" width="9" height="9" rx="2" opacity=".8"/></g><polyline points="140,124 150,114 160,119 171,108 182,112" fill="none" stroke="#ffc24b" stroke-width="2.2" stroke-linecap="round"/>'
  };
  const LOOK = { home: ["#efe3d3", "#9b2c55"], over: ["#cdbcf3", "#19a99b"], ervaring: ["#f3c4ce", "#2a5cd6"], projecten: ["#a6e6db", "#e5605c"], contact: ["#efe3d3", "#7b5cd6"], dashboard: ["#f2dcab", "#3d7bff"] };
  const charSVG = () => { const [hj, tp] = LOOK[page], sk = "#e8b98f", sh = (h, f) => "#" + [1, 3, 5].map(i => Math.round(parseInt(h.substr(i, 2), 16) * (1 - f)).toString(16).padStart(2, "0")).join(""), d2 = sh(hj, .14);
    return `<svg viewBox="0 0 200 175" role="img" aria-label="Tekening van een vrolijk poppetje met hoofddoek achter een bureau"><rect x="12" y="140" width="176" height="12" rx="6" fill="#1d3a78"/><rect x="28" y="152" width="6" height="22" fill="#1d3a78"/><rect x="166" y="152" width="6" height="22" fill="#1d3a78"/>
    <path d="M34 142C34 112 50 104 73 104S112 112 112 142Z" fill="${tp}"/>
    <g transform="translate(0 9)"><ellipse cx="74" cy="70" rx="25" ry="33" fill="${hj}"/><path d="M57 55C64 42 85 42 91 55" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="74" cy="72" rx="17.5" ry="19.5" fill="${d2}"/><ellipse cx="74" cy="73" rx="15.5" ry="17.5" fill="${sk}"/>
    <path d="M62 66Q67 63 71 66M77 66Q81 63 86 66" fill="none" stroke="#5a3b2a" stroke-width="1.7" stroke-linecap="round"/>
    <ellipse class="eg-eye" cx="67" cy="72" rx="2.7" ry="3.4" fill="#14284b"/><ellipse class="eg-eye" cx="81" cy="72" rx="2.7" ry="3.4" fill="#14284b"/><circle cx="68" cy="70.6" r="1" fill="#fff"/><circle cx="82" cy="70.6" r="1" fill="#fff"/>
    <circle cx="62" cy="79" r="3.2" fill="#ff8a65" opacity=".35"/><circle cx="86" cy="79" r="3.2" fill="#ff8a65" opacity=".35"/><path d="M70 83Q74 86.5 78 83" fill="none" stroke="#14284b" stroke-width="1.8" stroke-linecap="round"/></g>
    <g class="eg-arm"><path d="M104 112 128 86" stroke="${tp}" stroke-width="11" stroke-linecap="round"/><circle cx="131" cy="82" r="6.5" fill="${sk}"/></g>
    ${PROPS[page]}<rect x="16" y="122" width="18" height="18" rx="3" fill="#fff"/><path d="M34 126h5a4 4 0 0 1 0 10h-5" fill="none" stroke="#fff" stroke-width="3"/>${page === "over" ? '<path d="M21 122 18 104M28 122 30 102" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/>' : '<path class="eg-steam" d="M21 116q3-5 0-9M28 116q3-5 0-9" fill="none" stroke="#9fb2d0" stroke-width="2" stroke-linecap="round"/>'}</svg>`; };
  if (foot) {
    const z = document.createElement("div"); z.className = "end-zone container";
    z.innerHTML = '<button class="eg-char" type="button" aria-label="Klik voor een grapje">' + charSVG() + '</button><div class="eg-bubble" role="status"></div>';
    foot.prepend(z);
    const jokes = JK[page], b = z.querySelector(".eg-bubble"), ch = z.querySelector(".eg-char"); let j = 0; b.textContent = jokes[0];
    ch.addEventListener("click", () => { j = j % (jokes.length - 1) + 1; b.textContent = jokes[j]; b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); ch.classList.remove("hop"); void ch.offsetWidth; ch.classList.add("hop"); });
  }
  /* ---------- Parallax-heuvels in de hero (alleen homepage) ---------- */
  const hero = document.querySelector(".hero.dk");
  if (hero) {
    const sc = document.createElement("div"); sc.className = "scape"; sc.setAttribute("aria-hidden", "true");
    const hill = (d, f, o) => `<svg viewBox="0 0 1440 250" preserveAspectRatio="none"><path d="${d}" fill="${f}" opacity="${o}"/></svg>`;
    sc.innerHTML = '<div class="glow"></div><div class="ly l1">' + hill("M0 160C140 90 260 150 400 110S640 40 780 100 1040 150 1180 90 1380 120 1440 110V250H0Z", "#1a4aa6", .5) + '</div><div class="ly l2">' + hill("M0 120C180 70 320 130 520 90S860 40 1040 100 1320 70 1440 90V250H0Z", "#0c2a72", .95) + '</div><div class="ly l3">' + hill("M0 80C240 40 480 95 720 65S1200 30 1440 70V250H0Z", "#061538", 1) + '</div>' + Array.from({ length: 12 }, (_, i) => `<i class="st" style="left:${8 + i * 7.6}%;top:${10 + (i * 37) % 55}%;animation-delay:${-i * .7}s"></i>`).join("");
    hero.appendChild(sc);
    const L = [[".glow", .22, 0], [".l1", .16, 14], [".l2", .08, 8]].map(([s, k, mxv]) => ({ e: sc.querySelector(s), k, mxv }));
    let mxn = 0; const go = () => { if (reduce) return; L.forEach(l => l.e.style.transform = `translate3d(${-mxn * l.mxv}px,${scrollY * l.k}px,0)`); };
    addEventListener("scroll", go, { passive: true }); addEventListener("mousemove", e => { mxn = e.clientX / innerWidth - .5; go(); }, { passive: true }); go();
  }
  /* Easter eggs: punt in het logo, foto in de hero */
  const toast = msg => { let t = document.querySelector(".eg-toast"); if (!t) { t = document.createElement("div"); t.className = "eg-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); } t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3400); };
  const dot = document.querySelector(".logo span");
  if (dot) dot.addEventListener("click", e => {
    e.preventDefault(); e.stopPropagation(); toast("Easter egg gevonden! Je hebt de punt in mijn logo ontdekt 📊");
    if (!reduce) for (let i = 0; i < 28; i++) { const s = document.createElement("span"); s.className = "eg-fall"; s.textContent = ["📊", "☕", "✈️", "📈", "💙"][i % 5]; s.style.cssText = `left:${Math.random() * 96}%;animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * .6}s`; document.body.appendChild(s); setTimeout(() => s.remove(), 4800); }
  });
  const av = document.querySelector(".hero-avatar"); if (av) av.addEventListener("click", () => toast("Dat ben ik, van achteren. Ik ben schuw voor de camera, maar niet voor data 😄"));

  /* ---------- Papieren vliegtuigje dat langs de lijn meegaat ---------- */
  const wrap = document.createElement("div"); wrap.className = "road"; wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = '<svg><path class="rd-base"/><path class="rd-lit"/></svg><div class="plane"><svg viewBox="0 0 48 48"><defs><linearGradient id="pgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ff5ea"/><stop offset="1" stop-color="#19bfae"/></linearGradient><linearGradient id="pgB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b78c8"/><stop offset="1" stop-color="#0b2a6b"/></linearGradient></defs><path d="M3 23 45 4 24 29Z" fill="url(#pgA)"/><path d="M24 29 45 4 33 44Z" fill="url(#pgB)"/><path d="M24 29 21 41 28 35Z" fill="#0b2a6b" opacity=".75"/></svg></div>';
  document.body.appendChild(wrap);
  const rsvg = wrap.querySelector("svg"), base = wrap.querySelector(".rd-base"), lit = wrap.querySelector(".rd-lit"), plane = wrap.querySelector(".plane");
  let dots = [], total = 0, cur = 0, raf = 0, yEnd = 0;
  const lenForY = y => { let lo = 0, hi = total; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; base.getPointAtLength(m).y < y ? lo = m : hi = m; } return lo; };
  const target = () => {
    const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0;
    if (p > .995) return total;
    const f = .7 + p * ((yEnd - max) / innerHeight - .7); return lenForY(scrollY + innerHeight * f);
  };
  const draw = () => {
    const p = base.getPointAtLength(cur), q = base.getPointAtLength(Math.min(total, cur + 5)), landed = cur > total - 3, a = landed ? 12 : Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    plane.style.transform = `translate(${p.x}px,${p.y}px) rotate(${a}deg)`; lit.style.strokeDashoffset = total - cur;
    dots.forEach(d => d.el.classList.toggle("on", d.len < cur));
  };
  const step = () => { const d = target() - cur; cur += d * (reduce ? 1 : .14); draw(); raf = Math.abs(d) > .6 ? requestAnimationFrame(step) : 0; };
  const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
  const layoutRoad = () => {
    const W = document.body.clientWidth, H = document.documentElement.scrollHeight, L = W * .05 + 12, R = W - W * .05 - 12;
    rsvg.setAttribute("viewBox", `0 0 ${W} ${H}`); rsvg.setAttribute("width", W); rsvg.setAttribute("height", H);
    const hb = document.querySelector(".hero,.page-hero"), ez = document.querySelector(".end-zone"), y0 = hb ? Math.round(hb.getBoundingClientRect().bottom + scrollY + 16) : 130;
    yEnd = ez ? Math.round(ez.getBoundingClientRect().top + scrollY + 26) : H - 120; yEnd = Math.max(yEnd, y0 + 300);
    const cta = document.querySelector(".cta-section"), yMid = Math.max(y0 + 260, cta ? Math.round(cta.getBoundingClientRect().top + scrollY - 50) : yEnd - 170);
    const n = Math.max(1, Math.round((yMid - y0) / 640)), sy = (yMid - y0) / n; let d = `M${L} ${y0}`;
    for (let k = 0; k < n; k++) { const xa = k % 2 ? R : L, xb = k === n - 1 ? W / 2 : (k % 2 ? L : R), ya = y0 + k * sy; d += ` C${xa} ${ya + sy / 2},${xb} ${ya + sy / 2},${xb} ${ya + sy}`; }
    d += ` L${W / 2} ${yEnd}`;
    base.setAttribute("d", d); lit.setAttribute("d", d); total = base.getTotalLength(); lit.style.strokeDasharray = total;
    dots.forEach(x => x.el.remove()); dots = [];
    for (let len = 260; len < total - 120; len += 260) { const p = base.getPointAtLength(len), el = document.createElement("span"); el.className = "pt"; el.style.cssText = `left:${p.x}px;top:${p.y}px`; wrap.appendChild(el); dots.push({ el, len }); }
    cur = target(); draw();
  };
  addEventListener("scroll", kick, { passive: true }); addEventListener("resize", layoutRoad); addEventListener("load", layoutRoad); layoutRoad();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutRoad);

  /* Modal: afstudeerstage */
  document.querySelectorAll("[data-open]").forEach(btn => btn.addEventListener("click", () => { const d = document.getElementById(btn.dataset.open); if (d && d.showModal) d.showModal(); }));
  document.querySelectorAll("dialog.stage-modal").forEach(d => {
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    d.querySelector(".sm-close").addEventListener("click", () => d.close());
    const fs = d.querySelector(".sm-full"); fs.addEventListener("click", () => { const on = d.classList.toggle("full"); fs.textContent = on ? "⤡ Verkleinen" : "⤢ Vergroten"; });
  });

  /* Tellers (cijfers tellen op bij scrollen) */
  const cnt = document.querySelectorAll("[data-count]");
  if (cnt.length && "IntersectionObserver" in window) {
    const io2 = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; io2.unobserve(en.target); const t = +en.target.dataset.count, t0 = performance.now(); const f = n => { const k = reduce ? 1 : Math.min(1, (n - t0) / 1100); en.target.textContent = Math.round(t * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }), { threshold: .4 });
    cnt.forEach(c => io2.observe(c));
  } else cnt.forEach(c => c.textContent = c.dataset.count);
});
