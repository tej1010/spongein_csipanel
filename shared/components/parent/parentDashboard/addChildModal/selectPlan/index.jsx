import React from 'react'
import PropTypes from 'prop-types'
import Button from '@/shared/ui/button'
import IconSucess from '@/shared/icon/sucess'
import CustomSelect from '@/shared/ui/select'

function SelectPlan({ onBack, childData, onNext, userRole }) {
  const [selectedPlan, setSelectedPlan] = React.useState('freemium')

  const freemiumClass = selectedPlan === 'freemium' ? 'border-primary-600 bg-neutral-80' : 'border-neutral-400 bg-neutral-50'
  const premiumClass = selectedPlan === 'premium' ? 'border-primary-600 bg-neutral-80' : 'border-neutral-400 bg-neutral-50'

  return (
        <>
            <h6 className='text-xl mxs:text-base font-semibold text-white'>Select Plan for {childData?.sName || 'John Deo'}</h6>
            <p className='text-sm mxs:text-xs text-neutral-800 mt-1.5'>Choose the subscription plan that best fits your child’s learning needs.</p>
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
                            parentClass='w-full'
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
            <div className='mt-6 pt-6 mxs:pt-4 mxs:mt-4 border-t border-neutral-200 grid grid-cols-2 mxs:grid-cols-1 gap-3'>
                <Button onClick={() => onBack?.()} variant='Darkgray' className='!w-full'>Back</Button>
                <Button onClick={() => onNext(selectedPlan)} className='w-full'>{userRole === 'teacher' ? 'Add Student' : 'Add Child'}</Button>
            </div>
        </>
  )
}

SelectPlan.propTypes = {
  onClose: PropTypes.func.isRequired,
  onBack: PropTypes.func,
  childData: PropTypes.object,
  userRole: PropTypes.string,
  onNext: PropTypes.func.isRequired
}

export default SelectPlan
