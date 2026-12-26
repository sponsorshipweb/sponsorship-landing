"use client";

import { CLAVE_TEMA } from "@/utils/tema";

export default function Tema() {
  function cambiar() {
    const html = document.documentElement;
    const claro = html.dataset.theme !== "light";
    html.dataset.theme = claro ? "light" : "dark";
    try {
      localStorage.setItem(CLAVE_TEMA, claro ? "claro" : "oscuro");
    } catch {
      /* sin almacenamiento: dura lo que dura la página */
    }
  }
  return (
    <button type="button" className="tema" onClick={cambiar} aria-label="Cambiar entre modo claro y oscuro">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
    </button>
  );
}
