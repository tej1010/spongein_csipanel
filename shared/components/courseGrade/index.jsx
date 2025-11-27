'use client'
import React from 'react'
import PropTypes from 'prop-types'
import Slider from "react-slick"
import ButtonArrow from '@/shared/ui/buttonArrow'
import MyImage from '@/shared/ui/myImage'
import { getImageUrl } from '@/shared/utils'
import Link from 'next/link'
import allRoutes from '@/shared/lib/allRoutes'
import NoData from '@/shared/ui/noData'

function CoursesGade({ grade, exploreList }) {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: false,
    autoplaySpeed: 7000,
    pauseOnHover: true,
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
        <div className='p-5 mxs:p-3.5 bg-neutral-50 rounded-[20px] mt-4'>
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-xl mxs:text-sm font-bold text-neutral-950 line-clamp-1'>{grade.name}</h2>
                {exploreList?.length > 0 && <ButtonArrow href={allRoutes?.explore + grade?.seo?.slug || '#'} title='View All' />}
            </div>
            {exploreList?.length > 0 ? (
                <div className='slider-featured mxs:-mr-1'>
                    <Slider {...settings}>
                        {exploreList.map((subject) => (
                            <div key={subject._id} className='px-3 mxs:px-2'>
                                <div className='bg-neutral-100 rounded-xl overflow-hidden relative group' >
                                  <Link href={allRoutes?.explore + subject?.seo?.slug || '#'} className='absolute inset-0 z-10'></Link>
                                    <div className='relative h-[140px] rounded-t-xl before:w-full before:h-4/5 before:absolute before:bottom-0 before:left-0 before:bg-GradeCard overflow-hidden before:z-[5] transition-all cursor-pointer box-border'>
                                        <MyImage
                                            src={subject?.image ? getImageUrl(subject?.image) : ''}
                                            className='absolute top-0 left-0 w-full h-full object-cover object-center rounded-t-xl group-hover:scale-110 transition-transform duration-300'
                                            width={424}
                                            height={600}
                                            alt={subject?.name || subject?.sSubjectName || 'Subject'}
                                        />
                                    </div>
                                    <div className='p-3'>
                                        <p className='text-sm mxs:text-xs font-medium text-neutral-950 mb-2 line-clamp-1'>
                                          {subject?.name}
                                          {subject?.teacherName ? ` by ${subject?.teacherName}` : ''}
                                        </p>
                                        <span className='py-1 px-2 text-xs bg-primary text-white font-medium rounded-full inline-block'>
                                          {subject?.termsCount || 0} Terms
                                        </span>
                                    </div>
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

CoursesGade.propTypes = {
  grade: PropTypes.object,
  exploreList: PropTypes.array
}

export default CoursesGade
