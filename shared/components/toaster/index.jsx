'use client'
import React, { useEffect, useRef, useState } from 'react'
import IconClose from '@/shared/icon/close'
import IconCross from '@/shared/icon/cross'
import IconToasterSuccess from '@/shared/icon/tosterSuccess'

function Toaster() {
  const [isVisible, setIsVisible] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)
  const data = useRef({})

  function handleClose() {
    setIsVisible(false)
    setTimeout(() => setShouldRender(false), 500)
  }

  useEffect(() => {
    let timeOut
    function handleChange({ detail }) {
      data.current = detail
      setShouldRender(true)
      setTimeout(() => setIsVisible(true), 10)
      clearTimeout(timeOut)
      timeOut = setTimeout(() => {
        handleClose()
      }, 5000)
    }
    window.addEventListener('toasterEvent', handleChange)
    return () => window.removeEventListener('toasterEvent', handleChange)
  }, [])

  if (!shouldRender) return null

  return (
    <div
      className={`fixed top-8 z-50 right-8 min-w-80 max-w-80 py-5 px-4 rounded-lg flex items-center justify-between shadow-card transition-transform duration-500 ease-in-out
      ${isVisible ? 'translate-x-0' : 'translate-x-full'}
      ${data.current?.eType === 's' ? 'bg-darkGreen' : 'bg-primary-400'} `}
      role="alert"
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <div className="flex items-center gap-2">
        <span className={`flex-shrink-0 w-5 h-5 block text-white`}>
          {data.current?.eType === 's' ? <IconToasterSuccess /> : <IconCross />}
        </span>
        <p className="text-xs font-semibold text-white">{data.current?.msg}</p>
      </div>
      <button
        className="flex-shrink-0 border-0"
        type="button"
        data-dismiss-target="#toast-undo"
        aria-label="Close"
        onClick={handleClose}
      >
        <span className='text-white block w-5 h-5'><IconClose /></span>
      </button>
    </div>
  )
}

export default Toaster
