'use client'
import React, { useEffect, useRef, useState } from 'react'
import IconShare from '@/shared/icon/share'
import Breadcrumb from '@/shared/ui/breadcrumb'
import Button from '@/shared/ui/button'
import IconAngleRight from '@/shared/icon/angleRight'
import PhysicalSciences2 from '@/assets/images/physical-sciences2.png'
import MyImage from '@/shared/ui/myImage'
import Link from 'next/link'
import IconProfile from '@/shared/icon/profile'
import propTypes from 'prop-types'
import NoData from '@/shared/ui/noData'
import { getImageUrl } from '@/shared/utils'
import { usePathname } from 'next/navigation'
import allRoutes from '@/shared/lib/allRoutes'

function Subject({ data, grad }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverflowing, setIsOverflowing] = useState(false)
  const pathname = usePathname()

  const textRef = useRef(null)

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded)
  }
  useEffect(() => {
    const el = textRef.current
    if (!el) return
    el.classList.remove("line-clamp-4")
    const fullHeight = el.scrollHeight
    el.classList.add("line-clamp-4")
    const visibleHeight = el.clientHeight
    setIsOverflowing(fullHeight > visibleHeight)
  }, [grad?.grade?.sDescription])
  // Share function
  const shareGrade = async () => {
    const shareData = {
      title: grad?.grade?.sName || 'Grade',
      text: grad?.grade?.sDescription || '',
      url: window.location.href
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`)
      } catch (err) {
        console.error('Failed to copy:', err)
      }
    }
  }
  return (
    <div className='pt-6 pb-12'>
      <div className='container'>
        <Breadcrumb items={[
          { label: 'Explore', href: '/explore' },
          { label: grad?.grade?.sName, href: '#' }
        ]} />
        <div className='bg-neutral-80 p-6 mxs:p-4 rounded-lg mt-6 flex items-start mxs:flex-col gap-6 mxs:gap-3'>
          <div className='flex-grow'>
            <h2 className='text-[32px]/[48px] mxs:text-xl font-bold text-white mb-3 mxs:mb-1.5'>{grad?.grade?.sName}</h2>
            <p className={`text-base mxs:text-sm text-neutral-700 ${isExpanded ? '' : 'line-clamp-4'}`} ref={textRef}>
              {grad?.grade?.sDescription}
            </p>
            {isOverflowing && (
            <button
              className='flex items-center gap-2 w-fit text-lg mxs:text-sm text-sky mt-3 mxs:mt-2'
              onClick={toggleReadMore}
            >
              {isExpanded ? 'Show less' : 'Show more'}
              <span className={`block transition-transform w-[18px] h-[18px] ${isExpanded ? '-rotate-90' : 'rotate-90'}`}><IconAngleRight /></span>
            </button>
            )}
          </div>
          <Button className='!py-2.5 !px-3 !text-sm flex-shrink-0 mxs:w-full' onClick={shareGrade}>
            <span className='w-4 h-4'><IconShare /></span> Share Grade
          </Button>
        </div>
        <div className='mt-6 mxs:mt-4'>
          <h2 className='text-2xl mxs:text-lg font-bold text-white mb-6 mxs:mb-4'>All {grad?.grade?.sName} Subjects</h2>
          {data?.results?.length > 0 ? <div className='grid grid-cols-3 xs:grid-cols-2 xxs:grid-cols-1 gap-6'>
            {data?.results?.map((subject, index) => (
              <div key={index} className='bg-neutral-100 rounded-xl overflow-hidden relative group'>
                <Link href={pathname?.includes('/explore/') ? allRoutes.explore + subject?.seo?.slug || '#' : subject?.seo?.slug || '#'} className='absolute inset-0 z-10'></Link>
                <div className='relative h-[200px] rounded-t-xl before:w-full before:h-4/5 before:absolute before:bottom-0 before:left-0 before:bg-GradeCard overflow-hidden before:z-[5] transition-all cursor-pointer box-border'>
                  <MyImage
                    src={subject?.sImage ? getImageUrl(subject?.sImage) : PhysicalSciences2 }
                    className='absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl group-hover:scale-110 transition-transform duration-300'
                    width={424}
                    height={600}
                    alt={subject?.sName}
                  />
                </div>
                <div className='p-3 flex items-start justify-between gap-2'>
                  <div>
                    <p className='text-base mxsm:text-sm font-semibold text-neutral-950 mb-2 line-clamp-1'>{subject?.sName}</p>
                    <p className='flex items-starts gap-2 text-xs text-neutral-800'>
                      <span className='w-4 h-4 block text-neutral-950'><IconProfile /></span>{subject?.sTeacher}
                    </p>
                  </div>
                  <span className='py-1 px-2 text-xs bg-primary text-white font-medium rounded-full inline-block flex-shrink-0'>{subject.nTermCount + ' Terms'}</span>
                </div>
              </div>
            ))}
          </div> : <NoData message='No Subjects Found' />}
        </div>
      </div>
    </div>
  )
}

export default Subject
Subject.propTypes = {
  data: propTypes.object,
  grad: propTypes.object
}
