'use client' // Tiene estado, eventos del formulario y usa el router del navegador

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { enviarAvistamiento } from '../lib/clienteAvistamientos.js'
import {
  erroresPorCampo,
  esquemaAvistamiento,
  MAX_LUGAR,
  MAX_NOMBRE,
} from '../lib/schemas.js'

const DURACION_AVISO = 4000
const VACIO = { nombre: '', lugar: '' }
const campos = [
  { nombre: 'nombre', etiqueta: 'Nombre del perro', maximo: MAX_NOMBRE },
  { nombre: 'lugar', etiqueta: 'Dónde lo viste', maximo: MAX_LUGAR },
]

// Lleva el foco al primer campo con error
function enfocarPrimerError(formulario, errores) {
  const primero = campos.find((campo) => errores[campo.nombre])
  if (primero) formulario.elements[primero.nombre].focus()
}

function FormAvistamiento({ raza }) {
  const router = useRouter()
  const [valores, setValores] = useState(VACIO)
  const [errores, setErrores] = useState({})
  const [estado, setEstado] = useState('listo') // listo | enviando | exito | error
  const [mensajeError, setMensajeError] = useState('')

  // El aviso de éxito se quita solo; la limpieza cancela el temporizador
  useEffect(() => {
    if (estado !== 'exito') return
    const temporizador = setTimeout(() => setEstado('listo'), DURACION_AVISO)
    return () => clearTimeout(temporizador)
  }, [estado])

  function cambiar(evento) {
    const { name, value } = evento.target
    setValores({ ...valores, [name]: value })
    setErrores({ ...errores, [name]: undefined })
    if (estado === 'error') setEstado('listo')
  }

  async function guardar(evento) {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const resultado = esquemaAvistamiento.safeParse({ raza, ...valores })
    if (!resultado.success) {
      const nuevos = erroresPorCampo(resultado.error)
      setErrores(nuevos)
      setEstado('listo')
      enfocarPrimerError(formulario, nuevos)
      return
    }

    setErrores({})
    setEstado('enviando')
    const respuesta = await enviarAvistamiento(resultado.data)
    if (!respuesta.ok) {
      setErrores(respuesta.campos ?? {})
      setMensajeError(respuesta.mensaje)
      setEstado('error')
      enfocarPrimerError(formulario, respuesta.campos ?? {})
      return
    }
    setValores(VACIO)
    setEstado('exito')
    router.refresh() // La ficha vuelve a leer los avistamientos en el servidor
  }

  return (
    <form
      onSubmit={guardar}
      noValidate
      className="mt-4 grid gap-4 sm:grid-cols-2"
    >
      {campos.map((campo) => {
        const error = errores[campo.nombre]
        return (
          <div key={campo.nombre}>
            <label htmlFor={campo.nombre} className="block text-sm font-medium">
              {campo.etiqueta}
            </label>
            <input
              id={campo.nombre}
              name={campo.nombre}
              value={valores[campo.nombre]}
              onChange={cambiar}
              maxLength={campo.maximo}
              aria-required="true"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `error-${campo.nombre}` : undefined}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
            {error && (
              <p
                id={`error-${campo.nombre}`}
                role="alert"
                className="mt-1 text-sm text-red-700"
              >
                {error}
              </p>
            )}
          </div>
        )
      })}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={estado === 'enviando'}
          className="rounded-lg bg-marca px-4 py-2 font-medium text-white hover:bg-marca-oscuro focus-visible:ring-2 focus-visible:ring-marca-oscuro focus-visible:ring-offset-2 disabled:opacity-60"
        >
          {estado === 'enviando' ? 'Guardando…' : 'Guardar avistamiento'}
        </button>
        {estado === 'exito' && (
          <p role="status" className="mt-2 text-sm text-green-800">
            ¡Avistamiento guardado! <span aria-hidden="true">🐕</span>
          </p>
        )}
        {estado === 'error' && (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {mensajeError}
          </p>
        )}
      </div>
    </form>
  )
}

export default FormAvistamiento
