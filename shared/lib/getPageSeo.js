import { headers } from "next/headers"

export const getCurrentPageSeo = async () => {
  const allHeaders = await headers()
  const getHeader = allHeaders.get('x-page-seo')
  const seoData = getHeader ? JSON.parse(decodeURIComponent(getHeader)) : {}
  return seoData
}
