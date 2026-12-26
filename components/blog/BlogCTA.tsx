import { registerUrl, type TipoCuenta } from "@/utils/seo";
import type { Pillar } from "@/utils/mdx";

type Conf = { titulo: string; bajada: string; boton: string; tipo?: TipoCuenta };

const PASOS_CREADOR = "Crear la cuenta es gratis. Pagás comisión solo cuando cobrás.";

/** El cierre de cada nota según a quién le habla. Se cambia acá y cambia en todas. */
const POR_PILAR: Record<Pillar, Conf> = {
  marcas: {
    titulo: "Contá qué necesitás y recibí postulaciones",
    bajada:
      "Publicás tu campaña, comparás perfiles y cerrás el acuerdo por escrito. En el plan gratis podés publicar una por mes hasta el 31 de marzo de 2027.",
    boton: "Crear cuenta de marca",
    tipo: "marca",
  },
  influencers: {
    titulo: "Que la próxima marca te encuentre con el perfil listo",
    bajada: `Mostrá tu trabajo, postulate a campañas y negociá con contrato. ${PASOS_CREADOR}`,
    boton: "Crear cuenta de creador",
    tipo: "influencer",
  },
  "figuras-publicas": {
    titulo: "Presentá tu proyecto y recibí propuestas por escrito",
    bajada: `Tenés un tipo de cuenta propio, donde pesa tu trayectoria además de tus redes. ${PASOS_CREADOR}`,
    boton: "Crear cuenta de figura pública",
    tipo: "figura",
  },
  ugc: {
    titulo: "Vendé contenido, no seguidores",
    bajada: `Subí tu portfolio y postulate a campañas de marcas que buscan videos y fotos. ${PASOS_CREADOR}`,
    boton: "Crear cuenta de creador UGC",
    tipo: "ugc",
  },
  "pagos-seguridad": {
    titulo: "Cerrá la próxima campaña con contrato y pago en el mismo lugar",
    bajada: "Las condiciones quedan escritas y la plata va directo al Mercado Pago de quien cobra.",
    boton: "Crear cuenta gratis",
  },
  "producto-comparativas": {
    titulo: "Miralo por dentro",
    bajada: "Crear la cuenta y explorar perfiles es gratis, y no hace falta tarjeta.",
    boton: "Crear cuenta gratis",
  },
};

export default function BlogCTA({ pillar, desde }: { pillar?: Pillar; desde: string }) {
  const c = POR_PILAR[pillar || "producto-comparativas"];
  return (
    <section className="cierre" aria-labelledby="cierre-titulo">
      <h2 id="cierre-titulo">{c.titulo}</h2>
      <p>{c.bajada}</p>
      <a className="btn" href={registerUrl(desde, c.tipo)}>{c.boton}</a>
    </section>
  );
}
