import { listarAvistamientos } from '../lib/avistamientos.js'
import FormAvistamiento from './FormAvistamiento.jsx'

const formatoFecha = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'medium',
  timeZone: 'Europe/Madrid',
})

function Avistamientos({ ficha }) {
  const avistamientos = listarAvistamientos(ficha.slug)

  return (
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">
        Avistamientos ({avistamientos.length})
      </h2>
      <p className="text-slate-600">
        ¿Te has cruzado con un {ficha.nombre}? Apúntalo.
      </p>
      <FormAvistamiento raza={ficha.slug} />

      {avistamientos.length === 0 ? (
        <p className="mt-6 text-slate-600">
          Todavía nadie ha visto un {ficha.nombre}. ¡Sé el primero!
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-slate-200">
          {avistamientos.map((avistamiento) => (
            <li key={avistamiento.id} className="py-2">
              <strong>{avistamiento.nombre}</strong> en {avistamiento.lugar}
              <span className="block text-sm text-slate-600">
                {formatoFecha.format(new Date(avistamiento.fecha))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Avistamientos
