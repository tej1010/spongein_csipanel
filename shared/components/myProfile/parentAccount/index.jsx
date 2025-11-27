'use client'
import React, { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import IconLink from '@/shared/icon/link'
import IconPlus from '@/shared/icon/plus'
import IconProfile from '@/shared/icon/profile'
import Button from '@/shared/ui/button'
import CardProfile from '@/shared/ui/cardProfile'
import Input from '@/shared/ui/input'
import { useUserData } from '@/shared/hooks/useUserData'
import { linkParent, unLinkParent } from '@/api/user'
import { showToaster } from '../../toaster/helper'
import { useMutation } from '@tanstack/react-query'

function ParentAccount() {
  const { userData, clearUserData } = useUserData()
  const [showAddParentForm, setShowAddParentForm] = useState(false)

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      parentEmail: ''
    }
  })
  const { mutate: parentUnLinkMutation } = useMutation({
    mutationKey: ['ParentUnLink'],
    mutationFn: (parentId) => unLinkParent(parentId),
    onSuccess: (res) => {
      clearUserData()
      showToaster({ msg: res?.data?.message, eType: 's' })
    }
  })
  const { mutate: parentLinkMutation } = useMutation({
    mutationKey: ['ParentLink'],
    mutationFn: (data) => linkParent(data),
    onSuccess: (res) => {
      clearUserData()
      showToaster({ msg: res?.data?.message, eType: 's' })
      setShowAddParentForm(!showAddParentForm)
    }
  })

  const onSubmit = (data) => {
    parentLinkMutation({ sEmail: data?.parentEmail })
  }

  return (
    <CardProfile Title='Linked Parent Account' className='mt-6'>
      {userData?.user?.aParents?.length !== 0 && userData?.user?.aParents?.map((data) => (
        <div
          key={data?._id}
          className='flex msm:items-center mxs:flex-col justify-between gap-4 bg-[#2196F31A] p-4 rounded-xl mt-4'
        >
          <div className='flex items-center gap-2'>
            <span className='w-10 h-10 flex items-center justify-center bg-[#9333EA] text-white p-3 rounded-full'>
              <IconProfile />
            </span>
            <div>
              <p className='text-base mxs:text-sm font-medium text-white'>{data?.sName}</p>
              <p className='text-sm mxs:text-xs text-neutral-600 mt-1'>{data?.sEmail}</p>
            </div>
          </div>
          <Button
            variant='redOutline'
            className='!py-2 !px-3 !text-sm'
            onClick={() => parentUnLinkMutation(data?._id)}
          >
            <span className='w-4 h-4 block mr-1'>
              <IconLink />
            </span>
            Unlink
          </Button>
        </div>
      ))}

      {showAddParentForm && (
        <form onSubmit={handleSubmit(onSubmit)} className='p-4 bg-[#2196F31A] rounded-xl mt-6 mxs:mt-4'>
          <p className='text-xl/[30px] mxs:text-base text-white font-semibold mb-6 mxs:mb-4'>
            Add Parent Account
          </p>
          <Controller
            name='parentEmail'
            control={control}
            rules={{
              required: 'Parent email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address'
              }
            }}
            render={({ field, fieldState }) => (
              <Input
                {...field}
                label='Parent email address'
                placeholder='Enter parent email address'
                type='email'
                error={fieldState.error}
                parentClass='mb-4'
              />
            )}
          />
          <div className='flex items-center gap-3 mt-6 mxs:mt-4'>
            <Button variant='Darkgray' type='button' onClick={() => setShowAddParentForm(false)}>
              Cancel
            </Button>
            <Button type='submit'>Send invitation</Button>
          </div>
        </form>
      )}

      {!showAddParentForm && (
        <Button
          variant='sky-text-btn'
          className='!p-0 mt-6 mxs:mt-4'
          onClick={() => {
            setShowAddParentForm(true)
            reset({ parentEmail: '' })
          }}
        >
          <span className='w-5 h-5 block'>
            <IconPlus />
          </span>
          Add Another Parent
        </Button>
      )}
    </CardProfile>
  )
}

export default ParentAccount
