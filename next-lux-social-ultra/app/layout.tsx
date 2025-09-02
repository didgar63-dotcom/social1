import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Next Lux Social',
  description: 'A luxurious social platform starter'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <main style={{maxWidth: 900, margin: '0 auto', padding: 16}}>
          {children}
        </main>
      </body>
    </html>
  )
}
