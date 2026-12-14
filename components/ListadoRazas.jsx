import { obtenerFichas } from '../lib/dogApi.js'
import TarjetaRaza from './TarjetaRaza.jsx'

export const metadata = { title: 'Razas · Perrodex' }

async function ListadoRazas() {
  const fichas = await obtenerFichas()

  return (
    <>
      <h1 className="text-3xl font-bold">Todas las razas</h1>
      <p className="mt-2 text-slate-600">{fichas.length} fichas registradas.</p>
      {fichas.length === 0 ? (
        <p className="mt-6">
          La Dog API no ha devuelto ninguna raza. Prueba más tarde.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {fichas.map((ficha) => (
            <li key={ficha.slug}>
              <TarjetaRaza ficha={ficha} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default ListadoRazas
