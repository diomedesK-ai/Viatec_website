import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.graffs.io'),
  title: 'Graffs.io | Find the patients you are missing. Keep them on therapy.',
  description: 'Graffs.io shows your brand which physicians to reach, what is holding up each new start and why refills stall. Every finding shows its evidence, patients stay anonymous, and it runs in the cloud, in your environment or disconnected.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
