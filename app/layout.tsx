import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RunbookBot — Instant Incident Response Playbooks in Discord',
  description: 'Pre-configured slash commands that trigger incident response workflows with role assignments and escalation paths for DevOps teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e34d1db0-201a-4d82-aeaa-f65b6ab085f7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
