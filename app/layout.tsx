import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LUMÉ SKIN — Nature knows your skin',
  description: 'Thoughtfully crafted botanical skincare, made to nourish your skin and celebrate your natural glow.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '', media: '(prefers-color-scheme: light)' },
      { url: '', media: '(prefers-color-scheme: dark)' },
      { url: '', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}
  

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#294B35',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
