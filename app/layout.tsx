import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'E-Voting OSIS',
  description: 'Modern voting system'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='id'>
      <body>
        <Toaster />
        {children}
      </body>
    </html>
  )
}