import { obtenerFotos } from '../lib/dogApi.js'

// Va aparte para cargarse dentro de un Suspense: la ficha se ve antes que las fotos
async function GaleriaFotos({ slug, nombre }) {
  let fotos
  try {
    fotos = await obtenerFotos(slug)
  } catch {
    // Sin fotos la ficha sigue sirviendo: se avisa aquí en vez de tirar la página
    return (
      <p role="alert" className="text-red-700">
        No se han podido cargar las fotos. Recarga para reintentar.
      </p>
    )
  }

  if (fotos.length === 0) {
    return (
      <p className="text-slate-600">No hay fotos de esta raza ahora mismo.</p>
    )
  }

  return (
    <ul className="grid grid-cols-2 gap-2">
      {fotos.map((url, indice) => (
        <li key={url}>
          <img
            src={url}
            loading="lazy"
            alt={`${nombre}, foto ${indice + 1} de ${fotos.length}`}
            className="aspect-square w-full rounded-lg object-cover"
          />
        </li>
      ))}
    </ul>
  )
}

export default GaleriaFotos
