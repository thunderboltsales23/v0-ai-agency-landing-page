import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Thunderbolt Sales Systems | AI-Powered Sales Automation in 7 Days',
  description:
    'Deploy AI-powered websites and closer agents in 7 days. Qualify leads automatically or pay nothing. 14-day money-back guarantee.',
  keywords: [
    'AI sales automation',
    'lead qualification',
    'AI closer agents',
    'sales funnel automation',
    'AI website builder',
  ],
  openGraph: {
    title: 'Thunderbolt Sales Systems | AI-Powered Sales Automation in 7 Days',
    description:
      'Deploy AI-powered websites and closer agents in 7 days. Qualify leads automatically or pay nothing.',
    type: 'website',
    siteName: 'Thunderbolt Sales Systems',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
