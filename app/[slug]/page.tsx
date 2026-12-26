import type { Metadata } from "next";
import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getAllSlugs, getPostBySlug, getRelated, getTitulos, PILLAR_LABELS } from "@/utils/mdx";
import { APP_URL, absUrl, fechaLarga, registerUrl } from "@/utils/seo";
import { articulo, migas, preguntas } from "@/utils/schema";
import { imagenDe } from "@/utils/og";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import PostFaq from "@/components/blog/PostFaq";
import BlogCTA from "@/components/blog/BlogCTA";
import Lista from "@/components/blog/Lista";
import Suscripcion from "@/components/blog/Suscripcion";
import Figura from "@/components/blog/Figuras";
import { BotonCopiar, Plantilla } from "@/components/blog/Copiar";
import Calculadora from "@/components/herramientas/Calculadora";
import Cotizador from "@/components/herramientas/Cotizador";

export const dynamicParams = false;
export const generateStaticParams = () => getAllSlugs().map((slug) => ({ slug }));

type Props = { params: { slug: string } };

/** Los links de las notas se escriben /slug: next/link agrega el /blog y un <a> pelado no. */
function A({ href = "", children, ...resto }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  const afuera = /^https?:/.test(href) && !href.startsWith(APP_URL);
  return (
    <a href={href} {...resto} {...(afuera ? { target: "_blank", rel: "noopener" } : {})}>{children}</a>
  );
}

const Tabla = ({ children }: { children?: ReactNode }) => (
  <div className="tabla" tabIndex={0} role="region" aria-label="Tabla"><table>{children}</table></div>
);

const COMPONENTES = { a: A, table: Tabla, Calculadora, Cotizador, Figura, Plantilla };

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  const title = post.ogTitle || post.title;
  const description = post.ogDescription || post.excerpt;
  const images = [{ url: absUrl(imagenDe(post.slug)), width: 1200, height: 630 }];
  return {
    // Google corta cerca de los 60 caracteres: si el título ya es largo, va sin " | Sponsorship".
    title: title.length > 48 ? { absolute: title } : title,
    description,
    alternates: { canonical: absUrl(post.url) },
    openGraph: {
      type: "article",
      siteName: "Sponsorship",
      locale: "es_AR",
      title,
      description,
      url: absUrl(post.url),
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default function Nota({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post || !post.pillar) notFound();

  const pilar = PILLAR_LABELS[post.pillar];
  const url = absUrl(post.url);
  const camino = [
    { nombre: "Blog", ruta: "/" },
    { nombre: pilar, ruta: `/pilar/${post.pillar}` },
  ];
  const titulos = getTitulos(post.content);

  return (
    <div className="ancho nota">
      <JsonLd
        nodos={[
          articulo(post, pilar, imagenDe(post.slug)),
          migas([...camino, { nombre: post.title, ruta: post.url }]),
          ...preguntas(post.faq),
        ]}
      />

      <header className="nota__cabeza">
        <Breadcrumbs items={camino} />
        <h1>{post.title}</h1>
        <p className="nota__datos">
          Equipo de Sponsorship · Actualizado el{" "}
          <time dateTime={post.updated || post.date}>{fechaLarga(post.updated || post.date)}</time> ·{" "}
          {post.readingTime}
        </p>
      </header>

      {post.tldr && (
        <section className="corta" aria-label="Respuesta corta">
          {/* Solo si es un dato: plata, porcentaje o cantidad de seguidores. */}
          {post.cifra && /[$%]|USD|\bmil\b/.test(post.cifra) && (
            <p className="corta__cifra"><span className="num">{post.cifra}</span>{post.cifraDe}</p>
          )}
          <p className="corta__texto">{post.tldr}</p>
        </section>
      )}

      <div className="nota__columnas">
        <div className="nota__cuerpo">
          <article className="prosa">
            <MDXRemote
              source={post.content}
              components={COMPONENTES}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
            />
          </article>

          <BlogCTA pillar={post.pillar} desde={post.slug} />

          {post.faq && <PostFaq items={post.faq} />}

          {post.fuentes && post.fuentes.length > 0 && (
            <section className="fuentes" aria-labelledby="fuentes-titulo">
              <h2 id="fuentes-titulo">Fuentes</h2>
              <ul>
                {post.fuentes.map((f) => (
                  <li key={f.url}>
                    <a href={f.url} target="_blank" rel="noopener">{f.nombre}</a>
                    {f.fecha ? `, ${fechaLarga(f.fecha)}` : ""}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="compartir">
            <a
              className="btn btn--borde"
              target="_blank"
              rel="noopener"
              href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`}
            >
              Enviar por WhatsApp
            </a>
            <BotonCopiar texto={url}>Copiar el link</BotonCopiar>
          </div>
        </div>

        <aside className="indice">
          {titulos.length > 2 && (
            <nav aria-label="En esta guía">
              <strong>En esta guía</strong>
              <ol>
                {titulos.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.texto}</a></li>)}
              </ol>
            </nav>
          )}
          <p className="indice__cuenta">
            Crear la cuenta en Sponsorship es gratis.{" "}
            <a href={registerUrl(`${post.slug}-indice`)}>Crear cuenta</a>
          </p>
        </aside>
      </div>

      <Suscripcion pillar={post.pillar} />

      <section className="seguir" aria-labelledby="seguir-titulo">
        <h2 id="seguir-titulo">Seguí con estas</h2>
        <Lista posts={getRelated(post.slug, 3)} />
      </section>
    </div>
  );
}
