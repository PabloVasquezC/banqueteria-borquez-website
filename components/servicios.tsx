import Image from "next/image"
import { fotos, servicios } from "@/lib/negocio"

export function Servicios() {
  return (
    <section id="servicios" className="bg-cafe">
      <div className="contenedor seccion grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 className="titulo">Un solo equipo para todo el evento</h2>
          <p className="mt-5 max-w-[54ch] text-xl">
            Más de 15 años trabajando en la región, con almuerzos servidos para más de 450 personas. Contrata el servicio completo o solo lo que te falta.
          </p>
          <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {servicios.map((s) => (
              <div key={s.nombre}>
                <dt className="font-serif text-2xl text-oro">{s.nombre}</dt>
                <dd className="mt-1 text-lg">{s.detalle}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Image
          src={fotos.mesaCentro.src}
          alt={fotos.mesaCentro.alt}
          width={fotos.mesaCentro.width}
          height={fotos.mesaCentro.height}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/5] w-full rounded-sm object-cover"
        />
      </div>
    </section>
  )
}
