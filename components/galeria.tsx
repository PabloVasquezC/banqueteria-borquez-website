"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { galeria } from "@/lib/negocio"

export function Galeria() {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [actual, setActual] = useState<number | null>(null)
  const mover = (paso: number) =>
    setActual((i) => (i === null ? i : (i + paso + galeria.length) % galeria.length))

  useEffect(() => {
    if (actual !== null && !dialogo.current?.open) dialogo.current?.showModal()
  }, [actual])

  const foto = actual === null ? null : galeria[actual]

  return (
    <section id="fotos" className="contenedor seccion pt-0!">
      <h2 className="titulo">Así quedan las mesas, las luces y las flores</h2>
      <ul className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-4">
        {galeria.map((f, i) => (
          <li key={f.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setActual(i)}
              aria-label={`Ampliar foto: ${f.alt}`}
              className="block w-full cursor-zoom-in overflow-hidden rounded-sm"
            >
              <Image
                src={f.src}
                alt=""
                width={f.width}
                height={f.height}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="w-full"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogo}
        aria-label="Foto ampliada"
        onClose={() => setActual(null)}
        onClick={(e) => e.target === e.currentTarget && dialogo.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") mover(1)
          if (e.key === "ArrowLeft") mover(-1)
        }}
        className="visor"
      >
        {foto && (
          <>
            <Image
              key={foto.src}
              src={foto.src}
              alt={foto.alt}
              width={foto.width}
              height={foto.height}
              sizes="100vw"
              className="max-h-[78svh] w-auto max-w-[94vw] object-contain"
            />
            <div className="mt-4 flex justify-center gap-3">
              <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className="boton-icono"><ChevronLeft /></button>
              <button type="button" onClick={() => dialogo.current?.close()} aria-label="Cerrar" className="boton-icono"><X /></button>
              <button type="button" onClick={() => mover(1)} aria-label="Foto siguiente" className="boton-icono"><ChevronRight /></button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
