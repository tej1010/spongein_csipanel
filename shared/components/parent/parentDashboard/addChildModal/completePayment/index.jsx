import Button from '@/shared/ui/button'
import React from 'react'
import PropTypes from 'prop-types'
import IconCreditCard from '@/shared/icon/creditCard'
import IconUpi from '@/shared/icon/upi'
import IconNetBanking from '@/shared/icon/netBanking'

function CompletePayment({ onBack, childData, onNext }) {
  return (
        <>
            <h6 className='text-xl mxs:text-base font-semibold text-white'>Complete Payment</h6>
            <p className='text-sm mxs:text-xs text-neutral-800 mt-1.5'>Secure payment for {childData?.sName || 'John Deo'} Premium subscription.</p>
            <div className='bg-neutral-80 p-6 mxs:p-4 mt-6 mxs:mt-4 rounded-xl'>
                <p className='text-base font-semibold text-neutral-900 flex items-center gap-3'> Premium Plan Summary</p>
                <div className='flex items-center justify-between gap-2 mt-6 mxs:mt-4'>
                    <p className='text-base mxs:text-sm text-neutral-800'>Premium Plan (yearly)</p>
                    <p className='text-base mxs:text-sm font-medium text-neutral-950'>$2999</p>
                </div>
                <div className='flex items-center justify-between gap-2 mt-6 mxs:mt-4'>
                    <p className='text-base mxs:text-sm text-neutral-800'>Student: {childData?.sName || 'John Deo'}</p>
                    <p className='text-base mxs:text-sm text-neutral-950'>Grade {childData?.grade || '2'}</p>
                </div>
                <div className='flex items-center justify-between gap-2 mt-6 pt-6 mxs:pt-4 mxs:mt-4 border-t border-neutral-200'>
                    <p className='text-base mxs:text-sm text-neutral-800'>Total Amount</p>
                    <p className='text-base mxs:text-sm font-medium text-neutral-950'>$2999</p>
                </div>
                <p className='text-sm text-neutral mt-5 mxs:mt-3.5'>Next billing: Oct 8, 2026.</p>
            </div>
            <div className='bg-neutral-80 p-6 mxs:p-4 mt-6 mxs:mt-4 rounded-xl'>
                <p className='text-base font-semibold text-neutral-900 mb-6 mxs:mb-4'>Payment Method</p>
                <div className="flex items-center mr-4 mb-4">
                    <input id="radio1" type="radio" name="radio" className="hidden" checked />
                    <label htmlFor="radio1" className="flex items-center cursor-pointer">
                    <span className="w-4 h-4 inline-block mr-1 rounded-full border-[1.5px] border-neutral-300 "></span>
                    <span className='text-xs text-neutral-800 font-medium flex items-center gap-2 !bg-transparent !shadow-none ml-3'><span className='w-4 h-4 block !bg-transparent !shadow-none'><IconCreditCard/></span> Credit / Debit Card</span>
                    </label>
                </div>
                 <div className="flex items-center mr-4 mb-4">
                    <input id="radio2" type="radio" name="radio" className="hidden" checked />
                    <label htmlFor="radio2" className="flex items-center cursor-pointer">
                    <span className="w-4 h-4 inline-block mr-1 rounded-full border-[1.5px] border-neutral-300 "></span>
                    <span className='text-xs text-neutral-800 font-medium flex items-center gap-2 !bg-transparent !shadow-none ml-3'><span className='w-4 h-4 block !bg-transparent !shadow-none'><IconUpi/></span> UPI</span>
                    </label>
                </div>
                 <div className="flex items-center mr-4 mb-4">
                    <input id="radio3" type="radio" name="radio" className="hidden" checked />
                    <label htmlFor="radio3" className="flex items-center cursor-pointer">
                    <span className="w-4 h-4 inline-block mr-1 rounded-full border-[1.5px] border-neutral-300 "></span>
                    <span className='text-xs text-neutral-800 font-medium flex items-center gap-2 !bg-transparent !shadow-none ml-3'><span className='w-4 h-4 block !bg-transparent !shadow-none'><IconNetBanking/></span> Net Banking</span>
                    </label>
                </div>
            </div>
            <div className='mt-6 pt-6 mxs:pt-4 mxs:mt-4 border-t border-neutral-200 grid grid-cols-2 mxs:grid-cols-1 gap-3'>
                <Button onClick={() => onBack?.()} variant='Darkgray' className='!w-full'>Back</Button>
                <Button onClick={() => onNext()} className='w-full'>Pay $299</Button>
            </div>
        </>
  )
}

CompletePayment.propTypes = {
  onClose: PropTypes.func.isRequired,
  onBack: PropTypes.func,
  childData: PropTypes.object,
  onNext: PropTypes.func.isRequired
}

export default CompletePayment
