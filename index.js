
export function fvenyem(a, b) {
let X = a >= b ? a : b;
let Y = a < b ? a : b;
let keresett = X;

while (keresett % Y !== 0) {
keresett += X;
}

return keresett;
}