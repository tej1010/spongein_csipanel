'use client'
import React from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import CardCourseDetail from '@/shared/ui/cardCourseDetail'
import Button from '@/shared/ui/button'
import { getBookmarkList } from '@/api/courses'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'
import { PageLoader } from '@/shared/ui/loaders'
import NoData from '@/shared/ui/noData'
import { useRouter } from 'next/navigation'

export default function BookMarkDetail() {
  const router = useRouter()
  const {
    data,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage
  } = useGenericInfiniteQuery({
    queryKey: 'bookmarkListData',
    queryFn: ({ start, limit }) => getBookmarkList({ start, limit }),
    limit: 12,
    getList: (page) => page?.data?.data?.results || [],
    getTotal: (page) => page?.data?.data?.total || 0,
    refetchOnMount: 'always'
  })

  return (
    <div className='py-6'>
      <div className='container'>
        <div className='flex items-center justify-between gap-3 mb-6 mxs:mb-4 xxs:flex-col xxs:items-start'>
          <div className='flex items-center gap-3 xxs:w-full'>
            <button
              onClick={() => router.back()}
              className='w-9 h-9 mxs:w-8 mxs:h-8 text-white flex-shrink-0 flex items-center justify-center hover:opacity-80 transition-opacity'
              type='button'
            >
              <span className='w-full h-full block rotate-180'>
                <IconArrowRight />
              </span>
            </button>
            <div>
              <h1 className='text-2xl mxs:text-xl font-bold text-white'>My Bookmarks</h1>
              <p className='text-base mxs:text-sm text-white mt-1'>
                Track your past lessons and pick up where you left off
              </p>
            </div>
          </div>
        </div>
        {isFetching && !data?.length && <PageLoader />}

        {/* Content Area - Bookmark cards with infinite scroll */}
         {data?.length > 0 ? (
          <>
            <div className='gap-6'>
              <div className='col-span-9 md:col-span-8 mxsm:col-span-12 h-fit'>
                <div className='grid grid-cols-4 mxsm:grid-cols-2 xxs:grid-cols-1 gap-6 h-fit'>
                  {data?.map((bookmark) => (
                    <CardCourseDetail queryKey='bookmarkListData' isBookmarked key={bookmark?._id} data={bookmark?.iVideoId || bookmark} isPremium={bookmark?.iVideoId?.ePlanType === 'premium' || bookmark?.ePlanType === 'premium'} isFetching={isFetching} />
                  ))}
                </div>
              </div>
            </div>
            {hasNextPage && (
                   <Button variant='Darkgray' isLoading={isFetchingNextPage} className='mx-auto mt-5 !px-8' disabled={isFetchingNextPage} onClick={fetchNextPage}>Load More Videos</Button>
            )}
          </>
         ) : (
          <div className='flex items-center justify-center h-[500px]'>
            <NoData message='No bookmarks found' />
          </div>
         )}
      </div>
    </div>
  )
}
