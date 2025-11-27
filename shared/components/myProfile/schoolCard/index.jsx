'use client'
import React from 'react'
import MyImage from '@/shared/ui/myImage'
import NoProfile from '@/assets/images/no-profile.svg'
import { useAuth } from '@/shared/context/auth-context'
import { getImageUrl, getTimeAgo } from '@/shared/utils'

function SchoolCard() {
  const { userData } = useAuth()
  return (
            <div className='px-8 py-6 mxs:px-4 mxs:py-4 bg-neutral-80 rounded-xl mb-[30px]'>
                <div className='flex justify-between gap-4 mxs:flex-col mxs:items-start'>
                    <div className='flex items-center gap-4 mxs:gap-3'>
                        <MyImage
                            width={64}
                            height={64}
                            src={getImageUrl(userData?.sImage) || NoProfile}
                            className='w-16 h-16 mxs:w-12 mxs:h-12 object-cover rounded-full flex-shrink-0'
                            alt={userData?.sSchool}
                        />
                        <div className='flex flex-col gap-2 mxs:gap-1'>
                            <h6 className='text-2xl mxs:text-base text-white font-bold'>
                                {userData?.sName}
                            </h6>
                            <div className='flex items-center gap-2 mxs:flex-wrap'>
                                <span className='px-2 py-0.5 rounded-[20px] text-xs font-medium bg-purple text-neutral-950 block'>
                                    School Administrator
                                </span>
                                <span className='text-sm mxs:text-xs flex-wrap font-normal text-neutral-900 block'>
                                    {userData?.sSchool}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className='text-xs font-normal text-neutral-700'>
                        Last login: {getTimeAgo(userData?.dLastSeen) || '—'}
                    </div>
                </div>
            </div>
  )
}

export default SchoolCard
