import Link from 'next/link'
import React, { useCallback, useEffect } from 'react'
import IconArrowRight from '@/shared/icon/arrowRight'
import Button from '@/shared/ui/button'
import Input from '@/shared/ui/input'
import CustomSelect from '@/shared/ui/select'
import { useFormContext, useWatch } from 'react-hook-form'
import PropTypes from 'prop-types'
import { EMAIL_REG_EXP, PASSWORD_REGEX } from '@/shared/constant'
import { useMutation } from '@tanstack/react-query'
import { checkExistUser, sendOtp } from '@/api/auth/auth.mutation'
import { getGradList } from '@/api/user'
import { showToaster } from '@/shared/components/toaster/helper'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'

function Step02({ setCurrentStep }) {
  const {
    control,
    handleSubmit,
    register,
    setValue,
    setError,
    formState: { errors }
  } = useFormContext()
  const eRole = useWatch({ control, name: 'eRole' })
  const bTermsAndConditions = useWatch({ control, name: 'bTermsAndConditions' })
  const sPassword = useWatch({ control, name: 'sPassword' })
  const sPhone = useWatch({ control, name: 'sPhone' })

  // Clean phone number input
  useEffect(() => {
    if (sPhone) {
      const cleaned = sPhone.replace(/\D/g, '').slice(0, 10)
      if (cleaned !== sPhone) {
        setValue('sPhone', cleaned, { shouldValidate: true })
      }
    }
  }, [sPhone, setValue])

  const {
    data: gradList,
    onScrollBottom: handleMenuScrollToBottom,
    onSearch: handleSearch,
    isFetchingNextPage: isGradListFetchingNextPage,
    isFetching: isGradListFetching
  } = useGenericInfiniteQuery({
    queryKey: 'gradList',
    queryFn: ({ start, limit, search }) => getGradList({ start, limit, search }),
    basePayload: {},
    limit: 10,
    getList: (page) => page?.data?.data?.results || [],
    getTotal: (page) => page?.data?.data?.total || 0,
    searchEnabled: true,
    enabled: true
  })

  const handleInputChange = useCallback((val) => {
    handleSearch(val)
  }, [handleSearch])

  const { mutate, isPending } = useMutation({
    mutationKey: ['sendOtp'],
    mutationFn: sendOtp,
    onSuccess: ({ data }) => {
      showToaster({ msg: data?.message, eType: 's' })
      setCurrentStep(3)
    }
  })

  const { mutateAsync: checkExistUserMutate, isPending: isCheckingExistUser } =
    useMutation({
      mutationKey: ['checkExistUser'],
      mutationFn: checkExistUser,
      onError: (error, variables) => {
        setError(variables?.sType === 'E' ? 'sEmail' : 'sPhone', { type: 'manual', message: error?.response?.data?.message })
      }
    })

  const onSubmit = async (data) => {
    await checkExistUserMutate({ sValue: data?.sEmail, sType: 'E' })
    await checkExistUserMutate({ sValue: data?.sPhone, sType: 'M' })
    if (errors?.sEmail || errors?.sPhone) {
      return
    }
    if (data?.iGradeId?._id) {
      setValue('iGradeId', data?.iGradeId?._id)
    }
    mutate({ sLogin: data?.sPhone, sAuth: "R", sType: "M" })
  }

  return (
    <>
      <div className='text-center mb-8 mxs:mb-4'>
        <h1 className='text-2xl mxs:text-lg font-bold text-neutral-950'>
          Create Your Account
        </h1>
        <p className='text-lg mxs:text-sm text-neutral-700 mt-2'>
          Fill in your details to get started.
        </p>
      </div>
      <div className=''>
        <Input
          {...register("sName", {
            required: 'Full name is required',
            pattern: {
              value: /^[A-Za-z\s]+$/,
              message: 'Only letters are allowed'
            }
          })}
          placeholder='Enter your full name'
          type='text'
          label='Full Name'
          parentClass='mb-5'
          required
          error={errors.sName}
        />
        <Input
          {...register("sEmail", {
            required: 'Email address is required',
            pattern: {
              value: EMAIL_REG_EXP,
              message: 'Please enter a valid email'
            }
          })}
          placeholder='Enter your email address'
          type='email'
          label='Email Address'
          parentClass='mb-5'
          required
          error={errors.sEmail}
        />
        <Input
          {...register("sPassword", {
            required: 'Password is required',
            minLength: { value: 8, message: 'Please enter a value greater than or equal to 8' },
            validate: { noSpaces: (value) => /^\S*$/.test(value) || 'Password cannot contain spaces' },
            pattern: {
              value: PASSWORD_REGEX,
              message: 'Password must contain at least 1 uppercase, 1 lowercase, 1 number, and 1 special character'
            }
          })}
          placeholder='Enter your password'
          type='password'
          label='Password'
          parentClass='mb-5'
          required
          error={errors.sPassword}
        />
        <Input
          {...register("sConfirmPassword", {
            required: 'Please confirm your password',
            validate: {
              matchesPassword: (value) => value === sPassword || 'Passwords do not match'
            }
          })}
          placeholder='Confirm your password'
          type='password'
          label='Confirm Password'
          parentClass='mb-5'
          required
          error={errors.sConfirmPassword}
        />
        <Input
          {...register("sPhone", {
            required: 'Phone number is required',
            pattern: {
              value: /^[0-9]{10}$/,
              message: 'Phone number must be exactly 10 digits'
            }
          })}
          placeholder='Enter your phone number'
          type='tel'
          label='Phone Number'
          maxLength={10}
          parentClass='mb-5'
          required
          error={errors.sPhone}
        />
         {eRole === 'student' && (
          <div className='mb-5'>
            <CustomSelect
              name="iGradeId"
              control={control}
              rules={{ required: 'Grade/Class is required' }}
              customLabel="Grade/Class"
              placeholder="Choose Grade/Class"
              options={gradList}
              getOptionLabel={(option) => option?.sName}
              getOptionValue={(option) => option?._id}
              onInputChange={handleInputChange}
              onMenuScrollToBottom={handleMenuScrollToBottom}
              isLoading={isGradListFetchingNextPage || isGradListFetching}
              storeCompleteObject={true}
              required
              isClearable
            />
          </div>
         )}

        {eRole === 'teacher' && (
          <Input
            {...register("sSchool", { required: 'School/Organization name is required' })}
            placeholder='Enter school/Organization Name'
            type='text'
            label='School/Organization Name'
            required
            error={errors.sSchool}
          />
        )}
      </div>
      <div className='form-group mt-6 mxs:mt-3'>
        <input type='checkbox' id='html' {...register('bTermsAndConditions')} />
        <label htmlFor='html' className='text-sm text-neutral-600'>
          I accept the{' '}
          <Link href='#' className='text-primary'>
            Terms & Condition
          </Link>{' '}
          and{' '}
          <Link href='#' className='text-primary'>
            Privacy Policy
          </Link>
        </label>
      </div>
      <div className='grid grid-cols-2 gap-6 mxs:gap-3.5 mt-6 mxs:mt-5'>
        <Button
          variant='lightGray'
          className='w-full'
          onClick={() => setCurrentStep(1)}
          disabled={isPending || isCheckingExistUser}
        >
          <span className='w-4 h-4 block rotate-180'>
            <IconArrowRight />
          </span>{' '}
          Back
        </Button>
        <Button
          type='submit'
          className='w-full'
          onClick={handleSubmit(onSubmit)}
          disabled={!bTermsAndConditions || isPending || isCheckingExistUser}
          isLoading={isPending || isCheckingExistUser}
        >
          Next
        </Button>
      </div>
      <div className='border-t border-neutral-200 mt-6 pt-6 mxs:pt-4 mxs:mt-4'>
        <p className='text-base mxs:text-xs text-center text-neutral-800'>
          Don&apos;t have an account?{' '}
          <Link
            href='/login'
            className='text-primary-400 font-medium hover:underline'
          >
            Sign in here
          </Link>
        </p>
      </div>
    </>
  )
}

export default Step02

Step02.propTypes = {
  onNext: PropTypes.func.isRequired,
  setCurrentStep: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired
}
