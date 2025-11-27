'use client'
import React from 'react'
import Slider from "react-slick"
import ButtonArrow from '@/shared/ui/buttonArrow'
import MyImage from '@/shared/ui/myImage'
import PhysicalSciences from '@/assets/images/physical-sciences.png'
import PhysicalSciences2 from '@/assets/images/physical-sciences2.png'
import PhysicalSciences3 from '@/assets/images/physical-sciences3.png'

const expertTeachers = [
  { title: 'Michael Brown', imageSrc: PhysicalSciences2 },
  { title: 'Michael Brown', imageSrc: PhysicalSciences3 },
  { title: 'Michael Brown', imageSrc: PhysicalSciences3 },
  { title: 'Michael Brown', imageSrc: PhysicalSciences }
]

function ExpertTeachers() {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3.1,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true,
    autoplaySpeed: 7000,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2.3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2.6,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1.6,
          slidesToScroll: 1
        }
      }
    ]
  }
  return (
        <div className='pt-8 mxs:pt-5'>
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-xl mxs:text-sm font-bold text-neutral-950'>Learn From Expert Teachers</h2>
                <ButtonArrow href='#' title='View All' />
            </div>
            <div className='slider-teachers mxs:-mr-1'>
                <Slider {...settings}>
                    {expertTeachers.map((course, idx) => (
                        <div key={idx} className='px-2.5 mxs:px-1.5'>
                            <div className='relative h-[260px] mxs:h-[130px] flex justify-start items-end p-4 border border-neutral-200 rounded-xl mxs:rounded-md before:w-full before:h-4/5 before:absolute before:bottom-0 before:left-0 before:bg-imageOverlay overflow-hidden before:z-[5] group transition-all cursor-pointer box-border'>
                                <MyImage
                                    src={course.imageSrc}
                                    className='absolute top-0 left-0 w-full h-full object-cover object-center rounded-xl mxs:rounded-md group-hover:scale-110 transition-transform duration-300'
                                    width={424}
                                    height={600}
                                    alt={course.title}
                                />
                                <h3 className='text-[28px]/[40px] mxs:text-sm font-extrabold text-neutral-950 uppercase z-30 text-left'>
                                    {course.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
  )
}

export default ExpertTeachers
