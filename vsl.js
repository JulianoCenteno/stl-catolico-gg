/* Player da VSL estilo VTurb (16/12/2026).
   Começa sozinho sem som e em loop, com o aviso "Seu vídeo já começou / Toque para ouvir".
   O toque recomeça do início com som. Sem controles, sem avançar. Toque pausa/continua.
   Barra de progresso rápida no começo. Pausa quando a aba fica escondida.
   O componente React chama window.__vslInit(caixa) com uma div vazia. */
(function () {
  var VIDEO = "https://i.imgur.com/sdGjkUK.mp4";
  var CAPA = "/images/vsl-poster.webp";

  var css = ""
    + ".vt{position:relative;width:100%;aspect-ratio:9/16;border-radius:16px;overflow:hidden;background:#000;border:1px solid var(--line,#3a2f1c);box-shadow:0 0 26px var(--glow,rgba(217,169,60,.35));cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}"
    + ".vt video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}"
    + ".vt-bar{position:absolute;left:0;right:0;bottom:0;height:6px;background:rgba(255,255,255,.18);z-index:3}"
    + ".vt-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#d9a93c,#f3d27a);transition:width .3s linear}"
    + ".vt-un{position:absolute;inset:0;margin:auto;height:fit-content;z-index:4;width:80%;padding:18px 12px;border:0;border-radius:16px;cursor:pointer;"
    + "background:rgba(217,169,60,.96);color:#1b1407;text-align:center;font:700 15px Inter,system-ui,sans-serif;line-height:1.3;box-shadow:0 10px 40px rgba(0,0,0,.55);animation:vtPulsa 1.6s infinite}"
    + ".vt-un .ic{font-size:34px;display:block;margin-bottom:6px}"
    + ".vt-un b{display:block;font-size:20px;font-weight:900;margin-top:4px}"
    + ".vt-pa{position:absolute;inset:0;z-index:2;display:none;place-items:center;background:rgba(0,0,0,.35)}"
    + ".vt-pa b{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;background:#d9a93c;color:#1b1407;font-size:30px;padding-left:5px}"
    + ".vt.pausado .vt-pa{display:grid}"
    + "@keyframes vtPulsa{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  window.__vslInit = function (box) {
    if (!box || box.dataset.ok) return; box.dataset.ok = "1";
    box.className = "vt";
    box.innerHTML = '<video playsinline webkit-playsinline muted loop preload="auto" disablepictureinpicture controlslist="nodownload noplaybackrate noremoteplayback"></video>'
      + '<div class="vt-pa"><b>▶</b></div><div class="vt-bar"><i></i></div>'
      + '<button class="vt-un" type="button" aria-label="Seu vídeo já começou. Toque para ouvir"><span class="ic">🔇</span><span>Seu vídeo já começou</span><b>Toque para ouvir</b></button>';
    var v = box.querySelector("video"), un = box.querySelector(".vt-un"), bar = box.querySelector(".vt-bar i");
    var som = false, maxT = 0, enviados = {};
    var evento = function (nome, dados) { if (enviados[nome]) return; enviados[nome] = 1; try { window.fbq && fbq("trackCustom", nome, dados || {}); } catch (e) {} };
    v.poster = CAPA; v.muted = true; v.src = VIDEO;
    box.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    var tentar = function () { var p = v.play(); p && p.catch && p.catch(function () {}); };
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { if (!som) { e[0].isIntersecting ? tentar() : v.pause(); } }).observe(box); else tentar();
    un.addEventListener("click", function (e) {
      e.stopPropagation(); som = true; un.remove();
      v.loop = false; v.currentTime = 0; maxT = 0; v.muted = false; tentar(); box.classList.remove("pausado"); evento("VSLPlaySound");
    });
    box.addEventListener("click", function () {
      if (!som) return un.click();
      if (v.paused) { tentar(); box.classList.remove("pausado"); } else { v.pause(); box.classList.add("pausado"); }
    });
    v.addEventListener("seeking", function () { if (som && v.currentTime > maxT + 1.5) v.currentTime = maxT; });
    v.addEventListener("timeupdate", function () {
      if (!som) return; var t = v.currentTime, d = v.duration || 1; if (t > maxT) maxT = t;
      bar.style.width = (Math.sqrt(Math.min(1, t / d)) * 100).toFixed(1) + "%";
      [25, 50, 75].forEach(function (p) { if (t / d * 100 >= p) evento("VSLProgress" + p); });
    });
    v.addEventListener("ended", function () { bar.style.width = "100%"; box.classList.add("pausado"); evento("VSLComplete"); });
    document.addEventListener("visibilitychange", function () { if (!som) return; if (document.hidden) v.pause(); else if (!box.classList.contains("pausado")) tentar(); });
  };
})();
