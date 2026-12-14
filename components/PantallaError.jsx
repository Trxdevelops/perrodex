'use client' // Recibe reset de Next.js y lo usa en un onClick

// No se enseña error.message: en producción Next.js lo oculta
function PantallaError({ reset }) {
  return (
    <section
      role="alert"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h1 className="text-3xl font-bold">Algo ha fallado</h1>
      <p className="mt-2 text-slate-600">
        No se ha podido cargar esta página. Inténtalo de nuevo en un momento.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-lg bg-marca px-4 py-2 font-medium text-white hover:bg-marca-oscuro focus-visible:ring-2 focus-visible:ring-marca-oscuro focus-visible:ring-offset-2"
      >
        Reintentar
      </button>
    </section>
  )
}

export default PantallaError
