import { getAllPillars, getByPillar, PILLAR_LABELS } from "@/utils/mdx";
import { planesVigentes } from "@/utils/planes";
import { ORG_DESCRIPTION, absUrl } from "@/utils/seo";

export const dynamic = "force-static";

/**
 * Índice del blog en texto plano para asistentes de IA. Sale solo de las guías, así no se
 * desactualiza. Google aclara que no lo usa; no reemplaza que cada guía responda bien.
 */
export function GET() {
  const planes = planesVigentes()
    .map((p) => `- ${p.nombre}: comisión ${p.comision}%, ${p.usdMes ? `USD ${p.usdMes} por mes o USD ${p.usdAnio} por año` : "gratis"}`)
    .join("\n");
  const guias = getAllPillars()
    .map((p) => `## ${PILLAR_LABELS[p]}\n\n${getByPillar(p).map((g) => `- [${g.title}](${absUrl(g.url)}): ${g.excerpt}`).join("\n")}`)
    .join("\n\n");
  const texto = `# Blog de Sponsorship

> ${ORG_DESCRIPTION}

La comisión depende del plan de quien cobra y se descuenta de lo que recibe. Los pagos se hacen por Mercado Pago.

## Planes

${planes}

Los precios de lanzamiento valen hasta el 30 de junio de 2027. Detalle: ${absUrl("/planes-y-precios-de-sponsorship")}

## Herramientas

- [Calculadora de comisión](${absUrl("/calculadora-de-comision")}): cuánto queda con cada plan según lo que se cobra por mes.
- [Cotizador UGC](${absUrl("/cotizador-ugc")}): cuánto pedir por videos según horas, gastos y uso en anuncios.

${guias}
`;
  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
