import Image from "next/image"
import { fotos } from "@/lib/negocio"

export function Portada() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[86svh] items-end overflow-hidden">
      <Image
        src={fotos.portada.src}
        alt={fotos.portada.alt}
        fill
        priority
        sizes="100vw"
        className="encender -z-20 object-cover object-[50%_35%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-noche via-noche/60 via-35% to-transparent" />
      <div className="contenedor pb-14 pt-40 sm:pb-20">
        <h1 className="max-w-[13ch] text-[clamp(2.9rem,8.5vw,6.5rem)] leading-[0.95] text-crema">
          Tú celebras, nosotros montamos todo
        </h1>
        <p className="mt-6 max-w-[46ch] text-xl sm:text-2xl">
          Banquetería, decoración, luces y sonido para tu evento en Parque Oh, Maule, o en el lugar que elijas.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#cotizar" className="boton boton-oro">Cotizar mi evento</a>
          <a href="#fotos" className="boton boton-borde">Ver fotos</a>
        </div>
      </div>
    </section>
  )
}
