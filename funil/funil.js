/* Funil STL Católico: liga os botões "Sim/Não" aos links do Digital Hub e conta visitas/cliques.
   O Digital Hub abre esta página com ?sim=<link sim>&volta=<link não> (configurado na etapa). */
(function () {
  var p = new URLSearchParams(location.search);
  function safe(u) {
    try {
      var x = new URL(u);
      return x.protocol === "https:" && /(^|\.)appdigitalhub\.com\.br$/.test(x.hostname) ? x.href : null;
    } catch (e) { return null; }
  }
  var FALLBACK = "https://appdigitalhub.com.br/c/D5771E91";
  var sim = safe(p.get("sim")) || FALLBACK + "?up=sim";
  var volta = safe(p.get("volta")) || FALLBACK + "?up=nao";
  document.querySelectorAll("a[data-fe=yes]").forEach(function (a) { a.href = sim; });
  document.querySelectorAll("a[data-fe=no]").forEach(function (a) { a.href = volta; });

  // Contador (tabela funnel_events do Supabase do Nivela, a mesma do upsell antigo).
  var URL_ = "https://tjdialniswofwrimvasf.supabase.co/rest/v1/funnel_events";
  var KEY = "sb_publishable_SQMTTtwZzw6vLttLFQYA5w_FohTFPZw";
  var b = document.body.dataset;
  var funnel = (sim.split("/c/")[1] || "").split(/[?#]/)[0] || null;
  var visitor = "";
  try {
    visitor = localStorage.getItem("nv_vid") || "";
    if (!visitor) { visitor = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("nv_vid", visitor); }
  } catch (e) {}
  function send(ev) {
    try {
      fetch(URL_, {
        method: "POST", keepalive: true,
        headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ step: b.step, event: ev, locale: b.locale, funnel: funnel, visitor: visitor || null })
      }).catch(function () {});
    } catch (e) {}
  }
  send("view");
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[data-fe]");
    if (a) send(a.dataset.fe);
  }, true);
})();

/* Player VSL: começa mudo, toque recomeça com som; sem controles; barra rápida no começo */
(function () {
  document.querySelectorAll(".vsl").forEach(function (box) {
    var v = box.querySelector("video"), ov = box.querySelector(".ov"), bar = box.querySelector(".pb i");
    var muted = true;
    v.muted = true; v.play().catch(function () {});
    (function tick() {
      if (v.duration) bar.style.width = (100 * (1 - Math.pow(1 - v.currentTime / v.duration, 2.2))) + "%";
      requestAnimationFrame(tick);
    })();
    box.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    box.addEventListener("click", function () {
      if (muted || v.ended) {
        muted = false; v.currentTime = 0; v.muted = false; ov.style.display = "none"; v.play().catch(function () {});
        try { if (window.fbq) fbq("trackCustom", "VslSom", { pagina: location.pathname }); } catch (e) {}
      } else if (v.paused) v.play(); else v.pause();
    });
    v.addEventListener("ended", function () { ov.style.display = "flex"; ov.querySelector("b").innerHTML = "↻ Assistir de novo"; });
  });
})();
