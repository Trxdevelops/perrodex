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
