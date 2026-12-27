# Publicar el blog en sponsorship.com.ar/blog

**Publicado el 26/12/2026** (pasos 1 a 5 hechos, salvo Bing). Para actualizarlo alcanza con subir a `master`.

El orden importa. No hay que publicar la app de nuevo: solo el blog y el Worker.

## 0. Verlo en tu PC

```
cd D:\Sponsorship\Sponsorship-JAVA
npm run build
npx next start -p 3100
```

Se abre en http://localhost:3100/blog

## 1. Netlify: la dirección definitiva

app.netlify.com, sitio del blog, **Site configuration**, **Environment variables**, **Add a variable**:

- Key: `NEXT_PUBLIC_SITE_URL`
- Value: `https://sponsorship.com.ar/blog`

Va antes de subir el código, porque se lee al compilar.

## 2. Subir la rama

La rama es `blog/relanzamiento-2027`. Al unirla con la principal, Netlify publica solo. Comprobar
que https://sponsorshipblog.netlify.app/blog abra con el diseño nuevo.

## 3. Cloudflare: el Worker

dash.cloudflare.com, **Workers y Pages**, **Crear**, Worker, nombre `blog-proxy`. Pegar el contenido de
`D:\Codigo\_ia\front\cloudflare\blog-proxy.worker.js` y desplegar. En **Dominios y rutas** agregar dos:

- `sponsorship.com.ar/blog*` (con asterisco: sin él, `/blog?utm_source=…` abre la app)
- `sponsorship.com.ar/blog/*`

Comprobar https://sponsorship.com.ar/blog y que https://sponsorship.com.ar/auth/login siga igual.

## 4. Netlify: una sola dirección

Recién cuando el paso 3 funciona, agregar la variable `REDIRIGIR_ORIGEN` con valor `si` y volver a
desplegar. Desde ahí, quien entre por la dirección de Netlify va a la definitiva.

## 5. Search Console

En la propiedad de sponsorship.com.ar, **Sitemaps**, enviar `blog/sitemap.xml`.

**Bing:** hecho el 27/12/2026 en bing.com/webmasters, con sponsorship.web@gmail.com. Están el sitemap y el
pedido de lectura de la portada y las 43 páginas. Ese día Bing tenía la portada del 24/12, anterior a la
versión nueva, y ninguna página del blog. Se revisa en "URL Inspection".

Cada vez que se publica algo nuevo, `node scripts/avisar-buscadores.mjs` le avisa a Bing sin necesitar
cuenta. A Google le alcanza con el sitemap.

## 6. Suscripción por mail (Brevo)

El formulario le pega directo al servidor de la app, que tiene la clave de Brevo y la IP autorizada.
Netlify no guarda ninguna clave. Está apagado hasta que existan las tres cosas, en este orden:

1. El servidor de la app publicado con `POST /auth/suscripcion-blog`. Recibe
   `{ email, publico: "marca" | "creador", sitio }` (`sitio` es un campo trampa para robots) y contesta 200,
   o un error con `{ mensaje }` para mostrarle a la persona.
2. La plantilla 14 de Brevo activa, con el botón apuntando a `{{ params.DOIurl }}`.
3. En Netlify, `SUSCRIPCION_URL` = `https://api.sponsorship.com.ar/auth/suscripcion-blog`, y volver a desplegar.

La persona entra a la lista (10 marcas, 11 creadores) al tocar el link del mail y cae en
`/blog/suscripcion-confirmada`. Conviene probarlo una vez por mes: nadie recibe un aviso si deja de andar.
Para apagarlo, borrar la variable y volver a desplegar.

## Opcional: robots de entrenamiento

Los buscadores de ChatGPT, Claude y Perplexity ya entran (probado el 25/12/2026). Cloudflare
bloquea los que juntan texto para entrenar modelos (GPTBot y ClaudeBot). Se cambia en Cloudflare,
en la sección de robots de IA. No hace falta para aparecer en las búsquedas.

## Estadísticas

Tag Manager solo carga si existe `NEXT_PUBLIC_GTM_ID`. La política de privacidad promete pedir
permiso antes de activar estadísticas: no ponerla hasta tener ese aviso.

## Al agregar o cambiar una guía

Se edita `content/blog/*.mdx` y se corre `node scripts/imagenes-compartir.mjs`. Los precios de los
planes están en `utils/planes.ts` y nombrados en las guías: el 1/7/2027 cambian Medio y Pro.
