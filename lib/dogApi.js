import { crearFichas } from './razas.js'
import { esquemaFotos, esquemaListaRazas } from './schemas.js'

const API_URL = 'https://dog.ceo/api'
const UNA_HORA = 60 * 60
const UN_DIA = UNA_HORA * 24
const FOTOS_POR_FICHA = 4

async function pedirJson(url, esquema, opciones) {
  let respuesta
  try {
    respuesta = await fetch(url, opciones)
  } catch {
    throw new Error('No se pudo conectar con la Dog API')
  }
  if (!respuesta.ok) {
    throw new Error(`La Dog API respondió con el error ${respuesta.status}`)
  }

  let json
  try {
    json = await respuesta.json()
  } catch {
    throw new Error('La Dog API no devolvió JSON')
  }

  const resultado = esquema.safeParse(json)
  if (!resultado.success) {
    throw new Error('La Dog API devolvió datos con otro formato')
  }
  return resultado.data.message
}

// La lista de razas casi no cambia: se guarda en caché y se renueva una vez al día
export async function obtenerFichas() {
  const mapa = await pedirJson(
    `${API_URL}/breeds/list/all`,
    esquemaListaRazas,
    {
      next: { revalidate: UN_DIA },
    },
  )
  return crearFichas(mapa)
}

// Fotos al azar que se cambian cada hora: así guardar un avistamiento
// (router.refresh) no cambia la galería de golpe
export async function obtenerFotos(slug) {
  const fotos = await pedirJson(
    `${API_URL}/breed/${slug}/images/random/${FOTOS_POR_FICHA}`,
    esquemaFotos,
    { next: { revalidate: UNA_HORA } },
  )
  // La API puede repetir una foto; sin repetidas, la URL sirve de key
  return [...new Set(fotos)]
}
