import './globals.css'

export const metadata = {
  title: 'Next.js Form with MongoDB',
  description: 'Full-stack form application with Next.js and MongoDB',
}

export default function RootLayout({ children }) {
  return (
    <html lang="mh">
      <body>{children}</body>
    </html>
  )
}
