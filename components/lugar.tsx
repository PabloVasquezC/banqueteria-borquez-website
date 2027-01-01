import Image from "next/image"
import { fotos, negocio } from "@/lib/negocio"

export function Lugar() {
  return (
    <section id="lugar" className="seccion">
      <div className="contenedor grid gap-4 sm:grid-cols-[2fr_1fr]">
        <Image
          src={fotos.jardin.src}
          alt={fotos.jardin.alt}
          width={fotos.jardin.width}
          height={fotos.jardin.height}
          sizes="(min-width: 640px) 66vw, 100vw"
          className="h-full w-full rounded-sm object-cover"
        />
        <Image
          src={fotos.sendero.src}
          alt={fotos.sendero.alt}
          width={fotos.sendero.width}
          height={fotos.sendero.height}
          sizes="33vw"
          className="hidden h-full w-full rounded-sm object-cover sm:block"
        />
      </div>
      <div className="contenedor mt-10 grid gap-6 lg:grid-cols-2 lg:gap-16">
        <h2 className="titulo">Parque Oh, tres hectáreas de bosque en Maule</h2>
        <div className="text-xl">
          <p className="max-w-[52ch]">
            La ceremonia entre los árboles, el cóctel en el jardín y la cena en el salón, sin que nadie tenga que moverse en auto. Si ya tienes otro lugar, también vamos.
          </p>
          <address className="mt-5 not-italic text-crema">{negocio.direccion}</address>
          <a href={negocio.mapa} target="_blank" rel="noopener" className="boton boton-borde mt-6">
            Cómo llegar
          </a>
        </div>
      </div>
    </section>
  )
}
