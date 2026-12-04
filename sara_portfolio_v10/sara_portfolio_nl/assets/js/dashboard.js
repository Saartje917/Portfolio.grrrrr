/* Interactief KLM-dashboard — alle data is fictief */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("#dash"); if (!root) return;
  const body = root.querySelector("#dash-body"), slicer = root.querySelector("#slicer");
  const AGES = ["<25", "25-34", "35-44", "45-54", "55+"];
  const D = { emp: [180, 420, 510, 460, 330], fte: [.78, .85, .88, .87, .84], fem: [.52, .48, .44, .41, .38],
    sick: [3.1, 3.6, 4.2, 5.0, 6.2], dist: [24, 22, 25, 27, 26], wr: [.14, .16, .18, .2, .22], work: [3.9, 3.8, 3.7, 3.6, 3.7], mgr: [3.8, 3.7, 3.6, 3.5, 3.6] };
  const MONTHS = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
  const SEAS = [1.25, 1.2, 1.05, .9, .85, .8, .75, .8, .95, 1, 1.1, 1.2];
  const CITIES = [["Amstelveen", 24], ["Amsterdam", 21], ["Haarlem", 14], ["Hoofddorp", 12], ["Utrecht", 9], ["Almere", 8], ["Rotterdam", 6]];
  const SC = ["#3d7bff", "#2de2d0", "#f0a43a", "#8b6cf0", "#ff7a59"];
  let age = -1, tab = "home";
  const idx = () => age < 0 ? [0, 1, 2, 3, 4] : [age];
  const sum = f => idx().reduce((a, i) => a + f(i), 0);
  const wavg = (arr, w = D.emp) => sum(i => arr[i] * w[i]) / sum(i => w[i]);
  const fmt = (n, d = 0) => n.toLocaleString("nl-NL", { maximumFractionDigits: d, minimumFractionDigits: d });
  const card = (t, inner, c = "") => `<div class="d-card ${c}"><h4>${t}</h4>${inner}</div>`;
  const kpi = (t, v, s = "") => card(t, `<div class="kpi">${v}<small> ${s}</small></div>`, "w3");

  const donut = (parts, cols) => {
    const tot = parts.reduce((a, b) => a + b[1], 0); let a0 = -Math.PI / 2, out = "";
    parts.forEach(([n, v], i) => { const a1 = a0 + v / tot * 2 * Math.PI, big = a1 - a0 > Math.PI ? 1 : 0, p = (r, a) => [100 + r * Math.cos(a), 80 + r * Math.sin(a)];
      const [x0, y0] = p(70, a0), [x1, y1] = p(70, a1), [x2, y2] = p(42, a1), [x3, y3] = p(42, a0);
      out += `<path d="M${x0} ${y0}A70 70 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A42 42 0 ${big} 0 ${x3} ${y3}Z" fill="${cols[i]}"/>`; a0 = a1; });
    return `<svg viewBox="0 0 200 160">${out}</svg><div class="legend">${parts.map((p, i) => `<span><i style="background:${cols[i]}"></i>${p[0]} ${fmt(p[1] / tot * 100)}%</span>`).join("")}</div>`;
  };
  const cols = (vals, labels, color, h = 150) => {
    const m = Math.max(...vals) * 1.1, w = 300 / vals.length;
    return `<svg viewBox="0 0 320 ${h + 24}">${vals.map((v, i) => { const bh = v / m * h; return `<rect x="${12 + i * w + w * .15}" y="${h - bh}" width="${w * .7}" height="${bh}" rx="5" fill="${Array.isArray(color) ? color[i] : color}"/><text x="${12 + i * w + w / 2}" y="${h + 16}" text-anchor="middle">${labels[i]}</text><text x="${12 + i * w + w / 2}" y="${h - bh - 5}" text-anchor="middle">${fmt(v, v < 20 ? 1 : 0)}</text>`; }).join("")}</svg>`;
  };
  const gauge = (v, max = 5) => { const a = Math.PI * (1 - v / max), x = 100 + 70 * Math.cos(a), y = 95 - 70 * Math.sin(a);
    return `<svg viewBox="0 0 200 120"><path d="M30 95A70 70 0 0 1 170 95" fill="none" stroke="#22385f" stroke-width="16" stroke-linecap="round"/><path d="M30 95A70 70 0 0 1 ${x} ${y}" fill="none" stroke="url(#g)" stroke-width="16" stroke-linecap="round"/><defs><linearGradient id="g"><stop offset="0" stop-color="#4166d4"/><stop offset="1" stop-color="#40a9a1"/></linearGradient></defs><text x="100" y="92" text-anchor="middle" style="font:800 26px Manrope;fill:#eaf2ff">${fmt(v, 1)}</text><text x="100" y="112" text-anchor="middle">van ${max}</text></svg>`; };

  const views = {
    home() {
      const n = sum(i => D.emp[i]), fem = sum(i => D.emp[i] * D.fem[i]), cs = CITIES.reduce((a, c) => a + c[1], 0);
      return `<div class="d-grid">${kpi("Medewerkers", fmt(n))}${kpi("Totaal FTE", fmt(sum(i => D.emp[i] * D.fte[i])))}${kpi("Gem. woon-werkafstand", fmt(wavg(D.dist), 1), "km")}${kpi("Gem. beoordeling", fmt(wavg([3.4, 3.5, 3.6, 3.7, 3.7]), 1), "/ 5")}
      ${card("Geslacht", donut([["Vrouw", fem], ["Man", n - fem]], ["#2de2d0", "#3d7bff"]), "w3")}
      ${card("Medewerkers per leeftijdscategorie", cols(D.emp, AGES, AGES.map((_, i) => age < 0 || age === i ? SC[0] : "#2a4170")), "w6")}
      ${card("Woonplaats", CITIES.map(([c, v]) => `<div class="hbar"><span>${c}</span><div><b style="width:${v / 24 * 100}%"></b></div><span>${fmt(v / cs * n)}</span></div>`).join(""), "w3")}</div>`;
    },
    verzuim() {
      const n = sum(i => D.emp[i]), rate = wavg(D.sick), wr = wavg(D.wr, D.emp.map((e, i) => e * D.sick[i]));
      const melds = MONTHS.map((_, m) => sum(i => D.emp[i] * .11 * SEAS[m] * D.sick[i] / 4.2)), dagen = MONTHS.map((_, m) => sum(i => D.emp[i] * 21 * D.sick[i] / 100 * SEAS[m]));
      const total = dagen.reduce((a, b) => a + b, 0);
      return `<div class="d-grid">${kpi("Verzuimpercentage", fmt(rate, 1) + "%")}${kpi("Ziekmeldingen (jaar)", fmt(melds.reduce((a, b) => a + b, 0)))}${kpi("Verzuimdagen (jaar)", fmt(total))}${kpi("Gem. dagen p.p.", fmt(total / n, 1))}
      ${card("Verzuimdagen per maand", cols(dagen, MONTHS, SC[1]), "w8")}
      ${card("Werkgerelateerd?", donut([["Ja", wr * 100], ["Nee", 100 - wr * 100]], ["#2de2d0", "#3d7bff"]), "w4")}
      ${card("Ziekmeldingen per maand", cols(melds, MONTHS, SC[0]), "w6")}
      ${card("Verzuim % per leeftijdscategorie", cols(D.sick, AGES, AGES.map((_, i) => age < 0 || age === i ? SC[4] : "#5a3a55")), "w6")}</div>`;
    },
    tevreden() {
      const w = wavg(D.work), m = wavg(D.mgr), sh = [.04, .09, .24, .41, .22];
      return `<div class="d-grid">${card("Tevredenheid met werk", gauge(w), "w3")}${card("Tevredenheid met manager", gauge(m), "w3")}
      ${card("Verdeling cijfers werk (1–5)", cols(sh.map(s => s * 100), ["1", "2", "3", "4", "5"], SC[1]), "w6")}
      ${card("Tevredenheid per leeftijdscategorie", cols(D.work, AGES, AGES.map((_, i) => age < 0 || age === i ? SC[0] : "#2a4170")), "w6")}
      ${card("Correlatie schaal ↔ verzuimdagen", `<p style="margin:0">In mijn analyse onderzocht ik of de functieschaal samenhangt met het aantal verzuimdagen (regressie, F-toets). Hogere schalen laten in deze fictieve dataset gemiddeld minder verzuimdagen zien.</p>`, "w6")}</div>`;
    }
  };
  const draw = () => { body.innerHTML = views[tab](); };
  slicer.innerHTML = ["Alle", ...AGES].map((a, i) => `<button class="${i === 0 ? "on" : ""}" data-a="${i - 1}">${a}</button>`).join("");
  slicer.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; age = +b.dataset.a; slicer.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); draw(); });
  root.querySelector(".dash-tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; tab = b.dataset.tab; root.querySelectorAll(".dash-tabs button").forEach(x => x.classList.toggle("on", x === b)); draw(); });
  draw();
});
