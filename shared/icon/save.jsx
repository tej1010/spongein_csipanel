import React from 'react'
import propTypes from 'prop-types'
export default function IconSave({ width = '100%', height = '100%', className = '' }) {
  return (
        <svg width={width} height={height} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <g clipPath="url(#clip0_1384_4576)">
                <path d="M2 1.5C2 0.671875 2.67188 0 3.5 0V1.5V13.7937L7.56563 10.8906C7.825 10.7031 8.17812 10.7031 8.4375 10.8906L12.5 13.7937V1.5H3.5V0H12.5C13.3281 0 14 0.671875 14 1.5V15.25C14 15.5312 13.8438 15.7875 13.5938 15.9156C13.3438 16.0437 13.0437 16.0219 12.8156 15.8594L8 12.4219L3.18438 15.8594C2.95625 16.0219 2.65625 16.0437 2.40625 15.9156C2.15625 15.7875 2 15.5312 2 15.25V1.5Z" fill="currentColor" />
            </g>
            <defs>
                <clipPath id="clip0_1384_4576">
                    <rect width="12" height="16" fill="#E92A2A" transform="translate(2)" />
                </clipPath>
            </defs>
        </svg>
  )
}

IconSave.propTypes = {
  width: propTypes.string,
  height: propTypes.string,
  className: propTypes.string
}
