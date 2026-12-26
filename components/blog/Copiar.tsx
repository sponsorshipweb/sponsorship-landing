"use client";

import { useRef, useState, type ReactNode } from "react";

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false; // portapapeles bloqueado: el texto queda a la vista para copiarlo a mano
  }
}

export function BotonCopiar({ texto, children }: { texto: string; children: ReactNode }) {
  const [listo, setListo] = useState(false);
  return (
    <button
      type="button"
      className="btn btn--borde"
      onClick={async () => {
        if (await copiar(texto)) {
          setListo(true);
          setTimeout(() => setListo(false), 2000);
        }
      }}
    >
      {listo ? "Copiado" : children}
    </button>
  );
}

/** Un texto listo para usar (brief, mensaje, cláusulas), con su botón para copiarlo. */
export function Plantilla({ titulo, children }: { titulo: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [listo, setListo] = useState(false);
  return (
    <section className="plantilla" aria-label={titulo}>
      <header>
        <strong>{titulo}</strong>
        <button
          type="button"
          className="btn btn--borde"
          onClick={async () => {
            if (await copiar(ref.current?.innerText.trim() || "")) {
              setListo(true);
              setTimeout(() => setListo(false), 2000);
            }
          }}
        >
          {listo ? "Copiado" : "Copiar"}
        </button>
      </header>
      <div ref={ref}>{children}</div>
    </section>
  );
}
