import React from 'react'
import MyImage from '@/shared/ui/myImage'
import Avtar1 from '@/assets/images/avtar-1.jpg'
import Avtar2 from '@/assets/images/avtar-2.jpg'
import Button from '@/shared/ui/button'
import { useAuth } from '@/shared/context/auth-context'
import allRoutes from '@/shared/lib/allRoutes'
import { useRouter } from 'next/navigation'

const avatars = [
  { src: Avtar1, alt: 'Avatar 1' },
  { src: Avtar2, alt: 'Avatar 2' }
]

function LiveClassesCard() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()

  const handleCommonRedirect = () => {
    if (!isAuthenticated) {
      router.push(allRoutes?.login)
    }
  }

  return (
        <div className='p-6 mxs:p-4 bg-neutral-50 rounded-xl flex items-start mxs:flex-col justify-between gap-10 mxs:gap-5 mt-6 mxs:mt-3'>
            <div className='flex items-start gap-7'>
                <div className='flex-shrink-0 w-[132px] mxs:w-[75px] text-center'>
                    <div className='flex items-center flex-col gap-1 text-center p-3 bg-neutral-0 rounded-lg'>
                        <span className='text-xl mxs:text-base font-bold text-yellow'>25</span>
                        <span className='text-base mxs:text-xs/[18px] text-neutral-800'>Aug</span>
                    </div>
                    <p className='text-base mxs:text-[10px]/[12px] text-[#B3B3B3] mt-3'>4:00 PM EAT</p>
                </div>
                <div className='flex-grow'>
                    <h3 className='text-lg mxs:text-sm font-semibold text-neutral-950'>Career Skills for the Future of Work in Africa</h3>
                    <p className='text-base mxs:text-xs/[18px] text-neutral-600 mt-3 mxs:mt-2'>Learn which skills are most in-demand across African job markets and how to develop them effectively.</p>
                    <div className='flex items-center gap-2 mt-5 mxs:mt-4'>
                        <div className='flex items-center'>
                            {avatars.map((avatar, idx) => (
                                <MyImage
                                    key={idx}
                                    src={avatar.src}
                                    width={32}
                                    height={32}
                                    className='w-8 h-8 mxs:w-6 mxs:h-6 rounded-full object-cover border-2 border-[#121212] first:ml-0 -ml-2.5'
                                    alt={avatar.alt}
                                />
                            ))}
                        </div>
                        <p className='text-sm mxs:text-[10px]/[12px] text-neutral-800'>With Dr. Nnamdi O. and Sarah M.</p>
                    </div>
                </div>
            </div>
            <Button variant='outline-btn' className='text-sm px-[64px] whitespace-nowrap mxs:w-full' onClick={handleCommonRedirect}>Join Now</Button>
        </div>
  )
}

export default LiveClassesCard
