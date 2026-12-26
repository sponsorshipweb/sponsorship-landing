import Link from "next/link";
import type { PostMeta } from "@/utils/mdx";

/** Una guía en una lista: el título y de qué trata. */
export default function Lista({ posts, titulo = "h3" }: { posts: PostMeta[]; titulo?: "h2" | "h3" | "h4" }) {
  const T = titulo;
  return (
    <ul className="lista">
      {posts.map((p) => (
        <li key={p.slug} data-buscar={`${p.title} ${p.excerpt}`.toLowerCase()}>
          <Link href={p.url} className="fila">
            <T className="fila__titulo">{p.title}</T>
            <span className="fila__bajada">{p.excerpt}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
