import { lazy, Suspense } from 'react'
import QueryProvider from '@/shared/components/queryClient'
import '../assets/scss/globals.scss'
import PropTypes from "prop-types"
import localFont from 'next/font/local'
import { DOMAIN, WEBSITE_NAME } from '@/shared/constant'
import ScrollRestoration from '@/shared/components/scrollRestoration'

const spartan = localFont({
  src: [
    { path: '../assets/font/Spartan-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../assets/font/Spartan-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: '../assets/font/Spartan-Light.woff2', weight: '300', style: 'normal' },
    { path: '../assets/font/Spartan-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../assets/font/Spartan-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../assets/font/Spartan-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../assets/font/Spartan-ExtraBold.woff2', weight: '700', style: 'normal' },
    { path: '../assets/font/Spartan-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: '../assets/font/Spartan-Black.woff2', weight: '900', style: 'normal' }
  ],
  variable: '--font-spartan',
  display: 'swap'
})

const ModalProvider = lazy(() => import('@/shared/components/modalProvider'))
const Toaster = lazy(() => import('@/shared/components/toaster'))

export async function generateMetadata() {
  return {
    title: 'Spongein',
    description: 'Spongein'
  }
}

export default function RootLayout({ children }) {
  const sitelinkSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: WEBSITE_NAME,
    alternateName: WEBSITE_NAME,
    url: DOMAIN,
    description:
      'It is a platform for learning and improving your grades.'
  }

  return (
    <html lang="en" className={spartan.className}>
      <head>
          <script
          // id="sitelink-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(sitelinkSchema)
          }}
        />
      </head>
      <body className={`antialiased bg-neutral-0 text-neutral-700`}>
        <ScrollRestoration />
        <QueryProvider>
          {children}
          <Suspense fallback={null}>
            <ModalProvider />
          </Suspense>
        </QueryProvider>
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
      </body>
    </html>
  )
}

RootLayout.propTypes = {
  children: PropTypes.node.isRequired
}
