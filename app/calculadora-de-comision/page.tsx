import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import PostFaq from "@/components/blog/PostFaq";
import JsonLd from "@/components/JsonLd";
import Calculadora from "@/components/herramientas/Calculadora";
import { absUrl } from "@/utils/seo";
import { herramienta, migas, preguntas } from "@/utils/schema";

const RUTA = "/calculadora-de-comision";
const TITULO = "Calculadora de comisión de Sponsorship";
const DESCRIPCION =
  "Poné cuánto cobrás por mes en campañas y mirá cuánto te queda con cada plan, con la comisión y el precio del plan descontados.";

export const metadata: Metadata = {
  title: "Calculadora de comisión: cuánto te queda por campaña",
  description: DESCRIPCION,
  alternates: { canonical: absUrl(RUTA) },
  openGraph: {
    title: TITULO, description: DESCRIPCION, url: absUrl(RUTA), locale: "es_AR", siteName: "Sponsorship",
    images: [{ url: absUrl("/og/calculadora-de-comision.png"), width: 1200, height: 630 }],
  },
};

const FAQ = [
  {
    q: "¿Quién paga la comisión de Sponsorship?",
    a: "Quien cobra. Se descuenta de lo que recibe el creador y depende del plan que tenga: 10% en Básico, 7% en Medio y 5% en Pro.",
  },
  {
    q: "¿Desde cuánto conviene el plan Pro?",
    a: "Mirando solo la comisión, con los precios de lanzamiento, Pro le gana a Básico desde USD 780 cobrados por mes y le gana a Medio desde USD 1.200. Por debajo de eso, conviene si vas a usar las estadísticas avanzadas o postularte a novedades sin límite.",
  },
  {
    q: "¿La calculadora incluye el costo de Mercado Pago?",
    a: "No. Ese costo lo define Mercado Pago según tu cuenta y es aparte de la comisión de Sponsorship.",
  },
];

export default function Pagina() {
  const camino = [{ nombre: "Blog", ruta: "/" }];
  return (
    <div className="ancho pilar">
      <JsonLd nodos={[herramienta(TITULO, DESCRIPCION, RUTA), migas([...camino, { nombre: TITULO, ruta: RUTA }]), ...preguntas(FAQ)]} />
      <header className="nota__cabeza">
        <Breadcrumbs items={camino} />
        <h1>¿Cuánto te queda después de la comisión?</h1>
        <p className="bajada">
          Pagar un plan baja la comisión. Acá ves desde qué monto esa diferencia cubre el precio.
        </p>
      </header>
      <div className="uso">
        <Calculadora desde="calculadora" />
        <div className="prosa">
          <h2>Cómo leer el resultado</h2>
          <p>
            La cuenta es lo que cobrás, menos la comisión, menos el precio del plan. Si un plan
            dice “No conviene”, su precio es mayor que lo que te quedaría.
          </p>
          <p>
            La plata no es lo único que cambia. Medio suma estadísticas de redes en cualquier perfil.
            Pro suma estadísticas avanzadas y novedades sin límite. El detalle está
            en <Link href="/planes-y-precios-de-sponsorship">planes y precios</Link>.
          </p>
          <p>
            Si querés calcular cuánto pedir por un trabajo, usá
            el <Link href="/cotizador-ugc">cotizador</Link>.
          </p>
        </div>
      </div>
      <PostFaq items={FAQ} />
    </div>
  );
}
