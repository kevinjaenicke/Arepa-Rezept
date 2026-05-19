"use strict";

const harinaPanPerArepa = 62.5;
const wasserPerArepa = 25;
const milchPerArepa = 25;
const butterPerArepa = 21;
const zuckerPerArepa = 2;

const arepa = function(anzahlArepas) {
  const harinaPan = anzahlArepas * harinaPanPerArepa;
  const wasser = anzahlArepas * wasserPerArepa;
  const milch = anzahlArepas * milchPerArepa;
  const butter = anzahlArepas * butterPerArepa;
  const zucker = anzahlArepas * zuckerPerArepa;

  return `
Für ${anzahlArepas} Arepas benötigst du folgendes:

${harinaPan} g  Weißes Maismehl, vorgekocht, Harina Pan
${wasser} ml    Wasser
${milch} ml     Milch
${butter} g     Butter
${zucker} TL    Zucker

Zubereitung:

1. Gib Butter, Milch und Wasser zusammen in einen mikrowellengeeigneten Behälter.

2. Erwärme alles in der Mikrowelle, bis die Mischung etwas wärmer als lauwarm ist.

3. Gib danach das Maismehl und den Zucker dazu.

4. Knete alles zu einem weichen Teig.

5. Forme aus dem Teig Arepas.

6. Optional kannst du beim Formen etwas Mozzarella in die Mitte geben und den Teig darum verschließen.

7. Brate die Arepas in einer Pfanne, bis sie außen goldbraun sind.
`;
};

const input = document.querySelector("#arepaInput");
const button = document.querySelector("#berechnenBtn");
const ergebnis = document.querySelector("#ergebnis");

button.addEventListener("click", function() {
  const anzahlArepas = Number(input.value);

  if (anzahlArepas <= 0) {
    ergebnis.textContent = "Bitte gib eine gültige Anzahl ein.";
    return;
  }

  ergebnis.textContent = arepa(anzahlArepas);
});