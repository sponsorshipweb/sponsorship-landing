/**
 * Suscripción por mail, conectada con Brevo. Corre solo en el servidor: la clave nunca viaja al
 * navegador.
 *
 * El formulario aparece recién cuando están las cuatro variables. Las páginas son estáticas, así que
 * después de cargarlas en Netlify hay que volver a desplegar. SUSCRIPCION_PREVIA=1 lo muestra sin
 * conectar, para mirar el diseño en la PC.
 */
export type Publico = "marca" | "creador";

export function configBrevo() {
  const clave = process.env.BREVO_API_KEY;
  const plantilla = Number(process.env.BREVO_PLANTILLA_CONFIRMACION);
  const marca = Number(process.env.BREVO_LISTA_MARCAS);
  const creador = Number(process.env.BREVO_LISTA_CREADORES);
  if (!clave || !plantilla || !marca || !creador) return null;
  return { clave, plantilla, listas: { marca, creador } as Record<Publico, number> };
}

export const mostrarSuscripcion = () => configBrevo() !== null || process.env.SUSCRIPCION_PREVIA === "1";
