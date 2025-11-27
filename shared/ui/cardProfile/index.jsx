import React from 'react'
import PropTypes from 'prop-types'

function CardProfile({ Title, children, className }) {
  return (
        <div className={`px-6 py-8 mxs:px-4 mxs:py-5 bg-neutral-50 border border-neutral-200 rounded-xl ${className || ''}`}>
            {Title && <h6 className='text-xl/[30px] mxs:text-base text-white font-semibold mb-6 mxs:mb-4'>{Title}</h6>}
            {children}
        </div>
  )
}

CardProfile.propTypes = {
  Title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string
}

export default CardProfile
