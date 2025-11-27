import IconPremium from '@/shared/icon/premium'
import IconSucess from '@/shared/icon/sucess'
import Button from '@/shared/ui/button'
import React from 'react'
import PropTypes from 'prop-types'

function UpgradePremium({ onClose }) {
  const premiumFeatures = [
    'Unlimited access to all courses',
    'AI-powered personal tutoring',
    'Advanced progress analytics',
    'Priority customer support'
  ]
  return (
    <>
      <div className='text-center'>
        <span className='w-16 h-16 mxs:w-12 mxs:h-12 flex-shrink-0 rounded-full block mx-auto'>
          <IconPremium />
        </span>
        <h2 className='mt-4 mxs:mt-2.5 text-xl mxs:text-lg text-white font-semibold'>Upgrade to Premium</h2>
        <p className='text-sm mxs:text-xs mt-1.5 text-neutral-800'>Unlock all features and accelerate your learning</p>
      </div>
      <div className='mt-6 mxs:mt-4 space-y-3'>
        {premiumFeatures.map((feature, index) => (
          <p
            key={index}
            className='flex items-center gap-2 text-sm mxs:text-xs text-neutral-900 font-medium py-3 px-4 mxs:p-2 bg-[#2196F31A] rounded-lg'
          >
            <span className='w-5 h-5 block text-green'>
              <IconSucess />
            </span>
            {feature}
          </p>
        ))}
      </div>
      <div className='p-6 mxs:px-3 mxs:py-4 border border-[#2196F333] rounded-lg mt-6 mxs:mt-4 flex justify-between gap-3'>
        <div>
            <p className='text-lg mxs:text-sm font-bold text-white'>Premium Monthly</p>
            <p className='text-sm mxs:text-[10px]/[14px] font-medium text-neutral-700 mt-2'>Cancel anytime • 7-day free trial</p>
        </div>
        <p className='text-base mxs:text-sm text-neutral-900 font-bold'>₹299 <span className='font-normal text-neutral-900'>/month</span></p>
      </div>
      <div className='grid grid-cols-2 gap-4 mt-6 mxs:mt-4 mxs:grid-cols-1'>
        <Button onClick={() => onClose(false)} className='w-full' variant='Darkgray'>May Be later</Button>
        <Button className='w-full'>Get Premium Access ₹299</Button>
      </div>
    </>
  )
}
UpgradePremium.propTypes = {
  onClose: PropTypes.func.isRequired
}
export default UpgradePremium
