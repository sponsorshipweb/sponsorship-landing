"use client";

import { useEffect, useState } from "react";

/** La cotización con la que la app fija los precios en pesos. Es pública y no lleva datos. */
const API = "https://api.sponsorship.com.ar/auth/legal";

export function useDolar(): number | null {
  const [valor, setValor] = useState<number | null>(null);
  useEffect(() => {
    let vivo = true;
    fetch(API, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const n = Number(d?.usdArsRate);
        if (vivo && n > 0) setValor(n);
      })
      .catch(() => {
        /* sin cotización se muestran los planes en dólares */
      });
    return () => {
      vivo = false;
    };
  }, []);
  return valor;
}

export const pesos = (n: number) =>
  `$ ${new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(Math.round(n))}`;

/** Lo que se escribe en un campo de plata, a número. */
export const aNumero = (t: string) => Number(t.replace(/\D/g, "").slice(0, 12)) || 0;
export const conPuntos = (t: string) => {
  const n = aNumero(t);
  return n ? new Intl.NumberFormat("es-AR").format(n) : "";
};
