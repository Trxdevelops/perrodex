const CIFRAS_FICHA = 3

// La API junta algunas palabras; estos se escriben a mano
const NOMBRES_ESPECIALES = {
  cotondetulear: 'Coton de Tulear',
  danishswedish: 'Danish swedish',
  mexicanhairless: 'Mexican hairless',
  shihtzu: 'Shih tzu',
  stbernard: 'St. Bernard',
}

function formatearNombre(slug) {
  return (
    NOMBRES_ESPECIALES[slug] ?? slug.charAt(0).toUpperCase() + slug.slice(1)
  )
}

// 7 → "nº 007"
export function formatearNumero(numero) {
  return `nº ${String(numero).padStart(CIFRAS_FICHA, '0')}`
}

export function textoSubrazas(cantidad) {
  if (cantidad === 0) return 'Sin subrazas'
  return cantidad === 1 ? '1 subraza' : `${cantidad} subrazas`
}

// La API no da números: la ficha es la posición de la raza en orden alfabético
export function crearFichas(mapaRazas) {
  return Object.keys(mapaRazas)
    .sort()
    .map((slug, indice) => ({
      slug,
      numero: indice + 1,
      nombre: formatearNombre(slug),
      subrazas: mapaRazas[slug].map(formatearNombre),
    }))
}

export function buscarFicha(fichas, slug) {
  return fichas.find((ficha) => ficha.slug === slug) ?? null
}
