'use client'
import React from "react"
import Slider from "react-slick"
import MyImage from "@/shared/ui/myImage"
import CourseImage1 from '@/assets/images/mathematics.jpg'
import Button from "@/shared/ui/button"
import propTypes from 'prop-types'
import { getImageUrl } from "@/shared/utils"
import { useRouter } from "next/navigation"
function FeaturedSeries({ featureSubjectList }) {
  const router = useRouter()
  const data = featureSubjectList?.results

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    autoplaySpeed: 7000,
    mobileFirst: true,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1.2,
          slidesToScroll: 1
        }
      }
    ]
  }
  const handleRedirection = (slug) => {
    if (!slug) return
    router.push(slug || '#')
  }
  return (
    <>
      <div className='flex items-center justify-between mb-4 mt-9 mxs:mt-5'>
        <h2 className='text-xl mxs:text-sm font-bold text-neutral-950'>Featured Series</h2>
      </div>
      <div className="slider-continue">
        <Slider {...settings}>
          {data?.length > 0 && data?.map((item) => (
            <div className="px-3 mxs:px-2" key={item?._id}>
              <div className="rounded-xl border border-neutral-200">
                <div className="relative h-[231px] xxs:h-[160px] p-3 before:absolute before:w-full before:h-full before:bg-cardOverlay before:rounded-t-xl before:top-0 before:left-0 overflow-hidden">
                  <MyImage src={item?.sImage ? getImageUrl(item?.sImage) : CourseImage1} className="absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl -z-10" width={424} height={231} alt={item?.sName || item?.sSubjectName || ''} />
                </div>
                <div className="p-4">
                  <h3 className="text-base mxs:text-sm font-bold text-neutral-950 line-clamp-1">{item?.sName}</h3>
                  <p className="text-xs mt-2 text-neutral-700 line-clamp-1">{item?.sDescription}</p>
                  <div className="flex items-center gap-3 justify-between mt-3">
                    <p className="text-primary-600 text-sm font-medium">{item?.nVideoCount || '0'} Courses</p>
                    <Button size="sm" className="!rounded-full" onClick={() => handleRedirection(item?.seo?.slug || '#')}>Explore</Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </>
  )
}

FeaturedSeries.propTypes = {
  featureSubjectList: propTypes.array.isRequired
}
export default FeaturedSeries
