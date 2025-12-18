import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Face Maker - Projective Homography',
  description: 'Custom face maker with 4 vertex points for projective homography mapping',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

