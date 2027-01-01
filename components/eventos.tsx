"use client"

import Image from "next/image"
import { useState } from "react"
import { useCotizacion } from "@/components/cotizacion-provider"
import { tiposEvento } from "@/lib/negocio"

export function Eventos() {
  const [abierto, setAbierto] = useState(tiposEvento[0].id)
  const { cambiar } = useCotizacion()

  return (
    <section id="eventos" className="contenedor seccion">
      <h2 className="titulo">¿Qué vas a celebrar?</h2>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm lg:order-2 lg:aspect-auto lg:min-h-[34rem]">
          {tiposEvento.map((t) => (
            <Image
              key={t.id}
              src={t.foto.src}
              alt={t.id === abierto ? t.foto.alt : ""}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className={`object-cover transition-opacity duration-700 ${t.id === abierto ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
        <ul className="self-center">
          {tiposEvento.map((t, i) => {
            const activo = t.id === abierto
            return (
              <li key={t.id} className="border-b border-oro/25">
                <h3>
                  <button
                    type="button"
                    aria-expanded={activo}
                    aria-controls={`evento-${i}`}
                    onClick={() => setAbierto(t.id)}
                    className={`w-full cursor-pointer py-4 text-left text-3xl transition-colors sm:text-4xl ${activo ? "text-oro" : "text-crema/75 hover:text-crema"}`}
                  >
                    {t.nombre}
                  </button>
                </h3>
                <div
                  id={`evento-${i}`}
                  inert={!activo}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${activo ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[52ch] text-lg">{t.detalle}</p>
                    <a
                      href="#cotizar"
                      onClick={() => cambiar({ tipo: t.id })}
                      className="mb-6 mt-4 inline-block py-1 text-lg text-oro underline decoration-oro/50 underline-offset-4 hover:decoration-oro"
                    >
                      {t.boton}
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
