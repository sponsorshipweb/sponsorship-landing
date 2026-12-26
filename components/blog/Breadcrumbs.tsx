import Link from "next/link";

/** El BreadcrumbList lo emite la página (utils/schema.ts), junto con el resto de los datos. */
export default function Breadcrumbs({ items }: { items: { nombre: string; ruta: string }[] }) {
  return (
    <nav aria-label="Dónde estás" className="migas">
      <ol>
        {items.map((i) => (
          <li key={i.ruta}><Link href={i.ruta}>{i.nombre}</Link></li>
        ))}
      </ol>
    </nav>
  );
}
