import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Accredian Enterprise — Upskill Your Workforce',
  description: 'Premium corporate learning & upskilling solutions. Partner with Accredian to transform your teams with world-class programs in Data Science, AI, Product, and more.',
  keywords: 'corporate training, upskilling, L&D, data science, AI, enterprise learning',
  openGraph: {
    title: 'Accredian Enterprise',
    description: 'Transform your workforce with world-class learning programs.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
