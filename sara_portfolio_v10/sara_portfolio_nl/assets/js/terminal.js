/* Demo's van Python-programma's in de terminal: bibliotheek (boeken) en watchlist (films). */
document.addEventListener("DOMContentLoaded", () => {
  const mk = (id, prog) => {
    const root = document.getElementById(id); if (!root) return;
    const out = root.querySelector(".t-out"), form = root.querySelector(".t-form"), inp = root.querySelector("input"), scope = root.closest(".terminal-section") || document;
    const quick = [...scope.querySelectorAll(`.term-quick[data-for="${id}"] button`)];
    const io = { say(t = "", c = "") { const d = document.createElement("div"); d.className = "t-line " + c; d.textContent = t; out.appendChild(d); out.scrollTop = out.scrollHeight; }, menuOn(on) { quick.forEach(b => b.disabled = !(b.dataset.v === "clear" || on)); } };
    const run = raw => { const v = raw.trim(); if (!v) return; io.say("› " + v, "u"); if (v.toLowerCase() === "clear") { out.innerHTML = ""; return; } prog.handle(io, v); };
    form.addEventListener("submit", e => { e.preventDefault(); const v = inp.value; inp.value = ""; run(v); });
    quick.forEach(b => b.addEventListener("click", () => { if (!b.disabled) run(b.dataset.v); }));
    prog.start(io);
  };

const books = () => {
  let b = [["De Alchemist", "Paulo Coelho"], ["Het Achterhuis", "Anne Frank"], ["1984", "George Orwell"]], st = "menu", tmp = "";
  const list = io => b.length ? b.forEach((x, i) => io.say(`${i + 1}. ${x[0]} — ${x[1]}`)) : io.say("De bibliotheek is leeg.");
  return {
    start(io) { io.say("Python 3 · bibliotheek.py"); io.say("Typ een nummer en druk op Enter."); this.menu(io); },
    menu(io) { st = "menu"; ["", "=== BIBLIOTHEEK ===", "1. Toon alle boeken", "2. Voeg een boek toe", "3. Verwijder een boek", "4. Zoek een boek", "5. Stop"].forEach(l => io.say(l)); io.say("Kies een optie (1-5):", "p"); io.menuOn(true); },
    ask(io, s, t) { st = s; io.say(t, "p"); io.menuOn(false); },
    handle(io, v) {
      if (st === "menu") {
        if (v === "1") { io.say(`Er staan ${b.length} boek(en) in de bibliotheek:`); list(io); this.menu(io); }
        else if (v === "2") this.ask(io, "title", "Titel van het boek:");
        else if (v === "3") { if (!b.length) { io.say("Er zijn geen boeken om te verwijderen.", "err"); this.menu(io); } else { list(io); this.ask(io, "rm", "Nummer of titel van het boek dat je wilt verwijderen:"); } }
        else if (v === "4") this.ask(io, "find", "Zoekterm (titel of auteur):");
        else if (v === "5") { io.say("Tot ziens! Typ 'start' om opnieuw te beginnen."); st = "done"; io.menuOn(false); }
        else { io.say("Ongeldige keuze. Kies 1, 2, 3, 4 of 5.", "err"); this.menu(io); }
      } else if (st === "title") { tmp = v; this.ask(io, "author", "Auteur:"); }
      else if (st === "author") { if (b.length >= 30) io.say("De bibliotheek zit vol (max. 30 boeken).", "err"); else { b.push([tmp, v]); io.say(`"${tmp}" van ${v} is toegevoegd.`, "ok"); } this.menu(io); }
      else if (st === "rm") { const i = /^\d+$/.test(v) ? +v - 1 : b.findIndex(x => x[0].toLowerCase() === v.toLowerCase()); if (i >= 0 && i < b.length) { io.say(`"${b[i][0]}" is verwijderd.`, "ok"); b.splice(i, 1); } else io.say("Dat boek is niet gevonden.", "err"); this.menu(io); }
      else if (st === "find") { const r = b.filter(x => (x[0] + " " + x[1]).toLowerCase().includes(v.toLowerCase())); io.say(r.length ? `${r.length} resultaat/resultaten:` : "Geen boeken gevonden.", r.length ? "" : "err"); r.forEach(x => io.say(`- ${x[0]} — ${x[1]}`)); this.menu(io); }
      else if (st === "done") { if (v.toLowerCase() === "start") this.menu(io); else io.say("Typ 'start' om opnieuw te beginnen.", "err"); }
    }
  };
};

const films = () => {
  const wl = {}; let st = "menu", t = "", d = "";
  const set = s => "{" + [...s].map(g => `'${g}'`).join(", ") + "}";
  const q = s => `'${s}'`;
  return {
    start(io) { io.say("Python 3 · watchlist.py"); this.menu(io); },
    menu(io) { st = "menu"; ["", "--- Personal Movie Watchlist System ---", "1. Add or Update Movie", "2. Remove Movie", "3. Search Movie by Title", "4. Search Movies by Genre", "5. List All Movies", "6. Exit"].forEach(l => io.say(l)); io.say("Enter your choice (1-6):", "p"); io.menuOn(true); },
    ask(io, s, txt) { st = s; io.say(txt, "p"); io.menuOn(false); },
    handle(io, v) {
      const done = r => { io.say("Output " + r); this.menu(io); };
      if (st === "menu") {
        if (v === "1") this.ask(io, "t", "Enter movie title:");
        else if (v === "2") this.ask(io, "rm", "Enter the movie title to remove:");
        else if (v === "3") this.ask(io, "se", "Enter movie title to search:");
        else if (v === "4") this.ask(io, "ge", "Enter genre to search:");
        else if (v === "5") { const ks = Object.keys(wl); if (ks.length) { io.say("Output"); ks.forEach(k => io.say(`Title: ${k}, Director: ${wl[k].d}, Genres: ${set(wl[k].g)}`)); } else io.say("Output: No movies available in the watchlist."); this.menu(io); }
        else if (v === "6") { io.say("Existing application. Goodbye!"); st = "end"; io.menuOn(false); io.say("(typ 'start' om opnieuw te beginnen)", "ok"); }
        else { io.say("Invalid choice. Please enter a number between 1 and 6.", "err"); this.menu(io); }
      } else if (st === "t") { t = v; this.ask(io, "d", "Enter director name:"); }
      else if (st === "d") { d = v; this.ask(io, "g", "Enter genre category:"); }
      else if (st === "g") { if (wl[t]) { wl[t].d = d; wl[t].g.add(v); done(`${t}'s watchlist record has been updated.`); } else { wl[t] = { d, g: new Set([v]) }; done(`${t} has been added to the watchlist.`); } }
      else if (st === "rm") { if (wl[v]) { delete wl[v]; done(`${v} record has been removed from the watchlist.`); } else done(`${v} is not in the wathclist.`); }
      else if (st === "se") { if (wl[v]) done(`Movie found. Title: ${v}, Director: ${wl[v].d}, Genres: ${set(wl[v].g)}.`); else done(`${v} is not in the watchlist.`); }
      else if (st === "ge") { const r = Object.keys(wl).filter(k => wl[k].g.has(v)); if (r.length) { r.forEach(k => io.say(`{${q("Title")}: ${q(k)}, ${q("Director")}: ${q(wl[k].d)}, ${q("Genres")}: ${set(wl[k].g)}}`)); } else io.say(`Output: No movie available with genre ${v} available in watchlist`); this.menu(io); }
      else if (st === "end") { if (v.toLowerCase() === "start") this.menu(io); else io.say("Typ 'start' om opnieuw te beginnen.", "err"); }
    }
  };
};
  mk("term", books()); mk("term2", films());
});
