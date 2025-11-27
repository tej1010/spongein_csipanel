'use client'
import React from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import CustomSelect from '@/shared/ui/select'
import Link from 'next/link'
import IconSucess from '@/shared/icon/sucess'
import Button from '@/shared/ui/button'

function Payment() {
  const [selectedPlan, setSelectedPlan] = React.useState('freemium')

  const freemiumClass = selectedPlan === 'freemium' ? 'border-primary-600 bg-neutral-80' : 'border-neutral-400 bg-neutral-50'
  const premiumClass = selectedPlan === 'premium' ? 'border-primary-600 bg-neutral-80' : 'border-neutral-400 bg-neutral-50'
  return (
        <div className='py-11 mxs:py-8'>
            <div className='container' >
                <div className='p-8 bg-neutral-50 rounded-xl max-w-[1243px] mx-auto mxs:p-6'>
                    <div className='flex items-center gap-6 mxs:gap-4'>
                        <Link href='#' className='w-10 h-10 mxs:w-6 mxs:h-6 text-neutral-950 flex-shrink-0 rotate-180'>
                            <IconArrowRight />
                        </Link>
                        <div className=''>
                            <h5 className='text-[28px]/[36px] mxs:text-xl font-bold text-[#F3F4F6]'>Select Plan for Emma Johnson</h5>
                            <p className='text-base mxs:text-xs text-neutral-900 mt-1'>Choose the subscription plan that best fits your child’s learning needs.</p>
                        </div>
                    </div>
                    <div className='grid grid-cols-2 gap-6 mxs:gap-4 mxs:grid-cols-1 mt-6'>
                        <div
                            className={`cursor-pointer border p-5 rounded-xl transition-all duration-200 ${freemiumClass}`}
                            onClick={() => setSelectedPlan('freemium')}
                        >
                            <h6 className='text-xl mxs:text-base font-bold text-neutral-900'>Freemium <span className='text-xs font-medium text-neutral-900 bg-neutral-200 py-0.5 px-2 rounded-xl'>Default</span></h6>
                            <p className='text-neutral-700 text-base mt-2'><span className='mr-2 text-[30px] text-primary-800 font-bold'>$0</span> /7-day trial</p>
                            <div className='mt-5 mxs:mt-4 space-y-3 mxs:space-y-2'>
                                {[
                                  'First video of each topic',
                                  'Basic progress tracking',
                                  'Limited AI tutor access'
                                ].map((feature, idx) => (
                                    <div key={idx} className='flex items-center gap-1 text-sm mxs:text-xs text-neutral-800'>
                                        <span className='w-6 h-6 flex-shrink-0 block text-primary-600'><IconSucess /></span>
                                        {feature}
                                    </div>
                                ))}
                            </div>
                            <p className='text-xs text-neutral mt-3'>Trial ends on Oct 15, 2025</p>
                        </div>
                        <div
                            className={`cursor-pointer border p-5 rounded-xl transition-all duration-200 ${premiumClass}`}
                            onClick={() => setSelectedPlan('premium')}
                        >
                            <h6 className='text-xl mxs:text-base font-bold text-neutral-900'>Premium</h6>
                            <p className='text-neutral-700 text-base mt-2'><span className='mr-2 text-[30px] text-primary-800 font-bold'>$299</span> /month</p>
                            <div className='flex items-center gap-3 mt-3'>
                                <p className='text-xs text-neutral-700 flex-shrink-0'>Billing:</p>
                                <CustomSelect
                                    parentClass='w-[150px]'
                                    className='plan-select'
                                    placeholder='Select'
                                    pre
                                    options={[
                                      { label: 'Monthly', value: 'monthly' },
                                      { label: 'Yearly (Save 20%)', value: 'yearly' }
                                    ]}
                                />
                            </div>
                            <div className='mt-5 mxs:mt-4 space-y-3 mxs:space-y-2'>
                                {[
                                  'Full access to all content',
                                  'Unlimited AI tutor sessions',
                                  'Advanced progress analytics',
                                  'Gamified badges & achievements',
                                  'Parent/School dashboards'
                                ].map((feature, idx) => (
                                    <div key={idx} className='flex items-center gap-1 text-sm mxs:text-xs text-neutral-800'>
                                        <span className='w-6 h-6 flex-shrink-0 block text-primary-600'><IconSucess /></span>
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className='mt-6 mxs:mt-4 flex items-center mxs:flex-col justify-center gap-6 mxs:gap-4'>
                    <Button variant='lightGray' className='mxs:!w-full'>Back</Button>
                    <Button className='mxs:w-full'>Continue to Payment</Button>
                </div>
            </div>
        </div>
  )
}

export default Payment
