import { ALTO, ANCHO, ANILLO, CAJA, LETRAS } from "@/components/marca-trazos";

/** Logotipo «Centi°x»: las letras en el color del texto y la o hecha anillo de grado. */
export function Marca({ size = 28, oscuro = false }: { size?: number; oscuro?: boolean }) {
  // `size` sigue siendo el cuerpo de letra de antes: el dibujo mide 0,72 de alto por cada unidad.
  const alto = (size * ALTO) / 100;
  return (
    <span className={`gx-marca${oscuro ? " oscuro" : ""}`} role="img" aria-label="Centiox">
      <svg viewBox={CAJA} width={(alto * ANCHO) / ALTO} height={alto} aria-hidden="true" focusable="false">
        <path d={LETRAS} fill="currentColor" />
        <circle className="gx-anillo" cx={ANILLO.cx} cy={ANILLO.cy} r={ANILLO.r} fill="none" strokeWidth={ANILLO.grueso} />
      </svg>
    </span>
  );
}
