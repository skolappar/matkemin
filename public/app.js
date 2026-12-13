/* Matkemin – spel. Kolhydrater, proteiner och fetter, kemi åk 7–9 (KE.7-9.1.6). */
(function () {
  "use strict";
  var D = window.MAT;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- bilder ----------
     Each task shows a picture made with Shipholm's draw tool (public/bilder/<ritning>.svg)
     and a caption that names what is shown, never the answer (verify.cjs checks it). */
  var bild = $("bild"), bildtext = $("bildtext");
  function rita(u) {
    bild.src = "bilder/" + u.ritning + ".svg";
    bild.alt = u.bild;
    bildtext.textContent = u.bild;
  }

  /* The answer cards in a new random order each time a task is shown.
     Each card keeps the index of its alternative in data-i, so u.r still points at the right one. */
  function blanda(n) {
    var o = [];
    for (var i = 0; i < n; i++) o.push(i);
    for (var j = n - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var t = o[j]; o[j] = o[k]; o[k] = t;
    }
    return o;
  }

  /* ---------- spel ---------- */
  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      prata(D.RATT + " " + u.forklaring);
      visaNasta();
    } else {
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  /* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
  function visaNasta() {
    $("nastarad").hidden = false;
    $("nasta").scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (!S.svarad) return;
    S.svarad = false;
    if (S.timer) { clearTimeout(S.timer); S.timer = null; }
    tyst();
    S.idx++;
    if (S.idx >= items().length) { nivaKlar(); return; }
    visa();
  }

  function nivaKlar() {
    $("spela").hidden = true;
    $("niva-titel").textContent = S.niva < 3 ? "Nivån är klar!" : "Alla nivåer är klara!";
    $("niva-stjarnor").textContent = "★ " + (S.stjarnor - S.nivaStart) + " av 5";
    $("nivaklar").hidden = false;
    prata(D.NIVA_KLAR);
    var knapp = $("niva-vidare");
    knapp.textContent = S.niva < 3 ? "Nästa nivå" : "Se resultat";
    knapp.onclick = function () {
      $("nivaklar").hidden = true;
      if (S.niva < 3) { S.niva++; S.idx = 0; S.nivaStart = S.stjarnor; $("spela").hidden = false; visa(); prata(D.NIVAER[S.niva - 1].intro); }
      else slut();
    };
  }

  function slut() {
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_start");
    visa();
    prata(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });
  $("nasta").addEventListener("click", nasta);

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) tyst();
    if (window.skolappar && window.skolappar.event && !S.ljud) window.skolappar.event("sound_off");
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu, blanda: blanda };
})();
