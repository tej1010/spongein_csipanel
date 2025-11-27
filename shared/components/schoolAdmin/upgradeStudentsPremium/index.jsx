'use client'
import React, { useState } from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import Link from 'next/link'
import Button from '@/shared/ui/button'

function UpgradeStudentsPremium() {
  const [selectedPlan, setSelectedPlan] = useState('monthly')
  const plans = [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      price: '$299/student/month',
      priceColor: 'text-sky'
    },
    {
      id: 'annual',
      name: 'Annual Plan',
      price: '$299/student/month',
      priceColor: 'text-green'
    }
  ]

  return (
        <div className='py-11 mxs:py-8'>
            <div className='container'>
                <div className='flex items-center gap-4'>
                    <Link href='#' className='w-10 h-10 mxs:w-8 mxs:h-8 text-neutral-950 flex-shrink-0 rotate-180'>
                        <IconArrowRight />
                    </Link>
                    <div>
                        <h5 className='text-2xl mxs:text-xl font-bold text-[#F3F4F6]'>Upgrade Students to Premium</h5>
                        <p className='text-base mxs:text-xs text-neutral-900 mt-1'>Select which students you&apos;d like to upgrade to Premium subscription</p>
                    </div>
                </div>
                <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mt-6 mxs:p-4'>
                    <p className='text-lg font-medium mxs:text-sm text-white'>Billing Cycle</p>
                    {plans?.map((plan) => (
                        <div
                            key={plan?.id}
                            className={`p-4 flex items-center justify-between gap-3 border-2 rounded-xl mt-4 cursor-pointer transition-all ${
                                selectedPlan === plan?.id ? 'border-primary' : 'border-neutral-200 hover:border-neutral-300'
                            }`}
                            onClick={() => setSelectedPlan(plan?.id)}
                        >
                            <div className='flex items-center gap-2'>
                                <div className={`w-4 h-4 border-2 rounded-full flex items-center justify-center flex-shrink-0 ${
                                    selectedPlan === plan?.id ? 'border-primary' : 'border-neutral-300'
                                }`}>
                                    <span className={`block w-1.5 h-1.5 bg-primary rounded-full ${
                                        selectedPlan === plan?.id ? 'block' : 'hidden'
                                    }`}></span>
                                </div>
                                <p className='text-base mxs:text-xs'>{plan?.name}</p>
                            </div>
                            <p className={`text-base mxs:text-xs font-semibold ${plan?.priceColor}`}>{plan?.price}</p>
                        </div>
                    ))}
                </div>
                <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mt-6 mxs:p-4'>
                    <div className='flex items-center justify-between gap-2'>
                        <p className='text-base mxs:text-sm text-neutral-800'>1 student × $15</p>
                        <p className='text-base mxs:text-sm text-neutral-950 font-medium'>$299</p>
                    </div>
                    <div className='flex items-center justify-between gap-2 mt-4 pt-4 border-t border-neutral-200'>
                        <p className='text-lg mxs:text-base text-white'>Total Monthly Cost</p>
                        <p className='text-xl mxs:text-lg text-sky font-medium'>$299</p>
                    </div>
                </div>
                <div className='flex items-center justify-end gap-3 mt-6'>
                    <Button variant='lightGray'>Skip for Now</Button>
                    <Button>Continue to Payment</Button>
                </div>
            </div>
        </div>
  )
}

export default UpgradeStudentsPremium
