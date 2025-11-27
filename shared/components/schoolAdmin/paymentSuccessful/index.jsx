import React from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import IconToasterSuccess from '@/shared/icon/tosterSuccess'
import IconUpGrade from '@/shared/icon/upGrade'
import Link from 'next/link'
import Button from '@/shared/ui/button'
// import IconProcessing from '@/shared/icon/processing'
// import IconClose from '@/shared/icon/close'

function PaymentSuccessful() {
  return (
    <div className='py-11 mxs:py-8'>
      <div className='container'>
        <div className='flex items-center gap-4'>
          <Link href='#' className='w-9 h-9 mxs:w-8 mxs:h-8 text-neutral-950 flex-shrink-0 rotate-180'>
            <IconArrowRight />
          </Link>
          <h5 className='text-2xl mxs:text-xl font-bold text-[#F3F4F6]'>Payment Successful!</h5>
        </div>
        <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mt-6 mxs:p-4'>
          <div className='text-center space-y-5 mxs:space-y-3'>
            <span className='text-[#00BA00] block w-12 h-12 mxs:w-10 mxs:h-10 mx-auto'><IconToasterSuccess /></span>
            {/* Use Payment Failed Icon */}
              {/* <span className='text-white block w-12 h-12 mx-auto p-3 bg-primary rounded-full'><IconClose /></span> */}
              {/* Use Payment Processing Icon */}
              {/* <span className='text-white block w-12 h-12 mx-auto rounded-full'><IconProcessing /></span> */}
            <h6 className='text-xl font-bold mxs:text-base text-neutral-950'>Payment Successful!</h6>
            <p className='text-sm mxs:text-xs text-neutral-950'>All selected students have been successfully upgraded to Premium.</p>
          </div>
          <div className='mt-10 mxs:mt-5 p-8 mxs:p-4 bg-neutral-80 border border-neutral-200 rounded-xl'>
            <p className='flex items-center gap-2 text-neutral-900 font-semibold text-base mxs:text-sm'><span className='w-6 h-6 block flex-shrink-0'><IconUpGrade /></span> Upgraded Plan Summary</p>
            <div className='space-y-4 mt-6 mxs:mt-4'>
              <div className='flex items-center justify-between gap-2'>
                <p className='text-base mxs:text-xs text-neutral-800'>Students Upgraded</p>
                <p className='text-base mxs:text-xs font-medium text-neutral-950'>2</p>
              </div>
              <div className='flex items-center justify-between gap-2'>
                <p className='text-base mxs:text-xs text-neutral-800'>Billing Cycle</p>
                <p className='text-base mxs:text-xs text-neutral-950'>Monthly</p>
              </div>
              <div className='flex items-center justify-between gap-2'>
                <p className='text-base mxs:text-xs text-neutral-800'>Amount Charged</p>
                <p className='text-base mxs:text-xs text-neutral-950'>$30</p>
              </div>
              <div className='flex items-center justify-between gap-2'>
                <p className='text-base mxs:text-xs text-neutral-800'>Next Billing Date</p>
                <p className='text-base mxs:text-xs text-neutral-950'>Nov 14, 2025</p>
              </div>
            </div>
          </div>
          <p className='text-lg mxs:text-xs text-neutral-700 py-10 mxs:py-5 text-center'>A confirmation email has been sent with the payment receipt</p>
          <div className='flex items-center justify-center mxs:flex-col gap-6 mxs:gap-4'>
            <Button variant='lightGray' className='mxs:w-full'>Close</Button>
            <Button className='mxs:w-full'>Go to Dashboard</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentSuccessful
