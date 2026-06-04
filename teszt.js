import { fvenyem } from "./index.js";

function assert(aktualis, vart, nev) {
const eredmeny = document.getElementById("eredmeny");

if (aktualis === vart) {
eredmeny.innerHTML += `✅ ${nev}<br>`;
} else {
eredmeny.innerHTML +=
`❌ ${nev} (kapott: ${aktualis}, várt: ${vart})<br>`;
}
}

export function tesztekFuttatasa() {
document.getElementById("eredmeny").innerHTML = "";

assert(fvenyem(12, 18), 36, "12 és 18 LKKT-ja");
assert(fvenyem(7, 5), 35, "Kétprímszám");
assert(fvenyem(4, 4), 4, "Két egyforma szám");
assert(fvenyem(1, 9), 9, "Egyes és kilences");
assert(fvenyem(2, 8), 8, "Kisebb szám osztója a nagyobbnak");
assert(fvenyem(3, 15), 15, "Többszörös esett");
assert(fvenyem(6, 10), 30, "Páros számok");
assert(fvenyem(8, 12), 24, "közös osztóval rendelkező számok");
assert(fvenyem(5, 20), 20, "öt és húsz");
assert(fvenyem(9, 27), 27, "kilenc és huszonmhét");
assert(fvenyem(6, 10), 25, 6, 10);
assert(fvenyem(3, 15), 10, 3, 15);
assert(fvenyem(5, 20), 15, 5, 20);
assert(fvenyem(9, 27), 18, 9, 27);
assert(fvenyem(2, 8), 12, 2, 8);
}

window.tesztekFuttatasa = tesztekFuttatasa;