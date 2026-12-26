import type { Metadata } from "next";
import Link from "next/link";
import { registerUrl } from "@/utils/seo";

export const metadata: Metadata = {
  title: "Suscripción confirmada",
  robots: { index: false, follow: true },
};

export default function Confirmada() {
  return (
    <div className="ancho pilar">
      <header className="nota__cabeza">
        <h1>Listo, tu mail quedó confirmado</h1>
        <p className="bajada">
          Te vamos a escribir cuando haya una guía nueva, cambien los valores del mercado o haya novedades en Sponsorship. En cada mail
          tenés el link para darte de baja.
        </p>
        <a className="btn" href={registerUrl("suscripcion")}>Crear cuenta gratis</a>
      </header>
      <p className="prosa"><Link href="/">Volver a las guías</Link></p>
    </div>
  );
}
