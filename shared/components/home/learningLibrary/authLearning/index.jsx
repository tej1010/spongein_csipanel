import React from 'react'
import Link from 'next/link'
import LearningCard from '../learningCard'
import CoursesCard from '../coursesCard'
import propTypes from 'prop-types'
import NoData from '@/shared/ui/noData'

export default function AuthLearning({ learningList, popularGradeItems, isFetching }) {
  return (
    <div className='p-6 mxs:p-4 bg-neutral-100 border border-neutral-200 rounded-2xl h-full '>
    <div className='flex items-center justify-between gap-3'>
        <p className='text-base mxs:text-sm font-bold text-neutral-950'>Learning Library</p>
        <Link href='/explore' className='text-xs text-primary font-medium transition-all hover:text-sky'>View All Courses</Link>
    </div>
    <div className='grid grid-cols-4 gap-5 mxs:gap-3 mt-4 mxs:flex mxs:flex-nowrap mxs:overflow-x-auto mxs:-mr-4'>
      {learningList?.length > 0 && learningList?.map((item) => (
        <LearningCard key={item?._id} data={item} />
      ))}
    </div>
   {popularGradeItems?.length > 0 ? (
       <>
       <p className='text-base mxs:text-sm font-bold text-neutral-950 mt-5'>Popular in {popularGradeItems?.[0]?.gradeName}</p>
       <div className='grid grid-cols-4 sm:grid-cols-2 mxs:grid-cols-2 mt-4 gap-5 mxs:gap-3'>
             {popularGradeItems?.map((item) => (
               <CoursesCard key={item?._id} data={item} queryKey={['popularGradeItems']} />
             ))}
       </div>
       </>
   ) : (!isFetching && popularGradeItems?.length === 0 && <NoData message='No Videos Found in this Grade' />)}
</div>
  )
}
AuthLearning.propTypes = {
  learningList: propTypes.array.isRequired,
  popularGradeItems: propTypes.array.isRequired,
  isFetching: propTypes.bool.isRequired
}
