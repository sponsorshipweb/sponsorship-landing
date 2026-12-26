import Link from "next/link";

export default function NoEsta() {
  return (
    <div className="ancho pilar">
      <header className="nota__cabeza">
        <h1>Esa guía no está</h1>
        <p className="bajada">Puede que haya cambiado de dirección. En la portada están todas, con un buscador.</p>
        <p><Link className="btn" href="/">Ver todas las guías</Link></p>
      </header>
    </div>
  );
}
