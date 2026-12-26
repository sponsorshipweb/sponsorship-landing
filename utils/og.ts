import fs from "node:fs";
import path from "node:path";

/**
 * Imagen para compartir de una página. Las genera `node scripts/imagenes-compartir.mjs` en
 * public/og. Si una nota nueva todavía no tiene la suya, usa la de la portada.
 */
export function imagenDe(nombre: string): string {
  const existe = fs.existsSync(path.join(process.cwd(), "public", "og", `${nombre}.png`));
  return `/og/${existe ? nombre : "portada"}.png`;
}
