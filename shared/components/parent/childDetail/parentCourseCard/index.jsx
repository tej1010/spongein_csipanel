import React from 'react'
import MyImage from '@/shared/ui/myImage'
import { formatWatchTime, getImageUrl } from '@/shared/utils'
import PropTypes from 'prop-types'

function ParentCourseCard({ course }) {
  return (
        <div className='bg-neutral-80 rounded-xl mxsm:min-w-[280px] mxsm:max-w-[280px]'>
            <div className='relative h-[200px] mxs:h-[180px] rounded-t-xl before:w-full before:h-full before:absolute before:bottom-0 before:left-0 before:bg-imageOverlay overflow-hidden before:z-[5] transition-all cursor-pointer box-border'>
                <MyImage
                    src={getImageUrl(course?.sImage)}
                    className='absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl group-hover:scale-110 transition-transform duration-300'
                    width={424}
                    height={600}
                    alt={course?.sName || 'Course'}
                />
            </div>
            <div className='p-3'>
                <div className='flex items-center gap-3'>
                    <p className='text-sm text-neutral-700 flex-grow'>Overall Progress</p>
                    <span className='text-sm text-sky'>{course?.nOverallProgress}%</span>
                </div>
                <div className='relative mt-1.5 bg-neutral-200 h-2 rounded-full overflow-hidden'>
                    <div className=' absolute top-0 left-0 h-full bg-sky rounded-full' style={{ width: `${course?.nOverallProgress}%` }}></div>
                </div>
                <div className='grid grid-cols-2 mt-4 gap-10'>
                    <div>
                        <span className='text-xs text-neutral-600 block'>Time Spent</span>
                        <span className='text-sm text-white mt-1'>{formatWatchTime(course?.nTotalWatchTime || 0)}</span>
                    </div>
                    <div>
                        <span className='text-xs text-neutral-600 block'>Videos</span>
                        <span className='text-sm text-white mt-1'>{course?.nVideosCompleted || 0}/{course?.nTotalVideos || 0}</span>
                    </div>
                </div>
            </div>
        </div>
  )
}

ParentCourseCard.propTypes = {
  course: PropTypes.object
}

export default ParentCourseCard
