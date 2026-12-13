/* verify.cjs – Matkemin. Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.MAT;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
for (const niva of [1, 2, 3]) {
  const u = D.UPPGIFTER.filter(x => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
}
const fragor = new Set();

/* A caption gives the answer away when it holds the right answer, or a word stem of it
   (first five letters of each word of four letters or more) that the question does not already hold. */
const STOPP = new Set(["inte", "sådana", "från", "till", "bara", "över"]);
function avslojar(text, u) {
  const t = text.toLowerCase(), fr = u.fraga.toLowerCase(), svar = u.alt[u.r].toLowerCase();
  if (t.includes(svar)) return true;
  return svar.split(/[^a-zåäöé]+/).filter(w => w.length >= 4 && !STOPP.has(w))
    .map(w => w.slice(0, 5)).some(st => t.includes(st) && !fr.includes(st));
}
// the check catches the captions the review found (they gave the answer away)
const forr = { energi: "glukos → energi", muskel: "protein bygger muskler", fettlager: "energilager · värme",
  mage: "proteinet klipps i aminosyror", glykogen: "lever och muskler",
  kedja: "20 aminosyror · 9 måste komma från maten", tarm: "fiber ger volym åt maten" };
Object.entries(forr).forEach(([rit, text]) =>
  ok(avslojar(text, D.UPPGIFTER.find(u => u.ritning === rit)), "kontrollen missar den gamla bildtexten: " + text));
const RIT = ["potatis", "agg", "olja", "banan", "fiber", "energi", "muskel", "fettlager",
  "vitamin", "mage", "gram", "glykogen", "kedja", "hjarta", "tarm"];
D.UPPGIFTER.forEach((u, i) => {
  ok(u.alt.length === 3, "uppgift " + (i + 1) + " har tre alternativ");
  ok(u.r >= 0 && u.r < 3, "uppgift " + (i + 1) + " har rätt index");
  ok(new Set(u.alt).size === 3, "uppgift " + (i + 1) + " har tre olika alternativ");
  ok(!!u.forklaring && u.forklaring.length > 25, "uppgift " + (i + 1) + " har förklaring");
  ok(RIT.includes(u.ritning), "uppgift " + (i + 1) + " har ritning: " + u.ritning);
  fragor.add(u.fraga);
  ok(!u.fraga.toLowerCase().includes(u.alt[u.r].toLowerCase()), "uppgift " + (i + 1) + ": frågan avslöjar svaret");
  ok(typeof u.bild === "string" && u.bild.length > 3, "uppgift " + (i + 1) + " har bildtext");
  ok(!avslojar(u.bild || "", u), "uppgift " + (i + 1) + ": bildtexten avslöjar svaret: " + u.bild);
  ok(fs.existsSync("./public/bilder/" + u.ritning + ".svg"), "bild saknas: public/bilder/" + u.ritning + ".svg");
});
ok(fragor.size === 15, "15 unika frågor, fick " + fragor.size);

// rätt svar får inte stå på samma plats hela tiden: varje plats används och ingen plats har mer än hälften
const platser = [0, 0, 0];
D.UPPGIFTER.forEach(u => platser[u.r]++);
ok(platser.every(x => x >= 3) && Math.max(...platser) <= 7, "rätt svar på varierade platser i data.js, fick " + platser.join("/"));

// fakta-kontroller
const q = (t) => D.UPPGIFTER.find(u => u.fraga.includes(t));
const ratt = (u) => u.alt[u.r];
ok(ratt(q("37 kJ")) === "Fett", "fett ger mest energi per gram");
ok(ratt(q("essentiella")).includes("inte kan bilda"), "essentiella aminosyror");
ok(ratt(q("kostfiber för slags")).includes("inte kan bryta"), "fiber är en kolhydrat kroppen inte bryter");

// varje bild används, och appen blandar svarskorten varje gång en uppgift visas
const app = fs.readFileSync("./public/app.js", "utf8");
RIT.forEach(r => ok(D.UPPGIFTER.some(u => u.ritning === r), "bilden används inte: " + r));
fs.readdirSync("./public/bilder").forEach(f => ok(RIT.includes(f.replace(/\.svg$/, "")), "oanvänd bild: " + f));
ok(/blanda\(u\.alt\.length\)/.test(app), "app.js blandar svarskorten");

// röst: varje mening som sägs ska ha en fil
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach(x => behov.push(x.intro));
D.UPPGIFTER.forEach(u => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD].forEach(x => behov.push(x));
let saknas = 0;
for (const t of new Set(behov)) if (!lines[t]) { saknas++; console.log("SAKNAR RÖST:", t); }
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");

// kodkrav
const html = fs.readFileSync("./public/index.html", "utf8");
ok(!/speechSynthesis/.test(app + html), "ingen talsyntes i koden");
ok(html.indexOf("ljud/lines.js") < html.indexOf("ljud/rosten.js"), "lines.js före rosten.js");
ok(html.includes("kotten.js"), "kodsnutten finns");
// Kotten: de officiella bilderna på start-, nivå- och slutskärmen
["hej", "godkand", "jublar"].forEach(k => {
  ok(fs.existsSync("./public/kotten/" + k + ".svg"), "saknar public/kotten/" + k + ".svg");
  ok(html.includes('src="kotten/' + k + '.svg"'), "index.html visar inte kotten/" + k + ".svg");
});
ok(html.includes('lang="sv"'), "lang=sv");
ok(!/https?:\/\/(?!www\.skolappar\.org|matkemin\.shipholm\.dev)/.test(html.replace(/https:\/\/(www\.skolappar\.org|matkemin\.shipholm\.dev)/g, "")), "inga andra externa länkar");
ok(fs.existsSync("./public/kort.png"), "kort.png finns");
["icon-192.png", "icon-512.png", "apple-touch-icon.png", "favicon-48.png", "site.webmanifest"].forEach(f =>
  ok(fs.existsSync("./public/" + f), "saknar " + f));

console.log(fel === 0 ? "ALLA " + n + " KONTROLLER OK" : fel + " fel av " + n);
process.exit(fel ? 1 : 0);
