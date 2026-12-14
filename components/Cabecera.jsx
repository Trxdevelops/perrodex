import Link from 'next/link'

const enlaces = [
  { href: '/', texto: 'Inicio' },
  { href: '/razas', texto: 'Razas' },
]

function Cabecera() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold text-marca">
          🐾 Perrodex
        </Link>
        <div className="flex gap-4">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="py-2 hover:underline focus-visible:underline"
            >
              {enlace.texto}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Cabecera
