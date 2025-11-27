'use client'
import React from "react"
import MyImage from "@/shared/ui/myImage"
import Link from "next/link"
import Slider from "react-slick"
import { getImageUrl } from "@/shared/utils"
import propTypes from 'prop-types'

function ExploreBanner({ bannerData }) {
  const settings = {
    dots: false,
    speed: 500,
    infinite: false,
    autoplay: false,
    initialSlide: 0,
    autoplaySpeed: 8000,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1
  }
  if (!bannerData || bannerData.length === 0) {
    return null
  }

  return (
    <div className="home-page-slider relative">
      <Slider {...settings}>
        {bannerData?.map((banner) => (
          <div key={banner?._id}>
            <Link
              href={banner?.sRedirectUrl || "#"}
              className="relative rounded-xl overflow-hidden pt-[26%] block"
            >
              <MyImage
                width={1000}
                height={1000}
                className="absolute top-0 left-0 w-full h-full object-cover rounded-xl"
                src={banner?.sImageUrl ? getImageUrl(banner?.sImageUrl) : ''}
                alt={banner?.sTitle || ''}
              />
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default ExploreBanner
ExploreBanner.propTypes = {
  bannerData: propTypes.array
}
