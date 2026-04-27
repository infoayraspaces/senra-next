import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Senra — Panther | Moto Eléctrica Urbana',
  description: 'Panther — La moto eléctrica de Bogotá. 55km de autonomía, motor 800W, carga en 2 horas. Reserva en preventa por $3.900.000 COP.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
