import Link from 'next/link'
import { formatearNumero, textoSubrazas } from '../lib/razas.js'

function TarjetaRaza({ ficha }) {
  return (
    <Link
      href={`/razas/${ficha.slug}`}
      className="block rounded-xl border-t-4 border-marca bg-white p-5 shadow-sm hover:shadow-md focus-visible:shadow-md focus-visible:ring-2 focus-visible:ring-marca-oscuro"
    >
      <span className="font-mono text-sm text-marca">
        {formatearNumero(ficha.numero)}
      </span>
      <h2 className="text-xl font-bold">{ficha.nombre}</h2>
      <p className="text-sm text-slate-600">
        {textoSubrazas(ficha.subrazas.length)}
      </p>
    </Link>
  )
}

export default TarjetaRaza
