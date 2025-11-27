import { NextResponse } from 'next/server'
import { getSeoBySlug, seoList } from './api/common'

export async function middleware(request) {
  const { pathname } = request.nextUrl

  const response = NextResponse.next()

  // Skip middleware for static files and API routes
  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.includes('.')) {
    return response
  }

  try {
    let metaData = {}
    let slug = pathname
    if (pathname === '/') {
      metaData = await seoList({ eType: 'home' })
    } else {
      if (pathname.includes("/explore/")) {
        // Extract the part after /explore/
        slug = decodeURIComponent(slug.replace("/explore", ""))
      }
      metaData = await getSeoBySlug({ slug, populate: true })
    }

    if (metaData?.data?.data) {
      const encodedData = encodeURIComponent(JSON.stringify(metaData.data.data))
      response.headers.set('x-page-seo', encodedData)
    }

    return response
  } catch (error) {
    return response
  }
}
export const config = {
  matcher: [
    // Exclude Next.js internals and static files
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'
  ]
}
