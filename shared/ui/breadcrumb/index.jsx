import React from 'react'
import IconAngleRight from '@/shared/icon/angleRight'
import Link from 'next/link'
import PropTypes from 'prop-types'

function Breadcrumb({ items }) {
  if (!items || !Array.isArray(items)) {
    return null
  }

  return (
    <div className='flex gap-2.5 mxs:gap-1.5 items-center flex-wrap'>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <Link
            href={item.href}
            className={`text-base mxs:text-sm ${index === items.length - 1 ? 'text-white font-semibold' : 'text-neutral-700'}`}
          >
            {item.label}
          </Link>
          {index < items.length - 1 && (
            <span className='w-4 h-4 block text-neutral-700'>
              <IconAngleRight />
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired
    })
  ).isRequired
}

export default Breadcrumb
