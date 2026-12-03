import type { Metadata } from 'next'

import './globals.css'
import StyledComponentsRegistry from './registry'
import Header from '@/components/Header'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import Footer from '@/components/Footer'

const Play = Playfair_Display({
  variable: '--font-play',
  subsets: ['latin'],
  display: 'swap'
})
const Plus = Plus_Jakarta_Sans({
  variable: '--font-plus',
  subsets: ['latin'],
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Padaria Pao de Serra',
  description:
    'Padaria artesanal com fermentação natural, pães tradicionais e café na Serra Gaúcha.'
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pt-BR"
      translate="no"
      className={`${Play.variable} ${Plus.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <StyledComponentsRegistry>
          <Header />
          {children}
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
