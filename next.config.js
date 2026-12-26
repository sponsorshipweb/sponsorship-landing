/** Slugs que se fusionaron con otra guía. Se escriben SIN /blog: basePath lo agrega solo. */
const FUSIONADOS = {
  '/que-es-la-beta-privada': '/como-usar-sponsorship',
  '/como-empezar-en-sponsorship': '/como-usar-sponsorship',
  '/roadmap-lanzamientos': '/planes-y-precios-de-sponsorship',
  '/metodologia-de-test-y-metricas': '/como-medir-el-roi-de-una-campana-con-influencers',
  '/como-pasar-de-negociar-por-instagram-a-tener-un-contrato-formal': '/sponsorship-vs-whatsapp-y-excel',
  '/tag/:tag': '/',
  '/categoria/:cat': '/',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Para compilar en una PC con poca memoria libre: POCA_MEMORIA=1 npm run build
  ...(process.env.POCA_MEMORIA ? { experimental: { cpus: 1 } } : {}),

  /**
   * El blog se sirve en sponsorship.com.ar/blog, pero NO es el mismo proyecto que la app: el
   * dominio lo atiende la app (Cloudflare Pages) y un Worker de Cloudflare reenvía /blog y
   * /blog/* a este proyecto, que está en Netlify.
   *
   * basePath hace que Next genere todo (links internos, /_next/static, imágenes) ya prefijado.
   * Ojo al agregar rutas: la raíz de este proyecto ES /blog. Crear un app/blog/ acá lo publicaría
   * en /blog/blog.
   */
  basePath: '/blog',

  redirects: async () => {
    const reglas = Object.entries(FUSIONADOS).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));

    // La raíz del sitio de Netlify queda fuera de basePath y daría 404.
    reglas.push({ source: '/', destination: '/blog', basePath: false, permanent: false });

    /*
     * Una sola dirección para Google: quien entra por la de Netlify va a la definitiva. Los pedidos
     * del Worker llegan con el mismo host, pero Cloudflare les agrega la cabecera cf-worker, y por
     * eso no entran en bucle. Se prende (REDIRIGIR_ORIGEN=si) recién cuando el Worker ya funciona:
     * antes, mandaría a la gente a una dirección donde el blog todavía no está.
     */
    if (process.env.REDIRIGIR_ORIGEN === 'si') {
      reglas.unshift({
        source: '/blog/:resto*',
        has: [{ type: 'host', value: 'sponsorshipblog.netlify.app' }],
        missing: [{ type: 'header', key: 'cf-worker' }],
        destination: 'https://sponsorship.com.ar/blog/:resto*',
        basePath: false,
        permanent: true,
      });
    }
    return reglas;
  },
};

module.exports = nextConfig;
