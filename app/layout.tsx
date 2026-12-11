import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { HealthProvider } from '@/lib/health-context'
import { ThemeProvider } from '@/components/theme-provider'
import { VLibras } from '@/components/vlibras'
import './globals.css'

// Corpo/UI: legibilidade máxima em qualquer tamanho.
const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans-custom',
})

// Display: usado em títulos (h1/h2) via utilitário `font-serif` — traço
// geométrico e técnico, assinatura do visual "Dark Premium Cinemático".
const fontDisplay = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
})

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-custom',
})

export const metadata: Metadata = {
  title: 'TriaSaúde — Triagem médica inteligente',
  description:
    'Plataforma de triagem médica com assistente inteligente, informações de saúde, campanhas de prevenção e mapa de unidades de saúde próximas.',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5fbfb' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1220' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`bg-background ${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <HealthProvider>{children}</HealthProvider>
        </ThemeProvider>
        <VLibras />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
