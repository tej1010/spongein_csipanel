import React from 'react'
import IconSuccessEmail from '@/shared/icon/sucessEmail'
import IconClock from '@/shared/icon/clock'
import Button from '@/shared/ui/button'
import IconRefresh from '@/shared/icon/refresh'
import IconArrowRight from '@/shared/icon/arrowRight'
import { useFormContext } from 'react-hook-form'
import PropTypes from 'prop-types'
import allRoutes from '@/shared/lib/allRoutes'

function EmailSuccess({ mutate, isPending }) {
  const { getValues } = useFormContext()

  const handleReset = () => {
    mutate({ sEmail: getValues('sEmail') })
  }

  return (
        <>
            <div className='text-center mb-8 mxs:mb-5'>
                <div className='w-24 h-24 mx-auto mb-8 mxs:mb-5'>
                    <IconSuccessEmail />
                </div>
                <h1 className='text-2xl mxs:text-lg font-bold text-[#F1F5F9]'>Forgot Your Password?</h1>
                <p className='text-base mxs:text-sm text-neutral-700 mt-2 mxs:mt-1'>We&apos;ve sent a password reset link to {getValues('sEmail') || ''}</p>
                <p className='text-base mxs:text-sm text-neutral-700 mt-8 mxs:mt-5'>Please check your inbox or spam folder and click the link to reset your password.</p>
            </div>
            <div className='p-4 rounded-lg bg-neutral-200'>
                <p className='text-sm text-yellow flex items-center gap-1 font-medium'><span className='w-3 h-3 block'><IconClock /></span> Link expires in 14:57</p>
                <p className='text-sm text-neutral-800 mt-2'>For security reasons, this reset link will expire soon.</p>
            </div>
            <Button variant='lightGray' className='w-full mt-8 mxs:mt-5' onClick={handleReset} disabled={isPending}><span className='w-4 h-4'><IconRefresh /></span> Didn&apos;t receive the email? Resend</Button>
            <div className='text-center pt-6 border-t border-neutral-200 mt-6'>
                <Button disabled={isPending} variant='red-text-btn' href={allRoutes?.login} className='w-fit mx-auto !p-0'><span className='w-5 h-5 rotate-180'><IconArrowRight /></span> Back to Sign In</Button>
            </div>
        </>
  )
}

export default EmailSuccess

EmailSuccess.propTypes = {
  mutate: PropTypes.func.isRequired,
  isPending: PropTypes.bool.isRequired
}
