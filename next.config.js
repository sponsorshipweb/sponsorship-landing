/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  /**
   * El blog se sirve en sponsorship.com.ar/blog, pero NO es el mismo proyecto que la app:
   * el dominio lo atiende la app (React/Vite en Vercel) y un rewrite en su vercel.json
   * reenvia /blog y /blog/* puertas adentro a este proyecto.
   *
   * basePath hace que Next genere TODO —links internos, /_next/static, imagenes, sitemap—
   * ya prefijado con /blog. Sin esto una sola regla de rewrite no alcanzaria: los assets
   * saldrian pidiendo /_next/... a la raiz del dominio, donde vive la app, y el blog se veria
   * sin estilos ni JavaScript.
   *
   * Ojo al agregar rutas: la raiz de este proyecto ES /blog. El indice del blog es app/page.tsx
   * y un articulo es app/[slug]/page.tsx. Crear un app/blog/ aca lo publicaria en /blog/blog.
   */
  basePath: '/blog',

  redirects: async () => [
    /**
     * Slug viejo -> nuevo. La ruta se escribe SIN /blog: basePath se lo agrega solo a source
     * y a destination. Escribirla con /blog daria /blog/blog/que-es-la-beta-privada.
     */
    {
      source: '/que-es-la-beta-privada',
      destination: '/como-empezar-en-sponsorship',
      permanent: true,
    },
  ],
};

module.exports = nextConfig;
