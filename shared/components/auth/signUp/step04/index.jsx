'use client'
import React from 'react'
import Link from 'next/link'
import PropTypes from 'prop-types'
import { useFormContext } from 'react-hook-form'
import Button from '@/shared/ui/button'
import IconSucess from '@/shared/icon/sucess'
import IconArrowRight from '@/shared/icon/arrowRight'
import { ROLE_MAP } from '@/shared/constant'
import { useRouter } from 'next/navigation'
import allRoutes from '@/shared/lib/allRoutes'

function Step04({ setCurrentStep }) {
  const router = useRouter()
  const { getValues } = useFormContext()
  const { eRole, sEmail } = getValues() || {}

  const handleRedictToDashboard = () => {
    router.push(allRoutes?.home)
  }

  return (
        <>
            <div className='text-center mb-8 mxs:mb-4'>
                <div className='w-24 h-24 mxs:w-16 mxs:h-16 bg-green text-black p-3 rounded-full mx-auto mb-8 mxs:mb-5'>
                    <IconSucess />
                </div>
                <h1 className='text-2xl mxs:text-lg font-bold text-neutral-950'>Welcome to Spongein!</h1>
                <p className='text-lg mxs:text-sm text-neutral-700 mt-2'>Your account has been successfully created. Let&apos;s start your learning journey and unlock your full potential.</p>
            </div>
            <div className='bg-neutral-100 rounded-xl p-5 mxs:p-3.5'>
                <div className='flex items-center justify-between gap-3 mb-2 last:mb-0'>
                    <p className='text-sm mxs:text-xs font-medium text-neutral-600'>Account Type</p>
                    <p className='text-sm mxs:text-xs font-medium text-[#F1F5F9]'>{ROLE_MAP[eRole] || ''}</p>
                </div>
                {/* <div className='flex items-center justify-between gap-3 mb-2 last:mb-0'>
                    <p className='text-sm mxs:text-xs font-medium text-neutral-600'>Plan</p>
                    <p className='text-sm mxs:text-xs font-medium text-[#4ADE80]'>{PLAN_MAP[ePlan] || ''} Plan</p>
                </div> */}
                <div className='flex items-center justify-between gap-3 mb-2 last:mb-0'>
                    <p className='text-sm mxs:text-xs font-medium text-neutral-600'>Email</p>
                    <p className='text-sm mxs:text-xs font-medium text-[#F1F5F9]'>{sEmail || ''}</p>
                </div>
            </div>
            <Button className='w-full mt-8 mxs:mt-4' onClick={handleRedictToDashboard}>
                Go to Dashboard <span className='w-4 h-4 block'><IconArrowRight /></span>
            </Button>
            <div className='border-t border-neutral-200 mt-6 pt-6 mxs:pt-4 mxs:mt-4'>
                <p className='text-base mxs:text-xs text-center text-neutral-800'>Need help? <Link href='#' className='text-primary-400 font-medium hover:underline'>Visit Support Center</Link></p>
            </div>
        </>
  )
}

export default Step04

Step04.propTypes = {
  setCurrentStep: PropTypes.func.isRequired
}
