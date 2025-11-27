import React from 'react'
import MyImage from '@/shared/ui/myImage'
import Link from 'next/link'
import CourseBanner from '@/assets/images/dummy.png'
import IconPlay from '@/shared/icon/play'
import IconLock from '@/shared/icon/lock'
import propTypes from 'prop-types'
import { getImageUrl } from '@/shared/utils'

function UpNext({ data }) {
  return (
        <div className='bg-neutral-100 rounded-lg p-4 mxs:p-3'>
            <h6 className='text-base mxs:text-sm font-bold text-white'>Up Next</h6>
            <div className='mt-3 space-y-3 mxs:space-y-2'>
              {data?.length > 0 && data?.map((item) => (
                <Link href={item?.seo?.slug || '#'} key={item?._id} className='relative flex items-center gap-2 py-3 pl-3 pr-9 bg-neutral-50 rounded-xl hover:before:border-primary before:absolute before:w-full before:h-full before:bg-transparent before:top-0 before:left-0 before:transition-all before:rounded-l-xl before:border-transparent before:border-l'>
                    <MyImage fallbackSrc={CourseBanner} onErrorSrc={CourseBanner} src={ item?.thumbnailUrl ? getImageUrl(item?.thumbnailUrl) : item?.sThumbnailUrl ? getImageUrl(item?.sThumbnailUrl) : CourseBanner} width={48} height={48} className='w-12 h-12 rounded-lg object-cover flex-shrink-0' alt={item?.title || item?.sTitle || ''} />
                    <div>
                        <p className='text-sm mxs:text-xs font-medium text-neutral-950'>{item?.title || item?.sTitle || ''}</p>
                        <p className='text-xs mxs:text-[10px]/[20px] text-neutral-800 mt-1'>{item?.duration || item?.iDuration || '00:00:00'}</p>
                    </div>
                    <span className='w-4 h-4 absolute top-2/4 -translate-y-2/4 right-4 text-neutral'>{item?.isPremium ? <IconLock /> : <IconPlay />}</span>
                </Link>
              ))
              }
                {/* <Link href='#' className='relative flex items-center gap-2 py-3 pl-3 pr-9 bg-neutral-50 rounded-xl hover:before:border-primary before:absolute before:w-full before:h-full before:bg-transparent before:top-0 before:left-0 before:transition-all before:rounded-l-xl before:border-transparent before:border-l'>
                    <MyImage src={CourseBanner} width={48} height={48} className='w-12 h-12 rounded-lg object-cover flex-shrink-0' alt='Course Banner' />
                    <div>
                        <p className='text-sm mxs:text-xs font-medium text-neutral-950'>01. Company Theory</p>
                        <p className='text-xs mxs:text-[10px]/[20px] text-neutral-800 mt-1'>12:45</p>
                    </div>
                    <span className='w-4 h-4 absolute top-2/4 -translate-y-2/4 right-4 text-neutral'><IconLock /></span>
                </Link>
                <Link href='#' className='relative flex items-center gap-2 py-3 pl-3 pr-9 bg-neutral-50 rounded-xl hover:before:border-primary before:absolute before:w-full before:h-full before:bg-transparent before:top-0 before:left-0 before:transition-all before:rounded-l-xl before:border-transparent before:border-l'>
                    <MyImage src={CourseBanner} width={48} height={48} className='w-12 h-12 rounded-lg object-cover flex-shrink-0' alt='Course Banner' />
                    <div>
                        <p className='text-sm mxs:text-xs font-medium text-neutral-950'>01. Company Theory</p>
                        <p className='text-xs mxs:text-[10px]/[20px] text-neutral-800 mt-1'>12:45</p>
                    </div>
                    <span className='w-4 h-4 absolute top-2/4 -translate-y-2/4 right-4 text-neutral'><IconLock /></span>
                </Link> */}
            </div>
        </div>
  )
}

export default UpNext

UpNext.propTypes = {
  data: propTypes.object
}
