"use client"
import React, { useState } from 'react'
import CustomSelect from '@/shared/ui/select'
import LearningCard from './learningCard'
import NoHistory from '@/assets/images/no-history.svg'
import Button from '@/shared/ui/button'
import MyImage from '@/shared/ui/myImage'
import IconPlay from '@/shared/icon/play'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'
import { getWatchHistory } from '@/api/user'
import { getLearningCardData, watchStatus } from '@/shared/utils'
import { PageLoader } from '@/shared/ui/loaders'

function MyLearning() {
  const [selectedWatchStatus, setSelectedWatchStatus] = useState('')

  const {
    data: watchHistoryList,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isFetching
  } = useGenericInfiniteQuery({
    queryKey: ['watchHistory', selectedWatchStatus?.value],
    queryFn: ({ start, limit }) => getWatchHistory({ start, limit, ...(selectedWatchStatus?.value && { watchStatus: selectedWatchStatus?.value }) }),
    getList: (data) => data?.data?.data?.results || data?.data?.results || [],
    getTotal: (data) => data?.data?.data?.total || data?.data?.total || 0,
    limit: 10,
    refetchOnMount: 'always'
  })

  return (
        <div className='py-6'>
            <div className='container'>
              {isFetching && !watchHistoryList?.length && <PageLoader />}
                <div className='flex xxs:flex-col items-end xxs:items-start justify-between gap-4'>
                    <div>
                        <h2 className='text-2xl mxs:text-xl font-bold text-neutral-950'>My Learning</h2>
                        <p className='text-base mxs:text-sm text-neutral-900 mt-1'>Track your past lessons and pick up where you left off</p>
                    </div>
                    <CustomSelect
                        parentClass='w-[165px] xxs:w-full'
                        options={watchStatus}
                        onChange={(option) => setSelectedWatchStatus(option)}
                        className='learning-select'
                        value={selectedWatchStatus}
                        storeCompleteObject={true}
                    />
                </div>
                {watchHistoryList && watchHistoryList.length > 0 ? (
                  <>
                    <div className='mt-6 mxs:mt-4 space-y-4'>
                      {watchHistoryList.map((item) => {
                        const videoDetails = getLearningCardData(item)
                        return (
                          <LearningCard
                            key={videoDetails.key}
                            seo={item?.iVideoId?.seo}
                            image={videoDetails.image}
                            title={videoDetails.title}
                            subtitle={videoDetails.subtitle}
                            progress={videoDetails.progress}
                            watchedDate={videoDetails.watchedDate}
                            isCompleted={videoDetails.isCompleted}
                          />
                        )
                      })}
                    </div>
                    {hasNextPage && (
                   <Button variant='Darkgray' isLoading={isFetchingNextPage} className='mx-auto mt-5 !px-8' disabled={isFetchingNextPage} onClick={fetchNextPage}>Load More Videos</Button>
                    )}
                  </>
                ) : (
                  !isFetching && watchHistoryList?.length === 0 &&
                  <div className='text-center max-w-[600px] mx-auto'>
                  <MyImage src={NoHistory} alt="No History" className='mx-auto' width={200} height={200} />
                  <h3 className='text-2xl mxs:text-xl font-bold text-neutral-950 mt-6'>No history yet</h3>
                  <p className='text-lg mxs:text-base text-neutral-600 mt-3'>Start watching lessons and they&apos;ll appear here. Track your progress, resume where you left off, and revisit your favorite content anytime.</p>
                  <Button href='/explore' className='!mt-6 !px-4 !py-3 !text-base mxs:!text-sm mx-auto'>
                    <span className='w-4 h-4'><IconPlay /></span> Browse Courses
                  </Button>
                </div>

                )}
            </div>
        </div>
  )
}

export default MyLearning
