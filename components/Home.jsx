import Link from 'next/link'
import { obtenerFichas } from '../lib/dogApi.js'

async function Home() {
  const fichas = await obtenerFichas()

  return (
    <section>
      <h1 className="text-3xl font-bold">Perrodex</h1>
      <p className="mt-2 text-slate-600">
        El catálogo de razas de perro con una ficha numerada para cada una. Ya
        hay {fichas.length} razas registradas: entra en una, mira sus fotos y
        apunta los perros que te cruces por la calle.
      </p>
      <Link
        href="/razas"
        className="mt-6 inline-block rounded-lg bg-marca px-4 py-2 font-medium text-white hover:bg-marca-oscuro focus-visible:ring-2 focus-visible:ring-marca-oscuro focus-visible:ring-offset-2"
      >
        Ver el catálogo
      </Link>
    </section>
  )
}

export default Home
