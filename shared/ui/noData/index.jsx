import React from 'react'
import PropTypes from 'prop-types'
import NodataImage from '@/assets/images/noData.svg'
import MyImage from '@/shared/ui/myImage'

const NoData = ({
  icon = <NodataImage />,
  image = NodataImage,
  alt = 'No Data',
  message = 'Oops, No Data Found!',
  className = ''
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 ${className}`}
    >
      <div className='mb-4'>
        {image ? (
          <MyImage
            src={image}
            alt={alt}
            className='object-contain'
          />
        ) : (
          icon
        )}
      </div>
      <p className='text-4xl mxs:text-lg font-medium text-neutral-950'>{message}</p>
    </div>
  )
}

NoData.propTypes = {
  icon: PropTypes.node,
  image: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  alt: PropTypes.string,
  message: PropTypes.string,
  className: PropTypes.string
}

export default NoData
