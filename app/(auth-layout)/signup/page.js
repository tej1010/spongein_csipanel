'use client'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import Step01 from '@/shared/components/auth/signUp/step01'
import Step02 from '@/shared/components/auth/signUp/step02'
import Step03 from '@/shared/components/auth/signUp/step03'
import Step04 from '@/shared/components/auth/signUp/step04'
// import Step05 from '@/shared/components/auth/signUp/step05'
// import Step06 from '@/shared/components/auth/signUp/step06'

function Page() {
  const [currentStep, setCurrentStep] = React.useState(1)
  const methods = useForm()

  const stepComponents = {
    1: <Step01 setCurrentStep={setCurrentStep} />,
    2: <Step02 setCurrentStep={setCurrentStep} />,
    3: <Step03 setCurrentStep={setCurrentStep} />,
    4: <Step04 setCurrentStep={setCurrentStep} />
    // 5: <Step05 setCurrentStep={setCurrentStep} />,
    // 6: <Step06 />
  }

  return (
    <>
      <div className='flex items-center justify-center gap-2 mb-8 mxs:mb-5'>
        <span className='flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white text-base font-medium'>
          {currentStep}
        </span>
        <span className='font-semibold text-sm text-white'>of 4</span>
      </div>
      <FormProvider {...methods}>
        {stepComponents[currentStep]}
      </FormProvider>
    </>
  )
}

export default Page
