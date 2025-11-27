'use client'
import React from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import MyImage from '@/shared/ui/myImage'
import Logo from '@/assets/images/spongein-logo.png'
import NoProfile from '@/assets/images/no-profile.svg'
import Search from '@/shared/ui/search'
import IconBell from '@/shared/icon/bell'
import Button from '@/shared/ui/button'
import { Menu, MenuButton } from '@headlessui/react'
import ProfileDropdown from './profileDropdown'
import { useAuth } from '@/shared/context/auth-context'
import allRoutes from '@/shared/lib/allRoutes'
import { useUserData } from '@/shared/hooks/useUserData'
import { getImageUrl } from '@/shared/utils'
import IconSave from '@/shared/icon/save'

function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, userRole } = useAuth()
  const { userData } = useUserData()

  const navLinks =
    userRole === 'teacher' ? [
      { label: 'Dashboard', href: isAuthenticated ? '/' : '/login' },
      { label: 'Students', href: isAuthenticated ? '/students' : '/login' }
    ] : [
      { label: userRole === 'parent' ? 'Dashboard' : 'Explore', href: userRole === 'parent' ? '/' : '/explore' },
      ...(userRole !== 'parent' ? [{ label: 'AI Tutor', href: isAuthenticated ? '/ai-tutor' : '/login' }] : []),
      ...(userRole === 'parent' ? [{ label: 'Subscriptions', href: isAuthenticated ? '/subscriptions' : '/login' }] : [])
    ]

  const handleCommonRedirect = () => {
    if (!isAuthenticated) {
      router.push(allRoutes?.login)
    }
  }

  const handleBookmark = () => {
    if (!isAuthenticated) {
      router.push(allRoutes?.login)
    } else {
      router.push('/bookmark')
    }
  }

  return (
    <header className="py-4 mxs:py-3 bg-neutral-50 border-b border-neutral-200 fixed top-0 left-0 right-0 z-50">
      <div className='container'>
        <div className='flex items-center justify-between gap-4'>
          <div className='flex items-center gap-[60px] md:gap-6 sm:gap-5'>
            <Link href='/' className='block'>
              <MyImage src={Logo} width={160} height={40} alt="Spongein Logo" className='w-40 h-10 md:w-36 md:h-9 mxs:w-[136px] mxs:h-[34px] flex-shrink' />
            </Link>
            <div className='flex items-center gap-8 mxs:hidden'>
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base  transition-all hover:text-primary ${pathname === link.href ? 'text-sky font-semibold' : 'text-neutral-900 font-medium'}`}
                >
                  {link.label}
                </Link>
              ))}
              <Search placeholder='What do you want to learn' className='w-[365px] md:w-[250px] mxsm:hidden sm:w-auto' />
            </div>
          </div>
          <div className='flex items-center gap-5 mxs:gap-3'>
            {isAuthenticated && userRole !== 'parent' && userRole !== 'teacher' && (isAuthenticated ? <Button size='md' variant='sky' href='/my-learning' className='mxs:hidden !py-2 !px-4'>My Learning</Button> : <Button size='md' variant='sky' className='mxs:hidden !py-2 !px-4' onClick={handleCommonRedirect}>My Learning</Button>)}

            {userRole !== 'parent' && (
              <div className='flex items-center gap-4 mxs:gap-2'>
                {userRole !== 'teacher' && userRole !== 'parent' && (
                  <button className='w-6 h-6 flex items-center justify-center text-neutral-800' onClick={handleBookmark}><IconSave width='20' height='20'/></button>
                )}
                {isAuthenticated ? <button className='w-6 h-6 flex items-center justify-center text-neutral-800' onClick={() => router.push('/notifications')}><IconBell /></button> : <button className='w-6 h-6 flex items-center justify-center text-neutral-800' onClick={handleCommonRedirect}><IconBell /></button>}
              </div>
            )}
            {
              isAuthenticated ? <Menu>
                <MenuButton className='focus-within:outline-0 focus:outline-none'>
                  <MyImage src={userData?.user?.sImage ? getImageUrl(userData?.user?.sImage) : NoProfile} width={44} height={44} alt={userData?.user?.sName || ''}
                   className='w-12 h-12 mxs:w-7 mxs:h-7 rounded-full  object-cover ' />
                </MenuButton>
                <ProfileDropdown />
              </Menu> : <MyImage onClick={handleCommonRedirect} src={userData?.user?.sImage ? getImageUrl(userData?.user?.sImage) : NoProfile} width={44} height={44} alt="no-profile" className='cursor-pointer w-12 h-12 mxs:w-7 mxs:h-7 rounded-full flex-shrink-0' />
            }
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
