import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { GoogleTagManager } from '@next/third-parties/google' // 👈 Import GTM
import './globals.css'
import { FloatingActionButtons } from '@/components/floating-action-buttons'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Exista Digital | Digital Marketing Solutions',
  description: 'Reach a wider audience and elevate your business in the digital world. Expert digital marketing services including SEO, PPC, Social Media, and Web Development.',
  keywords: ['digital marketing', 'SEO', 'social media marketing', 'web development', 'PPC', 'content marketing'],
  authors: [{ name: 'Exista Digital' }],
  openGraph: {
    title: 'Exista Digital | Digital Marketing Solutions',
    description: 'Elevate your business with our comprehensive digital marketing services.',
    type: 'website',
  },
  icons: {
    icon: '/fav-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#004ADD',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <GoogleTagManager gtmId="GTM-TQQ9FRDM" /> {/* 👈 Automatically handles script & noscript */}
      <body className="font-sans antialiased">
        <Header />
        {children}
        <FloatingActionButtons />
        <Analytics />
        <Footer />
      </body>
    </html>
  )
}