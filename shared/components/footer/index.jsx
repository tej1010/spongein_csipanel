import React from 'react'
import MyImage from '@/shared/ui/myImage'
import Logo from '@/assets/images/spongein-logo.png'
import Link from 'next/link'
import IconFaceBook from '@/shared/icon/faceBook'
import IconTwitter from '@/shared/icon/twitter'
import IconInstagram from '@/shared/icon/instagram'
import IconLinkedin from '@/shared/icon/linkedin'
import { useAuth } from '@/shared/context/auth-context'
import allRoutes from '@/shared/lib/allRoutes'

const links = [
  { href: '#', icon: <IconFaceBook /> },
  { href: '#', icon: <IconTwitter /> },
  { href: 'https://www.instagram.com/spongein_za/', icon: <IconInstagram /> },
  { href: 'https://za.linkedin.com/company/spongein-online', icon: <IconLinkedin /> }
]

const footerSections = [
  {
    links: [
      { href: '/explore', label: 'Courses' },
      { href: '/ai-tutor', label: 'AI Tutor', requiredAuth: true },
      { href: '#', label: 'Live Events' }
    ]
  },
  {
    links: [
      { href: '#', label: 'About Us' },
      { href: '#', label: 'Blog' },
      { href: '#', label: 'Careers' },
      { href: '#', label: 'Partners' },
      { href: '#', label: 'Contact Us' }
    ]
  },
  {
    links: [
      { href: '#', label: 'Help Center' },
      { href: '#', label: 'FAQs' },
      { href: '#', label: 'Privacy Policy' },
      { href: '#', label: 'Terms of Service' }
    ]
  }
]

function Footer() {
  const { isAuthenticated } = useAuth()

  return (
    <footer className='bg-neutral-50 py-12 mxs:py-4'>
      <div className='container '>
        <div className='grid grid-cols-12 gap-4 pb-10 mxs:pb-5 mxs:gap-6'>
          <div className='col-span-4 pr-10 mxs:pr-0 mxs:col-span-12'>
            <MyImage src={Logo} width={160} height={40} alt="Spongein Logo" className='w-40 h-10 md:w-36 md:h-9 mxs:w-[136px] mxs:h-[34px]' />
            <p className='text-base mxs:text-xs text-neutral-950 mt-6 mxs:mt-3'>Your African learning hub with interactive lessons, AI tutoring, and skill-building courses.</p>
            <div className='flex items-center gap-2 mt-6 mxs:mt-3'>
              {links.map((item, idx) => (
                <Link
                  key={idx}
                  href={item?.requiredAuth && !isAuthenticated ? allRoutes?.login : item?.href}
                  className='w-6 h-6 flex items-center justify-center text-[#B3B3B3] transition-all hover:text-primary'
                  target='_blank'
                >
                  {item.icon}
                </Link>
              ))}
            </div>
          </div>
          <div className='col-span-3 pl-14 mxsm:pl-0 mxs:col-span-4'>
             <p className='text-base mxs:text-sm font-semibold text-white'>Platform</p>
             <div className='mt-2 flex flex-col gap-3 mxs:gap-2'>
               {footerSections[0].links.map((link, linkIdx) => (
                 <Link
                   key={linkIdx}
                   href={link.href}
                   className='text-sm mxs:text-xs w-fit text-neutral-800 transition-all hover:text-primary'
                 >
                   {link.label}
                 </Link>
               ))}
             </div>
          </div>
          <div className='col-span-3 mxs:col-span-4'>
             <p className='text-base mxs:text-sm font-semibold text-white'>Company</p>
             <div className='mt-2 flex flex-col gap-3 mxs:gap-2'>
               {footerSections[1].links.map((link, linkIdx) => (
                 <Link
                   key={linkIdx}
                   href={link.href}
                   className='text-sm mxs:text-xs w-fit text-neutral-800 transition-all hover:text-primary'
                 >
                   {link.label}
                 </Link>
               ))}
             </div>
          </div>
          <div className='col-span-2 mxs:col-span-4'>
             <p className='text-base mxs:text-sm font-semibold text-white'>Support</p>
             <div className='mt-2 flex flex-col gap-3 mxs:gap-2'>
               {footerSections[2].links.map((link, linkIdx) => (
                 <Link
                   key={linkIdx}
                   href={link.href}
                   className='text-sm mxs:text-xs w-fit text-neutral-800 transition-all hover:text-primary'
                 >
                   {link.label}
                 </Link>
               ))}
             </div>
          </div>
        </div>
        <div className='pt-5 mxs:pt-3  border-t border-neutral-200'>
          <p className='text-neutral-900 text-sm mxs:text-xs mb-0'> &copy; {new Date().getFullYear()} Spongein Learning. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
