// En globalThis y no en un array del módulo: Next.js carga por separado las páginas
// y el Route Handler, y cada uno tendría su copia. Se pierde al reiniciar el servidor.
globalThis.avistamientos ??= []

// Tope para que la memoria no crezca sin fin: se olvidan los más antiguos
const MAX_AVISTAMIENTOS = 200

export function listarAvistamientos(raza) {
  return globalThis.avistamientos.filter(
    (avistamiento) => avistamiento.raza === raza,
  )
}

export function crearAvistamiento({ raza, nombre, lugar }) {
  const nuevo = {
    id: crypto.randomUUID(),
    raza,
    nombre,
    lugar,
    fecha: new Date().toISOString(),
  }
  globalThis.avistamientos.unshift(nuevo)
  globalThis.avistamientos.length = Math.min(
    globalThis.avistamientos.length,
    MAX_AVISTAMIENTOS,
  )
  return nuevo
}
