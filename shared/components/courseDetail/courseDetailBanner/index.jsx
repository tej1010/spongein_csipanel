import React from 'react'
import CourseBanner from '@/assets/images/course-banner.jpg'
import MyImage from '@/shared/ui/myImage'
import Profile from '@/assets/images/no-profile.svg'
import IconPlay from '@/shared/icon/play'
import IconUsers from '@/shared/icon/users'
import IconShares from '@/shared/icon/shares'
// import Button from '@/shared/ui/button'
// import IconPlus from '@/shared/icon/plus'
import propTypes from 'prop-types'
import { getImageUrl } from '@/shared/utils'

function CourseDetailBanner({ gradDetails, subjectDetails, totalTerms }) {
  const shareGrade = async () => {
    const shareData = {
      title: subjectDetails?.subject?.sName || 'Subject',
      text: subjectDetails?.subject?.sDescription || '',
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
    <div className='relative flex items-end mxsm:items-center min-h-[340px] mxs:min-h-[200px] after:absolute after:w-full after:h-full after:bg-black/55 after:top-0 after:left-0' style={{ backgroundImage: `url(${CourseBanner.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className=' container'>
        <div className=' relative py-6 flex items-end mxs:flex-col gap-3 mxs:gap-5 justify-between z-10'>
          <div className='max-w-[800px]'>
            <div className='flex items-center flex-wrap gap-2 mb-5'>
              <p className='text-xs/[18px] font-semibold text-white bg-sky px-3 py-1 rounded-full'>{gradDetails?.grade?.sName || 'No Grade'}</p>
              <span className=' block w-1 h-1 bg-neutral-700 rounded-full'></span>
              <p className='text-xs/[18px] text-neutral-950 flex items-center gap-2'><span className='w-4 h-4 block'><IconPlay /></span> {totalTerms} Terms</p>
              <span className=' block w-1 h-1 bg-neutral-700 rounded-full'></span>
              <p className='text-xs/[18px] text-neutral-950 flex items-center gap-2'><span className='w-4 h-4 block'><IconUsers /></span> 4.2k Students</p>
            </div>
            <h1 className='text-[32px]/[42px] mxs:text-xl font-bold text-white'>{subjectDetails?.subject?.sName || 'No Subject'}</h1>
            <p className='text-base mxs:text-xs text-neutral-700 mt-1'>{subjectDetails?.subject?.sDescription}</p>
            <div className='flex items-center gap-2 mt-5 mxs:mt-3'>
              <MyImage width={40} height={40} src={subjectDetails?.subject?.sImage ? getImageUrl(subjectDetails?.subject?.sImage) : Profile} className='w-10 h-10 mxs:w-8 mxs:h-8 flex-shrink-0 object-cover rounded-full border border-primary' alt='Profile' />
              <div>
                <p className='text-base mxs:text-xs font-semibold text-white'>{subjectDetails?.subject?.sTeacher || 'No Teacher'}</p>
                <p className='text-sm mxs:text-[10px]/[18px] font-medium text-neutral-700'>{subjectDetails?.subject?.sName || 'No Title'}</p>
              </div>
            </div>
          </div>
          <div className='flex items-center gap-3 flex-shrink-0'>
            <button onClick={shareGrade} className='w-10 h-10 xxs:w-8 xxs:h-8 bg-black rounded-full p-3 xxs:p-2 flex items-center justify-center'><IconShares /></button>
            {/* <Button className='!text-sm mxs:!text-xs !rounded-full font-medium !py-2.5 !px-4 mxs:!py-1.5  mxs:!px-2'><span className='w-6 h-6 mxs:w-5 mxs:h-5'><IconPlus /></span> My List</Button> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailBanner

CourseDetailBanner.propTypes = {
  gradDetails: propTypes.object,
  subjectDetails: propTypes.object,
  totalTerms: propTypes.number
}
