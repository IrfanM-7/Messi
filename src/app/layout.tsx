import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import './globals.css'

const LoadingScreen = dynamic(() => import('@/components/ui/LoadingScreen'), { ssr: false })
const ThreeScene = dynamic(() => import('@/components/ui/ThreeScene'), { ssr: false })

export const metadata: Metadata = {
  title: 'The Legacy of Lionel Messi',
  description: 'An interactive digital museum celebrating the greatest footballer of all time.',
  keywords: ['Messi', 'Barcelona', 'Argentina', 'Inter Miami', 'GOAT', 'Football', 'Legacy'],
  openGraph: {
    title: 'The Legacy of Lionel Messi',
    description: 'An interactive cinematic experience — explore every era of the GOAT.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LoadingScreen />
        <ThreeScene />
        {children}
      </body>
    </html>
  )
}
