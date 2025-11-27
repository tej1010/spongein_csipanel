"use client"
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export default function ScrollRestoration() {
  const pathname = usePathname()
  const scrollPositions = useRef({})

  useEffect(() => {
    // Restore scroll position if exists
    if (scrollPositions.current[pathname]) {
      window.scrollTo(0, scrollPositions.current[pathname])
    } else {
      window.scrollTo(0, 0)
    }
    // Save current scroll position
    const onScroll = () => {
      scrollPositions.current[pathname] = window.scrollY
    }
    window.addEventListener('scroll', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  return null
}
