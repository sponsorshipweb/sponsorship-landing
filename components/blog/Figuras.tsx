/**
 * Dibujos de las notas. Muestran cómo funciona algo, con datos marcados como ejemplo: no son
 * capturas ni casos reales.
 */
function Fraccionado() {
  const filas = [
    ["Reel 1", "Confirmada", "Se paga", "ok"],
    ["Historia", "Confirmada", "Se paga", "ok"],
    ["Reel 2", "En revisión", "Espera la confirmación", ""],
  ];
  return (
    <figure className="figura">
      <div className="ficha">
        <p className="ficha__titulo">Contrato de ejemplo: 3 publicaciones, pago fraccionado</p>
        <ol className="ficha__filas">
          {filas.map(([a, b, c, ok]) => (
            <li key={a} data-ok={ok || undefined}>
              <span>{a}</span>
              <span>{b}</span>
              <span className="num">{c}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption>Cada pago se genera después de que se confirma esa publicación, no antes.</figcaption>
    </figure>
  );
}

function Versiones() {
  return (
    <figure className="figura">
      <div className="ficha">
        <p className="ficha__titulo">Negociación de ejemplo</p>
        <ol className="ficha__filas ficha__filas--tres">
          <li><span>Oferta de la marca</span><span>2 reels</span><span className="num">$ 300.000</span></li>
          <li><span>Contraoferta</span><span>2 reels, uso en anuncios 3 meses</span><span className="num">$ 420.000</span></li>
          <li data-ok="ok"><span>Acuerdo</span><span>2 reels, uso en anuncios 1 mes</span><span className="num">$ 360.000</span></li>
        </ol>
      </div>
      <figcaption>Cambia el precio porque cambia lo que se entrega. Los montos son un ejemplo.</figcaption>
    </figure>
  );
}

function UgcOInfluencer() {
  return (
    <figure className="figura">
      <div className="caminos">
        <div>
          <strong>Influencer</strong>
          <p>Graba y publica en <b>su</b> cuenta.</p>
          <p className="caminos__valor">La marca paga contenido y llegada.</p>
        </div>
        <div>
          <strong>Creador UGC</strong>
          <p>Graba y entrega el archivo. Lo publica <b>la marca</b>.</p>
          <p className="caminos__valor">La marca paga contenido.</p>
        </div>
      </div>
      <figcaption>La diferencia está en quién publica.</figcaption>
    </figure>
  );
}

const TODAS = { fraccionado: Fraccionado, versiones: Versiones, ugc: UgcOInfluencer };

export default function Figura({ tipo }: { tipo: keyof typeof TODAS }) {
  const F = TODAS[tipo];
  return F ? <F /> : null;
}
