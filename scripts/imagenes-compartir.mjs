/**
 * Genera las imágenes que se ven al compartir una guía por WhatsApp o redes (public/og/*.png).
 *
 *   node scripts/imagenes-compartir.mjs            las que faltan
 *   node scripts/imagenes-compartir.mjs --todas    todas de nuevo
 *
 * Usa el Chrome instalado (variable CHROME si está en otro lado) y no agrega dependencias. Los PNG
 * se guardan en el repo: Netlify no tiene que generarlos. Las hace de a una para no cargar la PC.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import matter from "gray-matter";

const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const todas = process.argv.includes("--todas");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "og-"));
const esc = (t = "") => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const paginas = [
  { nombre: "portada", cifra: "Guías y calculadoras", titulo: "Cuánto cobrar, qué firmar y cómo se paga una campaña" },
  { nombre: "calculadora-de-comision", cifra: "10% · 7% · 5%", titulo: "¿Cuánto te queda después de la comisión?" },
  { nombre: "cotizador-ugc", cifra: "Cotizador", titulo: "¿Cuánto cobrar por tus videos UGC?" },
  ...fs.readdirSync("content/blog").map((f) => {
    const { data } = matter(fs.readFileSync(`content/blog/${f}`, "utf8"));
    return { nombre: data.slug, cifra: data.cifra, titulo: data.title };
  }),
];

const html = ({ cifra, titulo }) => `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=JetBrains+Mono:wght@700&display=block">
<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;padding:72px 80px;background:#36363c;color:#efeff1;
font-family:Montserrat;display:flex;flex-direction:column;overflow:hidden}
p{font:700 ${String(cifra).length > 14 ? 56 : 76}px "JetBrains Mono";letter-spacing:-.04em;color:#ffd54f}
h1{margin-top:30px;font-size:${titulo.length > 58 ? 56 : 64}px;font-weight:800;line-height:1.12;letter-spacing:-.02em;max-width:1020px;text-wrap:balance}
div{margin-top:auto;padding-top:26px;border-top:2px solid #5a5a63;font-weight:800;font-size:30px;display:flex;justify-content:space-between}
b{color:#ffd54f}span+span{font-weight:700;color:#cdcdd3}</style>
<p>${esc(cifra)}</p><h1>${esc(titulo)}</h1><div><span>SPONSOR<b>SHIP</b></span><span>sponsorship.com.ar/blog</span></div>`;

fs.mkdirSync("public/og", { recursive: true });
let hechas = 0;
for (const p of paginas) {
  const salida = path.resolve(`public/og/${p.nombre}.png`);
  if (!todas && fs.existsSync(salida)) continue;
  const pagina = path.join(tmp, "p.html");
  fs.writeFileSync(pagina, html(p));
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1200,630",
    "--virtual-time-budget=4000", `--user-data-dir=${path.join(tmp, "perfil")}`, `--screenshot=${salida}`,
    pathToFileURL(pagina).href], { stdio: "ignore", timeout: 30000 });
  hechas++;
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${hechas} imágenes nuevas, ${paginas.length} páginas`);
