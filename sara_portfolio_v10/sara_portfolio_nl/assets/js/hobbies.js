/* Hobby-galerij: foto's uit assets/images/hobbies/. Geen foto? Dan een leeg vak (canvas) met "Foto volgt". Swipe door foto's en door hobby's. */
document.addEventListener("DOMContentLoaded", () => {
  const els = [...document.querySelectorAll(".hobby-photo")].sort((a, b) => a.dataset.o - b.dataset.o); if (!els.length) return;
  const BASE = "assets/images/hobbies/", dec = s => { const t = document.createElement("textarea"); t.innerHTML = s; return t.value; };
  const paint = (cv, icon, label) => { const c = cv.getContext("2d"), w = cv.width, h = cv.height, g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#0b2a6b"); g.addColorStop(1, "#19bfae"); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = "rgba(255,255,255,.55)"; c.setLineDash([10, 8]); c.lineWidth = 3; c.strokeRect(w * .05, h * .07, w * .9, h * .86); c.setLineDash([]); c.textAlign = "center"; c.fillStyle = "#fff"; c.font = `${h * .26}px sans-serif`; c.fillText(icon, w / 2, h * .5); c.font = `600 ${h * .07}px sans-serif`; c.fillText(label, w / 2, h * .72); };
  const probe = n => new Promise(r => { const i = new Image(); i.onload = () => r(BASE + n); i.onerror = () => r(null); i.src = BASE + n; });
  const flat = [], hs = [];
  const ready = Promise.all(els.map(async (el, hi) => {
    const d = el.dataset, cv = el.querySelector("canvas"), found = (await Promise.all(d.photos.split(",").map(s => probe(s.trim())))).filter(Boolean), name = dec(d.hobby);
    let slides = found;
    if (found.length) { const im = document.createElement("img"); im.src = found[0]; im.alt = name; im.className = "hobby-thumb"; cv.replaceWith(im); if (found.length > 1) el.querySelector(".photo-count").textContent = "📷 " + found.length; }
    else { paint(cv, d.icon, "Foto volgt"); const big = document.createElement("canvas"); big.width = 1200; big.height = 800; paint(big, d.icon, "Foto volgt"); slides = [big.toDataURL()]; }
    hs[hi] = { name, icon: d.icon, cap: dec(d.caption), slides };
  })).then(() => { hs.forEach((h, hi) => { h.start = flat.length; h.slides.forEach(s => flat.push({ hi, src: s })); }); });
  const lb = document.createElement("dialog"); lb.className = "lightbox"; lb.setAttribute("aria-label", "Hobby-foto's");
  lb.innerHTML = '<button class="lb-close" type="button" aria-label="Sluiten">✕</button><div class="lb-stage"><img alt="" draggable="false"><button class="lb-btn lb-prev" type="button" aria-label="Vorige foto">‹</button><button class="lb-btn lb-next" type="button" aria-label="Volgende foto">›</button></div><div class="lb-info"><h3></h3><p></p><div class="lb-dots"></div></div><div class="lb-chips"></div>';
  document.body.appendChild(lb);
  const img = lb.querySelector("img"), h3 = lb.querySelector("h3"), pp = lb.querySelector("p"), dots = lb.querySelector(".lb-dots"), chips = lb.querySelector(".lb-chips"); let idx = 0;
  const show = dir => {
    const it = flat[idx], h = hs[it.hi], k = idx - h.start;
    img.src = it.src; img.alt = `${h.name}, foto ${k + 1}`; h3.textContent = h.icon + " " + h.name; pp.textContent = h.cap;
    dots.innerHTML = h.slides.length > 1 ? h.slides.map((_, i) => `<i class="${i === k ? "on" : ""}"></i>`).join("") : "";
    chips.querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === it.hi));
    if (dir) { img.classList.remove("sl", "sr"); void img.offsetWidth; img.classList.add(dir > 0 ? "sl" : "sr"); }
  };
  const go = d => { idx = (idx + d + flat.length) % flat.length; show(d); };
  ready.then(() => { chips.innerHTML = hs.map((h, i) => `<button type="button" data-h="${i}" title="${h.name}" aria-label="${h.name}">${h.icon}</button>`).join(""); chips.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { idx = hs[+b.dataset.h].start; show(1); } }); });
  lb.querySelector(".lb-prev").onclick = () => go(-1); lb.querySelector(".lb-next").onclick = () => go(1); lb.querySelector(".lb-close").onclick = () => lb.close();
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
  let sx = null; const st = lb.querySelector(".lb-stage");
  st.addEventListener("pointerdown", e => { sx = e.clientX; }); st.addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 45) go(e.clientX < sx ? 1 : -1); sx = null; }); st.addEventListener("pointercancel", () => { sx = null; });
  els.forEach((el, hi) => el.addEventListener("click", async () => { await ready; idx = hs[hi].start; show(0); lb.showModal(); }));
});
