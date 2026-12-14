import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { obtenerFichas } from '../lib/dogApi.js'
import Avistamientos from './Avistamientos.jsx'
import GaleriaFotos from './GaleriaFotos.jsx'
import { buscarFicha, formatearNumero } from '../lib/razas.js'

async function cargarFicha(params) {
  // En Next.js 16 params es una promesa
  const { slug } = await params
  const ficha = buscarFicha(await obtenerFichas(), slug)
  if (!ficha) notFound()
  return ficha
}

export async function generateMetadata({ params }) {
  const ficha = await cargarFicha(params)
  return { title: `${ficha.nombre} · Perrodex` }
}

async function FichaRaza({ params }) {
  const ficha = await cargarFicha(params)

  return (
    <>
      <article className="rounded-xl border-t-4 border-marca bg-white p-6 shadow-sm">
        <span className="font-mono text-2xl font-bold text-marca">
          {formatearNumero(ficha.numero)}
        </span>
        <h1 className="text-3xl font-bold">{ficha.nombre}</h1>

        <div className="mt-6">
          <Suspense
            fallback={
              <p className="animate-pulse text-slate-600">Cargando fotos…</p>
            }
          >
            <GaleriaFotos slug={ficha.slug} nombre={ficha.nombre} />
          </Suspense>
        </div>

        <h2 className="mt-6 text-xl font-bold">Subrazas</h2>
        {ficha.subrazas.length === 0 ? (
          <p className="text-slate-600">Esta raza no tiene subrazas.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {ficha.subrazas.map((subraza) => (
              <li
                key={subraza}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm"
              >
                {subraza}
              </li>
            ))}
          </ul>
        )}
      </article>
      <Avistamientos ficha={ficha} />
    </>
  )
}

export default FichaRaza
