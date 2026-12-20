// Sloten en kisten: vergelijkt de ingetypte code met een SHA-256-hash,
// zodat de antwoorden niet zomaar in de broncode van de pagina staan.
(function () {
  "use strict";

  function normaliseer(tekst) {
    return tekst
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // é → e
      .toLowerCase()
      .replace(/[\s\-.,]/g, "");
  }

  // Kleine SHA-256 als reserve, voor als crypto.subtle niet beschikbaar is (bijv. bij file://)
  function sha256Reserve(ascii) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var bytes = new TextEncoder().encode(ascii);
    var k = [], h = [], i, j, isPrime = {};
    var n = 2, c = 0;
    while (c < 64) {
      if (!isPrime[n]) {
        for (i = n * n; i < 313; i += n) isPrime[i] = true;
        if (c < 8) h[c] = (Math.pow(n, 0.5) * 4294967296) | 0;
        k[c++] = (Math.pow(n, 1 / 3) * 4294967296) | 0;
      }
      n++;
    }
    var l = bytes.length, words = [];
    var padded = new Uint8Array(((l + 9 + 63) >> 6) << 6);
    padded.set(bytes); padded[l] = 0x80;
    var bits = l * 8, dv = new DataView(padded.buffer);
    dv.setUint32(padded.length - 4, bits >>> 0);
    dv.setUint32(padded.length - 8, Math.floor(bits / 4294967296));
    for (i = 0; i < padded.length; i += 4) words.push(dv.getUint32(i));
    for (j = 0; j < words.length; j += 16) {
      var w = words.slice(j, j + 16), o = h.slice(0);
      for (i = 0; i < 64; i++) {
        if (i >= 16) {
          var w15 = w[i - 15], w2 = w[i - 2];
          w[i] = (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0;
        }
        var a = h[0], e = h[4];
        var t1 = h[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & h[5]) ^ (~e & h[6])) + k[i] + w[i];
        var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h = [(t1 + t2) | 0].concat(h);
        h[4] = (h[4] + t1) | 0;
        h.length = 8;
      }
      for (i = 0; i < 8; i++) h[i] = (h[i] + o[i]) | 0;
    }
    return h.map(function (x) { return ("00000000" + (x >>> 0).toString(16)).slice(-8); }).join("");
  }

  function sha256(tekst) {
    if (window.crypto && window.crypto.subtle && window.isSecureContext) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(tekst)).then(function (buf) {
        return Array.from(new Uint8Array(buf)).map(function (b) {
          return b.toString(16).padStart(2, "0");
        }).join("");
      });
    }
    return Promise.resolve(sha256Reserve(tekst));
  }

  var fout = [
    "Nog niet goed. Probeer het nog eens!",
    "Hmm, het slot blijft dicht. Kijk nog eens goed.",
    "Bijna? Lees de opdracht nog een keer.",
    "Niet opgeven! Vraag een hint aan de leiding."
  ];

  function maakSlot(slot) {
    var form = slot.querySelector(".slot-form");
    var invoer = slot.querySelector("input");
    var melding = slot.querySelector(".slot-melding");
    var icoon = slot.querySelector(".slot-icoon");
    var schat = slot.querySelector(".kist-schat");
    var hashes = (slot.getAttribute("data-hashes") || "").split(",");
    var pogingen = 0;

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var waarde = normaliseer(invoer.value);
      if (!waarde) return;
      sha256(waarde).then(function (hash) {
        if (hashes.indexOf(hash) !== -1) {
          slot.classList.add("open");
          slot.classList.remove("fout");
          icoon.textContent = slot.classList.contains("kist") ? "🎉" : "🔓";
          melding.textContent = slot.classList.contains("kist")
            ? "De kist is open! Kijk wat erin zit."
            : "Klik! Het slot is open. Goed gedaan!";
          invoer.disabled = true;
          form.querySelector("button").disabled = true;
          if (schat) schat.hidden = false;
        } else {
          melding.textContent = fout[pogingen % fout.length];
          pogingen++;
          slot.classList.remove("fout");
          void slot.offsetWidth; // animatie opnieuw starten
          slot.classList.add("fout");
          invoer.select();
        }
      });
    });
  }

  document.querySelectorAll(".slot").forEach(maakSlot);
})();
