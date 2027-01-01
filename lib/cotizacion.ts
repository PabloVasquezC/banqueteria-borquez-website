import { negocio } from "@/lib/negocio"

export type Cotizacion = {
  tipo: string
  /** AAAA-MM-DD, o vacío si todavía no hay fecha. */
  fecha: string
  invitados: string
  lugar: string
  servicios: string[]
  nombre: string
  comentario: string
}

export const cotizacionVacia: Cotizacion = {
  tipo: "",
  fecha: "",
  invitados: "",
  lugar: "",
  servicios: [],
  nombre: "",
  comentario: "",
}

export function fechaLarga(fecha: string) {
  // Se arma en UTC para que la zona horaria no corra el día.
  return new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${fecha}T00:00:00Z`),
  )
}

export function textoCotizacion(c: Cotizacion) {
  const lineas = [
    `Hola, ${c.nombre.trim() ? `soy ${c.nombre.trim()} y ` : ""}quiero cotizar ${c.tipo ? `un evento: ${c.tipo}` : "un evento"}.`,
    "",
    `Fecha: ${c.fecha ? fechaLarga(c.fecha) : "por definir"}`,
    `Invitados: ${c.invitados || "por definir"}`,
    `Lugar: ${c.lugar || "por definir"}`,
  ]
  if (c.servicios.length) lineas.push(`Me interesa: ${c.servicios.join(", ").toLowerCase()}`)
  if (c.comentario.trim()) lineas.push("", c.comentario.trim())
  return lineas.join("\n")
}

export const enlaceWhatsApp = (texto: string) =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`

export const enlaceCorreo = (c: Cotizacion) =>
  `mailto:${negocio.correo}?subject=${encodeURIComponent(
    `Cotización${c.tipo ? `: ${c.tipo}` : ""}`,
  )}&body=${encodeURIComponent(textoCotizacion(c))}`
