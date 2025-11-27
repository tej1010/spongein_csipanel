import IconSearch from '@/shared/icon/search'
import React from 'react'
import PropTypes from 'prop-types'

function Search({ placeholder = "Search...", className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <span className='w-6 h-6 block absolute top-2/4 -translate-y-2/4 left-4 text-neutral-800'><IconSearch /></span>
      <input
        className='pl-[52px] pr-3 py-3 bg-transparent text-base font-medium placeholder:text-neutral-600 text-white border border-neutral-400 rounded-xl focus:outline-0 transition-all w-full focus-within:outline-0'
        type="text"
        placeholder={placeholder} />
    </div>
  )
}

Search.propTypes = {
  placeholder: PropTypes.string,
  className: PropTypes.string
}

export default Search
