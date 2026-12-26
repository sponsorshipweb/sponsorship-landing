/** Isotipo de Sponsorship, el mismo dibujo que usa la app, en vectorial. */
export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="290 175 1050 775" aria-hidden="true" focusable="false">
      <g stroke="#1D1D1F" strokeWidth="12" strokeLinejoin="miter">
        <path d="M617 464 302 685l318 257V841h215c97 0 174-78 174-176V566H617z" fill="#fff" />
        <path d="M1009 290H795c-98 0-178 78-178 176v99h392v99l315-241-315-236z" fill="#fff" />
      </g>
      <path d="M617 472 312 685l302 244V835h62L812 571H617z" fill="#FFD640" />
      <path d="M957 296h58V199l299 224-299 229V560H818z" fill="#FFD640" />
    </svg>
  );
}
