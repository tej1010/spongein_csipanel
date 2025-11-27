'use client'
import React from 'react'
import PropTypes from 'prop-types'
import Slider from "react-slick"
import ButtonArrow from '@/shared/ui/buttonArrow'
import MyImage from '@/shared/ui/myImage'
import { useRouter } from 'next/navigation'
import NoData from '@/shared/ui/noData'
import { getImageUrl } from '@/shared/utils'

function GradeSection({ title, data, gradId }) {
  const router = useRouter()

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    initialSlide: 0,
    variableWidth: false,
    // autoplay: true,
    // autoplaySpeed: 7000,
    // pauseOnHover: false,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3.3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2.3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1.5,
          slidesToScroll: 1
        }
      }
    ]
  }

  return (
    <div className='pt-8 mxs:pt-5'>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-xl mxs:text-sm font-bold text-neutral-950'>{title}</h2>
       {<ButtonArrow href={gradId?.seo?.slug || '#'} title='View All' /> }
      </div>
      {data?.length > 0 ? (
        <div className='slider-featured mxs:-mr-1'>
          <Slider {...settings}>
            {data?.map((course, idx) => (
              <div key={idx} className='px-3 mxs:px-2'>
                <div className='relative h-[165px] mxs:h-[150px] flex justify-start items-end p-4 border border-neutral-200 rounded-xl before:w-full before:h-4/5 before:absolute before:bottom-0 before:left-0 before:bg-imageOverlay overflow-hidden before:z-[5] group transition-all cursor-pointer box-border'
                  onClick={() => router.push(course?.seo?.slug || '#')}>
                  <MyImage
                    src={course?.sImage ? getImageUrl(course?.sImage) : ''}
                    className='absolute top-0 left-0 w-full h-full object-cover object-center aspect-video rounded-xl group-hover:scale-110 transition-transform duration-300'
                    width={424}
                    height={600}
                    alt={course?.sName || course?.sSubjectName || 'Course'}
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      ) : (
        <NoData message='No Subjects Found' />
      )}
    </div>
  )
}
GradeSection.propTypes = {
  title: PropTypes.string,
  data: PropTypes.object,
  gradId: PropTypes.shape
}

export default GradeSection
