import { formatSlug } from "@/shared/utils"

export const useBreadcrumbPaths = (pathname) => {
  const paths = pathname.split('/') // remove empty items

  const pathObject = paths.map((segment, index) => {
    const href = paths.slice(0, index + 1).join('/')
    return {
      label: formatSlug(segment),
      href
    }
  })

  return { pathname, paths, pathObject }
}
