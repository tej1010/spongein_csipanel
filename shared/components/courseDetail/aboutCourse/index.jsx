import React, { useEffect, useRef, useState } from 'react'
import IconCertificate from '@/shared/icon/certificate'
import IconLifeTime from '@/shared/icon/lifeTime'
import IconPDF from '@/shared/icon/pdf'
import IconPhone from '@/shared/icon/phone'
import propTypes from 'prop-types'
import Button from '@/shared/ui/button'
import IconAngleRight from '@/shared/icon/angleRight'

function AboutCourse({ gradDetails }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverflowing, setIsOverflowing] = useState(false)
  const textRef = useRef(null)
  const toggleReadMore = () => setIsExpanded(!isExpanded)

  useEffect(() => {
    const el = textRef.current
    if (!el) return
    el.classList.remove('line-clamp-4')
    const fullHeight = el.scrollHeight
    el.classList.add('line-clamp-4')
    const visibleHeight = el.clientHeight
    setIsOverflowing(fullHeight > visibleHeight)
  }, [gradDetails?.grade?.sDescription])

  return (
    <div className='bg-neutral-100 rounded-lg p-4'>
      <h6 className='text-base font-bold text-white'>About This Course</h6>
      <p
        ref={textRef}
        className={`mt-3 text-xs/[18px] text-neutral-800 transition-all ${isExpanded ? '' : 'line-clamp-4'
          }`}
      >
        {gradDetails?.grade?.sDescription}
      </p>

      {isOverflowing && (
        <button
          onClick={toggleReadMore}
          className='flex items-center gap-2 text-xs text-sky mt-2'
        >
          {isExpanded ? 'Show less' : 'Show more'}
          <span
            className={`block transition-transform w-[14px] h-[14px] ${isExpanded ? '-rotate-90' : 'rotate-90'
              }`}
          >
            <IconAngleRight />
          </span>
        </button>
      )}
      <div className='mt-4 space-y-3 pb-3 mb-3 border-b border-neutral-200'>
        <p className='flex items-center gap-3 text-xs/[18px] text-neutral-950'><span className='w-4 h-4'><IconCertificate /></span>Certificate of completion</p>
        <p className='flex items-center gap-3 text-xs/[18px] text-neutral-950'><span className='w-4 h-4'><IconPDF /></span>Downloadable resources</p>
        <p className='flex items-center gap-3 text-xs/[18px] text-neutral-950'><span className='w-4 h-4'><IconLifeTime /></span>Lifetime access</p>
        <p className='flex items-center gap-3 text-xs/[18px] text-neutral-950'><span className='w-4 h-4 text-[#FFC107]'><IconPhone /></span>Mobile and TV access </p>
      </div>
      <Button className='w-full !text-xs'>Subscribe to Access All Episodes</Button>
    </div>
  )
}

export default AboutCourse

AboutCourse.propTypes = {
  gradDetails: propTypes.object
}
