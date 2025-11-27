'use client'
import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Button from '@/shared/ui/button'
import MyImage from '@/shared/ui/myImage'
import Avtar from '@/assets/images/avtar-2.jpg'
import Toggle from '@/shared/ui/toggle'
import IconImportant from '@/shared/icon/important'
import IconClock from '@/shared/icon/clock'
import IconInfo from '@/shared/icon/info'

function SubscriptionsCard({
  name = 'Emma Johnson',
  grade = 'Grade 5',
  avatar = Avtar,
  status = 'active', // 'active', 'trial', or 'expired'
  trialDaysLeft = 7,
  autoRenewal = true,
  renewalDate = 'Jan 15, 2025',
  price = '$199.99',
  expiryDate = '1 January 2024',
  onUpgrade,
  onAutoRenewalChange
}) {
  const [isAutoRenewalEnabled, setIsAutoRenewalEnabled] = useState(autoRenewal)

  const handleAutoRenewalToggle = (checked) => {
    setIsAutoRenewalEnabled(checked)
    if (onAutoRenewalChange) {
      onAutoRenewalChange(checked)
    }
  }
  const getStatusBadge = () => {
    switch (status) {
      case 'active':
        return <span className='py-1 px-3 text-xs text-white bg-sky rounded-[20px]'>Active</span>
      case 'trial':
        return <span className='py-1 px-3 text-xs text-white bg-neutral-200 rounded-[20px]'>Trial - {trialDaysLeft} days left</span>
      case 'expired':
        return <span className='py-1 px-3 text-xs text-primary-600 bg-primary/20 rounded-[20px]'>Expired</span>
      default:
        return null
    }
  }

  const getStatusMessage = () => {
    switch (status) {
      case 'active':
        return (
          <div className='mt-4 p-3 rounded-lg flex gap-3 text-sm mxs:text-xs text-neutral-800 bg-neutral-100'>
            <span className='w-4 h-4 text-neutral-700 flex-shrink-0'><IconInfo /></span>
            Renews on {renewalDate} at {price}. Reminder sent 3 days before.
          </div>
        )
      case 'trial':
        return (
          <div className='mt-4 p-3 rounded-lg flex gap-3 text-sm mxs:text-xs text-neutral-800 border border-primary bg-primary/20'>
            <span className='w-4 h-4 text-primary-600 flex-shrink-0'><IconClock /></span>
            Trial expires in {trialDaysLeft} days. Upgrade now to continue accessing premium features.
          </div>
        )
      case 'expired':
        return (
          <div className='mt-4 p-3 rounded-lg flex gap-3 text-sm mxs:text-xs text-neutral-800 border border-primary bg-primary/20'>
            <span className='w-4 h-4 text-primary-600 flex-shrink-0'><IconImportant /></span>
            This subscription expired on {expiryDate}. Renew now to restore full access.
          </div>
        )
      default:
        return null
    }
  }
  return (
        <div className='p-6 mxs:p-4 bg-neutral-50 rounded-xl'>
            <div className='flex items-center justify-between gap-1.5'>
                <div className='flex items-center gap-3'>
                    <MyImage src={avatar} className='w-12 h-12 mxs:w-10 mxs:h-10 rounded-full object-cover flex-shrink-0' width={48} height={48} alt={name}/>
                    <div>
                        <p className='text-xl mxs:text-base text-white'>{name}</p>
                        <p className='text-base mxs:text-xs text-neutral-700 mt-1'>{grade}</p>
                    </div>
                </div>
                {getStatusBadge()}
            </div>
            <div className='grid grid-cols-2 gap-3 mt-4'>
                <div>
                    <p className='text-sm mxs:text-xs text-neutral-600'>Current Plan</p>
                    <p className='text-base mxs:text-sm text-neutral-950'>Premium</p>
                </div>
                <div>
                    <p className='text-sm mxs:text-xs text-neutral-600'>Renewal Date</p>
                    <p className='text-base mxs:text-sm text-neutral-950'>Jan 15, 2025</p>
                </div>
                <div>
                    <p className='text-sm mxs:text-xs text-neutral-600'>Auto-Renewal</p>
                    <p className='text-base mxs:text-sm text-neutral-950'>{isAutoRenewalEnabled ? 'Enabled' : 'Disabled'}</p>
                </div>
                <div className='flex items-center justify-end '>
                    <Toggle
                        checked={isAutoRenewalEnabled}
                        onChange={handleAutoRenewalToggle}
                    />
                </div>
            </div>
            {getStatusMessage()}
            <Button className='w-full mt-4' onClick={onUpgrade}>Upgrade Plan</Button>
        </div>
  )
}

SubscriptionsCard.propTypes = {
  name: PropTypes.string,
  grade: PropTypes.string,
  avatar: PropTypes.string,
  status: PropTypes.oneOf(['active', 'trial', 'expired']),
  trialDaysLeft: PropTypes.number,
  autoRenewal: PropTypes.bool,
  renewalDate: PropTypes.string,
  price: PropTypes.string,
  expiryDate: PropTypes.string,
  onUpgrade: PropTypes.func,
  onAutoRenewalChange: PropTypes.func
}

export default SubscriptionsCard
