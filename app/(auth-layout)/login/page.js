'use client'
import React from 'react'
import Input from '@/shared/ui/input'
import Link from 'next/link'
import Button from '@/shared/ui/button'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { login } from '@/api/auth/auth.mutation'
import { authUtils } from '@/shared/lib/authToken'
import { useRouter } from 'next/navigation'
import allRoutes from '@/shared/lib/allRoutes'
import { useUserData } from '@/shared/hooks/useUserData'

function Page() {
  const router = useRouter()
  const { clearUserData } = useUserData()
  const {
    handleSubmit,
    register,
    formState: { errors }
  } = useForm()

  const { mutate, isPending } = useMutation({
    mutationKey: ['loginMutation'],
    mutationFn: login,
    onSuccess: ({ data }) => {
      authUtils.setToken(data?.data?.accessToken)
      clearUserData()
      router.push(allRoutes?.home)
    }
  })

  const onSubmit = (data) => {
    mutate(data)
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='text-center mb-8 mxs:mb-5'>
          <h1 className='text-2xl mxs:text-lg font-bold text-[#F1F5F9]'>Welcome Back</h1>
          <p className='text-base mxs:text-sm text-neutral-700 mt-2 mxs:mt-1'>Sign in to your account to continue learning.</p>
        </div>
        <Input
          {...register("sEmail", { required: 'Email address is required' })}
          placeholder='Enter your email address'
          label='Email Address'
          parentClass='mb-5'
          error={errors.sEmail}
        />
        <Input
          {...register("sPassword", { required: 'Password is required' })}
          placeholder='Enter your password'
          type='password'
          label='Password'
          error={errors.sPassword}
        />
        <div className='mt-4 text-right'>
          <Link href={allRoutes?.forgotPassword} className='text-sm font-medium text-primary-700'>Forgot your password?</Link>
        </div>
        <Button type="submit" size='md' className='mt-6 mxs:mt-4 w-full' disabled={isPending} isLoading={isPending}>Sign In</Button>
        <div className=' my-3 flex items-center justify-center relative before:absolute before:top-2/4 before:left-0 before:w-full before:h-[1px] before:bg-neutral-200'>
          <span className='text-neutral-700 text-base bg-neutral-50 px-3 inline-block z-[1]'>or</span>
        </div>
        <Button type='button' variant='red-outline-btn' size='md' className='mt-5 mxs:mt-4 w-full' href={allRoutes?.home}>Continue as Guest</Button>
        <div className='border-t border-neutral-200 mt-6 pt-6 mxs:pt-4 mxs:mt-4'>
          <p className='text-base mxs:text-xs text-center text-neutral-800'>Don&apos;t have an account? <Link href={allRoutes?.signUp} className='text-primary-400 font-medium hover:underline'>Sign up here</Link></p>
        </div>
      </form>
    </>
  )
}
export default Page
