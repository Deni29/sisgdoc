import './globals.css'
import type { Metadata } from 'next'
import { inter } from '@/app/ui/fonts'

export const metadata: Metadata = {
  title: 'SisGDoc'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-pt">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
