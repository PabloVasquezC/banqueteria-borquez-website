import type { Metadata, Viewport } from 'next'
import { Alegreya_Sans, Brygada_1918 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { esMuestra } from '@/lib/negocio'
import './globals.css'

const alegreya = Alegreya_Sans({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--fuente-texto' })
const brygada = Brygada_1918({ subsets: ['latin'], variable: '--fuente-titulo' })

const title = 'Banquetería Borquez | Matrimonios y eventos en Maule'
const description =
  'Banquetería, decoración, luces y sonido para matrimonios, galas, celebraciones y eventos de empresa en Parque Oh, Maule. Cotiza por WhatsApp.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'es_CL' },
  manifest: '/manifest.json',
  icons: {
    icon: '/images/logo-sin-fondo.png',
    apple: '/images/logo-sin-fondo.png',
  },
  robots: esMuestra ? { index: false, follow: false } : undefined,
}

export const viewport: Viewport = {
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-CL" className={`${alegreya.variable} ${brygada.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
