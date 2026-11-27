'use client';

/**
 * Botón del ojo para mostrar u ocultar una contraseña.
 * - type="button": no envía el formulario.
 * - onMouseDown preventDefault: al hacer clic el cursor se queda en el campo.
 * - Sin data-flujo: el recorrido con Enter lo salta (va al siguiente campo).
 */
export function BotonVerClave({ visible, alCambiar }: { visible: boolean; alCambiar: () => void }) {
  return (
    <button
      type="button"
      onClick={alCambiar}
      onMouseDown={(e) => e.preventDefault()}
      aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      aria-pressed={visible}
      title={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r text-cafe hover:text-cafe-oscuro"
    >
      {visible ? (
        // Ojo tachado: la contraseña está visible, clic para ocultarla
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 8.6 3.7 9.8 7-0.5 1.4-1.4 2.8-2.6 4" />
          <path d="M6.6 6.6C4.5 8 3 10 2.2 12c1.2 3.3 4.8 7 9.8 7 1.6 0 3-0.4 4.3-1" />
        </svg>
      ) : (
        // Ojo abierto: la contraseña está oculta, clic para verla
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.2 12C3.4 8.7 7 5 12 5s8.6 3.7 9.8 7c-1.2 3.3-4.8 7-9.8 7s-8.6-3.7-9.8-7z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  );
}
