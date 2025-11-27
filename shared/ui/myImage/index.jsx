'use client'
import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import Image from 'next/image'
// import Placeholder from '@/assets/images/placeholder-sportzFirst.svg'

function MyImage({ src, className, alt, height, width, errorSrc, ...rest }) {
  const [url, setUrl] = useState(src)

  useEffect(() => {
    setUrl(src)
  }, [src])

  return (
        <Image
            src={url}
            alt={alt}
            height={height}
            width={width}
            className={`${className}`}
            {...rest}
            onError={(e) => {
              setUrl(errorSrc)
              if (typeof rest?.onError === 'function') rest.onError(e)
            }}
        />
  )
}

// MyImage.defaultProps = {s
//   // src: '',
//   errorSrc: 'defaultErrorImage.png'
// }

MyImage.propTypes = {
  src: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  errorSrc: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  alt: PropTypes.string,
  className: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.string]),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.string])
}

MyImage.defaultProps = {
  src: ''
}

export default MyImage
