"use client";

import { useState, type FormEvent } from "react";
import { APP_URL } from "@/utils/seo";

type Estado = "quieto" | "enviando" | "listo";

export default function FormularioSuscripcion({ url, inicial }: { url: string; inicial: "marca" | "creador" }) {
  const [estado, setEstado] = useState<Estado>("quieto");
  const [error, setError] = useState("");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget));
    setEstado("enviando");
    setError("");
    try {
      // Directo del navegador al servidor de la app: el límite de pedidos es por IP de cada persona.
      const r = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(datos),
        signal: AbortSignal.timeout(15000),
      });
      if (r.ok) return setEstado("listo");
      if (r.status === 429) setError("Hubo muchos intentos seguidos. Esperá un minuto y probá de nuevo.");
      else setError((await r.json().catch(() => null))?.mensaje || "No pudimos anotarte. Probá de nuevo en un rato.");
    } catch {
      setError("No pudimos conectarnos. Revisá tu conexión y probá de nuevo.");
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
