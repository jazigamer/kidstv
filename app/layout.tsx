import React from "react"
import type { Metadata, Viewport } from 'next'
import { Nunito, Baloo_2 } from 'next/font/google'

import './globals.css'

const nunito = Nunito({ 
  subsets: ['latin'],
  variable: '--font-nunito',
})

const baloo = Baloo_2({ 
  subsets: ['latin'],
  variable: '--font-baloo',
})

export const metadata: Metadata = {
  title: 'KidsTV Cristao - Videos Seguros para Criancas',
  description: 'Plataforma de videos cristaos seguros e educativos para criancas. Desenhos, historias biblicas, musicas e muito mais!',
  keywords: ['kids', 'cristao', 'videos', 'infantil', 'biblia', 'educativo'],
}

export const viewport: Viewport = {
  themeColor: '#1a1b2e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${baloo.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">{children}</body>
    </html>
  )
}
