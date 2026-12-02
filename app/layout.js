import { Inter } from 'next/font/google'
import './globals.css'
import Nav from './components/Nav'
import SiteFooter from './components/SiteFooter'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = {
  metadataBase: new URL('https://gabriel-kane.com'),
  title: {
    default: 'Gabriel Kane',
    template: '%s · Gabriel Kane',
  },
  description:
    'MIT Mathematics graduate building GPU simulations, educational software, combinatorial solvers, and data pipelines.',
  openGraph: {
    title: 'Gabriel Kane',
    description:
      'MIT Mathematics graduate building GPU simulations, educational software, combinatorial solvers, and data pipelines.',
    url: 'https://gabriel-kane.com',
    siteName: 'Gabriel Kane',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Nav />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
