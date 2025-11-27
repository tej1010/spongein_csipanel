'use client'
import React from 'react'
import IconAngleRight from '@/shared/icon/angleRight'
import PropTypes from 'prop-types'

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  onPreviousPage,
  onNextPage,
  showPageNumbers = true,
  maxVisiblePages = 5,
  className = ''
}) {
  if (totalPages <= 1) return null

  const getVisiblePages = () => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    if (currentPage <= 3) {
      return Array.from({ length: maxVisiblePages }, (_, i) => i + 1)
    }

    if (currentPage >= totalPages - 2) {
      return Array.from({ length: maxVisiblePages }, (_, i) => totalPages - maxVisiblePages + i + 1)
    }

    return Array.from({ length: maxVisiblePages }, (_, i) => currentPage - 2 + i)
  }

  const visiblePages = getVisiblePages()

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <button
        onClick={onPreviousPage}
        disabled={currentPage === 1}
        className={`w-8 h-8 mxs:w-6 mxs:h-6 mxs:rounded mxs:text-xs rounded-lg p-1 rotate-180 flex items-center justify-center ${
          currentPage === 1 ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed' : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300'
        }`}
        aria-label="Previous page"
      >
        <IconAngleRight />
      </button>

      {showPageNumbers && visiblePages.map((pageNum) => (
        <button
          key={pageNum}
          onClick={() => onPageChange(pageNum)}
          className={`w-8 h-8 mxs:w-6 mxs:h-6 mxs:rounded mxs:text-xs rounded-lg p-1 flex items-center justify-center text-sm ${
            currentPage === pageNum ? 'bg-primary text-white font-medium' : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300'
          }`}
          aria-label={`Go to page ${pageNum}`}
        >
          {pageNum}
        </button>
      ))}

      <button
        onClick={onNextPage}
        disabled={currentPage === totalPages}
        className={`w-8 h-8 mxs:w-6 mxs:h-6 mxs:rounded mxs:text-xs rounded-lg p-1 flex items-center justify-center ${
          currentPage === totalPages ? 'bg-neutral-300 text-neutral-500 cursor-not-allowed' : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300'
        }`}
        aria-label="Next page"
      >
        <IconAngleRight />
      </button>
    </div>
  )
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  onPreviousPage: PropTypes.func.isRequired,
  onNextPage: PropTypes.func.isRequired,
  showPageNumbers: PropTypes.bool,
  maxVisiblePages: PropTypes.number,
  className: PropTypes.string
}

export default Pagination
