"use client";

import { useState } from "react";

const limpiar = (t: string) => t.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

/**
 * Filtra las guías de la portada sin salir de la página. Trabaja sobre el HTML ya publicado: sin
 * JavaScript están todas a la vista, que es también lo que lee Google.
 */
export default function Buscador() {
  const [vacio, setVacio] = useState(false);

  function filtrar(valor: string) {
    const palabras = limpiar(valor).split(/\s+/).filter(Boolean);
    let hay = 0;
    // Mientras se busca se muestran todas, también las que el celular deja detrás de "Ver las N".
    document.querySelector(".guias")?.toggleAttribute("data-buscando", palabras.length > 0);
    document.querySelectorAll<HTMLElement>("[data-grupo]").forEach((grupo) => {
      let enGrupo = 0;
      grupo.querySelectorAll<HTMLElement>("[data-buscar]").forEach((li) => {
        const texto = limpiar(li.dataset.buscar || "");
        const va = palabras.every((p) => texto.includes(p));
        li.hidden = !va;
        if (va) enGrupo++;
      });
      grupo.hidden = enGrupo === 0;
      hay += enGrupo;
    });
    setVacio(hay === 0);
  }

  return (
    <div className="buscador" role="search">
      <label htmlFor="buscar">Buscar una guía</label>
      <input id="buscar" type="search" placeholder="Por ejemplo: contrato, canje, UGC" onChange={(e) => filtrar(e.target.value)} />
      <p role="status" className="buscador__vacio">
        {vacio ? "No hay guías con esas palabras. Probá con una sola." : ""}
      </p>
    </div>
  );
}
