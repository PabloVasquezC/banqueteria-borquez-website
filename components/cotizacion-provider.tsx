"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { cotizacionVacia, type Cotizacion } from "@/lib/cotizacion"

type Contexto = {
  cotizacion: Cotizacion
  cambiar: (cambios: Partial<Cotizacion>) => void
}

const CotizacionContext = createContext<Contexto | null>(null)

/** Comparte lo elegido en "Qué celebras" con el formulario de más abajo. */
export function CotizacionProvider({ children }: { children: ReactNode }) {
  const [cotizacion, setCotizacion] = useState(cotizacionVacia)
  const cambiar = (cambios: Partial<Cotizacion>) =>
    setCotizacion((actual) => ({ ...actual, ...cambios }))

  return (
    <CotizacionContext.Provider value={{ cotizacion, cambiar }}>
      {children}
    </CotizacionContext.Provider>
  )
}

export function useCotizacion() {
  const contexto = useContext(CotizacionContext)
  if (!contexto) throw new Error("useCotizacion necesita CotizacionProvider")
  return contexto
}
