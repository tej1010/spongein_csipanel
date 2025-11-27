'use client'
import React, { useState } from 'react'
import MyImage from '../myImage'
import IconSave from '@/shared/icon/save'
import IconSaveFill from '@/shared/icon/saveFill'
// import IconLock from '@/shared/icon/lock'
import PropTypes from 'prop-types'
import Link from 'next/link'
import { getImageUrl } from '@/shared/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addToFavorite, removeFromFavorite } from '@/api/courses'
import { useAuth } from '@/shared/context/auth-context'
import allRoutes from '@/shared/lib/allRoutes'
import CourseBanner from '@/assets/images/dummy.png'

function CardCourseDetail({ isPremium = true, data, isBookmarked, queryKey, isFetching }) {
  const { isAuthenticated } = useAuth()
  const queryClient = useQueryClient()

  const [isSaved] = useState(false)

  const { mutate: addToFavoriteMutate, isPending: isAddingToFavorite } = useMutation({
    mutationFn: () => addToFavorite({ iVideoId: data?._id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] })
    }
  })

  const { mutate: removeFromFavoriteMutate, isPending: isRemovingFromFavorite } = useMutation({
    mutationFn: () => removeFromFavorite({ iVideoId: data?._id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] })
    }
  })

  const handleAddToFavorite = () => {
    if (!isAuthenticated) {
      window.location.href = allRoutes?.login
      return
    }
    if (isAddingToFavorite || isRemovingFromFavorite) return
    const payload = { iVideoId: data?._id }
    isBookmarked ? removeFromFavoriteMutate(payload) : data?.isBookmarked ? removeFromFavoriteMutate(payload) : addToFavoriteMutate(payload)
  }
  return (
        <div className='bg-neutral-100 rounded-lg overflow-hidden relative group'>
            <Link href={isAuthenticated ? data?.seo?.slug || '#' : allRoutes?.login} className='absolute inset-0 z-[10]'></Link>
            <div className='relative flex p-3 flex-col justify-between gap-2 h-[200px] rounded-t-xl before:w-full before:h-4/5 before:absolute before:bottom-0 before:left-0 before:bg-GradeCard overflow-hidden before:z-[5] transition-all box-border'>
                <MyImage
                    src={getImageUrl(data?.sThumbnailUrl) || CourseBanner}
                    fallbackSrc={CourseBanner}
                    onErrorSrc={CourseBanner}
                    className='absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl group-hover:scale-110 transition-transform duration-300'
                    width={424}
                    height={600}
                    alt={data?.sTitle || ''}
                />
                <div className='flex justify-end relative'>
                    <button
                        className={`w-8 h-8 bg-neutral-200 rounded-full p-2 flex items-center justify-center z-[10] disabled:cursor-not-allowed ${isSaved ? 'text-primary' : 'text-neutral-600'}`}
                        onClick={handleAddToFavorite}
                        disabled={isAddingToFavorite || isRemovingFromFavorite || isFetching}
                    >
                        {isBookmarked ? <IconSaveFill className='text-primary' /> : data?.isBookmarked ? <IconSaveFill className='text-primary' /> : <IconSave />}
                    </button>
                </div>
                <div className='flex items-center gap-3 relative z-10 justify-between w-full'>
                    <p className='text-sm text-white font-bold line-clamp-2'>{data?.sTitle}</p>
                    <span className='inline-block text-white text-xs pt-1 pb-0.5 px-2 rounded-full bg-neutral-200'>{data?.iDuration || '00:00:00'}</span>
                </div>
            </div>
            <div className='px-4 py-3'>
                <p className='text-xs text-neutral-800 line-clamp-2'>{data?.sDescription}</p>
                {isBookmarked && (
                    <div className='mt-2'>
                        <p className='text-xs text-neutral-600'>
                            {data?.iSubjectId?.sName} • {data?.iTermId?.sName}
                        </p>
                    </div>
                )}
                {/* <div
                    className={`inline-flex items-center justify-between mt-3 px-3 py-1.5 rounded-full text-xs gap-1.5 ${isPremium ? 'text-sky bg-[#2196F333]' : 'text-green bg-[#00FF1A33]'}`}
                > */}
                   <div
                    className={`inline-flex items-center justify-between mt-3 px-3 py-1.5 rounded-full text-xs gap-1.5  text-green bg-[#00FF1A33]`}
                >
                  Free
                    {/* {isPremium ? (
                        <>
                            <span className='w-3 h-3 block'>
                                <IconLock />
                            </span>
                            Premium
                        </>
                    ) : 'Free'} */}
                </div>
            </div>
        </div>
  )
}
CardCourseDetail.propTypes = {
  isPremium: PropTypes.bool,
  data: PropTypes.object,
  isBookmarked: PropTypes.bool,
  queryKey: PropTypes.string,
  isFetching: PropTypes.bool
}

export default CardCourseDetail
