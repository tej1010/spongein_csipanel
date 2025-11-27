import React from 'react'
import propTypes from 'prop-types'
export default function IconSaveFill({ className = '' }) {
  return (
        <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_1384_4593)">
                <path d="M2 1.5V15.2406C2 15.6594 2.34062 16 2.75937 16C2.91562 16 3.06875 15.9531 3.19687 15.8625L8 12.5L12.8031 15.8625C12.9313 15.9531 13.0844 16 13.2406 16C13.6594 16 14 15.6594 14 15.2406V1.5C14 0.671875 13.3281 0 12.5 0H3.5C2.67188 0 2 0.671875 2 1.5Z" fill="currentColor" />
            </g>
            <defs>
                <clipPath id="clip0_1384_4593">
                    <rect width="12" height="16" fill="white" transform="translate(2)" />
                </clipPath>
            </defs>
        </svg>
  )
}

IconSaveFill.propTypes = {
  className: propTypes.string
}
