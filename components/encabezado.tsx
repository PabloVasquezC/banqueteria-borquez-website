import Image from "next/image"
import { esMuestra } from "@/lib/negocio"

const enlaces = [
  { href: "#eventos", texto: "Eventos" },
  { href: "#servicios", texto: "Servicios" },
  { href: "#lugar", texto: "El lugar" },
  { href: "#fotos", texto: "Fotos" },
]

export function Encabezado() {
  return (
    <>
      {esMuestra && (
        <p className="bg-crema px-5 py-2 text-center text-sm text-tinta">
          Propuesta de página nueva. Los datos están por confirmar con Banquetería Borquez.
        </p>
      )}
      <header className="sticky top-0 z-40 bg-noche/90 backdrop-blur">
        <div className="contenedor flex items-center justify-between gap-6 py-3">
          <a href="#inicio" className="shrink-0">
            <Image
              src="/images/logo-borquez.webp"
              alt="Banquetería Borquez"
              width={788}
              height={250}
              priority
              className="h-11 w-auto sm:h-14"
            />
          </a>
          <nav aria-label="Principal" className="flex items-center gap-7">
            {enlaces.map((e) => (
              <a key={e.href} href={e.href} className="hidden hover:text-oro md:block">
                {e.texto}
              </a>
            ))}
            <a href="#cotizar" className="boton boton-oro px-5 py-2">
              Cotizar
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
