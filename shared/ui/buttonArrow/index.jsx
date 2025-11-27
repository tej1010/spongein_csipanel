import React from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import Link from 'next/link'
import PropTypes from 'prop-types'
import IconAngleRight from '@/shared/icon/angleRight'

function ButtonArrow({ href, title = 'View All' }) {
  return (
    <Link
      href={href}
      className='text-base mxs:text-xs flex items-center mxs:items-start gap-3 mxs:gap-1 flex-shrink-0 text-primary transition-all hover:text-sky'
    >
      {title} <span className='w-4 h-4 block mxs:hidden'><IconArrowRight /></span> <span className='w-4 h-4 msm:hidden mxs:block'><IconAngleRight /></span>
    </Link>
  )
}

ButtonArrow.propTypes = {
  href: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired
}

export default ButtonArrow
