import IconKey from '@/shared/icon/key'
import IconPhone from '@/shared/icon/phone'
import Button from '@/shared/ui/button'
import CardProfile from '@/shared/ui/cardProfile'
import Toggle from '@/shared/ui/toggle'
import React from 'react'
import useModal from '../../modalProvider/useModal'
import ChangePassword from '../../changePasswordModal'
import { useMutation } from '@tanstack/react-query'
import { updateTwoFactorAuth } from '@/api/user'
import propTypes from 'prop-types'
import { showToaster } from '../../toaster/helper'

function SecuritySettings({ userData, clearUserData }) {
  const { openModal } = useModal()
  function handleChangePassword() {
    openModal(ChangePassword)
  }
  const { mutate: updateTwoFactorAuthFunc, isPending: isUpdatingTwoFactorAuth } = useMutation({
    mutationKey: ['updateTwoFactorAuth'],
    mutationFn: (data) => updateTwoFactorAuth(data),
    onSuccess: (res) => {
      clearUserData()
      showToaster({ msg: res?.data?.message, eType: 's' })
    }
  })
  const handleToggleTwoFactorAuth = () => {
    if (isUpdatingTwoFactorAuth) return
    updateTwoFactorAuthFunc({ bTwoFactorAuthentication: !userData?.user?.bTwoFactorAuthentication })
  }

  return (
        <CardProfile Title='Security Settings' className='mt-6'>
            <div className='flex items-center justify-between gap-4 bg-[#2196F31A] rounded-xl p-4 mxs:p-3'>
                <div className='flex items-center gap-2'>
                    <span className='flex-shrink-0 w-10 h-10 mxs:w-8 mxs:h-8 mxs:p-1.5 p-2 flex items-center justify-center bg-[#2563EB33] text-[#60A5FA] rounded-lg'>
                        <IconKey />
                    </span>
                    <div>
                        <p className='text-base mxs:text-sm font-medium text-white'>Password</p>
                        <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Last updated 2 months ago</p>
                    </div>
                </div>
                <Button onClick={handleChangePassword} className='!py-2 !text-sm mxs:!text-xs'>Change Password</Button>
            </div>
            <div className='flex items-center justify-between gap-4 bg-[#2196F31A] rounded-xl p-4 mxs:p-3 mt-3'>
                <div className='flex items-center gap-2'>
                    <span className='flex-shrink-0 w-10 h-10 mxs:w-8 mxs:h-8 mxs:p-1.5 p-2 flex items-center justify-center bg-[#E92A2A33] text-primary rounded-lg'>
                        <IconPhone />
                    </span>
                    <div>
                        <p className='text-base mxs:text-sm font-medium text-white'>Two-Factor Authentication</p>
                        <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>Add an extra layer of security</p>
                    </div>
                </div>
                <div>
                      <Toggle checked={userData?.user?.bTwoFactorAuthentication} onChange={handleToggleTwoFactorAuth} />
                </div>
            </div>
        </CardProfile>
  )
}

export default SecuritySettings
SecuritySettings.propTypes = {
  userData: propTypes.object,
  clearUserData: propTypes.func
}
