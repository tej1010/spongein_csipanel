"use client"
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import MyImage from '@/shared/ui/myImage'
import { getParentRecentVideo } from '@/api/parent'
import { getSchoolRecentVideos } from '@/api/school'
import English from '@/assets/images/english.jpg'
import { getImageUrl, getStatusInfo } from '@/shared/utils'
import PropTypes from 'prop-types'
import Slider from 'react-slick'
import { useAuth } from '@/shared/context/auth-context'

function RecentVideos({ childId, eRole = 'parent' }) {
  const { userRole } = useAuth()
  const isTeacher = eRole === 'teacher' || userRole === 'teacher'

  const { data: recentVideos = [] } = useQuery({
    queryKey: [isTeacher ? 'schoolRecentVideos' : 'parentRecentVideos', childId],
    queryFn: async () => {
      if (isTeacher) {
        const res = await getSchoolRecentVideos({ childId })
        return res?.data?.data?.recentVideos || []
      }
      return await getParentRecentVideo({ childId })
    },
    enabled: !!childId
  })

  const transformVideoData = (apiVideo) => {
    const duration = apiVideo.nTotalDuration || 0
    const minutes = Math.floor(duration)
    const seconds = Math.floor((duration - minutes) * 60)
    const formattedDuration = `${minutes}:${seconds.toString().padStart(2, '0')}`

    return {
      id: apiVideo._id,
      title: apiVideo.iVideoId?.sTitle || 'Untitled Video',
      subtitle: apiVideo?.iVideoId?.sDescription || 'No description',
      duration: formattedDuration,
      image: apiVideo.iVideoId?.sThumbnailUrl || English,
      status: apiVideo.bCompleted ? 'completed' : 'inprogress',
      progress: Math.round(apiVideo.nWatchPercentage || 0),
      childName: apiVideo.child?.sName || 'Child'
    }
  }

  const transformedVideos = recentVideos.map(transformVideoData)

  if (transformedVideos.length === 0) {
    return null
  }

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    autoplaySpeed: 7000,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3.3, slidesToScroll: 1 }
      },
      {
        breakpoint: 991,
        settings: { slidesToShow: 2.3, slidesToScroll: 1 }
      },
      {
        breakpoint: 575,
        settings: { slidesToShow: 1.3, slidesToScroll: 1 }
      }
    ]
  }

  const renderVideoCard = (video) => (
    <div key={video.id} className='bg-neutral-100 border border-neutral-200 rounded-lg overflow-hidden relative group'>
      <div className='relative flex p-3 flex-col justify-between gap-2 h-[160px] rounded-t-xl before:w-full before:h-full before:absolute before:bottom-0 before:left-0 before:bg-black/40 overflow-hidden before:z-[5] transition-all box-border'>
        <MyImage
          src={getImageUrl(video.image)}
          className='absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl group-hover:scale-110 transition-transform duration-300'
          width={424}
          height={600}
          alt={video.title}
        />
        <div className='flex items-center gap-3 relative z-10 justify-end w-full'>
          {(() => {
            const statusInfo = getStatusInfo(video.status)
            return (
              <span className={`inline-block text-xs pt-1 pb-1 px-2 rounded-lg font-medium ${statusInfo.textColor} ${statusInfo.bgColor}`}>
                {statusInfo.text}
              </span>
            )
          })()}
        </div>
        <div className='flex items-center gap-3 relative z-10 justify-end w-full'>
          <span className='inline-block text-white text-xs pt-1 pb-0.5 px-2 rounded-full bg-neutral-200'>
            {video.duration}
          </span>
        </div>
      </div>
      <div className='p-3'>
        <p className='text-base text-neutral-800 font-semibold line-clamp-1'>{video.title}</p>
        <p className='text-sm text-neutral-700 mt-1 line-clamp-1'>{video.subtitle}</p>
      </div>
    </div>
  )

  return (
    <div className='mt-7 mxs:mt-5'>
      <h6 className='text-lg mxs:text-base font-medium text-white mb-4'>Recent Videos</h6>
      {transformedVideos.length > 4 ? (
        <div className='slider-featured'>
          <Slider {...settings}>
            {transformedVideos.map((video) => (
              <div key={video.id} className='px-3 mxs:px-2'>
                {renderVideoCard(video)}
              </div>
            ))}
          </Slider>
        </div>
      ) : (
        <div className='grid grid-cols-4 mxsm:flex mxsm:flex-nowrap mxsm:overflow-x-auto mxs:-mr-3 mxs:pr-3 mt-4 gap-6 mxs:gap-4'>
          {transformedVideos.map(renderVideoCard)}
        </div>
      )}
    </div>
  )
}

RecentVideos.propTypes = {
  childId: PropTypes.string,
  eRole: PropTypes.string
}

export default RecentVideos
