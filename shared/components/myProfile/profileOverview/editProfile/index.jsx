'use client'
import React, { useCallback } from 'react'
import Button from '@/shared/ui/button'
import PropTypes from 'prop-types'
import CustomSelect from '@/shared/ui/select'
import Input from '@/shared/ui/input'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { getGradList, updateUserProfile } from '@/api/user'
import { useUserData } from '@/shared/hooks/useUserData'
import { showToaster } from '@/shared/components/toaster/helper'
import useUpload from '@/shared/hooks/useUpload'
import { useGenericInfiniteQuery } from '@/shared/hooks/useScroller'

function EditProfile({ handleBackClick, userdata, profileImg, sImage, setIsEdit, setProfileImg, eRole, childId }) {
  const { userData } = useUserData()
  const queryClient = useQueryClient()
  const { upload, isLoading: isUploading } = useUpload()
  const isParent = eRole ? eRole === 'parent' : userData?.user?.eRole === 'parent'
  const isTeacher = eRole ? eRole === 'teacher' : userData?.user?.eRole === 'teacher'

  const {
    data: gradList,
    onScrollBottom: handleMenuScrollToBottom,
    onSearch: handleSearch,
    isFetchingNextPage,
    isFetching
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

  const { control, handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: {
      sName: userdata?.sName || '',
      sPhone: userdata?.sPhone || '',
      sEmail: userdata?.sEmail || '',
      sSchool: userdata?.sSchool || '',
      sGrade: userdata?.iGradeId ? { sName: userdata?.iGradeId?.sName, _id: userdata?.iGradeId?._id } : null,
      nAge: userdata?.oUserDetails?.nAge || userdata?.nAge || '',
      sRole: { label: userdata?.eRole === 'student' ? 'Student' : userdata?.eRole === 'teacher' ? 'Teacher' : userdata?.eRole === 'parent' ? 'Parent' : 'School Administrator', value: userdata?.eRole } || ''
    }
  })
  const { mutate, isPending } = useMutation({
    queryKey: ['UpdateSchoolStudentProfile'],
    mutationFn: (data) => {
      return updateUserProfile(data)
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['userDataUpdate'] })
      showToaster({ msg: res?.data?.message, eType: 's' })
      setIsEdit(false)
      setProfileImg(null)
    },
    onError: (error) => {
      showToaster({ msg: error?.response?.data?.message, eType: 'e' })
      setIsEdit(false)
      setProfileImg(null)
    }
  })

  const onSubmit = async (data) => {
    let uploadedImageUrl = profileImg
    if (sImage instanceof File) {
      uploadedImageUrl = await upload(sImage, {
        sFileName: sImage.name,
        sPath: 'profile/',
        sContentType: sImage.type
      })
    }

    const payload = {
      sName: data?.sName,
      sPhone: data?.sPhone,
      sEmail: data?.sEmail,
      sImage: uploadedImageUrl
    }

    if (isTeacher) {
      payload.childId = childId
      payload.sSchool = data?.sSchool
    } else if (!isParent) {
      payload.sSchool = data?.sSchool
      payload.iGradeId = data?.sGrade?._id
    }
    mutate(payload)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='grid grid-cols-2 mxs:grid-cols-1 gap-5 mxs:gap-3.4 mt-7 mxs:mt-5'>
        {/* Full Name */}
        <Input
          {...register("sName", { required: 'Full Name is required' })}
          label="Full Name"
          type="text"
          placeholder="Enter your name"
          error={errors.sName}
        />

        {/* Email */}
        <div>
          <Input
            {...register("sEmail")}
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            disabled
            error={errors.sEmail}
          />
          <p className='text-xs font-normal text-neutral-600 mt-1.5 mx-[10px]'>Email cannot be changed</p>
        </div>

        {/* Phone */}
        <Input
          {...register("sPhone", {
            required: "Phone No. is required",
            pattern: {
              value: /^\+?\d{10}$/,
              message: "Enter a valid phone number (10 digits)"
            }
          })}
          label="Phone Number"
          type="tel"
          placeholder="9191919191"
          maxLength={10}
          error={errors.sPhone}
        />

        {/* Grade/Class - Hidden for parents */}
        {!isParent && !isTeacher && (
          <CustomSelect
            name="sGrade"
            control={control}
            rules={{ required: 'Grade/Class is required' }}
            customLabel="Grade/Class"
            placeholder="Choose Grade/Class"
            options={gradList}
            getOptionLabel={(option) => option?.sName}
            getOptionValue={(option) => option?._id}
            onInputChange={handleInputChange}
            onMenuScrollToBottom={handleMenuScrollToBottom}
            isLoading={isFetching || isFetchingNextPage}
            storeCompleteObject={true}
            isClearable
          />
        )}

        {!isParent && (
          <Input
            {...register("sSchool")}
            label="School Name"
            type="text"
            placeholder="Enter your school name"
            error={errors.sSchool}
            parentClass={!isTeacher ? 'col-span-2 mxs:col-span-1' : ''}
          />
        )}
      </div>

      {/* Buttons */}
      <div className='flex items-center gap-3 mt-6 pt-6 border-t border-neutral-300'>
        <Button variant='Darkgray' type="button" onClick={handleBackClick} disabled={isPending || isUploading}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isPending || isUploading}> Save Changes </Button>
      </div>
    </form>
  )
}

EditProfile.propTypes = {
  handleBackClick: PropTypes.func.isRequired,
  userdata: PropTypes.object,
  profileImg: PropTypes.object,
  sImage: PropTypes.File,
  setIsEdit: PropTypes.func,
  setProfileImg: PropTypes.func,
  eRole: PropTypes.string,
  childId: PropTypes.string
}

export default EditProfile
