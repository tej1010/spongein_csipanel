'use client'
import React from 'react'
import Button from '@/shared/ui/button'
import IconArrowRight from '@/shared/icon/arrowRight'
import Link from 'next/link'
import PropTypes from 'prop-types'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import allRoutes from '@/shared/lib/allRoutes'
import { useRouter } from 'next/navigation'
import { roles } from '@/shared/constant'

function Step01({ setCurrentStep }) {
  const router = useRouter()
  const { control } = useFormContext()
  const eRole = useWatch({ control, name: 'eRole' })

  return (
    <>
      <div className='text-center mb-8 mxs:mb-4'>
        <h1 className='text-2xl mxs:text-lg font-bold text-neutral-950'>Choose Your Role</h1>
        <p className='text-lg mxs:text-sm text-neutral-700 mt-2'>Select the option that best describes you.</p>
      </div>
      <Controller
        control={control}
        name="eRole"
        render={({ field }) => (
          <div className='flex flex-col gap-5 mxs:gap-3.5'>
            {roles?.map(role => (
              <button
                key={role.value}
                type="button"
                onClick={() => field.onChange(role.value)}
                className={`rounded-xl flex items-center p-5 mxs:p-3.5 gap-3 border-2 transition-all bg-neutral-100
                  ${field.value === role.value ? `border-primary` : 'border-transparent '}`}
              >
                <span className={`w-16 h-16 mxs:w-12 mxs:h-12 block bg-primary text-neutral-950 rounded-xl flex-shrink-0 p-4 mxs:p-3`}>
                  {role.icon}
                </span>
                <div className='text-left'>
                  <p className='text-xl mxs:text-base font-semibold text-neutral-950'>{role.label}</p>
                  <p className='mt-2 mxs:mt-1 text-base mxs:text-xs text-neutral-800'>{role.description}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      />
      <div className='grid grid-cols-2 gap-6 mxs:gap-3.5 mt-6 mxs:mt-5'>
        <Button type="button" variant='lightGray' className='w-full' onClick={() => router.push(allRoutes?.login) }>
          <span className='w-4 h-4 block rotate-180'><IconArrowRight /></span> Back
        </Button>
        <Button className='w-full' onClick={() => setCurrentStep(prev => prev + 1)} disabled={!eRole}>
          Next
        </Button>
      </div>
      <div className='border-t border-neutral-200 mt-6 pt-6 mxs:pt-4 mxs:mt-4'>
        <p className='text-base mxs:text-xs text-center text-neutral-800'>Already have an account? <Link href='/login' className='text-primary-400 font-medium hover:underline'>Sign in here</Link></p>
      </div>
    </>
  )
}

export default Step01
Step01.propTypes = {
  setCurrentStep: PropTypes.func.isRequired
}
