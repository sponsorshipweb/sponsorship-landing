"use client";

import { useState } from "react";
import Link from "next/link";
import { planesVigentes } from "@/utils/planes";
import { registerUrl } from "@/utils/seo";
import { aNumero, conPuntos, pesos, useDolar } from "./dolar";

/**
 * Cuánto te queda con cada plan, según lo que cobrás por mes. Incluye el precio del plan: si no,
 * siempre ganaría Pro y la cuenta sería engañosa.
 */
export default function Calculadora({ desde = "calculadora" }: { desde?: string }) {
  const [texto, setTexto] = useState("2.500.000");
  const dolar = useDolar();
  const monto = aNumero(texto);

  const filas = planesVigentes().map((p) => {
    const comision = (monto * p.comision) / 100;
    const costo = dolar ? p.usdMes * dolar : null;
    return { ...p, comision$: comision, costo, queda: costo === null ? null : monto - comision - costo };
  });
  const mejor =
    dolar && monto ? filas.reduce((a, b) => ((b.queda ?? 0) > (a.queda ?? 0) ? b : a)) : null;

  const deMas = mejor && mejor.id !== "basico" ? (mejor.queda ?? 0) - (filas[0].queda ?? 0) : 0;

  // Desde qué monto mensual la comisión que se ahorra paga la diferencia de precio entre dos planes.
  const [basico, medio, pro] = planesVigentes();
  const desde$ = (a: typeof pro, b: typeof pro) =>
    dolar ? pesos(((b.usdMes - a.usdMes) * dolar * 100) / (a.comision - b.comision)) : `USD ${Math.round(((b.usdMes - a.usdMes) * 100) / (a.comision - b.comision))}`;

  return (
    <div className="herramienta">
      <label className="campo">
        <span>¿Cuánto cobrás por mes en campañas?</span>
        <span className="campo__caja num">
          <span aria-hidden="true">$</span>
          <input inputMode="numeric" value={texto} onChange={(e) => setTexto(conPuntos(e.target.value))} aria-describedby={`${desde}-nota`} />
        </span>
      </label>

      <table className="planes" aria-live="polite">
        <thead>
          <tr><th scope="col">Plan</th><th scope="col">Comisión</th><th scope="col">Te queda</th></tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.id} data-mejor={mejor?.id === f.id || undefined}>
              <th scope="row">
                {f.nombre}
                <small>{f.usdMes === 0 ? "Gratis" : f.costo ? `${pesos(f.costo)} por mes` : `USD ${f.usdMes} por mes`}</small>
              </th>
              <td className="num">{pesos(f.comision$)}<small>{f.comision}%</small></td>
              <td className="num">
                {f.queda === null ? pesos(monto - f.comision$) : f.queda < 0 ? "No conviene" : pesos(f.queda)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="herramienta__veredicto">
        {mejor
          ? `Te conviene ${mejor.nombre}${deMas ? `: te quedan ${pesos(deMas)} más por mes que con Básico` : ""}.`
          : monto ? "Compará cuánto cambia la comisión." : "Escribí un monto para comparar los planes."}
        <small>
          Medio empieza a convenir desde {desde$(basico, medio)} por mes y Pro desde {desde$(medio, pro)}.
        </small>
      </p>
      <p className="herramienta__acciones">
        <a className="btn" href={registerUrl(desde)}>Crear cuenta gratis</a>
        {desde !== "planes" && (
          <Link href="/planes-y-precios-de-sponsorship">
            {mejor && mejor.id !== "basico" ? `Qué más incluye ${mejor.nombre}` : "Comparar los planes"}
          </Link>
        )}
      </p>
      {mejor?.id === "pro" && (
        <p className="herramienta__nota">
          Empezás gratis. Después de tu primer contrato podés probar Pro siete días, sin tarjeta.
        </p>
      )}
      <p id={`${desde}-nota`} className="herramienta__nota">
        {dolar
          ? "“Te queda” descuenta la comisión y el precio del plan. "
          : "“Te queda” descuenta la comisión. El precio del plan va aparte, en dólares de referencia. "}
        Falta el costo de Mercado Pago, que depende de tu cuenta.
      </p>
    </div>
  );
}
