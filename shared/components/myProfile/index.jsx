'use client'
import React, { useEffect, useState } from 'react'
import ProfileOverview from './profileOverview'
import SubscriptionStatus from './subscriptionStatus'
import SecuritySettings from './securitySettings'
import CardProfile from '@/shared/ui/cardProfile'
import Toggle from '@/shared/ui/toggle'
import Button from '@/shared/ui/button'
import IconLogout from '@/shared/icon/logout'
import useModal from '../modalProvider/useModal'
import LogoutModal from '../logoutModal'
import { useMutation } from '@tanstack/react-query'
import { updateNotificationPreference } from '@/api/user'
import { useUserData } from '@/shared/hooks/useUserData'
import { showToaster } from '../toaster/helper'
import { authUtils } from '@/shared/lib/authToken'
import allRoutes from '@/shared/lib/allRoutes'
import { PageLoader } from '@/shared/ui/loaders'
import { permanentRedirect } from 'next/navigation'
import SchoolCard from './schoolCard'
import ParentAccount from './parentAccount'

function MyProfile() {
  const { openModal } = useModal()
  const [isLoading, setIsLoading] = useState(true)

  const { userData, clearUserData } = useUserData()
  function handleLogout() {
    openModal(LogoutModal)
  }
  const { mutate: notificationMutate, isPending: isUpdatingNotification } = useMutation({
    queryKey: ['UpdateUserNotification'],
    mutationFn: (data) => updateNotificationPreference(data),
    onSuccess: (res) => {
      showToaster({ msg: res?.data?.message, eType: 's' })
      clearUserData()
    }
  })
  useEffect(() => {
    const isIn = !!authUtils.getToken()
    if (!isIn) {
      permanentRedirect(allRoutes?.home)
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return <PageLoader />
  }
  const handleToggleNotification = (type) => {
    if (isUpdatingNotification) {
      return
    }
    const oNotificationPreference = { oNotificationPreference: { ...userData?.user?.oNotificationPreference, [type]: !userData?.user?.oNotificationPreference?.[type] } }
    notificationMutate(oNotificationPreference)
  }

  return (
    <>
      {userData?.user?.eRole === 'teacher' && <SchoolCard />}
      <ProfileOverview userData={userData} />
      {userData?.user?.eRole !== 'parent' && userData?.user?.eRole !== 'teacher' && <SubscriptionStatus />}
      {userData?.user?.eRole === 'student' && <ParentAccount />}
      <SecuritySettings userData={userData} clearUserData={clearUserData} />
      <CardProfile Title='Notification Preferences' className='mt-6'>
        <div className='flex items-center gap-3 justify-between mb-7'>
          <div>
            <p className='text-base mxs:text-sm font-medium text-white'>Email Notifications</p>
            <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Receive updates about your courses and progress</p>
          </div>
          <div>
            <Toggle checked={userData?.user?.oNotificationPreference?.bEmail} onChange={() => handleToggleNotification('bEmail')} />
          </div>
        </div>
        <div className='flex items-center gap-3 justify-between mb-7'>
          <div>
            <p className='text-base mxs:text-sm font-medium text-white'>Push Notifications</p>
            <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Get notified about new assignments and deadlines</p>
          </div>
          <div>
            <Toggle checked={userData?.user?.oNotificationPreference?.bPush} onChange={() => handleToggleNotification('bPush')} />
          </div>
        </div>
        <div className='flex items-center gap-3 justify-between'>
          <div>
            <p className='text-base mxs:text-sm font-medium text-white'>SMS Notifications</p>
            <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Important alerts via text message</p>
          </div>
          <div>
            <Toggle checked={userData?.user?.oNotificationPreference?.bPhone} onChange={() => handleToggleNotification('bPhone')} />
          </div>
        </div>
      </CardProfile>
      <CardProfile className='mt-6 flex mxs:flex-col msm:items-center justify-between gap-4 mxs:gap-2.5'>
        <div>
          <p className='text-base mxs:text-sm font-medium text-white'>Log Out</p>
          <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Ready to log out? Your progress will be automatically saved.</p>
        </div>
        <Button onClick={handleLogout} className='!px-10 mxs:!px-4'><span className='w-4 h-4 block'><IconLogout /></span> Sign Out</Button>
      </CardProfile>
    </>
  )
}

export default MyProfile
