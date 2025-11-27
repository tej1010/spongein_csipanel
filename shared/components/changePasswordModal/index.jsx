'use client'
import React from 'react'
import { useForm } from 'react-hook-form'
import IconKey from '@/shared/icon/key'
import Button from '@/shared/ui/button'
import propTypes from 'prop-types'
import { useMutation } from '@tanstack/react-query'
import { updatePassword } from '@/api/user'
import { showToaster } from '../toaster/helper'
import { PASSWORD_REGEX } from '@/shared/constant'
import Input from '@/shared/ui/input'

function ChangePassword({ onSucceed }) {
  const {
    handleSubmit,
    register,
    setError,
    formState: { errors }
  } = useForm({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  })
  const { mutate, isPending } = useMutation({
    mutationKey: ['updatePassword'],
    mutationFn: (data) => updatePassword(data),
    onSuccess: (res) => {
      showToaster({ msg: res?.data?.message, eType: 's' })
      onSucceed()
    }
  })

  const onSubmit = (data) => {
    // Example: check if current password is correct

    if (data.newPassword !== data.confirmPassword) {
      setError('confirmPassword', {
        type: 'manual',
        message: 'Passwords do not match'
      })
      return
    }
    mutate({ sCurrentPassword: data?.currentPassword, sNewPassword: data?.newPassword })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='text-center mb-8 mxs:mb-5'>
        <div className='w-16 h-16 bg-[#DC2626] text-white rounded-full flex items-center justify-center mx-auto p-4'>
          <IconKey />
        </div>
        <h6 className='mt-8 mxs:mt-5 text-2xl mxs:text-lg font-bold text-neutral-950'>Change Password</h6>
      </div>

      <Input
        {...register("currentPassword", { required: 'Current password is required' })}
        label="Current Password"
        type="password"
        placeholder="Enter current password"
        parentClass="mb-6 mxs:mb-4"
        error={errors.currentPassword}
      />

      <Input
        {...register("newPassword", {
          required: 'New password is required',
          pattern: {
            value: PASSWORD_REGEX,
            message: 'Password must contain at least 1 uppercase, 1 lowercase, 1 number, and 1 special character'
          }
        })}
        label="New Password"
        type="password"
        placeholder="Enter new password"
        parentClass="mb-6 mxs:mb-4"
        error={errors.newPassword}
      />

      <Input
        {...register("confirmPassword", { required: 'Confirm password is required' })}
        label="Confirm Password"
        type="password"
        placeholder="Enter confirm password"
        parentClass="mb-8 mxs:mb-6"
        error={errors.confirmPassword}
      />

      <Button className='w-full' type='submit' isLoading={isPending}>
        Save Changes
      </Button>
    </form>
  )
}

export default ChangePassword
ChangePassword.propTypes = {
  userData: propTypes.object,
  clearUserData: propTypes.func,
  onSucceed: propTypes.func
}
