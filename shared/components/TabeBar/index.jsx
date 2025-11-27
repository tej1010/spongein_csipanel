'use client'
import React, { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import IconHome from '@/shared/icon/home'
import IconExplore from '@/shared/icon/explore'
import IconAITab from '@/shared/icon/ai'
import { useAuth } from '@/shared/context/auth-context'
import IconTabStudent from '@/shared/icon/tabStudent'
import IconTabSubscription from '@/shared/icon/tabSubscription'

function TabBar() {
  const pathname = usePathname()
  const footerRef = React.useRef(null)
  const backToTop = React.useRef(null)
  const router = useRouter()
  const authContext = useAuth()
  const userRole = authContext?.userRole || null

  useEffect(() => {
    const controlFooter = () => {
      if (typeof window !== 'undefined') {
        // Get scroll position
        const currentScrollPos = window.pageYOffset
        const isScrollingUp = currentScrollPos < (window.prevScrollPos || 0)
        const scrollHeight =
          document.documentElement.scrollHeight - window.innerHeight

        // Show footer when scrolling up, hide when scrolling down
        const footer = footerRef.current
        if (!footer) return
        if (scrollHeight - 20 > currentScrollPos && isScrollingUp) {
          // footerRef.current.style.transform = "translateY(0)"
          footerRef.current.classList.add('translate-y-0')
          footerRef.current.classList.remove('translate-y-[200%]')
          footerRef.current.classList.add('opacity-100')
          footerRef.current.classList.remove('opacity-0')
          if (backToTop.current) {
            backToTop.current.classList.add('translate-y-[200%]')
          }
        } else if (currentScrollPos > 48) {
          // footerRef.current.style.transform = "translateY(200%)"
          footerRef.current.classList.add('translate-y-[200%]')
          footerRef.current.classList.remove('translate-y-0')
          footerRef.current.classList.add('opacity-0')
          footerRef.current.classList.remove('opacity-100')
          if (backToTop.current) {
            backToTop.current.classList.remove('translate-y-[200%]')
          }
        }
        window.prevScrollPos = currentScrollPos
      }
    }

    window.addEventListener('scroll', controlFooter)

    // Cleanup
    return () => {
      window.removeEventListener('scroll', controlFooter)
    }
  }, [])

  // Define all available tabs
  const allTabs = [
    {
      label: 'Home',
      icon: <IconHome />,
      href: '/',
      isActive: pathname === '/',
      roles: ['student', 'parent', 'teacher']
    },
    {
      label: 'Explore',
      icon: <IconExplore />,
      href: '/explore',
      isActive: pathname === '/explore',
      roles: ['student'],
      showForGuest: true // Show for guest users (when userRole is null)
    },
    {
      label: 'AI Tutor',
      icon: <IconAITab />,
      href: '#',
      isActive: pathname === '/ai-tutor',
      roles: ['student'],
      showForGuest: true // Show for guest users (when userRole is null)
    },
    {
      label: 'Students',
      icon: <IconTabStudent />,
      href: '/students',
      isActive: pathname === '/students',
      roles: ['teacher']
    },
    {
      label: 'Subscriptions',
      icon: <IconTabSubscription />,
      href: '/subscriptions',
      isActive: pathname === '/subscriptions',
      roles: ['parent']
    }
  ]

  // Filter tabs based on user role
  const navbarData = allTabs.filter(tab => {
    // Home is always shown (constant for all roles)
    if (tab.label === 'Home') {
      return true
    }

    // If user is a guest (no userRole), show tabs that have showForGuest flag
    if (!userRole) {
      return tab.showForGuest === true
    }

    // For authenticated users, check if userRole matches
    if (!tab.roles || !Array.isArray(tab.roles)) {
      return false
    }
    return tab.roles.includes(userRole)
  })

  // Determine grid columns based on number of tabs
  const gridColsClass = navbarData.length === 2 ? 'grid-cols-2' : navbarData.length === 3 ? 'grid-cols-3' : 'grid-cols-3'

  const handleClick = item => {
    router.push(item.href)
  }
  return (
    <>
    <div
      ref={footerRef}
      className={`fixed hidden mxs:grid w-full max-w-[318px] -translate-x-2/4 left-2/4 bottom-1 ${gridColsClass} gap-3 bg-neutral-100 py-2 px-3 base:px-14 transition duration-500 ease-in-out z-20 rounded-full`}
    >
      {navbarData.map((item, index) => (
        <Link
          href={item.href}
          onClick={(e) => {
            e.preventDefault()
            handleClick(item)
          }}
          key={item.href || item.label || index}
          className={`flex flex-col items-center justify-center p-1.5  text-xs font-medium gap-1.5 rounded-lg ${
            item.isActive ? 'text-neutral-950 hover:!text-neutral-950' : 'text-neutral-600'
          }`}
        >
          <span className='w-4 h-4'>{item.icon}</span>
          <span className='text-xs font-semibold'>{item.label}</span>
        </Link>
      ))}
    </div></>
  )
}
export default TabBar
