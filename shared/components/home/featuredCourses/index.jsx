'use client'
import React from 'react'
import Slider from "react-slick"
import ButtonArrow from '@/shared/ui/buttonArrow'
import MyImage from '@/shared/ui/myImage'
import { useRouter } from 'next/navigation'
import PhysicalSciences from '@/assets/images/physical-sciences.png'
import allRoutes from '@/shared/lib/allRoutes'
import propTypes from 'prop-types'
import NoData from '@/shared/ui/noData'
import { getImageUrl } from '@/shared/utils'

function FeaturedCourses({ featureSubjectList }) {
  const router = useRouter()
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    autoplaySpeed: 7000,
    mobileFirst: true,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1.6,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1
        }
      }
    ]
  }

  const handleCommonRedirect = (slug) => {
    router.push(slug)
  }
  return (
    <>
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-xl mxs:text-sm font-bold text-neutral-950'>Explore Our Featured Courses</h2>
        <ButtonArrow href={allRoutes?.explore} title='View All' />
      </div>
      {featureSubjectList?.results?.length > 0 ? (
        <div className='slider-featured mxs:-mr-1'>
          <Slider {...settings}>
            {featureSubjectList?.results?.map((data) => (
              <div key={data?._id} className='px-3 mxs:px-2'>
                <div className='relative h-[600px] mxs:h-[424px] flex justify-start items-end p-4 border border-neutral-200 rounded-xl before:w-full before:h-4/5 before:absolute before:bottom-0 before:left-0 before:bg-imageOverlay overflow-hidden before:z-[1] group transition-all cursor-pointer box-border'
                  onClick={() => handleCommonRedirect(data?.seo?.slug || '#')}>
                  <MyImage
                    src={data?.sFeatureImage ? getImageUrl(data?.sFeatureImage) : PhysicalSciences}
                    className='absolute top-0 left-0 w-full h-full object-cover object-center aspect-[3/4] rounded-xl group-hover:scale-110 transition-transform duration-300'
                    width={424}
                    height={600}
                    alt={data?.sName || data?.sSubjectName || ''}
                  />
                  <h3 className='text-[52px]/[64px] mxs:text-[30px]/[40px] font-extrabold text-neutral-950 uppercase z-30 text-left'>
                    {data?.sName}
                  </h3>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      ) : (
        <NoData message='No Subjects Found' />
      )}

    </>
  )
}

export default FeaturedCourses

FeaturedCourses.propTypes = {
  featureSubjectList: propTypes.array
}
