import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Shameem Parengal | Aspiring Product & Visual Designer',
  description: 'Portfolio of Shameem Parengal - An aspiring designer driven by curiosity, observation, and hands-on creativity. B.Des admission candidate showcasing sketches, product studies, and visual design work.',
  keywords: ['designer', 'portfolio', 'B.Des', 'product design', 'visual design', 'sketching', 'MITID', 'UID', 'Srishti', 'NIFT'],
  authors: [{ name: 'Shameem Parengal' }],
  creator: 'Shameem Parengal',
  openGraph: {
    title: 'Shameem Parengal | Portfolio',
    description: 'Aspiring Product & Visual Designer',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8F6F2' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
