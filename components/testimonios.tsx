import { testimonios } from "@/lib/negocio"

export function Testimonios() {
  return (
    <section aria-label="Testimonios" className="bg-cafe">
      <div className="contenedor seccion grid gap-14 md:grid-cols-2 md:gap-20">
        {testimonios.map((t) => (
          <figure key={t.autor}>
            <blockquote className="font-serif text-2xl leading-snug text-crema sm:text-[1.75rem]">
              “{t.texto}”
            </blockquote>
            <figcaption className="mt-5 text-lg">
              <span className="text-oro">{t.autor}</span>
              <br />
              {t.rol}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
