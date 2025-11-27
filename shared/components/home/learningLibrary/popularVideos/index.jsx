import React from 'react'
import CoursesCard from '../coursesCard'
import propTypes from 'prop-types'
import NoData from '@/shared/ui/noData'

export default function PopularVideos({ popularVideos, isFetching }) {
  return (
    <div className='p-4 mxs:p-4 bg-neutral-100 border border-neutral-200 rounded-2xl h-full '>
    <div className='flex items-center justify-between gap-3'>
        <p className='text-base mxs:text-sm font-bold text-neutral-950'>Popular Videos</p>
    </div>
    <div className='grid grid-cols-4 sm:grid-cols-2 mxs:grid-cols-1 mt-4 gap-5 mxs:gap-3'>
        {
          popularVideos?.length > 0 && popularVideos?.map((item) => (
            <CoursesCard key={item?._id} data={item} queryKey={['popularVideos']} />
          ))
        }
    </div>
    { !isFetching && popularVideos?.length === 0 && <NoData message='No Popular Videos Found' /> }
</div>
  )
}
PopularVideos.propTypes = {
  popularVideos: propTypes.array.isRequired,
  isFetching: propTypes.bool.isRequired
}
