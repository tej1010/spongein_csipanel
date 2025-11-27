'use client'
import React from 'react'
import PhysicalSciences2 from '@/assets/images/physical-sciences2.png'
import IconSave from '@/shared/icon/save'
import IconSaveFill from '@/shared/icon/saveFill'
import PropTypes from 'prop-types'
import Link from 'next/link'
import MyImage from '@/shared/ui/myImage'
// import IconThumb from '@/shared/icon/thumb'
import IconEyeDark from '@/shared/icon/eyeDark'
import { useAuth } from '@/shared/context/auth-context'
import allRoutes from '@/shared/lib/allRoutes'
import { addToFavorite, removeFromFavorite } from '@/api/courses'
import { queryClient } from '@/shared/components/queryClient'
import { useMutation } from '@tanstack/react-query'
import { getImageUrl } from '@/shared/utils'

function CoursesCard({ isPremium = true, data, queryKey }) {
  const { isAuthenticated } = useAuth()
  const { mutate: addToFavoriteMutate, isPending: isAddingToFavorite } = useMutation({
    mutationFn: () => addToFavorite({ iVideoId: data?._id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
    }
  })
  const { mutate: removeFromFavoriteMutate, isPending: isRemovingFromFavorite } = useMutation({
    mutationFn: () => removeFromFavorite({ iVideoId: data?._id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey })
    }
  })
  const handleBookmark = () => {
    if (!isAuthenticated) {
      window.location.href = allRoutes?.login
    } else {
      if (isAddingToFavorite || isRemovingFromFavorite) return
      const payload = { iVideoId: data?._id }
      data?.isBookmarked ? removeFromFavoriteMutate(payload) : addToFavoriteMutate(payload)
    }
  }

  return (
    <div className='bg-neutral-80 rounded-xl overflow-hidden relative group border border-neutral-200'>
      <Link href={isAuthenticated ? data?.seo?.slug || '#' : allRoutes?.login} className='absolute inset-0 z-[10]'></Link>
      <div className='relative flex p-3 flex-col justify-between gap-2 h-[140px] rounded-t-xl before:w-full before:h-full before:absolute before:bottom-0 before:left-0 before:bg-neutral-0/40 overflow-hidden before:z-[5] transition-all box-border'>
        <MyImage
          src={data?.thumbnailUrl ? getImageUrl(data?.thumbnailUrl) : PhysicalSciences2}
          className='absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl group-hover:scale-110 transition-transform duration-300'
          width={424}
          height={600}
          alt='PhysicalSciences2'
        />
        <div className='flex justify-between relative z-10'>
          <span className='text-[10px]/[20px] flex items-center justify-center h-5 text-neutral-800 py-[1px] px-2 bg-neutral-200 rounded-xl'>{data?.termName}</span>
          <button
            className={`w-7 h-7 bg-neutral-200 rounded-full p-2 flex items-center justify-center z-[10] ${data?.isBookmarked ? 'text-primary' : 'text-neutral-800'}`}
            onClick={handleBookmark}
          >
            {data?.isBookmarked ? <IconSaveFill /> : <IconSave />}
          </button>
        </div>
      </div>
      <div className='p-2'>
        <span className='text-primary-700 text-[10px]/[12px] block font-medium line-clamp-1'>{data?.subjectName}</span>
        <p className='text-xs text-neutral-950 font-semibold line-clamp-1 mt-1'>{data?.title}</p>
        <div className='flex items-center gap-3 mt-4'>
          <p className='text-neutral-600 flex items-center gap-1 text-[10px]/[14px]'><span className='w-3 h-3 block'><IconEyeDark/></span>{data?.views}</p>
          {/* <p className='text-neutral-600 flex items-center gap-1 text-[10px]/[14px]'><span className='w-3 h-3 block'><IconThumb/></span>40</p> */}
        </div>
      </div>
    </div>
  )
}
CoursesCard.propTypes = {
  isPremium: PropTypes.bool,
  data: PropTypes.object.isRequired,
  queryKey: PropTypes.array.isRequired
}

export default CoursesCard
