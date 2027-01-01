import Image from "next/image"
import { negocio } from "@/lib/negocio"

export function Pie() {
  return (
    <footer className="border-t border-oro/25">
      <div className="contenedor grid gap-10 py-14 text-lg md:grid-cols-[1.2fr_1fr_1fr]">
        <Image src="/images/logo-borquez.webp" alt={negocio.nombre} width={788} height={250} className="h-16 w-auto" />
        <address className="not-italic">
          {negocio.direccion}
          <br />
          <a href={negocio.mapa} target="_blank" rel="noopener" className="enlace">Ver en el mapa</a>
        </address>
        <ul className="space-y-1">
          <li><a href={`https://wa.me/${negocio.whatsapp}`} target="_blank" rel="noopener" className="enlace">WhatsApp {negocio.telefono}</a></li>
          <li><a href={`mailto:${negocio.correo}`} className="enlace break-all">{negocio.correo}</a></li>
          <li><a href={`https://www.instagram.com/${negocio.instagram}/`} target="_blank" rel="noopener" className="enlace">Instagram @{negocio.instagram}</a></li>
        </ul>
      </div>
    </footer>
  )
}
