import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Database Relationship Mapper — Visual Schema Explorer',
  description: 'Interactively explore database table relationships, visualize schema graphs, and get suggested query paths between entities.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8e0dbd70-20aa-4583-bc9b-6992086d4208"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
