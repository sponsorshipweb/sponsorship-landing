/**
 * Precios y comisiones de los planes. ÚNICO lugar del blog donde están escritos como dato: las
 * calculadoras y el llms.txt salen de acá.
 *
 * La verdad la tiene la tabla `plan` de la app (migración V84). Los textos de las guías también
 * nombran estos números: si cambian, buscar "USD 39", "USD 15" y "10%" en content/blog.
 *
 * Desde el 1/7/2027 rige el precio nuevo (PRECIO_DESPUES).
 */
export type Plan = {
  id: "basico" | "medio" | "pro";
  nombre: string;
  comision: number;
  usdMes: number;
  usdAnio: number;
};

export const FIN_LANZAMIENTO = "2027-07-01T00:00:00-03:00";

const LANZAMIENTO: Plan[] = [
  { id: "basico", nombre: "Básico", comision: 10, usdMes: 0, usdAnio: 0 },
  { id: "medio", nombre: "Medio", comision: 7, usdMes: 15, usdAnio: 150 },
  { id: "pro", nombre: "Pro", comision: 5, usdMes: 39, usdAnio: 390 },
];
const DESPUES: Record<Plan["id"], [number, number]> = {
  basico: [0, 0],
  medio: [22, 220],
  pro: [59, 590],
};

export function planesVigentes(hoy: Date = new Date()): Plan[] {
  if (hoy < new Date(FIN_LANZAMIENTO)) return LANZAMIENTO;
  return LANZAMIENTO.map((p) => ({ ...p, usdMes: DESPUES[p.id][0], usdAnio: DESPUES[p.id][1] }));
}
