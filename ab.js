/* Preços da página. Teste A/B de 4,99 encerrado em 16/12/2026: todo mundo vê os preços do melhor período
   (23/10 a 02/11): Básico 10,90 · Completo 27,90 · pop-up do Básico 18,90.
   O teste antigo ainda pode ser visto com ?ab=b. */
(function () {
  var v = new URLSearchParams(location.search).get("ab") === "b" ? "b" : "a";
  window.__AB = v;
  window.__P = v === "b"
    ? { bas: "4,99", basDe: "10,90", comp: "29,90", compDe: "37,90", pop: "14,90", popDe: "29,90",
        cBas: "21CFB960", cComp: "CAAE25A2", cPop: "12BD8850" }
    : { bas: "10,90", basDe: "", comp: "27,90", compDe: "", pop: "18,90", popDe: "27,90",
        cBas: "D5771E91", cComp: "DBFAA6EE", cPop: "38C9A2D4" };
})();
