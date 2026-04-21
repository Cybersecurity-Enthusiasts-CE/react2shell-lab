import './globals.css'

export const metadata = {
  title: 'NexaFlow — Workflow Automation Platform',
  description: 'Enterprise workflow automation and analytics',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
