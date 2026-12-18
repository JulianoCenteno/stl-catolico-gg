/* Preços da página (18/12/2026). Teste de 4,99 encerrado; volta a página de 3 planos do melhor período
   (23/10 a 15/11): Básico 10,90 · Completo 57,90 (destaque) · Plus 29,90 · pop-up do Básico = Plus por 22,90 (até 18/12: 27,90 e 18,90).
   O teste antigo ainda pode ser visto com ?ab=b (2 planos). */
(function () {
  var v = new URLSearchParams(location.search).get("ab") === "b" ? "b" : "a";
  window.__AB = v;
  window.__P = v === "b"
    ? { bas: "4,99", basDe: "10,90", comp: "29,90", compDe: "37,90", pop: "14,90", popDe: "29,90",
        cBas: "21CFB960", cComp: "CAAE25A2", cPop: "12BD8850" }
    : { bas: "10,90", basDe: "", comp: "57,90", compDe: "", plus: "29,90", pop: "22,90", popDe: "29,90", descDe: "57,90",
        cBas: "D5771E91", cComp: "7A1FDE83", cPlus: "02B31761", cPop: "EF5998BF" };
})();
