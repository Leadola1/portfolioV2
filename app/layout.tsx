import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Basit Lawal - Mobile Developer',
  description: 'Mobile developer specializing in React Native. I build high-performance, cross-platform apps with clean architecture and great UX.',
  keywords: 'Basit Lawal, React Native, Mobile Developer, iOS, Android, JavaScript, TypeScript, Mobile Apps',
  authors: [{ name: 'Basit Lawal' }],
  creator: 'Basit Lawal',
  openGraph: {
    title: 'Basit Lawal - Mobile Developer',
    description: 'Mobile developer specializing in React Native. I build high-performance, cross-platform apps with clean architecture and great UX.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Basit Lawal - Mobile Developer',
    description: 'Mobile developer specializing in React Native. I build high-performance, cross-platform apps with clean architecture and great UX.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
} 