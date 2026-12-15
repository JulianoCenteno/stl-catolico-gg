/* Teste A/B de preço (14/12/2026). 50/50 por aparelho, fixo no localStorage.
   Forçar: ?ab=a ou ?ab=b. A = preços antigos. B = funil R$ 4,99. */
(function () {
  var K = "stl_ab", v = null;
  var q = new URLSearchParams(location.search).get("ab");
  try { v = localStorage.getItem(K); } catch (e) {}
  if (q === "a" || q === "b") v = q;
  if (v !== "a" && v !== "b") v = Math.random() < 0.5 ? "a" : "b";
  try { localStorage.setItem(K, v); } catch (e) {}
  window.__AB = v;
  window.__P = v === "b"
    ? { bas: "4,99", basDe: "10,90", comp: "29,90", compDe: "37,90", pop: "14,90", popDe: "29,90",
        cBas: "21CFB960", cComp: "CAAE25A2", cPop: "12BD8850" }
    : { bas: "10,90", basDe: "59,90", comp: "37,90", compDe: "197,00", pop: "21,90", popDe: "37,90",
        cBas: "D5771E91", cComp: "C2F31CCD", cPop: "9D9BD251" };
  try { if (window.fbq) fbq("trackCustom", "ABPreco", { variante: v }); } catch (e) {}
})();
