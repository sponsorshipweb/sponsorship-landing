import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";
import { Montserrat } from "next/font/google";
import Logo from "@/components/Logo";
import { SITE_URL, APP_URL, REGISTER_URL, ORG_DESCRIPTION, absUrl } from "@/utils/seo";
import "@/app/css/style.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

/**
 * Contenedor de Google Tag Manager.
 *
 * Va aca aunque la app tambien lo cargue: para el usuario /blog es el mismo dominio, pero el
 * HTML de esa ruta lo genera ESTE proyecto, no la app. El snippet de la app no llega hasta
 * aca. Es el mismo contenedor en los dos lados —GA4, el pixel de Meta y Clarity se configuran
 * una sola vez adentro de GTM y corren en ambos.
 */
const GTM_ID = "GTM-WD5SJ986";

export const viewport: Viewport = {
  themeColor: "#1C1C1C",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Blog de Sponsorship — Guías para marcas y creadores",
    template: "%s | Blog de Sponsorship",
  },
  description:
    "Guías, metodología y actualizaciones de producto para marcas y creadores que trabajan " +
    "campañas de publicidad en Argentina.",
  // Absoluto y no "/": metadataBase incluye el /blog, y Next resuelve una ruta que empieza
  // con barra contra el ORIGEN, no contra el path. Un canonical relativo aca declararia
  // sponsorship.com.ar/ —la home de la app— como la version canonica del blog.
  alternates: { canonical: absUrl("/") },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Sponsorship",
    locale: "es_AR",
    url: absUrl("/"),
    title: "Blog de Sponsorship — Guías para marcas y creadores",
    description:
      "Guías, metodología y actualizaciones de producto para marcas y creadores que trabajan " +
      "campañas de publicidad en Argentina.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog de Sponsorship — Guías para marcas y creadores",
    description:
      "Guías, metodología y actualizaciones de producto para marcas y creadores que trabajan " +
      "campañas de publicidad en Argentina.",
  },
};

/**
 * Organization + WebSite, una sola vez para todo el blog en vez de repetirse por articulo.
 *
 * La descripcion sale de ORG_DESCRIPTION y tiene que coincidir palabra por palabra con el
 * llms.txt y con la portada, que viven en el proyecto de la app.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${APP_URL}/#organization`,
      name: "Sponsorship",
      url: APP_URL,
      description: ORG_DESCRIPTION,
      areaServed: { "@type": "Country", name: "Argentina" },
    },
    {
      "@type": "WebSite",
      "@id": `${absUrl("/")}#website`,
      name: "Blog de Sponsorship",
      url: absUrl("/"),
      inLanguage: "es-AR",
      publisher: { "@id": `${APP_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Fallback de GTM para navegadores sin JavaScript. HTML plano, no next/script. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>

        <header className="site-nav">
          <div className="container site-nav__inner">
            {/*
              La marca lleva a la app, no al blog: la home del dominio es de la app y este
              proyecto solo es dueño de /blog. Es un enlace absoluto a proposito —basePath no
              toca las URLs absolutas, que es justo lo que queremos.
            */}
            <a href={APP_URL} className="site-nav__brand" aria-label="Sponsorship — inicio">
              <Logo size={30} />
              <span className="site-nav__wordmark">SPONSORSHIP</span>
            </a>
            <nav aria-label="Principal" className="site-nav__links">
              {/* href="/" es la portada del blog: basePath lo convierte en /blog. */}
              <Link href="/">Blog</Link>
              <a className="btn" href={REGISTER_URL}>
                Crear cuenta
              </a>
            </nav>
          </div>
        </header>

        <div id="contenido">{children}</div>

        <footer className="footer">
          <div className="container">
            <p className="tiny muted">
              © {new Date().getFullYear()} Sponsorship — Hecho en Argentina ·{" "}
              <Link className="priv" href="/">
                Blog
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
