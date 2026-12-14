// Capa de servicio del navegador: el componente no conoce los detalles de la red
export async function enviarAvistamiento(datos) {
  let respuesta
  try {
    respuesta = await fetch('/api/avistamientos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    })
  } catch {
    return {
      ok: false,
      mensaje: 'No hay conexión. Revisa la red y vuelve a guardar.',
    }
  }
  if (respuesta.ok) return { ok: true }

  // Si el servidor no manda JSON se queda el mensaje genérico
  const cuerpo = await respuesta.json().catch(() => ({}))
  return {
    ok: false,
    mensaje: cuerpo.error ?? `Error ${respuesta.status}. Vuelve a guardar.`,
    campos: cuerpo.campos ?? {},
  }
}
