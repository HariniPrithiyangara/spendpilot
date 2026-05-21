import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SpendPilot — Stop Overpaying for AI Tools',
  description: 'Free AI spend audit for startups. Find out where you\'re overpaying on ChatGPT, Claude, Cursor, Copilot, and Gemini in under 60 seconds.',
  keywords: 'AI tools cost, AI spend audit, reduce AI costs, ChatGPT savings, Claude pricing, Cursor alternatives',
  authors: [{ name: 'SpendPilot' }],
  openGraph: {
    title: 'SpendPilot — Stop Overpaying for AI Tools',
    description: 'Free AI spend audit. Find your savings in 60 seconds.',
    type: 'website',
    siteName: 'SpendPilot',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpendPilot — Stop Overpaying for AI Tools',
    description: 'Free AI spend audit. Find your savings in 60 seconds.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#12151C',
              color: '#F1F5F9',
              border: '1px solid #1E2535',
              borderRadius: '10px',
              fontSize: '0.9rem',
            },
            success: {
              iconTheme: { primary: '#10B981', secondary: '#12151C' },
            },
            error: {
              iconTheme: { primary: '#EF4444', secondary: '#12151C' },
            },
          }}
        />
      </body>
    </html>
  )
}
