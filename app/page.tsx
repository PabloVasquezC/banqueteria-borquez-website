import { CotizacionProvider } from "@/components/cotizacion-provider"
import { Cotizador } from "@/components/cotizador"
import { Encabezado } from "@/components/encabezado"
import { Eventos } from "@/components/eventos"
import { Galeria } from "@/components/galeria"
import { Lugar } from "@/components/lugar"
import { Pie } from "@/components/pie"
import { Portada } from "@/components/portada"
import { Servicios } from "@/components/servicios"
import { Testimonios } from "@/components/testimonios"

export default function Home() {
  return (
    <CotizacionProvider>
      <Encabezado />
      <main>
        <Portada />
        <Eventos />
        <Servicios />
        <Lugar />
        <Galeria />
        <Testimonios />
        <Cotizador />
      </main>
      <Pie />
    </CotizacionProvider>
  )
}
