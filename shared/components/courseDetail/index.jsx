'use client'
import React, { useEffect, useState } from 'react'
import CourseDetailBanner from './courseDetailBanner'
import CustomSelect from '@/shared/ui/select'
import CardCourseDetail from '@/shared/ui/cardCourseDetail'
import Button from '@/shared/ui/button'
import AboutCourse from './aboutCourse'
import propTypes from 'prop-types'
import RelatedCourses from './relatedCourses'
import NoData from '@/shared/ui/noData'
import { getTermList, getVideoList } from '@/api/courses'
import { useQueryClient } from '@tanstack/react-query'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'
import Loader from '@/shared/ui/loaders'
// import UpNext from './upNext'

function CourseDetail({ courseDetails, gradDetails, subjectDetails }) {
  const [term, setTerm] = useState('')
  const queryClient = useQueryClient()
  // Get total from query cache - try with empty search first, then with any search
  const [totalTerms, setTotalTerms] = useState(0)

  const {
    data: termList,
    onScrollBottom: handleMenuScrollToBottom,
    onSearch: handleInputChange,
    isFetchingNextPage: isTermListFetchingNextPage,
    isFetching: isTermListFetching
  } = useGenericInfiniteQuery({
    queryKey: 'TermList',
    queryFn: ({ start, limit, search, ...rest }) => getTermList({ start, limit, search, ...rest }),
    basePayload: {
      subjectId: subjectDetails?.subject?._id,
      gradeId: gradDetails?.grade?._id
    },
    limit: 10,
    getList: (page) => page?.data?.data?.results || [],
    getTotal: (page) => page?.data?.data?.total || 0,
    searchEnabled: true,
    enabled: true
  })

  useEffect(() => {
    const basePayload = {
      subjectId: subjectDetails?.subject?._id,
      gradeId: gradDetails?.grade?._id,
      limit: 10
    }
    // Try to get total from query cache (with or without search)
    const queryKeys = [
      ['TermList', { ...basePayload, search: '' }],
      ['TermList', basePayload]
    ]

    for (const queryKey of queryKeys) {
      const queryData = queryClient.getQueryData(queryKey)
      if (queryData?.pages?.[0]?.data?.data?.total) {
        setTotalTerms(queryData.pages[0].data.data.total)
        break
      }
    }
  }, [queryClient, subjectDetails?.subject?._id, gradDetails?.grade?._id, termList])

  // const termOptions = termList.map(g => ({ value: g._id, label: g.sName }))

  const {
    data: videoList,
    hasNextPage: hasNextPageVideoList,
    isFetchingNextPage: isVideoListFetchingNextPage,
    onScrollBottom: handleVideoListScrollToBottom,
    isFetching: isVideoListPending
  } = useGenericInfiniteQuery({
    queryKey: 'videoList',
    queryFn: ({ start, limit, ...rest }) => getVideoList({ start, limit, ...rest }),
    basePayload: {
      subjectId: subjectDetails?.subject?._id,
      gradeId: gradDetails?.grade?._id,
      termId: term?._id,
      search: ''
    },
    limit: 12,
    getList: (page) => page?.data?.data?.results || [],
    getTotal: (page) => page?.data?.data?.total || 0,
    searchEnabled: false,
    enabled: termList && totalTerms > 0 && !!term?._id,
    gcTime: 0
  })

  useEffect(() => {
    if (termList.length > 0 && !term) {
      setTerm(termList[0])
    }
  }, [termList, term])

  return (
    <>
      <CourseDetailBanner gradDetails={gradDetails} subjectDetails={subjectDetails} totalTerms={totalTerms} />
      <div className=' container py-8'>
        <div className='flex items-center xxs:items-start justify-between xxs:flex-col gap-3 mb-5'>
          <div className='flex items-center xxs:flex-col xxs:items-start gap-3 xxs:w-full'>
            <CustomSelect
              parentClass='w-[170px] xxs:w-full'
              className='detail-select z-20'
              onInputChange={handleInputChange}
              value={term}
              storeCompleteObject={true}
              onChange={(selected) => setTerm(selected)}
              options={termList}
              getOptionLabel={(option) => option?.sName}
              getOptionValue={(option) => option?._id}
              onMenuScrollToBottom={handleMenuScrollToBottom}
              isLoading={isTermListFetchingNextPage || isTermListFetching}
            />
          </div>
          <p className='text-sm text-white font-medium'>{totalTerms} Terms</p>
        </div>
          <div className='grid grid-cols-12 gap-6'>
          <div className='col-span-9 md:col-span-8 mxsm:col-span-12 h-fit'>
          {videoList?.length > 0 ? (
            <div className='col-span-9 md:col-span-8 grid grid-cols-3 mxsm:col-span-12 xs:grid-cols-2 xxs:grid-cols-1 gap-6 h-fit'>
              {videoList?.map((item) => (
                <CardCourseDetail queryKey='videoList' key={item?._id} data={item} isFetching={isVideoListPending} />
              ))}
              {
                hasNextPageVideoList && (
                  <div className='col-span-3 xs:col-span-2 xxs:col-span-1 flex items-center justify-center'>
                    <Button variant='Darkgray' className='!px-8' isLoading={isVideoListFetchingNextPage} disabled={isVideoListFetchingNextPage} onClick={handleVideoListScrollToBottom}>Load More Episodes</Button>
                  </div>
                )
              }
            </div>
          ) : isVideoListPending ? <div className='flex items-center justify-center h-[500px]'><Loader/></div> : <NoData message='No Videos Found' />}
          </div>
            <div className='col-span-3 mxsm:col-span-12'>
              <div className='sticky top-[90px] space-y-5'>
                <AboutCourse gradDetails={gradDetails} />
               {/* { courseDetails?.upNext?.length > 0 && <UpNext data={courseDetails?.upNext}/>} */}
               { courseDetails?.related?.length > 0 && <RelatedCourses data={courseDetails?.related}/>}
              </div>
            </div>
          </div>
      </div>
    </>
  )
}

export default CourseDetail

CourseDetail.propTypes = {
  videoListParams: propTypes.object,
  gradDetails: propTypes.object,
  subjectDetails: propTypes.object,
  courseDetails: propTypes.object
}
