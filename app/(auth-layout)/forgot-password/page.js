'use client'
import React, { useState } from 'react'
import ForgotPassword from '@/shared/components/auth/forgotPassword'
import { useMutation } from '@tanstack/react-query'
import { forgotPassword } from '@/api/auth/auth.mutation'
import EmailSuccess from '@/shared/components/auth/emailSuccess'
import { FormProvider, useForm } from 'react-hook-form'

function Page() {
  const methods = useForm()
  const [isSuccess, setIsSuccess] = useState(false)

  const { mutate, isPending } = useMutation({
    mutationKey: ['forgotPasswordMutation'],
    mutationFn: forgotPassword,
    onSuccess: ({ data }) => {
      if (data?.success && !isSuccess) {
        setIsSuccess(true)
      }
    }
  })

  return (
    <>
      <FormProvider {...methods}>
        {isSuccess ? <EmailSuccess mutate={mutate} isPending={isPending} /> : <ForgotPassword mutate={mutate} isPending={isPending} />}
      </FormProvider>
    </>
  )
}

export default Page
