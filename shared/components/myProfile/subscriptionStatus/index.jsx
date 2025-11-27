'use client'
import React from 'react'
import IconPremium from '@/shared/icon/premium'
import Button from '@/shared/ui/button'
// import IconUser from '@/shared/icon/user'
import CardProfile from '@/shared/ui/cardProfile'
import useModal from '../../modalProvider/useModal'
import UpgradePremium from '../upgradePremiumModal'

function SubscriptionStatus() {
  const { openModal } = useModal()
  function handleUpgrade() {
    openModal(UpgradePremium)
  }
  return (
        <CardProfile Title="Subscription Status" className={'mt-6'}>
            <div className='flex items-center justify-between mxs:flex-col mxs:items-start gap-4'>
                <div className='flex items-center gap-4 mxs:gap-3'>
                    <span className='w-14 h-14 mxs:w-10 mxs:h-10 flex-shrink-0 rounded-full block'>
                        <IconPremium />
                        {/* user free subscription icon */}
                        {/* <IconUser/> */}
                    </span>
                    <div>
                        <p className='text-xl mxs:text-sm text-white font-semibold'>Premium Plan</p>
                        <p className='text-sm mxs:text-xs text-neutral-800 mt-1.5'>Active until Dec 15, 2024</p>
                        {/* user free subscription text */}
                        {/* <p className='text-xs text-yellow mt-1.5'><span className='text-base mxs:text-sm font-bold'>7 Days</span> Trial Period</p> */}
                    </div>
                </div>
                <Button className='mxs:w-full' onClick={handleUpgrade}>Manage Billing</Button>
            </div>
            <div className='p-4 bg-neutral-100 rounded-xl mt-5'>
                <div className='flex items-center justify-between gap-2 mb-3 last:mb-0'>
                    <p className='text-base mxs:text-xs text-neutral-700'>Renewal Date</p>
                    <p className='text-base mxs:text-xs text-neutral-950'>Dec 15, 2025</p>
                </div>
                <div className='flex items-center justify-between gap-2 mb-3 last:mb-0'>
                    <p className='text-base mxs:text-xs text-neutral-700'>Billing Cycle</p>
                    <p className='text-base mxs:text-xs text-neutral-950'>Monthly</p>
                </div>
                <div className='flex items-center justify-between gap-2 mb-3 last:mb-0'>
                    <p className='text-base mxs:text-xs text-neutral-700'>Amount</p>
                    <p className='text-base mxs:text-xs text-neutral-950'>$19.99 / month</p>
                </div>
            </div>
        </CardProfile>
  )
}

export default SubscriptionStatus
