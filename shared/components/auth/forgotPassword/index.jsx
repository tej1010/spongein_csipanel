'use client'
import React from 'react'
import IconLock from '@/shared/icon/lock'
import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'
import { useFormContext } from 'react-hook-form'
import PropTypes from 'prop-types'
import allRoutes from '@/shared/lib/allRoutes'

function ForgotPassword({ mutate, isPending }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useFormContext()

  const onSubmit = (data) => {
    mutate(data)
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='text-center mb-8 mxs:mb-5'>
          <div className='w-16 h-16 bg-[#DC2626] text-white p-5 rounded-full mx-auto mb-8 mxs:mb-5'>
            <IconLock />
          </div>
          <h1 className='text-2xl mxs:text-lg font-bold text-[#F1F5F9]'>Forgot Your Password?</h1>
          <p className='text-base mxs:text-sm text-neutral-700 mt-2 mxs:mt-1'>Don&apos;t worry, it happens. Enter your registered email address to reset your password.</p>
        </div>
        <Input
          placeholder='Enter your email address'
          label='Email Address'
          parentClass='mb-5'
          {...register("sEmail", { required: "Email address is required" })}
          error={errors.sEmail}
        />
        <div className='text-center mt-6 mxs:mt-4 '>
          <Button type="submit" size='md' className='w-full' disabled={isPending}>Send Reset Link</Button>
          <Button type="button" href={allRoutes?.login} size='md' variant='text-btn' className='mt-6 mxs:mt-4 w-fit mx-auto !p-0' disabled={isPending}>Back to Sign In</Button>
        </div>
      </form>
    </>
  )
}

export default ForgotPassword
ForgotPassword.propTypes = {
  mutate: PropTypes.func.isRequired,
  isPending: PropTypes.bool.isRequired
}
