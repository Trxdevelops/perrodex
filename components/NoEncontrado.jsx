import Link from 'next/link'

function NoEncontrado() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold">Aquí no hay ningún perro</h1>
      <p className="mt-2 text-slate-600">
        No hay ninguna raza ni página con esa dirección.
      </p>
      <Link
        href="/razas"
        className="mt-4 inline-block text-marca underline focus-visible:ring-2 focus-visible:ring-marca-oscuro"
      >
        Volver al catálogo
      </Link>
    </section>
  )
}

export default NoEncontrado
