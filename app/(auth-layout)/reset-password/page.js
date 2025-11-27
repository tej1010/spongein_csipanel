'use client'
import React, { Suspense } from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import IconKey from '@/shared/icon/key'
import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { resetPassword } from '@/api/auth/auth.mutation'
import { PASSWORD_REGEX } from '@/shared/constant'
import { useSearchParams } from 'next/navigation'
import allRoutes from '@/shared/lib/allRoutes'

function ResetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const params = useSearchParams()

  const { mutate } = useMutation({
    mutationKey: ['resetPassword'],
    mutationFn: resetPassword,
    onSuccess: ({ data }) => {
    }
  })

  const onSubmit = (data) => {
    mutate({ ...data, sToken: params.get('sToken') })
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='text-center mb-8 mxs:mb-5'>
          <div className='w-16 h-16 bg-[#DC2626] text-white p-4 rounded-full mx-auto mb-8 mxs:mb-5'>
            <IconKey />
          </div>
          <h1 className='text-2xl mxs:text-lg font-bold text-[#F1F5F9]'>Reset Your Password</h1>
          <p className='text-base mxs:text-sm text-neutral-700 mt-2 mxs:mt-1'>Enter your new password below.</p>
        </div>
        <Input
          placeholder='Enter your new password'
          type='password'
          label='New Password'
          parentClass='mb-6'
          {...register('sNewPassword', {
            required: "New password is required",
            minLength: { value: 8, message: "Please enter a value greater than or equal to 8" },
            validate: { noSpaces: (value) => /^\S*$/.test(value) || 'Password cannot contain spaces' },
            pattern: {
              value: PASSWORD_REGEX,
              message: "Password must contain at least 1 uppercase, 1 lowercase, 1 number, and 1 special character"
            }
          })}
          error={errors.sNewPassword}
        />
        <Input
          placeholder='Enter your confirm password'
          type='password'
          label='Confirm Password'
          {...register('sConfirmPassword', {
            required: "Confirm Password is required",
            validate: (value, f) => {
              return value === f?.sNewPassword || "Passwords do not match"
            }
          })}
          error={errors.sConfirmPassword}
        />
        <Button type="submit" size='md' className='w-full mt-6'>Update Password</Button>
        <div className='text-center pt-6 border-t border-neutral-200 mt-6'>
          <Button type="button" href={allRoutes?.login} variant='red-text-btn' className='w-fit mx-auto !p-0'><span className='w-5 h-5 rotate-180'><IconArrowRight /></span> Back to Sign In</Button>
        </div>
      </form>
    </>
  )
}

function LoadingFallback() {
  return (
    <div className='text-center mb-8 mxs:mb-5'>
      <div className='w-16 h-16 bg-[#DC2626] text-white p-4 rounded-full mx-auto mb-8 mxs:mb-5'>
        <IconKey />
      </div>
      <h1 className='text-2xl mxs:text-lg font-bold text-[#F1F5F9]'>Loading...</h1>
      <p className='text-base mxs:text-sm text-neutral-700 mt-2 mxs:mt-1'>Please wait while we prepare the reset form.</p>
    </div>
  )
}

function Page() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <ResetPasswordForm />
    </Suspense>
  )
}

export default Page
