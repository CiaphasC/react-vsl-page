import React from 'react'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '700', '900'],
})

export const metadata: Metadata = {
  title: 'GrowthLab - Multiplica tus Ingresos sin Trabajar Más',
  description:
    'Descubre cómo miles de emprendedores triplicaron sus ingresos en 90 días. Sistema probado con garantía de dinero atrás.',
  generator: 'v0.app',
  keywords: 'ingresos pasivos, emprendimiento, negocios online, dinero, financial freedom',
  openGraph: {
    title: 'GrowthLab - Multiplica tus Ingresos',
    description: 'Sistema probado para triplicar ingresos en 90 días',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0a1f3d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground scroll-smooth">{children}</body>
    </html>
  )
}
