import { NextResponse } from "next/server";
import { configBrevo, type Publico } from "@/utils/suscripcion";
import { absUrl } from "@/utils/seo";

export const dynamic = "force-dynamic";

const ORIGENES = /^(https:\/\/(www\.)?sponsorship\.com\.ar|https:\/\/sponsorshipblog\.netlify\.app|http:\/\/(localhost|192\.168\.\d+\.\d+):\d+)$/;
const error = (mensaje: string, status: number) => NextResponse.json({ mensaje }, { status });

/**
 * Pide a Brevo el mail de confirmación. La persona entra a la lista recién cuando toca el link:
 * nadie puede anotar un correo ajeno, y la lista no junta direcciones mal escritas.
 */
export async function POST(req: Request) {
  if (!ORIGENES.test(req.headers.get("origin") || "")) return error("Pedido no permitido.", 403);
  const datos = await req.json().catch(() => null);
  const email = typeof datos?.email === "string" ? datos.email.trim().toLowerCase() : "";
  // Campo trampa: una persona no lo ve. Al robot se le contesta que sí y no se hace nada.
  if (datos?.sitio) return NextResponse.json({ ok: true });
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return error("Revisá el mail: parece incompleto.", 400);
  }
  const publico: Publico = datos?.publico === "marca" ? "marca" : "creador";
  const brevo = configBrevo();
  if (!brevo) return error("La suscripción todavía no está conectada.", 503);

  try {
    const r = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method: "POST",
      headers: { "api-key": brevo.clave, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        email,
        includeListIds: [brevo.listas[publico]],
        templateId: brevo.plantilla,
        redirectionUrl: absUrl("/suscripcion-confirmada"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return NextResponse.json({ ok: true });
    const fallo = await r.json().catch(() => ({}));
    // Sin el correo: los registros del servidor no tienen por qué guardar datos de la gente.
    const pista = r.status === 401 || r.status === 403 ? "clave inválida o IP bloqueada en Brevo (Seguridad, IP autorizadas)" : "";
    console.error("[suscripcion] Brevo rechazó el pedido", r.status, fallo?.code ?? "", pista);
  } catch (e) {
    console.error("[suscripcion] Brevo no respondió", (e as Error).name);
  }
  return error("No pudimos anotarte por un problema nuestro. Probá más tarde o escribinos a sponsorship.web@gmail.com.", 502);
}
