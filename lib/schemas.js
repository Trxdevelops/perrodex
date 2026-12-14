import { z } from 'zod'

// GET /breeds/list/all → { beagle: [], bulldog: ['boston', 'french'], ... }
export const esquemaListaRazas = z.object({
  status: z.literal('success'),
  message: z.record(z.string(), z.array(z.string())),
})

// Solo se aceptan fotos https para no pintar enlaces raros que vengan de fuera
export const esquemaFotos = z.object({
  status: z.literal('success'),
  message: z.array(z.url({ protocol: /^https$/ })),
})

const MIN_TEXTO = 2
const MAX_RAZA = 50
// Al menos dos letras de verdad: «12» o espacios invisibles no valen
const DOS_LETRAS = /\p{L}.*\p{L}/su
const SOLO_TEXTO = { error: 'Tiene que ser un texto' }
export const MAX_NOMBRE = 30
export const MAX_LUGAR = 60

// El mismo esquema valida el formulario (comodidad) y el servidor (seguridad)
export const esquemaAvistamiento = z.object(
  {
    raza: z
      .string(SOLO_TEXTO)
      .min(1, { error: 'Falta la raza' })
      .max(MAX_RAZA, { error: 'Raza no válida' }),
    nombre: z
      .string(SOLO_TEXTO)
      .trim()
      .min(MIN_TEXTO, {
        error: `El nombre necesita al menos ${MIN_TEXTO} letras`,
      })
      .regex(DOS_LETRAS, {
        error: `El nombre necesita al menos ${MIN_TEXTO} letras`,
      })
      .max(MAX_NOMBRE, { error: `Máximo ${MAX_NOMBRE} caracteres` }),
    lugar: z
      .string(SOLO_TEXTO)
      .trim()
      .min(MIN_TEXTO, {
        error: `Di dónde lo viste (al menos ${MIN_TEXTO} letras)`,
      })
      .regex(DOS_LETRAS, {
        error: `Di dónde lo viste (al menos ${MIN_TEXTO} letras)`,
      })
      .max(MAX_LUGAR, { error: `Máximo ${MAX_LUGAR} caracteres` }),
  },
  { error: 'Se esperaba un objeto con raza, nombre y lugar' },
)

// Fallos de Zod → { campo: 'mensaje' }; si no hay campo, va a "general"
export function erroresPorCampo(error) {
  const errores = {}
  for (const fallo of error.issues) {
    errores[fallo.path[0] ?? 'general'] ??= fallo.message
  }
  return errores
}
