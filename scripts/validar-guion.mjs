// Uso: node scripts/validar-guion.mjs series/<id>/guion.md
import { readFileSync } from "node:fs";

const MIN = 165, MAX = 225, PPM = 150;
const ruta = process.argv[2];
if (!ruta) {
  console.error("Falta la ruta del guion");
  process.exit(2);
}
const texto = readFileSync(ruta, "utf8").replace(/\r\n/g, "\n");
const partes = texto.split(/^## Parte \d+.*$/m).slice(1);
const errores = [];
if (partes.length < 3 || partes.length > 4) errores.push(`Hay ${partes.length} partes; deben ser 3 o 4`);

const seccion = (parte, nombre) =>
  parte.split(/^### /m).find((s) => s.split("\n")[0].trim() === nombre)?.split("\n").slice(1).join("\n").trim() ?? "";

partes.forEach((parte, i) => {
  const n = i + 1;
  const palabras = seccion(parte, "Narración").match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  const escenas = seccion(parte, "Escenas").match(/^\d+\. /gm)?.length ?? 0;
  console.log(`Parte ${n}: ${palabras} palabras, ~${Math.round((palabras / PPM) * 60)} s, ${escenas} escenas`);
  if (palabras < MIN || palabras > MAX) errores.push(`Parte ${n}: ${palabras} palabras; rango ${MIN}-${MAX}`);
  if (escenas < 5 || escenas > 8) errores.push(`Parte ${n}: ${escenas} escenas; rango 5-8`);
  if (!seccion(parte, "Publicación")) errores.push(`Parte ${n}: falta Publicación`);
});

errores.forEach((e) => console.log(`ERROR: ${e}`));
console.log(errores.length ? "FALLA" : "OK");
process.exit(errores.length ? 1 : 0);
