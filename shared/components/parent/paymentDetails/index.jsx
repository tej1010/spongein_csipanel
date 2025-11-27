'use client'
import React, { useState } from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import Link from 'next/link'
import IconQuestion from '@/shared/icon/question'
import Button from '@/shared/ui/button'
import Toggle from '@/shared/ui/toggle'

function PaymentDetails() {
  const [selectedPlan, setSelectedPlan] = useState('monthly')
  const [isAutoRenewalEnabled, setIsAutoRenewalEnabled] = useState(false)

  const handleAutoRenewalToggle = (checked) => {
    setIsAutoRenewalEnabled(checked)
  }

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
            <div className='container' >
                <div className='flex items-center gap-6 mxs:gap-4'>
                    <Link href='#' className='w-10 h-10 mxs:w-6 mxs:h-6 text-neutral-950 flex-shrink-0 rotate-180'>
                        <IconArrowRight />
                    </Link>
                    <div className=''>
                        <h5 className='text-[28px]/[36px] mxs:text-xl font-bold text-[#F3F4F6]'>Payment Details</h5>
                        <p className='text-base mxs:text-xs text-neutral-900 mt-1'>Children subscriptions</p>
                    </div>
                </div>
                <div className='p-8 bg-neutral-50 border border-neutral-200 rounded-xl mt-6 mxs:p-4'>
                    <div className='text-center space-y-5 mxs:space-y-3'>
                        <span className='text-white block w-12 h-12 mx-auto p-3 bg-primary rounded-full'><IconQuestion /></span>
                        <h6 className='text-xl font-bold mxs:text-base text-neutral-950'>Confirm Payment Details</h6>
                        <p className='text-sm mxs:text-xs text-neutral-950'>Confirm Payment Details</p>
                    </div>
                    <div className='p-8 mxs:p-4 bg-neutral-50 border border-neutral-200 rounded-xl mt-10 mxs:mt-5'>
                        <p className='text-lg font-medium mxs:text-sm text-white'>Billing Cycle</p>
                        {plans.map((plan) => (
                            <div
                                key={plan.id}
                                className={`p-4 flex items-center justify-between gap-3 border-2 rounded-xl mt-4 cursor-pointer transition-all ${selectedPlan === plan.id ? 'border-primary' : 'border-neutral-200 hover:border-neutral-300'
                                    }`}
                                onClick={() => setSelectedPlan(plan.id)}
                            >
                                <div className='flex items-center gap-2'>
                                    <div className={`w-4 h-4 border-2 rounded-full flex items-center justify-center flex-shrink-0 ${selectedPlan === plan.id ? 'border-primary' : 'border-neutral-300'
                                        }`}>
                                        <span className={`block w-1.5 h-1.5 bg-primary rounded-full ${selectedPlan === plan.id ? 'block' : 'hidden'
                                            }`}></span>
                                    </div>
                                    <p className='text-base mxs:text-xs'>{plan.name}</p>
                                </div>
                                <p className={`text-base mxs:text-xs font-semibold ${plan.priceColor}`}>{plan.price}</p>
                            </div>
                        ))}
                    </div>
                    <div className='p-6 bg-neutral-80 mt-6 mxs:mt-4 rounded-xl'>
                        <p className='text-lg font-medium mxs:text-sm text-white'>Billing Summary</p>
                        <div className='grid grid-cols-2 mxs:grid-cols-1 gap-4'>
                            <div>
                                <p className='text-xs text-neutral-600'>Selected Plan</p>
                                <p className='text-base mxs:text-sm font-semibold text-neutral-800 mt-1'>Premium</p>
                            </div>
                            <div>
                                <p className='text-xs text-neutral-600'>Child’s Name</p>
                                <p className='text-base mxs:text-sm font-semibold text-neutral-800 mt-1'>Emma Johnson</p>
                            </div>
                            <div>
                                <p className='text-xs text-neutral-600'>Billing Cycle</p>
                                <p className='text-base mxs:text-sm font-semibold text-neutral-800 mt-1'>Monthly $299/month</p>
                            </div>
                            <div className='flex items-center justify-between gap-4'>
                                <div>
                                    <p className='text-base text-white'>Auto-Renewal</p>
                                    <p className='text-sm text-neutral-600 mt-1'>Automatically renew subscription</p>
                                </div>
                                <div className='flex items-center justify-end '>
                                    <Toggle
                                        checked={isAutoRenewalEnabled}
                                        onChange={handleAutoRenewalToggle}
                                    />
                                </div>
                            </div>
                            <div>
                                <p className='text-xs text-neutral-600'>Amount</p>
                                <p className='text-base mxs:text-sm font-semibold text-neutral-800 mt-1'>$299/month</p>
                            </div>
                            <div>
                                <p className='text-xs text-neutral-600'>Next Renewal</p>
                                <p className='text-base mxs:text-sm font-semibold text-neutral-800 mt-1'>30 October 2025</p>
                            </div>
                        </div>
                    </div>
                    <div className='mt-10 mxs:mt-4 flex items-center mxs:flex-col justify-center gap-6 mxs:gap-4'>
                        <Button variant='lightGray' className='mxs:!w-full'>Cancel</Button>
                        <Button className='mxs:w-full'>Proceed to Payment</Button>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default PaymentDetails
