"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useCotizacion } from "@/components/cotizacion-provider"
import { enlaceCorreo, enlaceWhatsApp, textoCotizacion } from "@/lib/cotizacion"
import { negocio, servicios, tiposEvento } from "@/lib/negocio"

const lugares = ["Parque Oh", "Otro lugar"]

export function Cotizador() {
  const { cotizacion: c, cambiar } = useCotizacion()
  const [hoy, setHoy] = useState("")

  // La fecha mínima depende del día de la visita, no del día en que se publicó la página.
  useEffect(() => setHoy(new Date().toLocaleDateString("en-CA")), [])

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const boton = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    if (boton?.value === "correo") window.location.href = enlaceCorreo(c)
    else window.open(enlaceWhatsApp(textoCotizacion(c)), "_blank", "noopener")
  }

  const alternarServicio = (nombre: string) =>
    cambiar({
      servicios: c.servicios.includes(nombre)
        ? c.servicios.filter((s) => s !== nombre)
        : [...c.servicios, nombre],
    })

  return (
    <section id="cotizar" className="contenedor seccion">
      <h2 className="titulo">Cotiza tu evento en 3 pasos</h2>
      <p className="mt-5 max-w-[54ch] text-xl">
        Mientras respondes se escribe el mensaje. Nuestro equipo te contesta en menos de 24 horas.
      </p>

      <form onSubmit={enviar} className="mt-12 grid items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="space-y-12">
          <fieldset>
            <legend className="paso">1. Qué celebras</legend>
            <div className="flex flex-wrap gap-2">
              {tiposEvento.map((t) => (
                <label key={t.id} className="opcion">
                  <input
                    type="radio"
                    name="tipo"
                    required
                    checked={c.tipo === t.id}
                    onChange={() => cambiar({ tipo: t.id })}
                  />
                  {t.nombre}
                </label>
              ))}
              <label className="opcion">
                <input
                  type="radio"
                  name="tipo"
                  checked={c.tipo === "otro"}
                  onChange={() => cambiar({ tipo: "otro" })}
                />
                Otro
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="paso">2. Cuándo, dónde y cuántos</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="campo">
                Fecha, si ya la tienes
                <input type="date" min={hoy} value={c.fecha} onChange={(e) => cambiar({ fecha: e.target.value })} />
              </label>
              <label className="campo">
                Número de invitados
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  required
                  placeholder="Por ejemplo, 80"
                  value={c.invitados}
                  onChange={(e) => cambiar({ invitados: e.target.value })}
                />
              </label>
            </div>
            <div className="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="Lugar">
              {lugares.map((l) => (
                <label key={l} className="opcion">
                  <input type="radio" name="lugar" checked={c.lugar === l} onChange={() => cambiar({ lugar: l })} />
                  {l}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="paso">3. Qué necesitas</legend>
            <div className="flex flex-wrap gap-2">
              {servicios.map((s) => (
                <label key={s.nombre} className="opcion">
                  <input
                    type="checkbox"
                    checked={c.servicios.includes(s.nombre)}
                    onChange={() => alternarServicio(s.nombre)}
                  />
                  {s.nombre}
                </label>
              ))}
            </div>
            <div className="mt-5 grid gap-5">
              <label className="campo">
                Tu nombre
                <input
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  value={c.nombre}
                  onChange={(e) => cambiar({ nombre: e.target.value })}
                />
              </label>
              <label className="campo">
                Algo más que debamos saber (opcional)
                <textarea
                  rows={3}
                  maxLength={600}
                  value={c.comentario}
                  onChange={(e) => cambiar({ comentario: e.target.value })}
                />
              </label>
            </div>
          </fieldset>
        </div>

        <div className="lg:sticky lg:top-28">
          <div className="tarjeta">
            <h3 className="text-2xl">Tu mensaje</h3>
            <p className="mt-4 whitespace-pre-line break-words text-lg leading-relaxed">{textoCotizacion(c)}</p>
          </div>
          <button type="submit" value="whatsapp" className="boton boton-oro mt-5 w-full">
            Enviar por WhatsApp
          </button>
          <button type="submit" value="correo" className="boton boton-borde mt-3 w-full">
            Enviar por correo
          </button>
          <p className="mt-4 text-base">
            Se abre tu WhatsApp o tu correo con el mensaje listo, dirigido a {negocio.telefono} o a{" "}
            <span className="break-all">{negocio.correo}</span>.
          </p>
        </div>
      </form>
    </section>
  )
}
