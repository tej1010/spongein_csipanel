import React from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import Button from '@/shared/ui/button'
import PropTypes from 'prop-types'
import { useFormContext, useWatch } from 'react-hook-form'

function Step05({ setCurrentStep }) {
  const { control } = useFormContext()
  const selectedPlan = useWatch({ control, name: 'ePlan' })
  const planTxt = selectedPlan === 'premium' ? 'Preemium' : 'Fremium'
  const planPrice = selectedPlan === 'premium' ? '₹299.00' : '₹0.00'

  return (
    <>
      <div className='text-center mb-8 mxs:mb-4'>
        <h1 className='text-2xl mxs:text-lg font-bold text-neutral-950'>Payment Details</h1>
        <p className='text-lg mxs:text-sm text-neutral-700 mt-2'>Complete your subscription to {planTxt} securely.</p>
      </div>
      <div className='bg-neutral-100 rounded-xl p-6 mxs:p-3.5'>
        <p className='text-xl mxs:text-base font-semibold text-white'>Order Summary</p>
        <div className=' border-b border-neutral-200 py-4 flex items-center justify-between gap-3'>
          <div className='flex-1'>
            <p className='text-base mxs:text-xs text-neutral-950 font-medium'>{planTxt} Plan</p>
            <p className='mt-2 text-sm text-neutral-600'>Monthly subscription</p>
          </div>
          <p className='text-base mxs:text-xs text-white font-medium'>{planPrice}</p>
        </div>
        <div className=' border-b border-neutral-200 py-4'>
          <div className='flex items-center justify-between mb-2'>
            <p className='text-base mxs:text-xs text-neutral-700'>Subtotal</p>
            <p className='text-base mxs:text-xs text-neutral-700'>{planPrice}</p>
          </div>
          <div className='flex items-center justify-between'>
            <p className='text-base mxs:text-xs text-neutral-700'>VAT (15%)</p>
            <p className='text-base mxs:text-xs text-neutral-700'>₹0.00</p>
          </div>
        </div>
        <div className='flex items-center justify-between pt-4'>
          <p className='text-lg mxs:text-sm text-white font-semibold'>Total</p>
          <p className='text-lg mxs:text-sm text-primary font-bold'>{planPrice}</p>
        </div>
      </div>
      <div className='grid grid-cols-2 mxs:grid-cols-1 gap-6 mxs:gap-3.5 mt-6 mxs:mt-5'>
        <Button variant='lightGray' className='w-full' onClick={() => setCurrentStep(4)}>
          <span className='w-4 h-4 block rotate-180'><IconArrowRight /></span> Back
        </Button>
        <Button className='w-full' onClick={() => setCurrentStep(6)}>
          Complete Payment<span className='w-4 h-4 block '><IconArrowRight /></span>
        </Button>
      </div>
    </>
  )
}

export default Step05

Step05.propTypes = {
  setCurrentStep: PropTypes.func.isRequired
}
