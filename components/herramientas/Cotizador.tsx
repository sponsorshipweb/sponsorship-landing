"use client";

import { useState } from "react";
import { planesVigentes } from "@/utils/planes";
import { BotonCopiar } from "@/components/blog/Copiar";
import { registerUrl } from "@/utils/seo";
import { aNumero, conPuntos, pesos } from "./dolar";

/**
 * Cotizador de contenido. No inventa una tarifa de mercado: parte de las horas y el valor hora de
 * quien cotiza. El recargo por uso es editable; la referencia publicada es de 30% a 50% (El Día,
 * 28/11/2026).
 */
export default function Cotizador() {
  const [cantidad, setCantidad] = useState("3");
  const [horas, setHoras] = useState("4");
  const [hora, setHora] = useState("15.000");
  const [gastos, setGastos] = useState("10.000");
  const [uso, setUso] = useState("30");
  const [plan, setPlan] = useState("basico");

  const n = Math.min(99, Math.max(1, aNumero(cantidad)));
  const hs = Math.max(0, Number(horas.replace(",", ".")) || 0);
  const usoPct = Math.min(200, aNumero(uso));
  const comision = planesVigentes().find((p) => p.id === plan)?.comision ?? 10;

  const trabajo = n * hs * aNumero(hora) + aNumero(gastos);
  const recargo = (trabajo * usoPct) / 100;
  const neto = trabajo + recargo;
  // Para que después de la comisión quede el neto. Se redondea a la centena para arriba.
  const total = Math.ceil(neto / (1 - comision / 100) / 100) * 100;

  const texto = [
    `Cotización: ${n} ${n === 1 ? "video" : "videos"} para tu marca`,
    "",
    `Total: ${pesos(total)}`,
    `Por video: ${pesos(total / n)}`,
    "",
    "Incluye: guion, grabación, edición y una ronda de cambios.",
    usoPct > 0
      ? "Uso: publicación en las redes de la marca y en anuncios pagos durante [plazo]."
      : "Uso: publicación en las redes de la marca. El uso en anuncios pagos se cotiza aparte.",
    "Entrega: [fecha]. La cotización vale por 15 días.",
  ].join("\n");

  return (
    <div className="herramienta herramienta--ancha">
      <div className="campos">
        <label className="campo"><span>Cantidad de videos</span>
          <span className="campo__caja num"><input inputMode="numeric" value={cantidad} onChange={(e) => setCantidad(e.target.value.replace(/\D/g, "").slice(0, 2))} /></span></label>
        <label className="campo"><span>Horas por video, con edición</span>
          <span className="campo__caja num"><input inputMode="decimal" value={horas} onChange={(e) => setHoras(e.target.value.replace(/[^\d.,]/g, "").slice(0, 5))} /></span></label>
        <label className="campo"><span>Cuánto vale tu hora</span>
          <span className="campo__caja num"><span aria-hidden="true">$</span><input inputMode="numeric" value={hora} onChange={(e) => setHora(conPuntos(e.target.value))} /></span></label>
        <label className="campo"><span>Gastos en total (envíos, utilería)</span>
          <span className="campo__caja num"><span aria-hidden="true">$</span><input inputMode="numeric" value={gastos} onChange={(e) => setGastos(conPuntos(e.target.value))} /></span></label>
        <label className="campo"><span>Recargo si lo usan en anuncios</span>
          <span className="campo__caja num"><input inputMode="numeric" value={uso} onChange={(e) => setUso(e.target.value.replace(/\D/g, "").slice(0, 3))} /><span aria-hidden="true">%</span></span></label>
        <label className="campo"><span>Tu plan en Sponsorship</span>
          <span className="campo__caja">
            <select value={plan} onChange={(e) => setPlan(e.target.value)}>
              {planesVigentes().map((p) => <option key={p.id} value={p.id}>{p.nombre} ({p.comision}%)</option>)}
            </select>
          </span></label>
      </div>

      <div className="cotizacion" aria-live="polite">
        <dl>
          <div><dt>Trabajo y gastos</dt><dd className="num">{pesos(trabajo)}</dd></div>
          <div><dt>Uso en anuncios</dt><dd className="num">{pesos(recargo)}</dd></div>
          <div><dt>Comisión ({comision}%)</dt><dd className="num">{pesos(total - neto)}</dd></div>
          <div className="cotizacion__total"><dt>Pedí</dt><dd className="num">{pesos(total)}</dd></div>
        </dl>
        <p className="herramienta__acciones">
          <BotonCopiar texto={texto}>Copiar la cotización</BotonCopiar>
          <a href={registerUrl("cotizador", "ugc")}>Buscar campañas UGC</a>
        </p>
        <p className="herramienta__nota">
          Los valores que ves al abrir son un ejemplo: cambialos por los tuyos. No incluye impuestos
          ni el costo de Mercado Pago.
        </p>
      </div>
    </div>
  );
}
