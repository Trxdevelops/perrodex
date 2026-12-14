import Cabecera from './Cabecera.jsx'
import Pie from './Pie.jsx'

export const metadata = {
  title: 'Perrodex',
  description: 'Catálogo de razas de perro con ficha numerada y avistamientos.',
}

function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-slate-50 text-slate-800">
        <Cabecera />
        <main className="mx-auto max-w-4xl px-4 py-10">{children}</main>
        <Pie />
      </body>
    </html>
  )
}

export default RootLayout
