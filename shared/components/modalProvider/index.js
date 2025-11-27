"use client"
import React, { lazy, useEffect, useRef, useState } from 'react'

const Modal = lazy(() => import('@/shared/components/modalProvider/modal'))

function ModalProvider() {
  const [isOpen, setIsOpen] = useState(false)
  const modal = useRef()

  function onClose(val) {
    modal.current = null
    setIsOpen(val)
  }

  useEffect(() => {
    function handleModal({ detail }) {
      modal.current = detail
      setIsOpen(true)
    }
    window.addEventListener('dynamicPopup', handleModal)
    return () => window.removeEventListener('dynamicPopup', handleModal)
  }, [])

  if (isOpen) {
    return <Modal isOpen={isOpen} onClose={onClose} {...modal.current} />
  } else return null
}
export default ModalProvider
