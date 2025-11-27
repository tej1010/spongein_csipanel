'use client'
import React, { useRef, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import Button from '@/shared/ui/button'
import { useFormContext } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import IconArrowRight from '@/shared/icon/arrowRight'
import { showToaster } from '@/shared/components/toaster/helper'
import { sendOtp, signup, verifyOTP } from '@/api/auth/auth.mutation'
import { authUtils } from '@/shared/lib/authToken'
import { formatTime } from '@/shared/utils'
import { useUserData } from '@/shared/hooks/useUserData'

function Step03({ setCurrentStep }) {
  const otpInputRefs = useRef([])
  const [otp, setOtp] = useState(new Array(6).fill(''))
  const [timeLeft, setTimeLeft] = useState(30)
  const { getValues, handleSubmit } = useFormContext()
  const signUpData = getValues()
  const { clearUserData } = useUserData()

  const { mutate: registerMutate, isPending: isRegistration } = useMutation({
    mutationKey: ['signup'],
    mutationFn: signup,
    onSuccess: ({ data }) => {
      showToaster({ msg: data?.message, eType: 's' })
      authUtils.setToken(data?.data?.accessToken)
      clearUserData()
      setCurrentStep(4)
    }
  })

  const { mutate, isPending } = useMutation({
    mutationKey: ['verifyOTP'],
    mutationFn: verifyOTP,
    onSuccess: ({ data }) => {
      showToaster({ msg: data?.message, eType: 's' })
      registerMutate({ ...signUpData, sType: "M", sCode: Number(otp?.join('')) })
    }
  })

  const { mutate: ResendOTPMutate, isPending: isResendOTP } = useMutation({
    mutationKey: ['reSendOTP'],
    mutationFn: sendOtp,
    onSuccess: ({ data }) => {
      setTimeLeft(30)
      showToaster({ msg: data?.message, eType: 's' })
      setCurrentStep(3)
    }
  })

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').trim()
    if (/^\d{6}$/.test(pastedData)) {
      const newOtp = pastedData.split('')
      setOtp(newOtp)
      otpInputRefs.current[newOtp.length - 1]?.focus()
      mutate({ sLogin: signUpData?.sPhone, sAuth: "R", sType: "M", sCode: Number(newOtp?.join('')) })
    } else {
      showToaster({ msg: 'Please paste a valid 6-digit verification code.', eType: 'e' })
    }
  }

  const handleChange = (e, index) => {
    const value = e.target.value
    if (value.match(/^[0-9]$/)) {
      const newOtp = [...otp]
      newOtp[index] = value
      setOtp(newOtp)

      if (index < otp.length - 1) {
        otpInputRefs.current[index + 1]?.focus()
      }

      if (index === otp.length - 1) {
        const isComplete = newOtp.every((digit) => digit !== '')
        if (isComplete) {
          mutate({ sLogin: signUpData?.sPhone, sAuth: "R", sType: "M", sCode: Number(newOtp?.join('')) })
        }
      }
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      const newOtp = [...otp]
      if (otp[index]) {
        newOtp[index] = ''
        setOtp(newOtp)
      } else if (index > 0) {
        otpInputRefs.current[index - 1]?.focus()
      }
    }
  }

  const handleResendCode = () => {
    ResendOTPMutate({ sLogin: signUpData?.sPhone, sAuth: "R", sType: "M" })
  }

  const onSubmit = () => {
    mutate({ sLogin: signUpData?.sPhone, sAuth: "R", sType: "M", sCode: Number(otp?.join('')) })
  }

  useEffect(() => {
    if (timeLeft === 0) return
    const timerId = setInterval(() => { setTimeLeft((prev) => prev - 1) }, 1000)
    return () => clearInterval(timerId)
  }, [timeLeft])

  return (
        <>
            <div className='text-center mb-8 mxs:mb-4'>
                <h1 className='text-2xl mxs:text-lg font-bold text-neutral-950'>OTP Verification</h1>
                <p className='text-lg mxs:text-sm text-neutral-600 mt-2'>We&apos;ve sent a 6-digit verification code to your mobile number
                <span className='font-bold block'>{signUpData?.sPhone || ''}</span></p>
            </div>
            <label className='text-sm text-neutral-800 mb-2 block'>Please enter it below to continue.</label>
            <div className='grid grid-cols-6 gap-2'>
                {otp?.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-input-${index}`}
                    ref={(el) => (otpInputRefs.current[index] = el)}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    className='w-full h-[56px] mxs:h-12 p-4 text-base text-neutral-600 placeholder: bg-neutral-100 border rounded-lg text-center border-neutral-300 focus:border-neutral-700 focus:outline-none'
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoFocus={index === 0}
                  />
                ))}
            </div>
            <div className='mt-6 mxs:mt-5 text-right'>
              {timeLeft > 0 && <p className="text-md mb-0 font-semibold">{formatTime(timeLeft)}</p>}
              {timeLeft === 0 && <button className='text-primary-700 text-base mxs:text-sm font-medium hover:text-primary transition-all focus:outline-none' onClick={handleResendCode} disabled={isResendOTP}>Resend Code</button>}
            </div>
            <div className='grid grid-cols-2 mxs:grid-cols-1 gap-6 mxs:gap-3.5 mt-6 mxs:mt-5'>
                <Button variant='lightGray' className='w-full' onClick={() => setCurrentStep(2)} disabled={isPending || isRegistration}>
                    <span className='w-4 h-4 block rotate-180'><IconArrowRight /></span> Back
                </Button>
                <Button className='w-full' disabled={otp?.some((digit) => digit === '') || isPending || isRegistration} isLoading={isPending || isRegistration} onClick={handleSubmit(onSubmit)}>
                    Verify & Continue <span className='w-4 h-4 block'><IconArrowRight /></span>
                </Button>
            </div>
        </>
  )
}

export default Step03

Step03.propTypes = {
  onNext: PropTypes.func.isRequired,
  setCurrentStep: PropTypes.func.isRequired,
  verifyEmailMutate: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired
}
