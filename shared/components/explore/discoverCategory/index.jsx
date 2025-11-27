'use client'
import React from 'react'
import English from '@/assets/images/english.jpg'
import MyImage from '@/shared/ui/myImage'
import Link from 'next/link'
import { useAuth } from '@/shared/context/auth-context'
import allRoutes from '@/shared/lib/allRoutes'
import { getFeatureSubjectList } from '@/api/courses'
import { useQuery } from '@tanstack/react-query'
import { getImageUrl } from '@/shared/utils'

function DiscoverCategory() {
  const { isAuthenticated } = useAuth()
  const { data } = useQuery({
    queryKey: ['featureSubjectList'],
    queryFn: () => getFeatureSubjectList({ limit: 6, status: 'active' })
  })
  if (data?.results?.length === 0) return null

  return (
    <div className=' pt-8 mxs:pt-5'>
      <h2 className='text-xl mxs:text-sm font-bold text-neutral-950'>Discover by Category</h2>
      <div className='grid gap-5 grid-cols-6 mt-4 mxs:flex mxs:flex-nowrap mxs:overflow-x-auto mxs:-mr-3'>
      {
        data?.results?.length > 0 && data?.results?.map((item) => (
          <Link key={item?._id} href={isAuthenticated ? item?.seo?.slug || '#' : allRoutes?.login} className={`relative rounded-xl mxs:min-w-[191px]  mxs:max-w-[191px]`}>
            <MyImage width={191} height={132} src={item?.sImage ? getImageUrl(item?.sImage) : English} className='w-full h-[132px] object-cover rounded-xl' alt={item?.name || item?.sSubjectName || ''} />
          </Link>
        ))
      }
      </div>
    </div>
  )
}

export default DiscoverCategory
