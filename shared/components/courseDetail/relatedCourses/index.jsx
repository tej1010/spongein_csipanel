import React from 'react'
import MyImage from '@/shared/ui/myImage'
import Link from 'next/link'
import CourseBanner from '@/assets/images/dummy.png'
import Avtar from '@/assets/images/avtar-2.jpg'
import propTypes from 'prop-types'
import { getImageUrl } from '@/shared/utils'

function RelatedCourses({ data }) {
  return (
        <div className='bg-neutral-100 rounded-lg p-4 mxs:p-3'>
            <h6 className='text-base mxs:text-sm font-bold text-white'>Related Courses</h6>
            <div className='mt-4 mxs:mt-3 space-y-5 mxs:space-y-3'>
            {data?.length > 0 && data?.map((item) => (
                    <Link href={item?.seo?.slug || '#'} key={item?._id} className=' relative flex items-center gap-2'>
                    <MyImage src={item?.image ? getImageUrl(item?.image) : item?.sImage ? getImageUrl(item?.sImage) : CourseBanner} width={80} height={80} className='w-20 h-20 mxs:w-14 mxs:h-14 rounded-lg object-cover flex-shrink-0' alt={item?.name || item?.sSubjectName || ''} />
                    <div>
                        <p className='text-sm mxs:text-xs font-semibold text-neutral-950 line-clamp-1'>{item?.name || item?.sSubjectName || ''}</p>
                        <div className='flex items-center flex-wrap gap-1 text-xs mxs:text-[10px]/[20px] text-neutral-800 mt-1 mxs:mt-0.5'>
                            <p>{item?.name || item?.sGradeName || ''}</p>
                            <p>•</p>
                            <p>{item?.nVideoCount || item?.nEpisodeCount || 0} Videos</p>
                        </div>
                        <div className='flex items-center gap-2 mt-2 mxs:mt-1'>
                            <MyImage src={ item?.image ? getImageUrl(item?.image) : item?.sImage ? getImageUrl(item?.sImage) : Avtar} width={20} height={20} className='w-5 h-5 rounded-full object-cover flex-shrink-0' alt={item?.teacherName || item?.sTeacher || 'No Teacher'} />
                            <p className='text-xs mxs:text-[10px]/[20px] text-neutral-800'>{item?.teacherName || item?.sTeacher || 'No Teacher'}</p>
                        </div>
                    </div>
                </Link>
            ))}
                {/* <Link href='#' className=' relative flex items-center gap-2'>
                    <MyImage src={CourseBanner} width={80} height={80} className='w-20 h-20 mxs:w-14 mxs:h-14 rounded-lg object-cover flex-shrink-0' alt='Course Banner' />
                    <div>
                        <p className='text-sm mxs:text-xs font-semibold text-neutral-950'>Business Management</p>
                        <div className='flex items-center flex-wrap gap-1 text-xs mxs:text-[10px]/[20px] text-neutral-800 mt-1 mxs:mt-0.5'>
                            <p>Grade 11-12</p>
                            <p>•</p>
                            <p>18 Episodes</p>
                        </div>
                        <div className='flex items-center gap-2 mt-2 mxs:mt-1'>
                            <MyImage src={Avtar} width={20} height={20} className='w-5 h-5 rounded-lg object-cover flex-shrink-0' alt='Profile' />
                            <p className='text-xs mxs:text-[10px]/[20px] text-neutral-800'>Robert Clark</p>
                        </div>
                    </div>
                </Link>
                <Link href='#' className=' relative flex items-center gap-2'>
                    <MyImage src={CourseBanner} width={80} height={80} className='w-20 h-20 mxs:w-14 mxs:h-14 rounded-lg object-cover flex-shrink-0' alt='Course Banner' />
                    <div>
                        <p className='text-sm mxs:text-xs font-semibold text-neutral-950'>Business Management</p>
                        <div className='flex items-center flex-wrap gap-1 text-xs mxs:text-[10px]/[20px] text-neutral-800 mt-1 mxs:mt-0.5'>
                            <p>Grade 11-12</p>
                            <p>•</p>
                            <p>18 Episodes</p>
                        </div>
                        <div className='flex items-center gap-2 mt-2 mxs:mt-1'>
                            <MyImage src={Avtar} width={20} height={20} className='w-5 h-5 rounded-lg object-cover flex-shrink-0' alt='Profile' />
                            <p className='text-xs mxs:text-[10px]/[20px] text-neutral-800'>Robert Clark</p>
                        </div>
                    </div>
                </Link> */}
            </div>
        </div>
  )
}

export default RelatedCourses

RelatedCourses.propTypes = {
  data: propTypes.object
}
