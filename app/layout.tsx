import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";
import { JetBrains_Mono, Montserrat } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import Logo from "@/components/Logo";
import Tema from "@/components/Tema";
import { SCRIPT_TEMA } from "@/utils/tema";
import { APP_URL, LOGIN_URL, SITE_URL, absUrl, registerUrl } from "@/utils/seo";
import { organizacion, sitio } from "@/utils/schema";
import "@/app/css/style.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--fuente", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--fuente-num", display: "swap" });

/**
 * Google Tag Manager carga solo si está la variable, igual que en la app. La política de
 * privacidad dice que antes de activar estadísticas se pide permiso: mientras eso no esté
 * resuelto, la variable va vacía.
 */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const TITULO = "Blog de Sponsorship: guías de publicidad con influencers en Argentina";
const DESCRIPCION =
  "Cuánto se cobra, qué tiene que decir el contrato y cómo se paga una campaña con influencers " +
  "o creadores UGC en Argentina. Guías, plantillas y calculadoras gratis.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ECECE9" },
    { media: "(prefers-color-scheme: dark)", color: "#36363C" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITULO, template: "%s | Sponsorship" },
  description: DESCRIPCION,
  // Absoluto y no "/": Next resuelve una ruta con barra contra el ORIGEN, y un canonical relativo
  // declararía la home de la app como la versión canónica del blog.
  alternates: {
    canonical: absUrl("/"),
    types: { "application/rss+xml": absUrl("/rss.xml") },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    siteName: "Sponsorship",
    locale: "es_AR",
    url: absUrl("/"),
    title: TITULO,
    description: DESCRIPCION,
    images: [{ url: absUrl("/og/portada.png"), width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" className={`${montserrat.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
        <JsonLd nodos={[organizacion, sitio]} />
      </head>
      <body>
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
        <a className="saltar" href="#contenido">Saltar al contenido</a>

        <header className="cabecera">
          <div className="ancho cabecera__fila">
            {/* La marca lleva a la app: la home del dominio es de ella. basePath no toca las absolutas. */}
            <a href={APP_URL} className="marca" aria-label="Sponsorship, ir a la página principal">
              <Logo size={32} />
              <span>SPONSOR<b>SHIP</b></span>
            </a>
            <nav aria-label="Principal" className="cabecera__nav">
              <Link href="/">Blog</Link>
              <Link href="/pilar/marcas">Marcas</Link>
              <Link href="/pilar/influencers">Creadores</Link>
              <Link href="/calculadora-de-comision">Calculadora</Link>
              <Link href="/cotizador-ugc">Cotizador</Link>
            </nav>
            <div className="cabecera__acciones">
              <Tema />
              <a className="cabecera__ingresar" href={LOGIN_URL}>Ingresar</a>
              <a className="btn btn--chico" href={registerUrl("cabecera")}>Crear cuenta</a>
            </div>
          </div>
        </header>

        <main id="contenido">{children}</main>

        <footer className="pie">
          <div className="ancho pie__grilla">
            <div>
              <p className="marca"><span>SPONSOR<b>SHIP</b></span></p>
              <p>Campañas entre marcas y creadores, con contrato y pago por Mercado Pago. Hecho en Argentina.</p>
            </div>
            <nav aria-label="Guías">
              <strong>Guías</strong>
              <Link href="/pilar/marcas">Para marcas</Link>
              <Link href="/pilar/influencers">Para influencers</Link>
              <Link href="/pilar/ugc">Para creadores UGC</Link>
              <Link href="/pilar/pagos-seguridad">Pagos y contratos</Link>
            </nav>
            <nav aria-label="Sponsorship">
              <strong>Sponsorship</strong>
              <Link href="/como-usar-sponsorship">Cómo funciona</Link>
              <Link href="/planes-y-precios-de-sponsorship">Planes y precios</Link>
              <a href={registerUrl("pie")}>Crear cuenta</a>
              <a href="mailto:sponsorship.web@gmail.com">sponsorship.web@gmail.com</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
