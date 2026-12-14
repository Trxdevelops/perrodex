import { NextResponse } from 'next/server'
import { crearAvistamiento } from '../../../lib/avistamientos.js'
import { obtenerFichas } from '../../../lib/dogApi.js'
import { buscarFicha } from '../../../lib/razas.js'
import { erroresPorCampo, esquemaAvistamiento } from '../../../lib/schemas.js'

// POST /api/avistamientos: apunta que alguien ha visto un perro de una raza
export async function POST(request) {
  let cuerpo
  try {
    cuerpo = await request.json()
  } catch {
    return NextResponse.json(
      { error: 'El cuerpo no es JSON válido' },
      { status: 400 },
    )
  }

  const resultado = esquemaAvistamiento.safeParse(cuerpo)
  if (!resultado.success) {
    return NextResponse.json(
      { error: 'Datos no válidos', campos: erroresPorCampo(resultado.error) },
      { status: 400 },
    )
  }

  let fichas
  try {
    fichas = await obtenerFichas()
  } catch {
    // Sin la lista no se sabe si la raza existe: el fallo es de la API externa
    return NextResponse.json(
      { error: 'La Dog API no responde' },
      { status: 502 },
    )
  }

  if (!buscarFicha(fichas, resultado.data.raza)) {
    return NextResponse.json(
      { error: 'Esa raza no está en la Perrodex' },
      { status: 404 },
    )
  }

  return NextResponse.json(crearAvistamiento(resultado.data), { status: 201 })
}
