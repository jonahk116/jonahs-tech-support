import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Jonah's Tech Support",
  description: 'Local tech support in Edison & Highland Park NJ',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}