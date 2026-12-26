"use client";

import { useState, type FormEvent } from "react";
import { APP_URL } from "@/utils/seo";

type Estado = "quieto" | "enviando" | "listo";

export default function FormularioSuscripcion({ inicial }: { inicial: "marca" | "creador" }) {
  const [estado, setEstado] = useState<Estado>("quieto");
  const [error, setError] = useState("");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget));
    setEstado("enviando");
    setError("");
    try {
      // fetch no pasa por basePath: el /blog va escrito.
      const r = await fetch("/blog/api/suscripcion", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(datos),
      });
      if (r.ok) return setEstado("listo");
      setError((await r.json().catch(() => null))?.mensaje || "No pudimos anotarte. Probá de nuevo en un rato.");
    } catch {
      setError("No hay conexión. Probá de nuevo.");
    }
    setEstado("quieto");
  }

  if (estado === "listo") {
    return (
      <p role="status" className="mail__listo">
        Te mandamos un mail para confirmar. Si no lo ves en unos minutos, buscalo en spam o promociones.
      </p>
    );
  }

  return (
    <form onSubmit={enviar} className="mail__form">
      <fieldset>
        <legend>Me interesa como</legend>
        <label><input type="radio" name="publico" value="marca" defaultChecked={inicial === "marca"} /> Marca</label>
        <label><input type="radio" name="publico" value="creador" defaultChecked={inicial === "creador"} /> Creador</label>
      </fieldset>
      <label htmlFor="mail-campo">Tu mail</label>
      <div className="mail__fila">
        <input id="mail-campo" name="email" type="email" autoComplete="email" required maxLength={254}
          placeholder="nombre@correo.com" aria-describedby="mail-estado mail-nota" />
        <button className="btn" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando" : "Suscribirme"}</button>
      </div>
      <input className="saltar" name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p id="mail-estado" role="alert" className="mail__error">{error}</p>
      <p id="mail-nota" className="mail__nota">
        Te das de baja cuando quieras, desde cualquier mail. <a href={`${APP_URL}/privacidad`}>Política de privacidad</a>
      </p>
    </form>
  );
}
