"use client"
import React, { Fragment } from "react"
import PropTypes from "prop-types"
import { Dialog, Transition } from "@headlessui/react"
import IconClose from "@/shared/icon/close"

function Modal({ isOpen, Component, onClose, resolve, data, cProps, handleCloseSession }) {
  function closeModal() {
    if (typeof resolve === "function") resolve({ isSucceed: false })
    onClose(false)
  }

  function successModal(data) {
    if (typeof resolve === "function") resolve({ isSucceed: true, data })
    onClose(false)
    if (typeof handleCloseSession === "function") handleCloseSession()
  }

  function attachActions(html) {
    if (html) {
      const close = html.querySelectorAll("[data-modal-close]")
      close.forEach((e) => {
        e.addEventListener("click", () => {
          if (e.getAttribute("data-modal-close") === "success") successModal()
          else closeModal()
        })
      })
    }
  }
  // return null;
  return (
    <Transition appear show={true || isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => {}}>
      <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/80" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center px-4 py-16 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel ref={attachActions} className="w-full max-w-[648px] transform rounded-3xl bg-neutral-50 p-10 mxs:px-4 mxs:py-5 text-left align-middle transition-all">
                <button
                  onClick={closeModal}
                  className={` absolute -top-14 right-0 w-10 h-10 p-2.5 bg-neutral-100 rounded-full text-neutral hover:text-white transition-colors`}
                >
                  <IconClose />
                </button>
                <Component
                onSucceed={successModal}
                onClose={closeModal}
                data={cProps} />
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  // Component: PropTypes.func.isRequired,
  Component: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
  resolve: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  data: PropTypes.object,
  cProps: PropTypes.any,
  handleCloseSession: PropTypes.func
}
export default Modal
